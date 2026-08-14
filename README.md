# Hotel Booking Automation — Playwright + TypeScript

E2E and API test suite against [Shady Meadows B&amp;B](https://automationintesting.online) (Restful-Booker Platform). Built as a portfolio SDET project: Page Object Model, tagged suites, HTML + Allure + JUnit reports, Jenkins pipeline.

Public demo credentials for the admin panel: `admin` / `password`. The site resets its data about every 10 minutes, which is why stay dates are generated per test instead of hardcoded.

## What it covers

| Type | Where | Examples |
| --- | --- | --- |
| Smoke | `tests/smoke` | home page, rooms listed, admin login reachable |
| E2E | `tests/e2e` | guest books a room, contact form |
| Regression | `tests/regression` | availability, admin login/logout, create room |
| Negative | `tests/negative` | empty booking form, short name/phone, bad contact payload |
| API | `tests/api` | auth, rooms, booking CRUD-ish, messages, data-driven guests |
| Accessibility | `tests/a11y` | axe scan + labelled login fields |

## Setup

Node 20+.

```bash
cp .env.example .env
npm install
npx playwright install --with-deps chromium
```

Firefox / WebKit are wired in `playwright.config.ts` if you need them:

```bash
npx playwright install firefox webkit
```

## Running tests

```bash
npm test                 # chromium, full suite
npm run test:smoke
npm run test:e2e
npm run test:api
npm run test:headed      # watch it click around
npm run test:ui          # Playwright UI mode
npm run test:cross-browser
```

HTML report after a run:

```bash
npm run report
```

Allure (needs the Allure CLI once: `npm i -D allure-commandline`):

```bash
npm run allure:generate
npm run allure:open
```

## Layout

```
src/pages        page objects
src/api          thin wrappers over /api/*
src/fixtures     Playwright fixtures (pages + api client)
src/testdata     JSON for admin users and guest rows
src/utils        dates, guest builders, logger
tests/           specs split by suite
Jenkinsfile      CI
docs/            PDF project guide
```

## Jenkins

See `Jenkinsfile` and `jenkins/README.md`. The pipeline publishes the Playwright HTML report and JUnit XML. Default agent is the official Playwright Docker image.

## Docs

`docs/SDET-Project-Guide.pdf` — architecture, coverage matrix, how to run, Jenkins, reporting.

Regenerate it with:

```bash
npm run docs:pdf
```
