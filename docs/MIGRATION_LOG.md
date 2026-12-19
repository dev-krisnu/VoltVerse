# Migration log

Newest first. Each entry: what changed, how it was checked, what is still open.

## Standalone build and deployment setup (2026-12-14)

- `app/` no longer reads from the old folders: the runtime files it needs are copied into `app/public` and `app/src` (`tools/sync-app-assets.mjs`; unit test fails when a copy is stale). Verified by serving only the built `dist` folder (home, breakers and sync-motor load, no errors, no network failures).
- Tools that are not migrated show as "Coming soon" (set `VITE_LEGACY_LINKS=1` to link old pages when served beside the old site). Bottom navigation reduced to Home and Library.
- `app/vercel.json` and `docs/DEPLOY.md` added. **Not done: an actual deployment.** It needs your Vercel account.

## Phase 5, group 1: the 15 model catalogue pages (2026-12-14)

Pages: ac-dc, breakers, cables, capacitors, earthing, fuses, holders, inductors, meters, relays, resistors, semiconductors, starters, substation, sync-motor.

- One data-driven React route per page (`app/src/features/catalogue/`), replacing `js/cat-app.js` and the 15 near-identical HTML files. Titles, sibling navigation and script lists are generated from the old pages (`tools/export-catalogue.mjs`).
- **3D decision:** the old Three.js engine (`vk-engine.js`) and every model builder and data file are kept unchanged and run as a controlled component (`controller.ts`): it loads them on demand, drives them, and exposes a small state snapshot to React. All per-frame work stays outside React. Reason: the engine and models work; rewriting them first would risk regressions, and the weak models are being replaced by real glTF models anyway. Not yet done: Draco/Meshopt, texture work, R3F for these scenes.
- The old HTML pages are untouched and still served, so every old URL keeps working.
- Themes, backgrounds and opening animations are shared with the old site (same scripts), so both look the same.
- **Checked:** typecheck, 10 unit tests, browser test per page on a 360 px phone viewport (page loads, canvas appears, loading overlay finishes, no script or network errors, tab switch changes the model, part selection works, no horizontal scroll); breakers also on desktop with fault modes and the action button; light and dark theme on breakers. Screenshots reviewed for breakers, capacitors and relays.
- **Not checked:** frame rate, other 14 pages on desktop, every control on every page (sliders, per-model calculators run through the old `afterRender` hooks, only loaded without errors), charts in light theme colours on every page, visual comparison pixel by pixel with the old pages.
- **Known differences:** icons in the overlay are redrawn (lucide) instead of Font Awesome; the old per-page header is replaced by the same structure in React; chart helper colours follow the theme but curve colours inside the data files do not.

## Phase 2: foundation (2026-12-14)

React 19, TypeScript strict, Vite, Tailwind, React Router with lazy routes, Zustand, Zod, Vitest, Playwright; shell, library home, error handling. See `app/README.md`.

## Phase 1: audit (2026-12-14)

`MIGRATION_INVENTORY.md`, `MIGRATION_PLAN.md`.
