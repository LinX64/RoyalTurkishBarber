import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { SHOP } from "../src/shop.mjs";
import { I18N, LANGS } from "../src/strings.mjs";

const read = path => readFileSync(`dist${path}`, "utf8");
const all = (html, pattern) => [...html.matchAll(pattern)].map(m => m[1]);

test("every language has the same keys", () => {
  const keys = Object.keys(I18N.en).sort();
  for (const { code } of LANGS) assert.deepEqual(Object.keys(I18N[code]).sort(), keys, code);
});

for (const lang of LANGS) {
  const html = read(`${lang.path}index.html`);

  test(`${lang.code}: head`, () => {
    assert.match(html, new RegExp(`<html lang="${lang.code}">`));
    assert.equal(all(html, /(<h1)/g).length, 1);
    assert.deepEqual(all(html, /rel="canonical" href="([^"]+)"/g), [SHOP.siteUrl + lang.path]);
    assert.equal(all(html, /rel="alternate" hreflang="([^"]+)"/g).length, LANGS.length + 1);
    assert.ok(I18N[lang.code]["meta.title"].length <= 65);
    assert.ok(I18N[lang.code]["meta.description"].length <= 160);
  });

  test(`${lang.code}: content is in the HTML`, () => {
    for (const s of [...SHOP.services, ...SHOP.junior]) assert.ok(html.includes(`>${s.price} zł<`));
    assert.doesNotMatch(html, /undefined|\{n\}|\{name\}|NaN/);
  });

  test(`${lang.code}: local files and anchors exist`, () => {
    const urls = all(html, /(?:src|href)="(\/[^"?]*)/g);
    const sets = all(html, /srcset="([^"]+)"/g).flatMap(s => s.split(", ").map(x => x.split(/[ ?]/)[0]));
    for (const url of [...urls, ...sets]) assert.ok(existsSync(`dist${url.endsWith("/") ? `${url}index.html` : url}`), url);
    for (const id of all(html, /href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`), id);
  });

  test(`${lang.code}: structured data parses`, () => {
    const data = JSON.parse(all(html, /ld\+json">(.*?)<\/script>/g)[0]);
    assert.equal(data["@graph"][0].openingHoursSpecification.length, 7);
    assert.equal(data["@graph"][0].makesOffer.length, SHOP.services.length);
  });
}

test("sitemap lists every page", () => {
  assert.deepEqual(all(read("/sitemap.xml"), /<loc>([^<]+)/g), LANGS.map(l => SHOP.siteUrl + l.path));
});
