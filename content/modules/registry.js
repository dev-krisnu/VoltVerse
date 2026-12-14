/*
 * Simulate-X Electrical module manifest. This is the authoring boundary for new modules:
 * page-specific data may grow, but routing, responsive layout and WebGL setup do not.
 */
(function () {
  'use strict';
  window.SimulateXModules = [
    { id: 'transformer', title: 'Transformer construction', route: 'transformer-explorer.html', kind: 'viewer', assets: [], camera: { position: [5, 3, 7], target: [0, 1, 0], minDistance: 1, maxDistance: 40 }, summary: 'Inspect the magnetic circuit, windings, insulation and terminals.' },
    { id: 'induction-motor', title: 'Three-phase induction motor', route: 'induction-motor.html', kind: 'viewer', assets: [], camera: { position: [5, 3, 7], target: [0, 1, 0], minDistance: 1, maxDistance: 40 }, summary: 'Compare squirrel-cage and wound-rotor construction.' },
    { id: 'dc-motor', title: 'DC motor construction', route: 'dc-motor.html', kind: 'viewer', assets: [], camera: { position: [5, 3, 7], target: [0, 1, 0], minDistance: 1, maxDistance: 40 }, summary: 'Study the armature, commutator, brushes and field system.' },
    { id: 'dc-generator', title: 'DC generator construction', route: 'dc-generator.html', kind: 'viewer', assets: [], camera: { position: [5, 3, 7], target: [0, 1, 0], minDistance: 1, maxDistance: 40 }, summary: 'Inspect the energy-conversion path from shaft to terminals.' },
    { id: 'synchronous-motor', title: 'Synchronous motor', route: 'sync-motor.html', kind: 'catalogue', assets: [], camera: { position: [5, 3, 7], target: [0, 1, 0], minDistance: 1, maxDistance: 40 }, summary: 'Examine excitation, damper bars and synchronism.' },
    { id: 'circuit-breakers', title: 'Circuit breakers', route: 'breakers.html', kind: 'catalogue', assets: [], camera: { position: [5, 3, 7], target: [0, 1, 0], minDistance: 1, maxDistance: 40 }, summary: 'Compare protective devices and their trip mechanisms.' }
  ];
}());
