import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { parse } from "node:path";
import { FLAGS } from "./src/flags.mjs";
import { SHOP } from "./src/shop.mjs";
import { I18N, LANGS } from "./src/strings.mjs";

const OUT = "dist";
const DAY_IDS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const STYLES = readFileSync("src/styles.css", "utf8").replace(/\s*\n\s*/g, "");

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const asset = file => {
  const { name, ext } = parse(file);
  const hash = createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 8);
  const url = `/assets/${name}.${hash}${ext}`;
  cpSync(file, OUT + url);
  return url;
};
const absolute = path => SHOP.siteUrl + path;
const hours = ([open, close]) => `${open}–${close}`;

rmSync(OUT, { recursive: true, force: true });
cpSync("public", OUT, { recursive: true });
cpSync("img", `${OUT}/img`, { recursive: true, filter: path => !/original|\.avif$/.test(path) });
mkdirSync(`${OUT}/assets`);

const CROWN = `<svg class="crown" viewBox="0 0 64 40" aria-hidden="true"><path d="M4 34 0 8l16 12L32 0l16 20L64 8l-4 26Z"/><rect x="4" y="35" width="56" height="5" rx="1"/></svg>`;
const FEZ = `<svg class="fez" viewBox="0 0 40 44" aria-hidden="true"><defs><linearGradient id="fz" x1="0" x2="1"><stop offset="0" stop-color="#9a1620"/><stop offset=".55" stop-color="#6e0c14"/><stop offset="1" stop-color="#3d060b"/></linearGradient></defs><path d="M4 40 9 8q11-4 22 0l5 32q-16 5-32 0Z" fill="url(#fz)"/><path d="M4.6 36q15.4 4.6 30.8 0L36 40q-16 5-32 0Z" fill="#3a050a"/><ellipse cx="20" cy="8" rx="11" ry="2.6" fill="#4a070c"/><path d="M20 7.5q9 1 11.5 13" fill="none" stroke="#c2a15f" stroke-width="1.4"/><path d="M29.5 20h4l1.2 9h-6.4Z" fill="#c2a15f"/><path d="M30.2 22v6.5M31.6 22v6.5M33 22v6.5" stroke="#8a6d35" stroke-width=".7"/></svg>`;

const picture = ({ name, alt, sizes, widths = [240, 360, 480, 800], ratio = 4 / 3, attrs = 'loading="lazy"' }) => {
  const width = widths.at(-1);
  const url = w => asset(`img/${name}-${w}.avif`);
  const srcset = widths.map(w => `${url(w)} ${w}w`).join(", ");
  return `<img src="${url(width)}" srcset="${srcset}" sizes="${sizes}" alt="${esc(alt)}" width="${width}" height="${Math.round(width * ratio)}" ${attrs}>`;
};

const alternates = [
  ...LANGS.map(l => ({ hreflang: l.code, href: absolute(l.path) })),
  { hreflang: "x-default", href: absolute("/") }
];

const structuredData = (lang, t) => {
  const offer = s => ({
    "@type": "Offer",
    price: s.price,
    priceCurrency: "PLN",
    itemOffered: { "@type": "Service", name: s[lang.code] }
  });
  const prices = [...SHOP.services, ...SHOP.junior].map(s => s.price);
  const shopId = absolute("/#shop");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HairSalon",
        "@id": shopId,
        name: SHOP.name,
        alternateName: SHOP.booksyName,
        description: t("meta.description"),
        url: absolute("/"),
        logo: absolute("/img/logo.png"),
        image: absolute("/img/og.jpg"),
        address: {
          "@type": "PostalAddress",
          streetAddress: SHOP.street,
          postalCode: SHOP.postalCode,
          addressLocality: "Kraków",
          addressRegion: "małopolskie",
          addressCountry: "PL"
        },
        geo: { "@type": "GeoCoordinates", latitude: SHOP.geo.lat, longitude: SHOP.geo.lng },
        hasMap: SHOP.mapUrl,
        openingHoursSpecification: SHOP.hours.map(([opens, closes], i) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: DAY_IDS[i],
          opens,
          closes
        })),
        priceRange: `${Math.min(...prices)}–${Math.max(...prices)} PLN`,
        currenciesAccepted: "PLN",
        sameAs: [SHOP.bookUrl],
        potentialAction: { "@type": "ReserveAction", target: SHOP.bookUrl },
        makesOffer: SHOP.services.map(offer)
      },
      {
        "@type": "WebSite",
        "@id": absolute("/#website"),
        name: SHOP.name,
        url: absolute("/"),
        inLanguage: LANGS.map(l => l.code),
        publisher: { "@id": shopId }
      },
      {
        "@type": "WebPage",
        "@id": absolute(lang.path),
        url: absolute(lang.path),
        name: t("meta.title"),
        inLanguage: lang.code,
        isPartOf: { "@id": absolute("/#website") },
        about: { "@id": shopId }
      }
    ]
  };
};

