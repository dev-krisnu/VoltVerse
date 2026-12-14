/* Converts the legacy js/library.js registry into app/src/data/library.json so the React app and the old site share one source until the old pages are retired.
   Run: npm --prefix app run export:library */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
globalThis.window = {};
new Function('window', readFileSync(join(root, 'js', 'library.js'), 'utf8'))(globalThis.window);
const lib = globalThis.window.SIMULATEX_LIBRARY;
if (!Array.isArray(lib)) throw new Error('SIMULATEX_LIBRARY not found in js/library.js');
writeFileSync(join(root, 'app', 'src', 'data', 'library.json'), JSON.stringify(lib, null, 2) + '\n');
console.log(`exported ${lib.length} categories`);
