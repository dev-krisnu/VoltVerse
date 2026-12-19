# Simulate-X Electrical: React app (migration in progress)

Runs beside the existing static site. Pages not yet rebuilt here are still served as the old `.html` files, and the library links to them. Nothing is deleted.

## Run locally

```
cd app
npm install
npm run dev          # http://localhost:5173
npm test             # unit and render tests (Vitest)
npm run build        # typecheck + production build
npm run test:e2e     # browser tests at phone and desktop sizes (Playwright; first run: npx playwright install chromium)
```

In `npm run dev` the links to old pages (for example `/breakers.html`) only work when the old site is served from the same origin, as it is when deployed.

## Structure

```
src/app/            App, router (lazy routes), routes.ts (which old pages are migrated)
src/components/     common/ (ErrorBoundary, ToolAnchor), layout/ (Header, BottomNav, AppLayout)
src/features/       feature folders; library/ holds the schema and the accordion
src/pages/          route components
src/services/local/ data access (swap for an API implementation later)
src/stores/         Zustand stores (UI state only)
src/config/brand.ts the product name and logo paths; never hard-code them elsewhere
src/data/           library.json, generated from ../js/library.js by `npm run export:library`
```

## Migrating a page

1. Build the route under `src/pages/` or `src/features/<name>/` and add a lazy route in `src/app/router.tsx`.
2. Add `'old-file.html': '/new-path'` to `MIGRATED` in `src/app/routes.ts`.
3. Add tests. Compare with the old page at 320, 360, 390, 768 and 1280 px.
4. Mark the page "migrated" in `docs/MIGRATION_INVENTORY.md` only after it is tested.

## Model pages

`src/features/catalogue/` renders the 15 catalogue model pages from `src/data/catalogue.json`. The 3D engine and the model files of the old site are loaded on demand from `/js` and `/vendor` (served by the `legacyAssets` plugin in `vite.config.ts` in dev and preview, copied into `dist` on build). Regenerate the page list with `npm run export:catalogue`.

## Not wired into deployment yet

The Vercel project still builds and serves the old site from the repository root. The app is not deployed until a build step and routing are added and tested (next phase).
