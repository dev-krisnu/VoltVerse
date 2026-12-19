import { useEffect, useState } from 'react';
import { BRAND, pageTitle } from '@/config/brand';
import { localLibraryRepository } from '@/services/local/libraryRepository';
import { MIGRATED } from '@/app/routes';
import { LibraryAccordion } from '@/features/library/LibraryAccordion';
import type { Category } from '@/features/library/schema';

const tools = (c: Category[]) => c.flatMap(x => x.tools ?? []);
const total = (c: Category[]) => tools(c).length;
const available = (c: Category[]) => tools(c).filter(t => MIGRATED[t.href.split('#')[0] ?? '']).length;

export default function HomePage() {
  const [categories, setCategories] = useState<Category[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { document.title = pageTitle(); }, []);
  useEffect(() => {
    let live = true;
    localLibraryRepository.getCategories().then(c => { if (live) setCategories(c); }, (e: unknown) => { if (live) setError(e instanceof Error ? e.message : 'Library data is invalid'); });
    return () => { live = false; };
  }, []);

  return (
    <>
      <section className="py-6">
        <h1 className="font-display text-4xl font-bold leading-tight text-fg sm:text-5xl">Every electrical component, <span className="text-accent">explored in 3D.</span></h1>
        <p className="mt-4 max-w-xl text-muted">{BRAND.product} is a growing library of interactive 3D models, cut-sections and live calculators for the machines and parts behind electricity.</p>
        <a href="#library" className="mt-6 inline-block rounded-xl bg-accent px-5 py-3 font-semibold text-on-accent">Browse the library</a>
      </section>
      <section id="library" className="scroll-mt-20 pt-6">
        <h2 className="font-display text-2xl font-semibold text-fg">The library</h2>
        <p className="mb-1 mt-1 text-muted">Pick a category, then a tool.</p>
        {categories && <p className="mb-4 text-sm text-muted">{available(categories)} of {total(categories)} tools are available now. The rest are being rebuilt.</p>}
        {error && <p role="alert" className="rounded-xl border border-red-500/30 p-3 text-sm text-red-600 dark:text-red-300">{error}</p>}
        {!categories && !error && <p role="status" className="text-sm text-muted">Loading…</p>}
        {categories && <LibraryAccordion categories={categories} />}
      </section>
    </>
  );
}
