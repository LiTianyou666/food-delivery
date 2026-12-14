# Food Delivery

A small web app for ordering food, written in plain JavaScript.

## What it does

- browse the menu, sort by name or price, filter vegetarian, page through it
- open a dish
- basket: add one, remove one, total updates
- checkout: address and delivery time, then the order is created
- orders: list, detail, confirm delivery
- login, register, profile, phone mask on the input

The payment screen is a mock.

## Running it

```
python -m http.server 8000
```

Open `http://localhost:8000`.

Tests: `npm test`. Node 18 or newer, nothing to install.

## Layout

```
index.html
css/style.css
js/main.js          entry point
js/api/api.js       every fetch call
js/state/store.js   token and filter
js/utils/           router, validators, helpers, phone mask
js/components/      functions that return HTML
js/pages/           one file per route
```

## Branches

`main`, `develop`, `feature/<task>-<slug>`. Work merges into `develop` with `--no-ff`.

## Docs

The knowledge base in Kreo PM covers the rest: overview, architecture, API, setup, testing, decisions.