const page = lang => {
  const strings = I18N[lang.code];
  const t = (key, vars = {}) => {
    if (!(key in strings)) throw new Error(`Missing ${lang.code} text: ${key}`);
    return Object.entries(vars).reduce((s, [k, v]) => s.replace(`{${k}}`, v), strings[key]);
  };
  const h = (key, vars) => esc(t(key, vars));
  const loc = o => {
    if (!(lang.code in o)) throw new Error(`Missing ${lang.code} text: ${JSON.stringify(o)}`);
    return o[lang.code];
  };
  const duration = m => {
    const whole = Math.floor(m / 60);
    const rest = m % 60;
    return [whole && `${whole} ${t("unit.h")}`, rest && `${rest} ${t("unit.min")}`].filter(Boolean).join(" ");
  };
  const money = n => `${n} ${SHOP.currency}`;
  const polishName = s => s.pl === loc(s) ? "" : `<span lang="pl">${esc(s.pl)}</span>`;
  const details = s => [s.note && esc(loc(s.note)), esc(duration(s.min))].filter(Boolean).join(" · ");
  const external = 'target="_blank" rel="noopener"';
  const book = (cls, key) => `<a class="${cls}" href="${esc(SHOP.bookUrl)}" ${external}>${h(key)}</a>`;
  const reviews = { n: SHOP.reviews };

  const card = s => `
    <a class="card" href="${esc(SHOP.bookUrl)}" ${external}>
      ${picture({ name: s.img, alt: "", sizes: "(min-width:640px) and (max-width:899px) 120px, 88px" })}
      <div class="card-body">
        <h3>${esc(loc(s))}</h3>
        ${polishName(s) && `<p class="pl">${polishName(s)}</p>`}
        <p>${details(s)}</p>
        <p class="card-foot"><span class="price">${esc(money(s.price))}</span> <span class="go">${h("hero.book")}</span></p>
      </div>
    </a>`;
  const tag = text => `<span class="tag">${esc(text)}</span>`;
  const row = s => `
        <li><span class="name">${esc(loc(s))}${s.top ? tag(t("tag.top")) : ""}${s.tag ? tag(loc(s.tag)) : ""}</span>
        <span class="dots" aria-hidden="true"></span>
        <span class="p">${esc(money(s.price))}</span>
        <small>${[polishName(s), details(s)].filter(Boolean).join(" · ")}</small></li>`;
  const menu = list => `<ul class="menu">${list.map(row).join("")}
      </ul>`;

  return `<!DOCTYPE html>
<html lang="${lang.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h("meta.title")}</title>
<meta name="description" content="${h("meta.description")}">
<meta name="robots" content="max-image-preview:large">
<link rel="canonical" href="${absolute(lang.path)}">
${alternates.map(a => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}">`).join("\n")}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SHOP.name}">
<meta property="og:title" content="${h("meta.title")}">
<meta property="og:description" content="${h("meta.description")}">
<meta property="og:url" content="${absolute(lang.path)}">
<meta property="og:locale" content="${lang.og}">
${LANGS.filter(l => l !== lang).map(l => `<meta property="og:locale:alternate" content="${l.og}">`).join("\n")}
<meta property="og:image" content="${absolute("/img/og.jpg")}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${h("hero.alt")}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a0607">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<style>${STYLES}</style>
<script type="application/ld+json">${JSON.stringify(structuredData(lang, t)).replaceAll("<", "\\u003c")}</script>
<script src="${asset("src/script.js")}" defer></script>
</head>
<body>
<a class="skip" href="#top">${h("nav.skip")}</a>

