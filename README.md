# ridvan.dk

A cartoon playground for playing with math, in Danish and English: **https://ridvan.dk**

- **Fodr Gumle**: feed the monster foods that add up to exactly the right number
- **Frøhop**: choose the hop length that lands the frog on the fly
- **Pizzabageren**: cut and serve fractions of a pizza
- **Meteorregn**: solve the sum before the meteor lands

Plain HTML, CSS and JavaScript with no build step. No tracking, ads or accounts; stars are saved in the browser.

## Run it

Open `public/index.html` in a browser.

## Change it

| What | Where |
|---|---|
| All the words, Danish and English | `public/js/i18n.js` |
| Drawings and hats | `public/js/art.js` |
| The games and their difficulty levels | `public/js/games/` |
| Colours and animation | `public/css/style.css` |

## Deploy

`npm run deploy` publishes `public/` to Cloudflare Workers (needs the [`cf` CLI](https://developers.cloudflare.com/cf/)).

Fonts: Lilita One and Baloo 2, under the SIL Open Font License (see `public/fonts/`).
