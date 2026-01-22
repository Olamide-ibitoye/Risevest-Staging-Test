# Risevest Playwright QA

This repository contains automated end-to-end tests for the Risevest Web App (staging) using **Playwright + JavaScript**.

## What is covered

- Login with valid credentials
- Login with invalid credentials (data-driven)
- View Wallet and verify balance is visible
- Toggle wallet balance (Show/Hide)
- View Plans
- Create a new investment plan and verify success

## 1) Prerequisites

- Node.js 18+ recommended

## 2) Setup

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Create an environment file:

- Copy `.env.example` to `.env`
- Update values if needed

## 3) Run tests

Run the full cross-browser suite (Chromium then Firefox) using stable settings:

```bash
npm run test:cross
```

Run only Chromium:

```bash
npm run test:chromium
```

Run only Firefox:

```bash
npm run test:firefox
```

Open the HTML report:

```bash
npm run test:report
```

Run in headed mode:

```bash
npm run test:headed
```

## Notes

- Tests use Page Object Model (POM) under `src/pages`.
- If a selector breaks due to UI changes, update `src/utils/selectors.js`.
- Cross-browser runs use `--workers=1` per browser to avoid session contention and intermittent UI modals.
