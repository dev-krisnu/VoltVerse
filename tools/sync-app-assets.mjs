/* Copies the few files of the old site that the React app still uses at runtime into app/, so app/ builds and deploys on its own
   (for example as a Vercel project with Root Directory = app). The copies are committed. Run after changing any of the originals:
   npm --prefix app run sync:legacy        (CI and the unit tests fail if a copy is out of date) */
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const app = join(root, 'app');
const cat = JSON.parse(readFileSync(join(app, 'src/data/catalogue.json'), 'utf8'));
const js = new Set(['vk-engine.js', 'kit.js', 'sx-theme.js', 'sx-assets.js', 'sx-intro.js', 'sx-backdrop.js']);
cat.forEach(p => p.scripts.forEach(s => js.add(s)));
const pub = join(app, 'public');
for (const d of ['js', 'vendor', 'assets', 'css']) rmSync(join(pub, d), { recursive: true, force: true });
for (const f of js) { mkdirSync(join(pub, 'js'), { recursive: true }); cpSync(join(root, 'js', f), join(pub, 'js', f)); }
mkdirSync(join(pub, 'vendor'), { recursive: true });
for (const f of ['three.min.js', 'OrbitControls.js']) cpSync(join(root, 'vendor', f), join(pub, 'vendor', f));
cpSync(join(root, 'assets'), join(pub, 'assets'), { recursive: true, filter: s => !s.includes(`${join(root, 'assets', 'brand')}`) });
cpSync(join(root, 'css', 'fa'), join(pub, 'css', 'fa'), { recursive: true });
cpSync(join(root, 'css', 'sx.css'), join(app, 'src/styles/sx.css'));
cpSync(join(root, 'css', 'vk.css'), join(app, 'src/features/catalogue/vk.css'));
const n = readdirSync(join(pub, 'js')).length;
console.log(`synced ${n} scripts, vendor, assets, fa fonts, sx.css, vk.css into app/`);