<header class="nav">
  <a class="brand" href="${lang.path}" aria-label="${SHOP.name}">${CROWN}<span>Royal</span></a>
  <nav aria-label="${h("nav.main")}">
    ${["services", "prices", "gallery", "team", "contact"].map(id => `<a href="#${id}">${h(`nav.${id}`)}</a>`).join("\n    ")}
  </nav>
  <details class="lang" id="lang">
    <summary aria-label="${lang.label}, ${h("lang.label")}: ${lang.name}">${FLAGS[lang.code]}${lang.label}<svg class="chev" viewBox="0 0 12 8" aria-hidden="true"><path d="m1.5 1.5 4.5 4.5 4.5-4.5"/></svg></summary>
    <ul>
      ${LANGS.map(l => `<li><a href="${l.path}" hreflang="${l.code}" lang="${l.code}"${l === lang ? ' aria-current="page"' : ""}>${FLAGS[l.code]}${l.name}<span>${l.label}</span></a></li>`).join("\n      ")}
    </ul>
  </details>
  ${book("btn sm", "book.booksy")}
</header>

<main id="top" tabindex="-1">

<section class="hero">
  <div class="hero-in">
    <div class="hero-text">
      <h1>${FEZ}${SHOP.name} <span class="sub-h1">${h("hero.sub")}</span></h1>
      <p class="lead">${h("hero.lead")}</p>
      <div class="cta">
        ${book("btn", "hero.book")}
        <a class="btn ghost" href="#contact">${h("hero.find")}</a>
      </div>
      <ul class="facts">
        <li><a href="${esc(SHOP.bookUrl)}" ${external}><strong>${SHOP.rating} ★</strong> ${h("facts.reviews", reviews)}</a></li>
        <li><strong>${h("hours.week")}</strong> ${hours(SHOP.hours[0])}</li>
        <li><strong>${h("hours.sun")}</strong> ${hours(SHOP.hours[6])}</li>
      </ul>
    </div>
    <figure class="arch hero-pic">
      ${picture({ name: "hero", alt: t("hero.alt"), sizes: "(min-width:960px) 340px, 248px", widths: [440, 720, 960], ratio: 1360 / 1028, attrs: 'fetchpriority="high"' })}
    </figure>
  </div>
</section>

<section id="services" class="band">
  <h2>${h("services.h2")}</h2>
  <div class="cards">${SHOP.services.filter(s => s.top).map(card).join("")}
  </div>
</section>

<section id="prices" class="band">
  <div class="head">
    <h2>${h("prices.h2")}</h2>
    <p class="muted">${h("prices.lead")}</p>
  </div>
  <div class="lists">
    ${menu(SHOP.services.filter(s => !s.group))}
    <div>
      <h3 class="sub">${h("prices.kids")}</h3>
      ${menu(SHOP.services.filter(s => s.group === "kids"))}
      <h3 class="sub">${h("prices.junior")}</h3>
      ${menu(SHOP.junior)}
    </div>
  </div>
</section>

<section id="gallery" class="band">
  <div class="row">
    <h2>${h("gallery.h2")}</h2>
    <div class="arrows" id="arrows" hidden>
      <button type="button" id="prev" aria-label="${h("gallery.prev")}">‹</button>
      <button type="button" id="next" aria-label="${h("gallery.next")}">›</button>
    </div>
  </div>
  <div class="strip" id="strip" role="region" tabindex="0" aria-label="${h("gallery.aria")}">
    ${SHOP.gallery.map(g => `<figure>${picture({ name: g.img, alt: loc(g.cap), sizes: "(min-width:900px) 170px, (min-width:500px) 220px, 44vw" })}<figcaption>${esc(loc(g.cap))}</figcaption></figure>`).join("\n    ")}
  </div>
</section>

<section id="team" class="band about">
  <figure class="arch">${picture({ name: "barber-portrait", alt: t("team.alt"), sizes: "240px" })}</figure>
  <div>
    <h2>${h("team.h2")}</h2>
    <p>${h("team.p")}</p>
    <ul class="team">
      ${SHOP.team.map(m => `<li><b>${esc(loc(m.name))}</b><span>${esc(loc(m.role))}</span></li>`).join("\n      ")}
    </ul>
  </div>
