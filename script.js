{
  // ===== Shop details: edit here =====
  // Per-language fields: name (pl/en/tr/uk), note, tag, role, cap. Polish name = Booksy name.
  const SHOP = {
    bookUrl: "https://booksy.com/pl-pl/224874_royal-barbershop-kazimierz_barber-shop_8820_krakow",
    address: "Józefa Dietla 25, 31-070 Kraków (Kazimierz)",
    mapUrl: "https://maps.app.goo.gl/NYCiD62c4r9pYgvq6",
    phone: "",       // e.g. "+48 500 000 000" — Call links appear once set
    instagram: "",   // full profile URL
    facebook: "",
    currency: "zł",
    // Weekly hours, Monday first, e.g. ["Monday","10:00–21:00"]. Empty = show Booksy note only.
    hours: [],
    services: [ // from Booksy
      { pl: "Strzyżenie męskie", en: "Men's haircut", tr: "Erkek saç kesimi", uk: "Чоловіча стрижка", note: { en: "Clipper and scissor cut", pl: "Strzyżenie maszynką i nożyczkami", tr: "Makine ve makasla kesim", uk: "Стрижка машинкою та ножицями" }, min: 45, price: 80, img: "img/textured-crop.jpg", top: true },
      { pl: "Strzyżenie włosów + brody", en: "Haircut + beard", tr: "Saç + sakal kesimi", uk: "Стрижка + борода", note: { en: "Combo: hair, beard and wax hair removal", pl: "Combo: włosy, broda i depilacja woskiem", tr: "Kombo: saç, sakal ve ağda", uk: "Комбо: волосся, борода та воскова депіляція" }, min: 60, price: 130, img: "img/mullet-beard.jpg", top: true, tag: { en: "Combo", pl: "Combo", tr: "Kombo", uk: "Комбо" } },
      { pl: "Royal VIP", en: "Royal VIP", tr: "Royal VIP", uk: "Royal VIP", note: { en: "The full Royal treatment", pl: "Pełne doświadczenie Royal", tr: "Tam Royal deneyimi", uk: "Повний ритуал Royal" }, min: 75, price: 150, img: "img/hero.jpg", top: true },
      { pl: "Strzyżenie brody", en: "Beard trim", tr: "Sakal düzeltme", uk: "Підстригання бороди", note: { en: "Shape and line-up", pl: "Kształt i kontur", tr: "Form ve hat", uk: "Форма та контур" }, min: 30, price: 70 },
      { pl: "Strzyżenie długich włosów", en: "Long hair cut", tr: "Uzun saç kesimi", uk: "Стрижка довгого волосся", note: { en: "Scissor cut", pl: "Strzyżenie nożyczkami", tr: "Makasla kesim", uk: "Стрижка ножицями" }, min: 45, price: 110 },
      { pl: "Strzyżenie dziecięce", en: "Kids haircut", tr: "Çocuk saç kesimi", uk: "Дитяча стрижка", min: 30, price: 70 },
      { pl: "Strzyżenie Tata + Dziecko", en: "Dad + kid", tr: "Baba + çocuk kesimi", uk: "Тато + дитина", note: { en: "Two haircuts, back to back", pl: "Dwa strzyżenia, jedno po drugim", tr: "İki saç kesimi, arka arkaya", uk: "Дві стрижки одна за одною" }, min: 65, price: 140 }
    ],
    junior: [
      { pl: "Strzyżenie męskie", en: "Men's haircut", tr: "Erkek saç kesimi", uk: "Чоловіча стрижка", min: 45, price: 50 },
      { pl: "Strzyżenie brody", en: "Beard trim", tr: "Sakal düzeltme", uk: "Підстригання бороди", min: 30, price: 40 }
    ],
    team: [
      { name: { en: "Russell", pl: "Russell", tr: "Russell", uk: "Russell" }, role: { en: "Barber · Polish and English", pl: "Barber · polski i angielski", tr: "Berber · Lehçe ve İngilizce", uk: "Барбер · польська та англійська" } },
      { name: { en: "Ayhem", pl: "Ayhem", tr: "Ayhem", uk: "Ayhem" }, role: { en: "Barber · Polish and English", pl: "Barber · polski i angielski", tr: "Berber · Lehçe ve İngilizce", uk: "Барбер · польська та англійська" } },
      { name: { en: "Junior barber", pl: "Młodszy barber", tr: "Genç berber", uk: "Молодший барбер" }, role: { en: "Lower prices, same standards", pl: "Niższe ceny, te same standardy", tr: "Uygun fiyatlar, aynı standartlar", uk: "Нижчі ціни, ті самі стандарти" } }
    ],
    gallery: [
      { img: "img/textured-crop.jpg", cap: { en: "Textured crop, low fade", pl: "Textured crop, niski fade", tr: "Textured crop, düşük geçiş", uk: "Textured crop, низький фейд" } },
      { img: "img/messy-fringe.jpg", cap: { en: "Messy fringe, taper fade", pl: "Messy fringe, taper fade", tr: "Dağınık fringe, taper geçiş", uk: "Messy fringe, тейпер-фейд" } },
      { img: "img/classic-taper.jpg", cap: { en: "Classic taper, soft top", pl: "Klasyczny taper, miękki top", tr: "Klasik taper, yumuşak üst", uk: "Класичний тейпер, м’який топ" } },
      { img: "img/french-crop.jpg", cap: { en: "French crop, mid fade", pl: "French crop, średni fade", tr: "French crop, orta geçiş", uk: "French crop, середній фейд" } },
      { img: "img/hero.jpg", cap: { en: "Slick back, skin fade", pl: "Zaczesane do tyłu, skin fade", tr: "Geriye tarama, skin fade", uk: "Зачіска назад, скін-фейд" } },
      { img: "img/barber-styling.jpg", cap: { en: "Finishing touch", pl: "Ostatni szlif", tr: "Son dokunuş", uk: "Фінальний штрих" } }
    ]
  };
  // ===================================

  // ===== UI strings: en, pl, tr, uk =====
  const LANGS = ["en", "pl", "tr", "uk"];
  const I18N = {
    en: {
      "meta.description": "Royal Turkish Barber, Kazimierz, Kraków. Turkish barbering: haircuts, fades, beard trims and the Royal VIP. Book online on Booksy.",
      "lang.group": "Language",
      "brand.home": "Royal Turkish Barber, home",
      "nav.main": "Main",
      "nav.services": "Services",
      "nav.prices": "Prices",
      "nav.gallery": "Gallery",
      "nav.team": "Team",
      "nav.contact": "Contact",
      "book.booksy": "Book on Booksy",
      "book.open": "Open Booksy",
      "hero.lead": "Turkish-style barbering in the heart of Kazimierz. Sharp fades, scissor cuts and beard work with a hot towel finish.",
      "hero.book": "Book a visit",
      "hero.find": "Find us",
      "hero.alt": "Barber finishing a slick-back with a skin fade, barber pole glowing behind",
      "facts.reviews": "236 reviews on Booksy",
      "facts.city": "Kraków",
      "services.h2": "Most booked",
      "tag.top": "Popular",
      "unit.h": "h",
      "unit.min": "min",
      "alt.card": "{name}, example",
      "prices.h2": "Price list",
      "prices.lead": "Prices in złoty. Pick your barber and a free slot when you book.",
      "prices.junior": "With our junior barber",
      "gallery.h2": "Fresh from the chair",
      "gallery.prev": "Previous photo",
      "gallery.next": "Next photo",
      "gallery.aria": "Gallery of haircuts",
      "team.alt": "Barber standing beside the barber pole at the shop entrance",
      "team.h2": "Old school hands, new school cuts",
      "team.p": "Royal brings Turkish barbering traditions to Kazimierz: careful consultation, hand-blended fades, razor-sharp lines and a hot towel to finish. Bring a photo or let us suggest a cut that suits you.",
      "contact.h2": "Book in under a minute",
      "contact.p": "Choose a service, your barber and a time that suits you on Booksy. You get a confirmation and a reminder before your visit.",
      "contact.reviews": "236 reviews",
      "contact.address": "Address",
      "contact.maps": "Open in Google Maps",
      "contact.hours": "Opening hours",
      "contact.hoursNote": "Live free slots for every day are on Booksy.",
      "contact.phone": "Phone:",
      "map.alt": "Dark map of the street area in Kazimierz with the shop marked at the centre",
      "map.open": "Open the shop in Google Maps",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    },
    pl: {
      "meta.description": "Royal Turkish Barber, Kazimierz, Kraków. Barber w tureckim stylu: strzyżenie, fade'y, pielęgnacja brody i Royal VIP. Rezerwuj online na Booksy.",
      "lang.group": "Język",
      "brand.home": "Royal Turkish Barber, strona główna",
      "nav.main": "Nawigacja główna",
      "nav.services": "Usługi",
      "nav.prices": "Cennik",
      "nav.gallery": "Galeria",
      "nav.team": "Zespół",
      "nav.contact": "Kontakt",
      "book.booksy": "Rezerwuj na Booksy",
      "book.open": "Otwórz Booksy",
      "hero.lead": "Barber w tureckim stylu w sercu Kazimierza. Ostre fade'y, strzyżenie nożyczkami i pielęgnacja brody zakończona gorącym ręcznikiem.",
      "hero.book": "Umów wizytę",
      "hero.find": "Znajdź nas",
      "hero.alt": "Barber wykańcza fryzurę zaczesaną do tyłu ze skin fade, w tle świeci słup barberski",
      "facts.reviews": "236 opinii na Booksy",
      "facts.city": "Kraków",
      "services.h2": "Najczęściej wybierane",
      "tag.top": "Popularne",
      "unit.h": "godz.",
      "unit.min": "min",
      "alt.card": "{name}, przykładowe zdjęcie",
      "prices.h2": "Cennik",
      "prices.lead": "Ceny w złotych. Wybierz barbera i wolny termin przy rezerwacji.",
      "prices.junior": "U młodszego barbera",
      "gallery.h2": "Świeżo z fotela",
      "gallery.prev": "Poprzednie zdjęcie",
      "gallery.next": "Następne zdjęcie",
      "gallery.aria": "Galeria fryzur",
      "team.alt": "Barber stojący obok słupa barberskiego przy wejściu do lokalu",
      "team.h2": "Stara szkoła, nowe cięcia",
      "team.p": "Royal przynosi do Kazimierza tureckie tradycje barberskie: staranną konsultację, ręcznie wtapiane fade'y, ostre linie i gorący ręcznik na koniec. Przynieś zdjęcie albo pozwól nam zaproponować fryzurę, która do Ciebie pasuje.",
      "contact.h2": "Rezerwacja w minutę",
      "contact.p": "Wybierz usługę, barbera i termin, który Ci pasuje, na Booksy. Dostaniesz potwierdzenie i przypomnienie przed wizytą.",
      "contact.reviews": "236 opinii",
      "contact.address": "Adres",
      "contact.maps": "Otwórz w Mapach Google",
      "contact.hours": "Godziny otwarcia",
      "contact.hoursNote": "Aktualne wolne terminy na każdy dzień znajdziesz na Booksy.",
      "contact.phone": "Telefon:",
      "map.alt": "Ciemna mapa okolicy z zaznaczonym na środku lokalem",
      "map.open": "Otwórz lokal w Mapach Google",
      days: ["Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota", "Niedziela"]
    },
    tr: {
      "meta.description": "Royal Turkish Barber, Kazimierz, Kraków. Türk berberliği: saç kesimi, geçişler, sakal düzeltme ve Royal VIP. Booksy'de çevrimiçi randevu alın.",
      "lang.group": "Dil",
      "brand.home": "Royal Turkish Barber, ana sayfa",
      "nav.main": "Ana menü",
      "nav.services": "Hizmetler",
      "nav.prices": "Fiyatlar",
      "nav.gallery": "Galeri",
      "nav.team": "Ekip",
      "nav.contact": "İletişim",
      "book.booksy": "Booksy'de randevu alın",
      "book.open": "Booksy'yi aç",
      "hero.lead": "Kazimierz'in kalbinde Türk tarzı berberlik. Keskin geçişler, makasla kesimler ve sıcak havlu finişiyle sakal bakımı.",
      "hero.book": "Randevu alın",
      "hero.find": "Bizi bulun",
      "hero.alt": "Berber, arkasında parlayan berber direğiyle skin fade geçişli geriye taranmış saçı şekillendiriyor",
      "facts.reviews": "Booksy'de 236 yorum",
      "facts.city": "Kraków",
      "services.h2": "En çok tercih edilenler",
      "tag.top": "Popüler",
      "unit.h": "sa",
      "unit.min": "dk",
      "alt.card": "{name}, örnek",
      "prices.h2": "Fiyat listesi",
      "prices.lead": "Fiyatlar zł cinsindendir. Randevu alırken berberinizi ve boş randevu saatini seçin.",
      "prices.junior": "Genç berberimizle",
      "gallery.h2": "Koltuğumuzdan taze kesimler",
      "gallery.prev": "Önceki fotoğraf",
      "gallery.next": "Sonraki fotoğraf",
      "gallery.aria": "Saç kesimi galerisi",
      "team.alt": "Dükkânın girişinde berber direğinin yanında duran berber",
      "team.h2": "Eski usta eller, yeni tarz kesimler",
      "team.p": "Royal, Türk berberlik geleneğini Kazimierz'e taşıyor: özenli danışmanlık, elle harmanlanmış geçişler, keskin hatlar ve son dokunuş olarak sıcak havlu. Bir fotoğraf getirin ya da size yakışan bir kesimi biz önerelim.",
      "contact.h2": "Bir dakikada randevu alın",
      "contact.p": "Booksy üzerinden hizmetinizi, berberinizi ve size uygun saati seçin. Ziyaretinizden önce onay ve hatırlatma alırsınız.",
      "contact.reviews": "236 yorum",
      "contact.address": "Adres",
      "contact.maps": "Google Haritalar'da aç",
      "contact.hours": "Çalışma saatleri",
      "contact.hoursNote": "Her gün için güncel boş randevular Booksy'de.",
      "contact.phone": "Telefon:",
      "map.alt": "Kazimierz'deki sokakların koyu renkli haritası, dükkân ortada işaretli",
      "map.open": "Dükkânı Google Haritalar'da aç",
      days: ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]
    },
    uk: {
      "meta.description": "Royal Turkish Barber, Казімеж, Краків. Турецький барбершоп: стрижки, фейди, догляд за бородою та Royal VIP. Записуйтеся онлайн через Booksy.",
      "lang.group": "Мова",
      "brand.home": "Royal Turkish Barber, головна",
      "nav.main": "Головна навігація",
      "nav.services": "Послуги",
      "nav.prices": "Ціни",
      "nav.gallery": "Галерея",
      "nav.team": "Команда",
      "nav.contact": "Контакти",
      "book.booksy": "Записатися в Booksy",
      "book.open": "Відкрити Booksy",
      "hero.lead": "Турецький барбершоп у серці Казімежа. Чіткі фейди, стрижки ножицями та догляд за бородою із гарячим рушником.",
      "hero.book": "Записатися",
      "hero.find": "Як нас знайти",
      "hero.alt": "Барбер формує зачіску назад зі скін-фейдом, позаду світиться барберський стовп",
      "facts.reviews": "236 відгуків на Booksy",
      "facts.city": "Краків",
      "services.h2": "Найпопулярніші",
      "tag.top": "Популярне",
      "unit.h": "год",
      "unit.min": "хв",
      "alt.card": "{name}, приклад",
      "prices.h2": "Прайс-лист",
      "prices.lead": "Ціни у злотих. Обирайте майстра та вільний час під час запису.",
      "prices.junior": "У нашого молодшого барбера",
      "gallery.h2": "Свіжо з крісла",
      "gallery.prev": "Попереднє фото",
      "gallery.next": "Наступне фото",
      "gallery.aria": "Галерея стрижок",
      "team.alt": "Барбер біля барберського стовпа на вході в салон",
      "team.h2": "Руки старої школи, стрижки нової",
      "team.p": "Royal приносить турецькі барберські традиції до Казімежа: уважну консультацію, вручну розтушовані фейди, чіткі лінії та гарячий рушник наприкінці. Принесіть фото або дозвольте нам підібрати стрижку, що вам пасує.",
      "contact.h2": "Запис за хвилину",
      "contact.p": "Оберіть послугу, майстра та зручний час у Booksy. Ви отримаєте підтвердження й нагадування перед візитом.",
      "contact.reviews": "236 відгуків",
      "contact.address": "Адреса",
      "contact.maps": "Відкрити в Google Картах",
      "contact.hours": "Години роботи",
      "contact.hoursNote": "Актуальні вільні терміни на кожен день є в Booksy.",
      "contact.phone": "Телефон:",
      "map.alt": "Темна карта околиць з позначкою салону в центрі",
      "map.open": "Відкрити салон у Google Картах",
      days: ["Понеділок", "Вівторок", "Середа", "Четвер", "П’ятниця", "Субота", "Неділя"]
    }
  };
  const DAYS_EN = I18N.en.days;

  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const pickLang = () => {
    try {
      const saved = localStorage.getItem("rtb-lang");
      if (LANGS.includes(saved)) return saved;
    } catch (e) { /* storage blocked: fall through */ }
    const match = (navigator.languages || [navigator.language || ""])
      .map(l => String(l).slice(0, 2).toLowerCase())
      .find(l => LANGS.includes(l));
    return match || "pl";
  };
  let lang = pickLang();

  const t = (key, vars) => {
    let s = I18N[lang][key] ?? I18N.en[key] ?? key;
    if (vars) for (const k in vars) s = s.replace("{" + k + "}", vars[k]);
    return s;
  };
  const loc = o => o[lang] ?? o.en;
  const money = n => `${n} ${SHOP.currency}`;
  const dur = m => {
    const h = Math.floor(m / 60), r = m % 60;
    return h ? `${h} ${t("unit.h")}${r ? " " + r + " " + t("unit.min") : ""}` : `${m} ${t("unit.min")}`;
  };
  // Polish Booksy name as the small secondary line outside Polish
  const secondName = s => lang !== "pl" && s.pl !== loc(s) ? s.pl : "";

  // Static links and details (set once)
  $$("[data-book]").forEach(e => { e.href = SHOP.bookUrl; e.target = "_blank"; e.rel = "noopener"; });
  $$("[data-if]").forEach(e => { if (!SHOP[e.dataset.if]) e.hidden = true; });
  $$("[data-phone]").forEach(e => e.textContent = SHOP.phone);
  $$("[data-tel]").forEach(e => e.href = "tel:" + SHOP.phone.replace(/[^\d+]/g, ""));
  $$("[data-address]").forEach(e => e.textContent = SHOP.address);
  $$("[data-map]").forEach(e => e.href = SHOP.mapUrl);
  $$("[data-insta]").forEach(e => e.href = SHOP.instagram);
  $$("[data-fb]").forEach(e => e.href = SHOP.facebook);
  $("#year").textContent = new Date().getFullYear();

  const applyStatic = () => {
    document.documentElement.lang = lang;
    document.querySelector('meta[name="description"]').content = t("meta.description");
    $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
    $$("[data-i18n-attr]").forEach(e => e.dataset.i18nAttr.split(";").forEach(pair => {
      const [attr, key] = pair.split(":");
      e.setAttribute(attr, t(key));
    }));
    $$(".seg button").forEach(b => {
      const on = b.dataset.lang === lang;
      b.setAttribute("aria-pressed", String(on));
    });
  };

  const cardHtml = s => `
    <article class="card">
      <img src="${esc(s.img)}" alt="${esc(t("alt.card", { name: loc(s) }))}" loading="lazy" width="750" height="1000">
      <div class="card-body">
        <h3>${esc(loc(s))}</h3>
        ${secondName(s) ? `<p class="pl">${esc(secondName(s))}</p>` : ""}
        <p>${s.note ? esc(loc(s.note)) + " · " : ""}${esc(dur(s.min))}</p>
        <span class="price">${esc(money(s.price))}</span>
      </div>
    </article>`;

  const row = s => `
    <li><span class="name">${esc(loc(s))}${s.top ? `<span class="tag">${esc(t("tag.top"))}</span>` : ""}${s.tag ? `<span class="tag">${esc(loc(s.tag))}</span>` : ""}</span>
    <span class="dots" aria-hidden="true"></span>
    <span class="p">${esc(money(s.price))}</span>
    <small>${secondName(s) ? esc(secondName(s)) + " · " : ""}${s.note ? esc(loc(s.note)) + " · " : ""}${esc(dur(s.min))}</small></li>`;

  const strip = $("#strip");
  const step = dir => {
    const f = strip.querySelector("figure");
    strip.scrollBy({ left: dir * (f ? f.offsetWidth + 16 : 300), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  // Grid layout (900px+) shows all photos, so arrows and strip focus are dropped there
  const gridWide = matchMedia("(min-width:900px)");
  const syncGallery = () => {
    $("#arrows").hidden = gridWide.matches;
    if (gridWide.matches) strip.removeAttribute("tabindex");
    else strip.setAttribute("tabindex", "0");
  };
  gridWide.addEventListener("change", syncGallery);
  syncGallery();
  $("#prev").addEventListener("click", () => step(-1));
  $("#next").addEventListener("click", () => step(1));
  strip.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
  });

  const render = () => {
    applyStatic();
    $("#popular").innerHTML = SHOP.services.filter(s => s.top).map(cardHtml).join("");
    $("#menu").innerHTML = SHOP.services.map(row).join("");
    $("#junior").innerHTML = SHOP.junior.map(row).join("");
    $("#crew").innerHTML = SHOP.team.map(m => `<li><b>${esc(loc(m.name))}</b><span>${esc(loc(m.role))}</span></li>`).join("");

    if (SHOP.hours.length) {
      const today = (new Date().getDay() + 6) % 7; // Monday = 0
      $("#hours").innerHTML = SHOP.hours.map(([d, h], i) => {
        const di = DAYS_EN.indexOf(d);
        const c = i === today ? ' class="today"' : "";
        return `<dt${c}>${esc(di >= 0 ? I18N[lang].days[di] : d)}</dt><dd${c}>${esc(h)}</dd>`;
      }).join("");
      $("#hours").hidden = false;
    } else $("#hours").hidden = true;

    const x = strip.scrollLeft;
    strip.innerHTML = SHOP.gallery.map(g =>
      `<figure><img src="${esc(g.img)}" alt="${esc(loc(g.cap))}" loading="lazy" width="750" height="1000"><figcaption>${esc(loc(g.cap))}</figcaption></figure>`).join("");
    strip.scrollLeft = x;
  };

  $$(".seg button").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    try { localStorage.setItem("rtb-lang", lang); } catch (e) { /* storage blocked */ }
    render();
  }));

  render();
}
