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

## Themes, backgrounds and opening animations

- Two themes, `dark` (default) and `light`, set on `<html data-theme>` by `js/sx-theme.js` before first paint. The same script keeps the `dark` class in step for pages that use Tailwind `dark:` variants. Never write your own theme switch in a page.
- Write colours with the existing Tailwind classes (`text-white`, `bg-slate-900`, `text-cyan-400` ...). `css/sx-light.css` is generated from them (`python3 tools/build_sx_light_css.py`); do not edit it by hand, and re-run the generator after adding page CSS or new colour classes. Avoid inline `style="color:#..."` and colours made in JavaScript; if unavoidable, use a hex value the generator can see (it scans pages and `js/*.js`).
- 3D viewers stay dark in both themes. A wrapper that holds a canvas is marked `data-sx-stage` automatically; put overlay labels inside it.
- Check with `node tests/contrast.mjs --theme light` and `--theme dark` (WCAG 4.5:1, 3:1 for large text). The tool cannot measure text over images or canvases.
- Backgrounds and intros: drop the original HTML in `design-source/backgrounds` or `design-source/intros`, add an entry to `tools/build_sx_assets.py`, run `npm run build:assets`. The pipeline makes the page self-contained (no CDN), removes audio, caps pixel ratio and adds pause control. Never link a design file directly.
- Backgrounds rotate every 50 to 80 s without repeating until all have been shown; opening animations never repeat until all six have played. Phones, reduced-motion users and low-memory devices get still posters by default (user can switch in the header menu).
