# Guidelines for AI coding agents

Read `AI_CONTENT_RULES.md` (3D standards, copy rules, files you must not edit) and `docs/ARCHITECTURE.md` first. This file adds the workflow and the checks.

## Adding a topic

1. Choose the type. Viewer-style catalogue page: generate it with `tools/make_cat_page.py`; keep text and controls in `js/<topic>-data.js` and geometry in `js/<topic>-models.js`. Calculator or other custom page: copy the nearest existing page of the same family.
2. Register it: add a tool to a category in `js/library.js` (`title`, `href`, `tag`, `icon`, `desc`), add its tab to the bottom `.app-nav` of pages in that family, and for viewer modules add an entry to `content/modules/registry.js`.
3. Reference only local files. Run `npm run build`; it must pass.
4. Run the browser test on your page at all viewports: `node tests/responsive.mjs --pages <page>.html`. Fix every failure at the cause.
5. Write down what you did not verify (see below).

## Content

- State only facts you can source: equations, ratings, standards, dimensions. If unsure, leave it out or mark it for review; do not guess.
- Describe real equipment. Model from photos or datasheets, with functional anatomy and correct proportions.
- Plain technical English; no promotional wording (the validator rejects the listed phrases). Do not advertise features that do not exist.

## Layout

- Test 320, 390, 768, 1280 px. No horizontal scroll, no clipped controls.
- Do not scale the desktop layout down; restructure for phones.
- Flex children that must shrink need `min-width: 0`. Do not rely on `overflow-x: hidden` on `body` to hide overflow.

## Do not

- Create new page layouts, a second renderer, new global CSS overrides, or new dependencies.
- Edit shared engine, `css/vk.css`, `css/mobile.css` or other pages when adding one topic, unless fixing a defect you have reproduced, in a separate change.
- Add remote scripts, fonts or images.
- Use `MeshBasicMaterial` for physical parts.
- Claim something is tested when you did not run it. `npm run build` and `tests/responsive.mjs` check structure and layout, not engineering correctness.

## Before you finish

`npm run build`, the browser test for every page you touched, and a short note listing what was verified, what was not, and any open problems.

## Brand

The product is **Simulate-X Electrical**. In running text write "Simulate-X Electrical"; in the header and footer wordmark text write SIMULATE-X with the ELECTRICAL tag. Logo files are in `assets/brand/`. Never reintroduce the earlier names. Every page title ends with " | Simulate-X Electrical".
