# Royal Turkish Barber

Website of [Royal Turkish Barber](https://royalturkishbarber.pl), a barbershop in Kazimierz, Kraków.

One static page in Polish, English, Turkish, Ukrainian and Russian. Plain HTML and CSS, a small script, and no dependencies.

## Edit

| What | Where |
| --- | --- |
| Prices, hours, team, gallery | `src/shop.mjs` |
| Texts and languages | `src/strings.mjs` |
| Styles | `src/styles.css` |
| Page markup and structured data | `build.mjs` |
| Images served on the site | `img/` |
| Uncropped photos, never deployed | `img/original/` |
| Script that makes the served photos (needs Python and Pillow) | `tools/images.py` |

## Build

Needs Node 22.19 or newer.

```sh
npm test
npx serve dist
```

`npm test` writes the site to `dist/` and checks it. `npm run deploy` publishes `dist/` to Cloudflare Pages.

## License

The code is under the [MIT license](LICENSE). The photos, the name and the logo are not: all rights reserved. Map data © OpenStreetMap contributors.
