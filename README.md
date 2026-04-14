# App Risk Spectrum Dashboard

A clean React + Vite frontend for reviewing AI tools, Web3 apps, wallets, browser extensions, and other online platforms through a simple visual risk framework.

## What it does

- Stores app reviews in the browser with `localStorage`
- Shows an overall risk score on a red-to-green spectrum
- Breaks down scoring across 5 dimensions:
  - Ownership known
  - Privacy clarity
  - Data sharing safety
  - Wallet / permissions safety
  - Reputation / intent
- Includes sample reviews to help you get started
- Lets you add your own reviews through the UI

## Local development

```bash
npm install
npm run dev
```

## Build for production

```bash
npm install
npm run build
```

## Deploy on Render

Create a new **Static Site** on Render and connect the repo.

Use these settings:

- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`

## Suggested next upgrades

- Add a backend database (Supabase / Firebase / Render Postgres)
- Add a source-links section for policy and news references
- Add a tagging system for AI / Web3 / extensions / wallets / SaaS
- Add export to CSV / PDF
- Add multi-user auth if you want to turn it into a team review tool
