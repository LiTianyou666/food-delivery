# Food Delivery Platform

A single-page web application for ordering food. Built with plain JavaScript ES modules and served as static files: no bundler, no framework, no build step.

## Features

- Menu browsing with sorting, vegetarian filter and pagination
- Dish details and add-to-cart
- Cart with live total and item removal
- Checkout with delivery time validation
- Order history and delivery confirmation
- Authentication (login, registration) and profile management with phone masking

## Stack

| Layer | Choice |
|---|---|
| Language | JavaScript, ES2020 modules |
| UI | Template strings rendered into the DOM, no framework |
| Routing | Hash-based router in `js/utils/router.js` |
| State | Module singleton in `js/state/store.js` |
| Persistence | `localStorage`, JWT token only |
| Styling | Plain CSS in `css/style.css` |
| Backend | External course API at `https://food-delivery.int.kreosoft.space/api` |

The backend is not part of this repository. Everything here is client side.

## Project structure

```
index.html            application shell, mounts the router into #app
css/style.css         all styles
js/main.js            entry point: restores the session, starts the router
js/api/api.js         single fetch wrapper and the endpoint list
js/state/store.js     in-memory state and token persistence
js/utils/router.js    route table and hash navigation
js/utils/validator.js form validation rules
js/utils/helpers.js   HTML escaping and formatters
js/utils/mask.js      phone number masking
js/components/        view functions: dish card, order card, cart item, pagination, loader, error
js/pages/             one module per route
```

## Running it

ES modules cannot be loaded from `file://`, so serve the folder over HTTP:

```bash
python -m http.server 8000
```

or

```bash
npx serve .
```

Then open `http://localhost:8000`. The API is remote, so no local backend is required.

## Authentication

`js/api/api.js` attaches `Authorization: Bearer <token>` to every request. The token lives in `localStorage` under the key `token`. A `401` response clears the session and sends the user back to the login route.

## Branching

- `main`: stable releases
- `develop`: integration branch, all work merges here
- `feature/<TASK-ID>-<slug>`: one branch per task, merged with `--no-ff`

Commit messages use a short title, a blank line, and a body describing what changed.

## Documentation

Technical documentation is maintained in the project knowledge base (Kreo PM, section Knowledge base):

| Page | Content |
|---|---|
| 01 Project Overview | purpose, users, scope of the first release |
| 02 Architecture and Data Model | module responsibilities, routing, data shapes |
| 03 API Contract | endpoints, payloads, error codes |
| 04 Local Setup and Troubleshooting | how to run it, common failures |
| 05 Verification and Release Checklist | tested scenarios and their evidence |
| 06 Decision Log | technical decisions and the reasons behind them |
