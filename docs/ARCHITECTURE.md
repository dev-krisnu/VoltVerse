# Architecture

Static multi-page site. No bundler. Deployed on Vercel (`vercel.json`); `npm run build` only validates.

## Layers

| Layer | Files | Owns |
|-------|-------|------|
| Pages | `*.html` (49) | Markup per tool; includes shared CSS/JS |
| Library | `js/library.js` | Home-page categories and tools (`href`, title, description). The catalogue of record |
| Module registry | `content/modules/registry.js` | Camera defaults, assets and summaries for 6 modules. Partial; validated by `tools/validate-content.js` |
| 3D engine | `js/vk-engine.js`, `js/cat-app.js`, `vendor/three.min.js`, `vendor/OrbitControls.js` | WebGL lifecycle, picking, labels, error state. Catalogue pages share it |
| Per-topic content | `js/<topic>-data.js`, `js/<topic>-models.js` | Text and controls in `-data`; procedural geometry in `-models` |
| Shared UI | `css/vk.css`, `css/mobile.css`, `css/glass.css`, `css/vnode.css`, `css/fx.css`, `css/app.css`, `css/tailwind.css` (prebuilt), `js/vx.js` (info/music tools), `js/vnode.js` (loader) | Layout, theme, header tools |
| Tooling | `tools/validate-*.js`, `tests/responsive.mjs`, `.github/workflows/ci.yml` | Checks |

## Conventions

- Self-hosted assets only (`vendor/`, `css/fa/`). No CDN.
- Tailwind CSS is prebuilt: rebuild after adding classes (command in `README.md`).
- Headers that contain the injected tools (`#vx-tools`) must let their title group shrink (`css/glass.css`); do not give headers `nowrap` titles.
- A flex child that should shrink needs `min-width: 0`.

## Known gaps

Registry and library overlap and should become one schema; model accuracy and content are not machine-checkable (see `PROJECT_AUDIT.md`).
