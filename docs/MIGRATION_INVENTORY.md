# Migration inventory (Phase 1)

Generated from base `80b5896` + patches 2-4. Every `.html` page in the repository root. Status columns are for the React migration. 15 of 49 pages are migrated (see status column).

| Page | Title | Library category | 3D | Local scripts | Vendor libs | Inline JS (chars) | Status |
|---|---|---|---|---|---|---|---|
| ac-dc.html | AC to DC Converters \| Simulate-X Electrical | Power Electronics | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, kit.js, acdc-data.js, acdc-models.js, cat-app.js | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| breakers.html | Circuit Breakers \| Simulate-X Electrical | Transmission & Switchgear | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, kit.js, tcchart.js, breakers-data.js, breakers-models | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| cables.html | Cables and Wires \| Simulate-X Electrical | Basic Electrical | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, kit.js, cables-data.js, cables-models.js, cat-app.js | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| capacitors.html | Capacitors \| Simulate-X Electrical | Basic Electrical | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, passives-common.js, capacitors-data.js, passives-mode | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| dc-generator.html | DC Generator 3D Cut-Section Explorer | Generator | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js | three.min.js | 33206 | not started |
| dc-motor-types.html | DC Motor Types Comparison & Educational Visualizer | Motors (AC / DC) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js | three.min.js, OrbitControls.js, gsap.min.js, katex.min.js | 31752 | not started |
| dc-motor.html | DC Motor Cut-Section Visualizer | Motors (AC / DC) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js | three.min.js, OrbitControls.js, gsap.min.js, katex.min.js | 29549 | not started |
| earthing.html | Earthing \| Simulate-X Electrical | Electrical Safety | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, earthing-data.js, earthing-models.js, cat-app.js | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| faq.html | FAQ: Electrical Questions Answered \| Simulate-X Electrical | (not in library) | no | vnode.js, mobile.js, sky.js, fx.js, vx.js, faq-data.js, interview-data.js, faq.js |  | 0 | not started |
| fuses.html | Fuses \| Simulate-X Electrical | Basic Electrical | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, kit.js, tcchart.js, fuses-data.js, fuses-models.js, c | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| hobby-electronics.html | Hobby Electronics Lab \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, hobby-data.js, hobby-models.js, hobby2-models.js, hobby3-models.js, | three.min.js, OrbitControls.js | 0 | not started |
| holders.html | Lamp Holders \| Simulate-X Electrical | Basic Electrical | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, holders-data.js, holders-models.js, cat-app.js | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| index.html | Simulate-X Electrical – The 3D Electrical Component Library | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, library.js, home.js, hero.js |  | 150 | not started |
| induction-motor.html | 3D Three-Phase Induction Motor Visualizer | Motors (AC / DC) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, induction-model.js, induction-app.js | three.min.js, OrbitControls.js | 0 | not started |
| inductors.html | Inductors \| Simulate-X Electrical | Basic Electrical | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, passives-common.js, inductors-data.js, passives-model | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| insulators.html | 3D Electrical Insulator Explorer | Transmission & Switchgear | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js | three.min.js, OrbitControls.js, lucide.min.js | 43171 | not started |
| isolators.html | HV Isolators in 3D \| Simulate-X Electrical | Transmission & Switchgear | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, isolators-data.js, isolators-models.js, isolators-app | three.min.js, OrbitControls.js | 0 | not started |
| meters.html | Meters and Instruments \| Simulate-X Electrical | Basic Electrical | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, kit.js, meters-data.js, meters-models.js, cat-app.js | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| ppe.html | Arc-Flash PPE in 3D \| Simulate-X Electrical | Electrical Safety | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, ppe-data.js, ppe-human.js, ppe-person.js, ppe-app.js | three.min.js, OrbitControls.js | 0 | not started |
| quiz.html | Quiz \| Simulate-X Electrical | (not in library) | no | vnode.js, mobile.js, sky.js, fx.js, vx.js, quiz-data.js, quiz.js | confetti.browser.js | 0 | not started |
| rectifier.html | Rectifier &amp; Filter Circuit Visualizer \| Simulate-X Electrical | Power Electronics | no | vnode.js, mobile.js, sky.js, fx.js, vx.js |  | 43375 | not started |
| relays.html | Relays & Contactors \| Simulate-X Electrical | Transmission & Switchgear | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, passives-common.js, relays-data.js, relays-models.js, | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| resistors.html | Resistors \| Simulate-X Electrical | Basic Electrical | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, passives-common.js, resistors-data.js, passives-model | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| safety-guide.html | Simulate-X Safety: Electrical Safety Guide Across Regions | Electrical Safety | no | vnode.js, sky.js, fx.js, vx.js | alpine.min.js | 15102 | not started |
| semiconductors.html | Diodes and Transistors \| Simulate-X Electrical | Basic Electrical | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, kit.js, semis-data.js, semis-models.js, cat-app.js | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| starters.html | Motor Starters \| Simulate-X Electrical | Transmission & Switchgear | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, kit.js, starters-data.js, starters-models.js, cat-app | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| substation.html | Switchyard Equipment \| Simulate-X Electrical | Transmission & Switchgear | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, kit.js, substation-data.js, substation-models.js, cat | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| supports.html | Line Supports in 3D \| Simulate-X Electrical | Transmission & Switchgear | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, supports-data.js, supports-models.js, supports-lattic | three.min.js, OrbitControls.js | 0 | not started |
| switch-centrifugal.html | Centrifugal Switch \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 10055 | not started |
| switch-dpdt.html | Double Pole Double Throw (DPDT) \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 11079 | not started |
| switch-dpst.html | Double Pole Single Throw (DPST) \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 8494 | not started |
| switch-float.html | Float Switch \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 8109 | not started |
| switch-flush.html | Surface & Flush Switch \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 8486 | not started |
| switch-intermediate.html | Intermediate Switch \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 6392 | not started |
| switch-knife.html | Knife Switch (SPST) \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 7501 | not started |
| switch-limit.html | Limit Switch \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 7928 | not started |
| switch-mcb.html | Miniature Circuit Breaker (MCB) \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 6920 | not started |
| switch-push.html | Push Button Switch \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 6229 | not started |
| switch-rotary.html | Rotary Switch \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 7568 | not started |
| switch-spdt.html | Single Pole Double Throw (SPDT) \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 7646 | not started |
| switch-spst.html | Single Pole Single Throw (SPST) \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 8026 | not started |
| switch-toggle.html | Toggle Switch (Tumbler) \| Electrical Switches \| Simulate-X Electrical | (not in library) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-engine.js, switches-nav.js | three.min.js, OrbitControls.js | 7193 | not started |
| switches.html | Electrical Switches \| Simulate-X Electrical | Basic Electrical | no | vnode.js, mobile.js, sky.js, fx.js, vx.js, switches-data.js, switches-hub.js |  | 0 | not started |
| symbols.html | Electrical & Electronics Symbols Reference Guide - Diploma Course | Basic Electrical | no | vnode.js, mobile.js, sky.js, fx.js, vx.js | lucide.min.js | 59228 | not started |
| sync-motor.html | Synchronous Motor \| Simulate-X Electrical | Motors (AC / DC) | yes | vnode.js, mobile.js, sky.js, fx.js, vx.js, vk-engine.js, kit.js, syncmotor-data.js, syncmotor-models.js, cat-a | three.min.js, OrbitControls.js | 0 | migrated: React UI, 3D by the old engine (phone e2e passed) |
| transformer-calculator.html | Single-Phase Transformer Calculator & 3D Simulator | Transformer | yes | vnode.js, share.js, mobile.js, sky.js, fx.js, vx.js | three.min.js, OrbitControls.js, katex.min.js | 19420 | not started |
| transformer-design.html | Transformer Design & Specification Calculator \| @diva_kar213 | Transformer | no | vnode.js, mobile.js, sky.js, fx.js, vx.js | katex.min.js | 12208 | not started |
| transformer-explorer.html | Transformer3D - Mobile Educational Explorer | Transformer | yes | vnode.js, share.js, mobile.js, sky.js, fx.js, vx.js | three.min.js, OrbitControls.js, katex.min.js | 29462 | not started |
| wire-directory.html | Electrical Wire Cross-Section & Current Rating Directory | Basic Electrical | no | vnode.js, mobile.js, sky.js, fx.js, vx.js | lucide.min.js, alpine.min.js | 18277 | not started |

