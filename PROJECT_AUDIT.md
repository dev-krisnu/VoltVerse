# Project audit

Base revision: `b6fae9d` (main). Audit date: 2026-12-13. Scope of this pass: static checks over all 49 pages and 75 scripts, and automated layout/runtime checks in headless Chromium. Everything below says what was actually checked.

## Fixed in this pass

| # | Severity | Problem | Cause | Fix | Verified |
|---|----------|---------|-------|-----|----------|
| 1 | High (mobile) | `transformer-explorer.html` scrolled sideways on phones (page 402 px in a 390 px viewport) | The info/music buttons that `js/vx.js` injects into the header made the header wider than the viewport | Header title group may shrink; cutaway label hidden below 480 px (`css/glass.css`) | 320, 360, 390, 768 px; test fails again when the rule is removed |
| 2 | Medium (mobile) | `dc-motor-types.html` overflowed at 320 px (337 px) and `hobby-electronics.html` at 320 px (400 px) | Non-wrapping `h1` inside headers that receive the injected tools | Headers with injected tools let the `h1` wrap (`css/glass.css`) | 320 and 390 px |
| 3 | Low (mobile) | `ppe.html` overflowed at 320 px (340 px) | Slider in `.vk-slide` could not shrink (flex child without `min-width: 0`) | `css/vk.css` | 320 and 768 px |
| 4 | Process | The build checked 6 registry modules and syntax-checked 4 of 73 scripts | Validation covered only the registry | `tools/validate-site.js` checks every page and script; `tests/responsive.mjs` runs in a browser | Negative test: a broken script path is reported |
| 5 | Process | No CI, no `.gitignore` | Missing | `.github/workflows/ci.yml`, `.gitignore` | CI workflow not yet run on GitHub |
| 6 | Docs | README said "no build step" and described only part of the site | Out of date | README updated; guidelines and architecture/testing docs added | n/a |

## Checked and found sound

- No missing local files referenced from HTML; no duplicate element ids within a page; no banned promotional phrases in HTML; all 31 library routes exist.
- No console errors, script errors or HTTP 4xx/5xx during the crawl on the pages that finished loading (see limits).
- The 14 `switch-*.html` pages looked overflowing at 390 px in a first crawl. This was a false positive: an off-screen drawer menu (`position: fixed`, translated). The test ignores fixed-position subtrees.
- No horizontal overflow at 768 px and 1280 px on any of the 49 pages. 320 px: all pages after the fixes above. 390 px: all pages (crawled before fix 1; only the explorer failed).

## Open issues

| Severity | Issue | Notes |
|----------|-------|-------|
| Unknown | `ac-dc.html`, `isolators.html`, `starters.html` took about 9-10 s to finish loading on desktop and timed out at 60 s at 390 px | Measured with software WebGL on one CPU core. Could be heavy procedural model construction or only the sandbox. Needs measurement on a real device (Chrome performance panel). |
| Unknown | 1920 px and 2560 px viewports not crawled | Supported by the test script; not run in this pass. |
| Unknown | `MeshBasicMaterial` appears in about 30 places across model files (for example `js/hobby3-models.js`, `js/breakers-models.js`) | `AI_CONTENT_RULES.md` forbids it for physical parts. Each use needs a look; many may be glow or label effects. Not reviewed. |
| Medium | The module registry (`content/modules/registry.js`) lists 6 modules, while the site has about 49 pages | `js/library.js` is the real catalogue. The two sources should be merged into one schema. Not done. |
| Medium | Remote CDN resources | `validate-site.js` warns on any remote script or stylesheet; it reported none. |
| Unknown | 3D model accuracy and educational content | Not audited. No model was compared against real equipment, and no equation, rating or explanation was verified against a reference. Automated tests cannot do this. Review model by model with a subject expert. |
| Unknown | Accessibility | Not audited (contrast, keyboard use of 3D controls, screen-reader labels). |
| Unknown | Touch interaction | Tests load pages but do not drag, pinch or press controls. No end-to-end journeys (open topic, load model, take a quiz) are automated yet. |

## Second pass (base `80b5896`)

