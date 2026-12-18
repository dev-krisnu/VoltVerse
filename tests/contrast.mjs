#!/usr/bin/env node
/* WCAG contrast audit: every visible text element, in a given theme.
   Usage: node tests/contrast.mjs --theme light|dark [--pages a.html,b.html] [--viewport 390x844] [--min 4.5] [--verbose]
   Text over a gradient, image or canvas cannot be measured; those are counted as "unmeasured", not as passes. */
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(import.meta.url), '..', '..');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const theme = arg('theme', 'light'), [vw, vh] = arg('viewport', '390x844').split('x').map(Number), verbose = process.argv.includes('--verbose');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp' };
const server = createServer(async (req, res) => {
  try { const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, ''); const body = await readFile(join(root, p === '/' ? 'index.html' : p)); res.writeHead(200, { 'Content-Type': MIME[extname(p)] || 'application/octet-stream' }); res.end(body); } catch { res.writeHead(404); res.end('nf'); }
});
await new Promise(r => server.listen(0, r));
const base = `http://localhost:${server.address().port}/`;
const pages = arg('pages', '') ? arg('pages').split(',') : (await readdir(root)).filter(f => f.endsWith('.html') && !/^google/.test(f)).sort();
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: vw, height: vh }, isMobile: vw < 800, hasTouch: vw < 800 });
await ctx.addInitScript(t => { try { localStorage.setItem('sx-theme', t); localStorage.setItem('sx-bg-mode', 'off'); sessionStorage.setItem('vn_seen', '1'); sessionStorage.setItem('vn-seen', '1'); sessionStorage.setItem('vn_s', '1'); } catch (e) {} }, theme);
let totalFail = 0, totalUnmeasured = 0, totalChecked = 0;
for (const page of pages) {
  const pg = await ctx.newPage();
  try {
    await pg.goto(base + page, { waitUntil: 'commit', timeout: 30000 });
    await pg.waitForFunction('document.readyState==="complete"', null, { timeout: 90000 });
    await pg.evaluate(() => { const v = document.getElementById('vn'); if (v) v.remove(); });
    await pg.waitForTimeout(1500);
    const r = await pg.evaluate(({ theme, min }) => {
      const pageBg = theme === 'light' ? [238, 242, 249] : [10, 16, 27];
      const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; };
      const over = (f, b) => [0, 1, 2].map(i => f[i] * f[3] + b[i] * (1 - f[3]));
      const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
      const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
      const fails = [], seen = new Set(); let checked = 0, unmeasured = 0;
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n; (n = walker.nextNode());) {
        const t = n.textContent.trim(); if (t.length < 2) continue;
        const el = n.parentElement; if (!el || seen.has(el)) continue; seen.add(el);
        if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName)) continue;
        const rect = el.getBoundingClientRect(); if (rect.width < 2 || rect.height < 2) continue;
        let vis = true, op = 1, layers = [], unknown = false, stage = false;
        for (let a = el; a && a !== document.documentElement; a = a.parentElement) {
          const s = getComputedStyle(a);
          if (s.display === 'none' || s.visibility === 'hidden') { vis = false; break; }
          op *= parseFloat(s.opacity);
          const bg = parse(s.backgroundColor), img = s.backgroundImage;
          if (bg && bg[3] > 0) layers.push({ c: bg });
          if (img && img !== 'none') {
            if (/url\(/.test(img)) { unknown = true; break; }
            const stops = (img.match(/rgba?\([^)]+\)/g) || []).map(parse).filter(Boolean);
            if (!stops.length) { unknown = true; break; }
            layers.push({ stops });
          }
          if (a.hasAttribute('data-sx-stage') && !(bg && bg[3] >= .98)) { stage = true; break; }
          if (bg && bg[3] >= .98) break;
          if (img && img !== 'none' && layers.length && layers[layers.length - 1].stops && layers[layers.length - 1].stops.every(x => x[3] >= .98)) break;
        }
        if (!vis || op < .05) continue;
        if (el.closest('canvas,[aria-hidden="true"]')) continue;
        if (rect.bottom < 0 || rect.top > innerHeight * 6) continue;
        if (unknown) { unmeasured++; continue; }
        const cs = getComputedStyle(el), fg = parse(cs.color); if (!fg) continue;
        if (cs.webkitTextFillColor === 'rgba(0, 0, 0, 0)' || /text/.test(cs.webkitBackgroundClip || cs.backgroundClip || '')) { unmeasured++; continue; }
        const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight) >= 700, need = (size >= 24 || (size >= 18.66 && bold)) ? 3 : min;
        /* worst case over the stops of the nearest gradient */
        const gi = layers.findIndex(l => l.stops), variants = gi >= 0 ? layers[gi].stops : [null];
        let worst = 99, worstBg = null, worstFg = null;
        for (const st of variants) {
          let bg = stage ? [10, 16, 27] : pageBg.slice();
          for (let i = layers.length - 1; i >= 0; i--) { const l = layers[i]; bg = over(l.stops ? (i === gi ? st : l.stops[0]) : l.c, bg); }
          const f2 = over([fg[0], fg[1], fg[2], fg[3] * op], bg), rr = ratio(f2, bg);
          if (rr < worst) { worst = rr; worstBg = bg; worstFg = f2; }
        }
        checked++;
        if (worst < need) fails.push({ t: t.slice(0, 28), r: +worst.toFixed(2), fg: worstFg.map(Math.round).join(','), bg: worstBg.map(Math.round).join(','), c: (el.className + '').slice(0, 50) || el.tagName });
      }
      return { fails, checked, unmeasured };
    }, { theme, min: +arg('min', 4.5) });
    totalFail += r.fails.length; totalUnmeasured += r.unmeasured; totalChecked += r.checked;
    console.log(`${r.fails.length ? 'FAIL' : 'ok  '} ${theme} ${page}: ${r.fails.length} low-contrast of ${r.checked} checked (${r.unmeasured} unmeasured)`);
    if (verbose || arg('show', '')) r.fails.slice(0, +arg('show', 6)).forEach(f => console.log(`      ${f.r} "${f.t}" fg(${f.fg}) on bg(${f.bg}) [${f.c}]`));
  } catch (e) { console.log(`ERR  ${page}: ${String(e.message).split('\n')[0]}`); }
  await pg.close();
}
await browser.close(); server.close();
console.log(`\n${theme}: ${totalFail} low-contrast text elements of ${totalChecked} measured; ${totalUnmeasured} unmeasured (gradient/image backgrounds)`);
process.exit(totalFail ? 1 : 0);
