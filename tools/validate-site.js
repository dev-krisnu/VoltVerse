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

warnings.forEach(w => console.warn('warning: ' + w));
if (errors.length) { console.error('Site validation failed:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`Site validation passed: ${pages.length} pages, ${jsFiles.length} scripts, ${libRoutes.size} library routes (${warnings.length} warnings).`);
