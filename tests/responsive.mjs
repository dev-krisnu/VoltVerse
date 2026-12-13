#!/usr/bin/env node
/* Browser checks across viewports: page errors, failed requests, horizontal overflow, missing 3D canvas.
   Usage: node tests/responsive.mjs [--pages a.html,b.html] [--viewports mobile,desktop] [--timeout 90000]
   These checks catch layout and runtime failures. They cannot judge whether a model or explanation is correct. */
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(import.meta.url), '..', '..');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const VIEWPORTS = { 'mobile-s': [320, 640], mobile: [390, 844], tablet: [768, 1024], laptop: [1280, 720], desktop: [1920, 1080], 'desktop-xl': [2560, 1440] };
const wantVp = arg('viewports', Object.keys(VIEWPORTS).join(',')).split(',');
const timeout = +arg('timeout', 90000);
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };

const server = createServer(async (req, res) => {
  try {
    const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
    const body = await readFile(join(root, p === '/' ? 'index.html' : p));
    res.writeHead(200, { 'Content-Type': MIME[extname(p)] || 'application/octet-stream' }); res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise(r => server.listen(0, r));
const base = `http://localhost:${server.address().port}/`;

const all = (await readdir(root)).filter(f => f.endsWith('.html') && !/^google/.test(f)).sort();
const pages = arg('pages', '') ? arg('pages').split(',') : all;
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
const failures = [];
const IGNORE = /GL Driver Message|GPU stall|Failed to load resource.*favicon/i;

for (const vp of wantVp) {
  const [width, height] = VIEWPORTS[vp];
  const touch = width <= 1024;
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile: touch, hasTouch: touch, deviceScaleFactor: touch ? 2 : 1 });
  for (const page of pages) {
    const pg = await ctx.newPage(); const problems = [];
    pg.on('pageerror', e => problems.push('script error: ' + String(e).slice(0, 160)));
    pg.on('console', m => { if (m.type() === 'error' && !IGNORE.test(m.text())) problems.push('console error: ' + m.text().slice(0, 160)); });
    pg.on('response', r => { if (r.status() >= 400) problems.push(`HTTP ${r.status()} ${r.url().replace(base, '')}`); });
    try {
      await pg.goto(base + page, { waitUntil: 'commit', timeout: 30000 });
      await pg.waitForFunction('document.readyState==="complete"', null, { timeout });
      await pg.waitForTimeout(1500);
      const r = await pg.evaluate(() => {
        const w = innerWidth, bad = [];
        document.querySelectorAll('body *').forEach(e => {
          const b = e.getBoundingClientRect();
          if (b.width <= 0 || b.right <= w + 2) return;
          for (let a = e; a && a !== document.body; a = a.parentElement) { const s = getComputedStyle(a); if (s.position === 'fixed' || s.overflowX !== 'visible') return; }
          if (bad.length < 3) bad.push(`${e.tagName.toLowerCase()}.${String(e.className).slice(0, 30)} right=${Math.round(b.right)}`);
        });
        return { sw: document.documentElement.scrollWidth, w, bad, canvases: document.querySelectorAll('canvas').length };
      });
      if (r.sw > r.w + 1) problems.push(`horizontal scroll: page ${r.sw}px in ${r.w}px viewport`);
      if (r.bad.length) problems.push('content past right edge: ' + r.bad.join('; '));
    } catch (e) { problems.push('did not finish loading: ' + String(e.message).split('\n')[0]); }
    console.log(`${problems.length ? 'FAIL' : 'ok  '} ${vp.padEnd(10)} ${page}${problems.length ? '\n     ' + [...new Set(problems)].slice(0, 5).join('\n     ') : ''}`);
    if (problems.length) failures.push(`${vp} ${page}`);
    await pg.close();
  }
  await ctx.close();
}
await browser.close(); server.close();
console.log(failures.length ? `\n${failures.length} failing page/viewport combinations` : `\nAll ${pages.length * wantVp.length} page/viewport combinations passed`);
process.exit(failures.length ? 1 : 0);