</section>

<section id="contact" class="band">
  <div class="frame">
    <div class="book">
      <h2>${h("contact.h2")}</h2>
      <p>${h("contact.p")}</p>
      <p class="rating"><strong>${SHOP.rating} ★</strong> ${h("contact.reviews", reviews)}</p>
      ${book("btn", "book.open")}
    </div>
    <div class="visit">
      <h3>${h("contact.address")}</h3>
      <address>${esc(SHOP.address)}</address>
      <p><a href="${esc(SHOP.mapUrl)}" ${external}>${h("contact.maps")}</a></p>
      <h3>${h("contact.hours")}</h3>
      <dl class="hours" id="hours">
        ${SHOP.hours.map((range, i) => `<div><dt>${esc(strings.days[i])}</dt><dd>${hours(range)}</dd></div>`).join("\n        ")}
      </dl>
    </div>
  </div>

  <div class="map">
    <a class="map-link" href="${esc(SHOP.mapUrl)}" ${external} aria-label="${SHOP.name} · Dietla 25: ${h("map.open")}">
      ${picture({ name: "map", alt: t("map.alt"), sizes: "(min-width:1280px) 1150px, 90vw", widths: [800, 1200], ratio: 640 / 1200 })}
      <span class="pin" aria-hidden="true"><svg viewBox="0 0 24 32"><path d="M12 0C5.4 0 0 5.2 0 11.6 0 20 12 32 12 32s12-12 12-20.4C24 5.2 18.6 0 12 0Z"/><circle cx="12" cy="11.5" r="4.5"/></svg></span>
      <span class="pin-label">${SHOP.name} · Dietla 25</span>
    </a>
    <p class="attrib"><a href="https://www.openstreetmap.org/copyright" ${external}>© OpenStreetMap contributors</a></p>
  </div>
</section>

</main>

<footer class="foot">
  ${CROWN}
  <p>${SHOP.name} · ${SHOP.street}, Kraków</p>
</footer>

<div class="dock">
  ${book("btn", "hero.book")}
  <a class="btn ghost" href="${esc(SHOP.mapUrl)}" ${external}>${h("dock.map")}</a>
</div>
</body>
</html>
`;
};

const notFound = `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>404 | ${SHOP.name}</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<style>${STYLES}</style>
</head>
<body>
<main class="lost">
  ${CROWN}
  <h1>404</h1>
  <p>Nie ma takiej strony. <span lang="en">This page does not exist.</span></p>
  <a class="btn" href="/">${SHOP.name}</a>
</main>
</body>
</html>
`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map(l => `  <url>
    <loc>${absolute(l.path)}</loc>
${alternates.map(a => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join("\n")}
  </url>`).join("\n")}
</urlset>
`;

const english = LANGS.find(l => l.code === "en");
const llms = `# ${SHOP.name}

> ${I18N.en["meta.description"]}

- Address: ${SHOP.address}
- Hours: Monday to Saturday ${hours(SHOP.hours[0])}, Sunday ${hours(SHOP.hours[6])}
- Booking: [Booksy](${SHOP.bookUrl})
- Map: [Google Maps](${SHOP.mapUrl})

## Prices

${SHOP.services.map(s => `- ${s.en}: ${s.price} PLN, ${s.min} min`).join("\n")}

## Junior barber prices

${SHOP.junior.map(s => `- ${s.en}: ${s.price} PLN, ${s.min} min`).join("\n")}

## Pages

${[english, ...LANGS.filter(l => l !== english)].map(l => `- [${l.name}](${absolute(l.path)})`).join("\n")}
`;

for (const lang of LANGS) {
  mkdirSync(OUT + lang.path, { recursive: true });
  writeFileSync(`${OUT}${lang.path}index.html`, page(lang));
}
writeFileSync(`${OUT}/404.html`, notFound);
writeFileSync(`${OUT}/sitemap.xml`, sitemap);
writeFileSync(`${OUT}/llms.txt`, llms);
