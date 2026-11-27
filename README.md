# Hearth & Ledger — Household Budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/lluo38403-cyber/best-household-budget-site-20261127/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/lluo38403-cyber/best-household-budget-site-20261127/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A plain, honest household budget book that runs entirely in the browser. See the bounty at https://make.fun/bounty/best-household-budget-site-20261126-1457.

## What it is

Hearth & Ledger is the November 2026 budget book of the Rivera family — two paychecks, two kids, one old car, and a Thanksgiving feast to plan for. It shows:

- **Dashboard** — money in, money out, what is left, a donut of spending by category, the envelopes closest to empty, and the latest entries.
- **Transactions** — every dollar in and out, filterable by category and type, with a form to add new ones. Deleting works too.
- **Budget** — one envelope per category, spent against plan, with the monthly amount editable on the spot.
- **Goals** — four savings pots (emergency cushion, road trip, a bike, Christmas) with progress and a form to add savings.
- **Reports** — six months of income vs spending, the biggest categories, and what the month is teaching the family.

## How it works

- Static files under `app/` — no build step, no network request, nothing fetched from another origin. Open `app/index.html` in a browser, or run `node serve.ts` and visit http://localhost:8080.
- Data lives in the browser's `localStorage`, so the numbers survive a reload and never leave the device. Add `?fresh=1` to the URL to start from the family's seed book again.
- Charts are hand-drawn SVG (see `app/charts.js`); the pages are hash routes rendered by `app/views.js` and wired by `app/main.js`.

## Handing it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
