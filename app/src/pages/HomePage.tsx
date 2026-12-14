import { useEffect, useState } from 'react';
import { BRAND, pageTitle } from '@/config/brand';
import { localLibraryRepository } from '@/services/local/libraryRepository';
import { LibraryAccordion } from '@/features/library/LibraryAccordion';
import type { Category } from '@/features/library/schema';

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
        <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">Every electrical component, <span className="text-cyan-300">explored in 3D.</span></h1>
        <p className="mt-4 max-w-xl text-slate-300">{BRAND.product} is a growing library of interactive 3D models, cut-sections and live calculators for the machines and parts behind electricity.</p>
        <a href="#library" className="mt-6 inline-block rounded-xl bg-cyan-300 px-5 py-3 font-semibold text-ink-950">Browse the library</a>
      </section>
      <section id="library" className="scroll-mt-20 pt-6">
        <h2 className="font-display text-2xl font-semibold text-white">The library</h2>
        <p className="mb-4 mt-1 text-slate-400">Pick a category, then a tool.</p>
        {error && <p role="alert" className="rounded-xl border border-red-500/30 p-3 text-sm text-red-300">{error}</p>}
        {!categories && !error && <p role="status" className="text-sm text-slate-400">Loading…</p>}
        {categories && <LibraryAccordion categories={categories} />}
      </section>
    </>
  );
}