## Assets and file types

| Extension | Files |
|---|---|
| .js | 84 |
| .html | 50 |
| .woff2 | 30 |
| .css | 10 |
| .md | 6 |
| .png | 5 |
| .json | 3 |
| .py | 3 |
| .patch | 1 |
| (none) | 1 |
| .mjs | 1 |

External 3D model files (glb/gltf/obj/fbx/stl): **0**. All 3D geometry is built in JavaScript from primitives.

## JavaScript by size (largest 15)

| File | KB | Touches Three.js |
|---|---|---|
| js/hobby3-models.js | 41 | yes |
| js/hobby2-models.js | 34 | yes |
| js/hobby2-data.js | 34 | no |
| js/interview-data.js | 29 | no |
| js/passives-models.js | 27 | yes |
| js/hobby3-data.js | 26 | no |
| js/ppe-person.js | 25 | yes |
| js/holders-models.js | 24 | yes |
| js/isolators-models.js | 23 | yes |
| js/supports-models.js | 22 | yes |
| js/vk-engine.js | 20 | yes |
| js/induction-model.js | 19 | yes |
| js/quiz-data.js | 19 | no |
| js/earthing-models.js | 19 | yes |
| js/hobby-data.js | 18 | no |

Total 73 files in `js/`, 32 reference Three.js, 980 KB.

Vendor libraries: OrbitControls.js, alpine.min.js, confetti.browser.js, fonts, gsap.min.js, katex, lucide.min.js, three.min.js
