# ridvan.dk

A cartoon playground for playing with math, in Danish and English: **https://ridvan.dk**

- **Fodr Gumle**: feed the monster foods that add up to exactly the right number
- **Frøhop**: choose the hop length that lands the frog on the fly
- **Pizzabageren**: cut and serve fractions of a pizza
- **Meteorregn**: solve the problem before the meteor lands
- **Kukuret**: set the hands of the cuckoo clock
- **Købmanden**: pay and give change in kroner
- **Kaninhaven**: draw gardens with the right area and fence
- **Duel for to**: two players, one screen, a tug-of-war
- **Boss-slottet**: three bosses, all four kinds of problems

Missed problems come back more often until they are solved. The page for grown-ups (`#grown`) shows what has been practiced.

Plain HTML, CSS and JavaScript with no build step. No ads or accounts; progress is saved in the browser. Page loads are counted as a daily total with Scalable Analytics (`public/js/count.js`), without cookies. It sends nothing about the games or the player. Works offline once it has been opened.

## Run it

Open `public/index.html` in a browser.

## Test it

`npm test` checks the links, the offline list and the generated pages, and opens every game at every level in Chrome or Firefox. Set `BROWSER` to choose another browser.

## Change it

| What | Where |
|---|---|
| All the words, Danish and English | `public/js/i18n.js` |
| Drawings and hats | `public/js/art.js`, `public/js/art2.js` |
| Meteor, duel and boss problems, and the practice memory | `public/js/problems.js` |
| The games and their difficulty levels | `public/js/games/` |
| Colours and animation | `public/css/style.css` |

## Pages for search engines and AI assistants

The games need JavaScript, so each one also has a plain page with a description (`/spil/` in Danish, `/en/` in English). Their text lives in `scripts/pages.mjs`. After changing it, or a drawing on the front page, run `npm run pages`. That also writes `404.html`, `sitemap.xml`, `robots.txt` and `llms.txt`.

## Deploy

A push to `main` runs the tests and then publishes the site, once the `CLOUDFLARE_API_TOKEN` secret is set in GitHub. By hand, run `npm ci --ignore-scripts` once, and then `npm run deploy` publishes `public/` to Cloudflare Workers with the [`cf` CLI](https://developers.cloudflare.com/cf/). `package-lock.json` pins everything the CLI needs, and `cloudflare.config.ts` turns on the 404 page.

New files must also be added to the list in `public/sw.js`, or they won't work offline.

Fonts: Lilita One and Baloo 2, under the SIL Open Font License (see `public/fonts/`).
