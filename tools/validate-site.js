#!/usr/bin/env node
'use strict';
/* Whole-site static checks. Complements validate-content.js (registry) with checks that cover every page.
   These checks prove references and syntax are sound. They do not prove a model looks right or a statement is correct. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(__dirname, '..');
const errors = [];
const warnings = [];
const pages = fs.readdirSync(root).filter(f => f.endsWith('.html') && !/^google[0-9a-f]+\.html$/.test(f));

/* 1. Every script compiles. */
const jsFiles = fs.readdirSync(path.join(root, 'js')).filter(f => f.endsWith('.js'))
  .map(f => path.join('js', f)).concat(fs.readdirSync(path.join(root, 'tools')).filter(f => f.endsWith('.js')).map(f => path.join('tools', f)));
jsFiles.forEach(f => {
  let src = fs.readFileSync(path.join(root, f), 'utf8').replace(/^#!.*\n/, '');
  try { new vm.Script(src, { filename: f }); } catch (e) { errors.push(`${f}: syntax error: ${e.message}`); }
});

/* 2. Every page: local references exist, in-page ids are unique, internal page links resolve, no remote code. */
const BANNED = [/unlock the power/i, /dive into/i, /like never before/i, /game[- ]changer/i, /seamless(ly)?\b/i, /revolutionary/i, /ultimate learning/i, /all randomi[sz]ed/i];
pages.forEach(page => {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  [...html.matchAll(/(?:src|href)=["']([^"'#?]+)(?:[?#][^"']*)?["']/g)].map(m => m[1])
    .filter(r => !/^(https?:|data:|mailto:|tel:|javascript:|\/\/)/.test(r))
    .forEach(r => { if (!fs.existsSync(path.join(root, r.replace(/^\//, '')))) errors.push(`${page}: missing local reference ${r}`); });
  [...html.matchAll(/<(?:script|link)[^>]+(?:src|href)=["'](https?:\/\/[^"']+)/g)]
    .forEach(m => warnings.push(`${page}: remote resource ${m[1]} (breaks offline use and is not covered by tests)`));
  const seen = new Set();
  [...html.matchAll(/\sid=["']([^"']+)["']/g)].forEach(m => { if (seen.has(m[1])) errors.push(`${page}: duplicate id "${m[1]}"`); seen.add(m[1]); });
  BANNED.forEach(rx => { if (rx.test(html)) errors.push(`${page}: banned promotional phrase ${rx}`); });
});

/* 3. Library: every tool route exists; every page is reachable from the library or listed as a sub-page. */
const lib = fs.readFileSync(path.join(root, 'js', 'library.js'), 'utf8');
const libRoutes = new Set([...lib.matchAll(/href:\s*'([^']+?)(?:#[^']*)?'/g)].map(m => m[1]));
libRoutes.forEach(r => { if (!fs.existsSync(path.join(root, r))) errors.push(`library.js: route ${r} does not exist`); });
const linkedFromPages = new Set();
pages.forEach(p => [...fs.readFileSync(path.join(root, p), 'utf8').matchAll(/href=["']([a-z0-9-]+\.html)/g)].forEach(m => linkedFromPages.add(m[1])));
const jsLinks = fs.readdirSync(path.join(root, 'js')).map(f => fs.readFileSync(path.join(root, 'js', f), 'utf8')).join('\n');
pages.forEach(p => {
  if (p === 'index.html') return;
  if (!libRoutes.has(p) && !linkedFromPages.has(p) && !jsLinks.includes(p)) warnings.push(`${p}: not reachable from the library or any page`);
});


/* 4. Every Font Awesome icon used on a page or in a data file is defined in css/fa/fa.css (a missing one renders as an empty box). */
const faCss = fs.readFileSync(path.join(root, 'css', 'fa', 'fa.css'), 'utf8');
const faDefined = new Set([...faCss.matchAll(/\.(fa-[a-z0-9-]+)::before/g)].map(m => m[1]));
const scan = pages.concat(fs.readdirSync(path.join(root, 'js')).filter(f => f.endsWith('.js')).map(f => 'js/' + f));
scan.forEach(f => {
  const src = fs.readFileSync(path.join(root, f), 'utf8');
  const used = new Set([...src.matchAll(/fa-(?:solid|regular|brands)\s+(fa-[a-z0-9-]+)/g)].map(m => m[1])
    .concat([...src.matchAll(/icon:\s*['"](fa-[a-z0-9-]+)/g)].map(m => m[1])));
  used.forEach(i => { if (!['fa-solid', 'fa-regular', 'fa-brands'].includes(i) && !faDefined.has(i)) errors.push(`${f}: icon ${i} is not defined in css/fa/fa.css`); });
});


/* 5. Brand: no leftover old names, and every page title carries the product name. */
pages.forEach(page => {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  if (/V-NODE|VoltVerse/i.test(html)) errors.push(`${page}: old product name found`);
  const t = html.match(/<title>([\s\S]*?)<\/title>/);
  if (!t || !/Simulate-X/.test(t[1])) errors.push(`${page}: title does not contain "Simulate-X"`);
});


/* 6. Intro and background assets listed in the manifest exist, with posters. */
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets', 'sx-manifest.json'), 'utf8'));
manifest.intros.forEach(i => { if (!fs.existsSync(path.join(root, i.file))) errors.push(`manifest: missing intro ${i.file}`); });
manifest.backgrounds.forEach(b => [b.file, b.poster.h, b.poster.v].forEach(f => { if (!fs.existsSync(path.join(root, f))) errors.push(`manifest: missing ${f}`); }));
pages.forEach(page => {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  ['js/sx-theme.js', 'js/sx-assets.js', 'js/sx-intro.js', 'css/sx.css', 'css/sx-light.css', 'js/sx-backdrop.js'].forEach(r => { if (!html.includes(r)) errors.push(`${page}: missing ${r}`); });
});

warnings.forEach(w => console.warn('warning: ' + w));
if (errors.length) { console.error('Site validation failed:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`Site validation passed: ${pages.length} pages, ${jsFiles.length} scripts, ${libRoutes.size} library routes (${warnings.length} warnings).`);
