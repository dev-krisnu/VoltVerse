# Testing

Run `npm install` once, then:

| Command | What it does | Time |
|---------|--------------|------|
| `npm run build` | Registry validation, whole-site validation, syntax check | seconds |
| `npm run test:smoke` | Browser test of 8 representative pages at 390 px and 1280 px | a few minutes |
| `npm run test:responsive` | Every page at 320, 390, 768, 1280, 1920 and 2560 px | long; use `--pages` and `--viewports` to narrow |

Example: `node tests/responsive.mjs --viewports mobile-s --pages ppe.html,faq.html`

Viewport names: `mobile-s` 320x640, `mobile` 390x844, `tablet` 768x1024, `laptop` 1280x720, `desktop` 1920x1080, `desktop-xl` 2560x1440.

Browser tests emulate a touch device (touch input, 2x pixel ratio) for viewports up to 1024 px wide, so touch-only CSS is exercised.

## What the checks prove

- `validate-site.js`: every script compiles; every local `src`/`href` exists; no duplicate ids per page; library routes exist; no banned promotional phrases; no remote code (warning).
- `responsive.mjs`: page finishes loading; no uncaught script error, `console.error` or HTTP 4xx/5xx; no horizontal scroll; nothing extends past the right edge outside a scroll container or fixed layer.

## What they do not prove

They do not show that a 3D model resembles real equipment, that a statement or equation is correct, that touch controls work, or that performance is acceptable on a phone. Headless Chromium here uses software WebGL, so load times are pessimistic and say nothing about GPU behaviour.

## Results at base `b6fae9d` plus this patch (2026-12-13)

- `npm run build`: pass.
- 320 px: all 49 pages pass after fixes. 390 px: all pages crawled; only `transformer-explorer.html` failed (fixed). 768 px and 1280 px: all 49 pages pass.
- Not run: 1920 px, 2560 px, full CI run on GitHub, touch or end-to-end journeys.
- Environment note: three heavy pages did not finish loading within 60 s at 390 px on a single-core software-rendered sandbox (see `PROJECT_AUDIT.md`).

## Contrast (both themes)

`node tests/contrast.mjs --theme light|dark [--pages a.html,b.html] [--viewport 390x844] [--show 5]` measures every visible text element against its effective background (WCAG 4.5:1, 3:1 for large text). Text over images, canvases and text with a gradient fill cannot be measured and is reported as "unmeasured", not as a pass.

Result on 2026-12-14 at 390 px wide, all 49 pages: light 14 low-contrast of about 3,350 measured; dark 16 of about 3,400 (before the dim-grey fix; not re-run after it). The remaining ones are listed by the tool.
