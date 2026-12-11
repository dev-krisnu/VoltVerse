#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const registryPath = path.join(root, 'content', 'modules', 'registry.js');
let source = fs.readFileSync(registryPath, 'utf8');
const entries = [];
const rx = /\{ id: '([^']+)', title: '([^']+)', route: '([^']+)', kind: '([^']+)', assets: \[([^\]]*)\], camera: \{ position: \[([^\]]+)\], target: \[([^\]]+)\], minDistance: ([\d.]+), maxDistance: ([\d.]+) \}, summary: '([^']+)' \}/g;
let match;
while ((match = rx.exec(source))) entries.push(match.slice(1));
const errors = [];
if (!entries.length) errors.push('Registry contains no parseable modules.');
const ids = new Set();
entries.forEach(([id, title, route, kind, assets, position, target, min, max, summary]) => {
  if (!/^[a-z0-9-]+$/.test(id) || ids.has(id)) errors.push(`Invalid or duplicate id: ${id}`); ids.add(id);
  if (!['viewer', 'catalogue'].includes(kind)) errors.push(`${id}: kind must be viewer or catalogue`);
  if (title.length > 56 || summary.length > 150) errors.push(`${id}: copy exceeds title/summary limits`);
  if (!fs.existsSync(path.join(root, route))) errors.push(`${id}: missing route ${route}`);
  if (position.split(',').length !== 3 || target.split(',').length !== 3 || +min <= 0 || +max <= +min) errors.push(`${id}: invalid camera defaults`);
  assets.split(',').map(x => x.trim().replace(/['\s]/g, '')).filter(Boolean).forEach(asset => { if (asset.includes('..') || !fs.existsSync(path.join(root, asset))) errors.push(`${id}: missing or unsafe asset ${asset}`); });
});
/* Static pages use relative local assets. Check every link/script/media reference so a deployment
   under a subpath cannot hide a typo behind a successful home-page load. */
fs.readdirSync(root).filter(name => name.endsWith('.html')).forEach(page => {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  const refs = [...html.matchAll(/(?:src|href)=["']([^"'#?]+)["']/g)].map(m => m[1]);
  refs.filter(ref => !/^(https?:|data:|mailto:|tel:|#)/.test(ref)).forEach(ref => {
    const clean = ref.replace(/^\//, '');
    if (!fs.existsSync(path.join(root, clean))) errors.push(`${page}: missing local asset ${ref}`);
  });
});
if (errors.length) { console.error('Content validation failed:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`Content validation passed: ${entries.length} modules and local page assets checked.`);
