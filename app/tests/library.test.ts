import { existsSync } from 'node:fs';
import { join } from 'node:path';
import raw from '@/data/library.json';
import { LibrarySchema } from '@/features/library/schema';
import { toolLink } from '@/app/routes';

const repoRoot = join(__dirname, '..', '..');

describe('library data', () => {
  const lib = LibrarySchema.parse(raw);
  it('validates against the schema', () => { expect(lib.length).toBeGreaterThan(0); });
  it('every tool points at an existing legacy page', () => {
    const missing = lib.flatMap(c => c.tools ?? []).map(t => t.href.split('#')[0] ?? '').filter(f => !existsSync(join(repoRoot, f)));
    expect(missing).toEqual([]);
  });
  it('has no duplicate tool links', () => {
    const hrefs = lib.flatMap(c => c.tools ?? []).map(t => t.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });
});

describe('strangler links', () => {
  it('sends migrated catalogue pages to the new route', () => {
    expect(toolLink('breakers.html')).toEqual({ kind: 'app', to: '/breakers' });
  });
  it('sends unmigrated tools to the legacy page', () => {
    expect(toolLink('transformer-explorer.html#parts')).toEqual({ kind: 'legacy', href: '/transformer-explorer.html#parts' });
  });
});
