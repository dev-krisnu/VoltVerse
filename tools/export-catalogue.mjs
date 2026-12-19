/* Reads the 15 old catalogue pages (the ones using js/cat-app.js) and writes app/src/data/catalogue.json:
   title, subtitle, sibling navigation and the data/model scripts each page needs.
   Run: npm --prefix app run export:catalogue */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const COMMON = /^(sx-|vnode|vx|fx|mobile|kit|vk-engine|cat-app|sky|library)/;
const pages = readdirSync(root).filter(f => f.endsWith('.html')).sort();
const out = [];
for (const file of pages) {
  const html = readFileSync(join(root, file), 'utf8');
  if (!html.includes('js/cat-app.js')) continue;
  const title = (html.match(/<h1[^>]*>(.*?)<\/h1>/s) ?? [])[1]?.trim();
  const sub = (html.match(/<p id="sub"[^>]*>(.*?)<\/p>/s) ?? [])[1]?.trim() ?? '';
  const nav = [...html.matchAll(/<a href="([^"]+\.html)" class="nav-tab"([^>]*)>(?:<svg[^>]*>.*?<\/svg>|<i class="fa-solid ([a-z0-9-]+)"><\/i>)<span>(.*?)<\/span><\/a>/gs)]
    .map(m => ({ file: m[1], icon: m[3] ?? null, label: m[4], current: /aria-current/.test(m[2]) }));
  const scripts = [...html.matchAll(/<script src="js\/([^"]+)"/g)].map(m => m[1]).filter(s => !COMMON.test(s));
  const brandIcon = nav.find(n => n.current)?.icon ?? null;
  if (!title) throw new Error(`${file}: no <h1>`);
  out.push({ slug: file.replace(/\.html$/, ''), file, title, sub, icon: brandIcon, nav, scripts });
}
writeFileSync(join(root, 'app', 'src', 'data', 'catalogue.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`exported ${out.length} catalogue pages`);
