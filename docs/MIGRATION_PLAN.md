# Migration plan: vanilla JS to React + TypeScript + Vite + React Three Fiber

Status: **Phases 1 and 2 done; Phase 5 started: 15 of 49 pages migrated (the model catalogue pages). See `MIGRATION_LOG.md`.** The foundation lives in `app/` (see `app/README.md`): Vite, React 19, TypeScript strict, Tailwind, React Router with lazy routes, Zustand, Zod, Vitest and Playwright set up; header, bottom navigation, error handling and the library home page rebuilt from the real library data. React Three Fiber and Drei are installed but no 3D is migrated yet. The audit data is in `MIGRATION_INVENTORY.md` (generated; regenerate before each phase). Nothing in the current site is deleted until its replacement is verified.

## What the audit found

- 49 pages, 41 of them with 3D. 84 scripts in `js/`; Three.js (vendored `three.min.js`) is used through one shared engine (`vk-engine.js`) plus per-topic `*-models.js` files.
- **There are no external 3D model files** (no glb, gltf, obj, fbx or stl). Every model is built in JavaScript from primitive shapes. So there are no existing GLTF assets to preserve; "preserve the models" means preserving their behaviour while replacing the weak geometry.
- About 30 pages share the same catalogue template (`cat-app.js` plus a `*-data.js` and `*-models.js` per topic). These become one React route driven by data. About 10 pages are bespoke (transformer explorer and calculator, DC motor types, DC generator, rectifier, quiz, FAQ, hobby lab).
- Brand: the app is now Simulate-X Electrical (see "Brand").

## Approach: replace gradually, keep the site working

1. **Foundation.** Vite + React + TypeScript (strict) + Tailwind + React Router in a new folder beside the current site. Lazy route per page. Brand, tokens and layouts first. Exit: builds, one placeholder-free route renders on phone and desktop.
2. **Shell.** Header, bottom navigation, loader, info and music tools, library home. Exit: matches current behaviour at 320, 360, 390, 768, 1280 px.
3. **Viewer.** One `<ModelViewer>` component built on React Three Fiber and Drei with loading, error and fallback states, render-on-demand, resolution cap on phones, resource disposal and a label layer that does not re-render React per frame. Existing procedural models are wrapped, not rewritten, until their replacement exists.
4. **Catalogue template.** One data-driven page replaces the ~30 catalogue pages. Content moves into typed data validated with Zod. Exit: every old URL still works (redirect or same path).
5. **Bespoke pages.** One at a time, each with its tests and a before/after comparison.
6. **New models.** Runs alongside phases 4 and 5 (see pipeline).
7. **Cut over.** Only after every page in the inventory is marked migrated and tested. The old site stays in git history.

Backend readiness: data access goes through typed repositories (`services/`), local JSON implementations now, an API implementation later. No endpoints are invented.

## 3D model pipeline

For each model:
1. **Reference sheet** (`docs/references/<model>.md`): datasheet or standard dimensions, links to photos and drawings, the parts to show. Reference photos are studied, not copied or redistributed.
2. **Source** in this order: (a) built from the reference as clean glTF, (b) an open-licensed model, modified, (c) none, never a placeholder.
3. **Optimise:** glb with Draco or Meshopt and compressed textures (tooling: gltf-transform).
4. **Review sheet:** screenshots from five angles at phone and desktop size, compared against the reference photos.
5. **Register:** model config validated by schema; file existence and size checked in CI.

Licensing policy (needs your and your partner's decision):
- Accept: CC0, public domain, MIT, CC-BY (with a credits page).
- Ask first: CC-BY-SA (the KiCad 3D library is CC-BY-SA 4.0; its exception covers designs that use the parts, but redistributing the models on a website would carry the share-alike condition).
- Reject: non-commercial, "no derivatives", unclear terms, and sites that forbid redistribution. Check each model's terms before use and record them in `CREDITS.md`.

What I can reach from my environment: GitHub and the npm and PyPI registries. I cannot reach Sketchfab, GrabCAD, Poly Pizza or similar sites. If you want a model from one of them, download it and upload the file (with its licence page) and I will use it.

## Brand

Name: **Simulate-X Electrical** (company: Simulate-X). I read "electical or something" as Electrical; tell me if the product line should be named differently. Logo assets are in `assets/brand/` (wordmark, X mark, favicons) cut from the supplied image; a vector version of the logo would be sharper at large sizes.

## Risks

- Re-creating 41 interactive 3D pages is the bulk of the work; none of it is quick.
- Visual quality of procedural models is the main reason pages look poor; migration alone does not fix it. The pipeline above is what does.
- I can verify layout, errors and loading in a headless browser, but not GPU frame rate or whether a model looks right to an electrical engineer. Those need you on a real phone and a subject review.

## Decisions needed

1. Confirm the name "Simulate-X Electrical".
2. Licensing policy above (is CC-BY-SA acceptable, yes or no).
3. Keep the `.html` URLs (for example `breakers.html`) or move to clean paths with redirects. Default if you don't say: clean paths with redirects.
