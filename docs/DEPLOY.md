# Deploying the React app (Vercel)

The app in `app/` is self-contained: it needs nothing from the old `.html` site. Tools that are not rebuilt yet show as "Coming soon" instead of linking to old pages.

## Preview first, domain later

1. Push the repository to GitHub (the old site keeps deploying from the repository root as before).
2. In Vercel choose **Add New > Project**, import the same repository, and set **Root Directory** to `app`. Framework preset: Vite (detected). Build command `npm run build`, output `dist` (already in `app/vercel.json`). Deploy.
3. Open the preview address Vercel gives you and test on your phone. Nothing about your live domain changes.
4. When you are happy, in the new project open **Settings > Domains** and add your domain (move it from the old project first).

If a build fails because files outside `app/` are missing, nothing needs to be enabled: the app carries its own copies (`app/public`, `app/src/styles/sx.css`, `app/src/features/catalogue/vk.css`). After you edit an original in the old site, run `npm --prefix app run sync:legacy` to refresh them; the unit tests fail if they are out of date.

## What is live in this build

- Home and library, 15 model pages (ac-dc, breakers, cables, capacitors, earthing, fuses, holders, inductors, meters, relays, resistors, semiconductors, starters, substation, sync-motor), dark and light themes, rotating backgrounds, opening animations.
- 34 of 49 old pages are not rebuilt yet (see `MIGRATION_INVENTORY.md`). Do not point the main domain at this build if those pages must stay available.

## Run it locally

```
cd app
npm install
npm run dev      # development
npm run build && npm run preview   # production build
npm test         # unit tests
npm run test:e2e # browser tests (first run: npx playwright install chromium)
```
