import { existsSync } from 'node:fs';
import { join } from 'node:path';
import raw from '@/data/catalogue.json';
import library from '@/data/library.json';
import { CatalogueSchema } from '@/features/catalogue/types';
import { MIGRATED } from '@/app/routes';

const repoRoot = join(__dirname, '..', '..');

describe('catalogue data', () => {
  const pages = CatalogueSchema.parse(raw);
  it('lists all 15 model pages once', () => {
    expect(pages).toHaveLength(15);
    expect(new Set(pages.map(p => p.slug)).size).toBe(15);
  });
  it('every data and model script exists', () => {
    const missing = pages.flatMap(p => p.scripts).filter(s => !existsSync(join(repoRoot, 'js', s)));
    expect(missing).toEqual([]);
  });
  it('every old page still exists and has a new route', () => {
    for (const p of pages) { expect(existsSync(join(repoRoot, p.file))).toBe(true); expect(MIGRATED[p.file]).toBe(`/${p.slug}`); }
  });
  it('every page is reachable from the library', () => {
    const hrefs = new Set((library as { tools?: { href: string }[] }[]).flatMap(c => c.tools ?? []).map(t => t.href));
    for (const p of pages) expect(hrefs.has(p.file)).toBe(true);
  });
});