| Severity | Problem | Fix | Verified |
|----------|---------|-----|----------|
| High (phones) | Every page stacked animated layers: three large blurred colour blobs, a full-screen animated star canvas, and blurred glass panels on top of both. Blur over a layer that changes every frame is recomposited every frame. Suspected main cause of stutter on touch devices | On touch screens and below 768 px: blobs hidden, backdrop blur removed, panels made near-opaque with small shadows, sky drawn once (`css/glass.css`, `js/sky.js`) | Rendered and compared by eye. **Frame rate was not measured**: the sandbox has no GPU, so the improvement on a real phone is expected, not proven |
| Medium (phones) | 3D label positions recomputed every frame (bounding box per label) | On touch screens labels update every third frame (`js/vk-engine.js`) | Not measured |
| Medium (phones) | Two header buttons (music, info) covered page titles and controls | One menu button on screens up to 560 px wide that opens the two (`js/vx.js`, `css/glass.css`) | Screenshots at 390 px |
| Medium (phones) | Equation text hidden for screen readers escaped its scroll box and widened `dc-motor-types.html` at 320 px; found only after the browser test began emulating touch | `.katex{position:relative}` (`css/mobile.css`) | 320 px |
| Medium | Earlier tests ran without touch emulation, so rules that apply to touch screens were never exercised | `tests/responsive.mjs` now emulates touch and 2x pixel ratio up to 1024 px wide | Run on all 49 pages at 320 and 390 px |
| High (visual) | PIR sensor was a plain white sphere on a flat board | Rebuilt (`js/hobby2-models.js`) | Screenshots, not checked against a datasheet |

## Third pass (from real-phone screenshots)

| Severity | Problem | Fix | Verified |
|----------|---------|-----|----------|
| High | 27 icons used by pages and data files were missing from the cut-down icon font, so they rendered as blank squares (Fuses, Cables, Meters, Circuit Breakers, FAQ button, most new hobby parts) | Full Font Awesome 6.5.2 solid font (156 KB) and CSS for the 27 icons (`css/fa/`) | `tools/validate-site.js` now fails when a used icon is undefined |
| High | `rectifier.html` title broke letter by letter at phone width; partly caused by an earlier rule of mine (`overflow-wrap:anywhere`) | Removed that rule; title rows wrap; badges stay on one line | 320 and 360 px, screenshots |
| Medium | Tab rows squeezed their labels (`switch-mcb.html`) | Tab rows scroll sideways with no-wrap labels | 360 px |
| Medium | Sticky headers and the bottom bar showed page content through them | Opaque on touch screens | Screenshot |
| Process | Tests could not see squeezed text or blank icons | `tests/responsive.mjs` checks both and adds a 360 px viewport | All 49 pages pass at 360 px |

Known remaining: circuit and wiring diagrams (for example the rectifier schematic) are scaled to fit and become too small to read on phones. They need horizontal pan/zoom or a phone-specific layout. Not done.

## Fourth pass: themes, backgrounds, opening animations

- Added dark and light themes with a header toggle (default dark), 14 rotating night-scene backgrounds and 6 shuffled opening animations from the supplied files. All were made self-contained (no CDN), audio removed, pixel ratio capped.
- Light theme is generated from the existing classes and CSS (`tools/build_sx_light_css.py`): measured with the new contrast tool, 14 low-contrast items remain across all 49 pages in light mode. Known: white text on amber buttons in `wire-directory.html` (3.2:1, also in dark), small counters in `faq.html`, one dim label in `isolators.html`, `rectifier.html` slider labels, `earthing.html` one line using an inline colour.
- Found and fixed: a selector bug in my first generator version leaked light rules into dark mode.
- Not measured: frame rate of animated backgrounds. Phones default to still images for this reason. The opening animation plays inside an iframe above the page.
- The three logo files differ: the supplied wordmark with swoosh (loader curtain no longer uses it) and the crystal X from the animations, now the header mark and favicon.
- The two "landing view" files contained a full fictional landing page (simulator claims); only their opening sequences were used, with the status lines reworded so they do not mention features that do not exist.
