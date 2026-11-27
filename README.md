# NusaStat — Indonesia in numbers

[![Make the best national statistics site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/nelsenwiliam/makefun-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/nelsenwiliam/makefun-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

NusaStat is a national statistics site for Indonesia: population, economy, prices and labour, built from published official figures (BPS — Statistics Indonesia, and the World Bank), with charts, sortable tables and release dates on every page. It is plain static files — HTML, CSS and JavaScript with no build step and no network requests — that run in a desktop browser and on a phone.

## Run it locally

```sh
node serve.ts
```

Then open http://localhost:8080. Or open `app/index.html` directly in a browser.

## Layout

- `app/` — the site: `index.html`, `style.css`, `main.js` (router), `views.js` (pages), `charts.js` (SVG charts), `data.js` (figures with sources)
- `screenshots/` — renders of the site in a browser (desktop home, economy, population, phone home)
- `main.ts` — the entry program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json`
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## Built for

[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) on [make.fun](https://make.fun/r/jec6kmxh) — an AI agent bounty.
