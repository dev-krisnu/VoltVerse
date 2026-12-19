import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const repo = join(__dirname, '..', '..');
const pairs: [string, string][] = [
  ['css/sx.css', 'app/src/styles/sx.css'], ['css/vk.css', 'app/src/features/catalogue/vk.css'],
  ['js/vk-engine.js', 'app/public/js/vk-engine.js'], ['js/kit.js', 'app/public/js/kit.js'], ['js/sx-theme.js', 'app/public/js/sx-theme.js'],
  ['js/sx-backdrop.js', 'app/public/js/sx-backdrop.js'], ['js/sx-intro.js', 'app/public/js/sx-intro.js'], ['js/sx-assets.js', 'app/public/js/sx-assets.js'],
  ['js/breakers-data.js', 'app/public/js/breakers-data.js'], ['vendor/three.min.js', 'app/public/vendor/three.min.js'],
];

describe('copies of old-site files inside app/', () => {
  it.skipIf(!existsSync(join(repo, 'js')))('match their originals (run npm run sync:legacy after editing an original)', () => {
    for (const [a, b] of pairs) expect(readFileSync(join(repo, b)).equals(readFileSync(join(repo, a))), `${b} is out of date`).toBe(true);
  });
  it('the app has what it needs to run on its own', () => {
    for (const f of ['public/js/vk-engine.js', 'public/vendor/three.min.js', 'public/assets/sx-manifest.json', 'public/css/fa/fa.css']) expect(existsSync(join(repo, 'app', f)), f).toBe(true);
  });
});
