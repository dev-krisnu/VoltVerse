import { ChevronDown } from 'lucide-react';
import { ToolAnchor } from '@/components/common/ToolAnchor';
import { useUiStore } from '@/stores/uiStore';
import type { Category } from './schema';

export function LibraryAccordion({ categories }: { categories: Category[] }) {
  const open = useUiStore(s => s.openCategory);
  const toggle = useUiStore(s => s.toggleCategory);
  return (
    <ul className="space-y-3">
      {categories.map(c => {
        const isOpen = open === c.id;
        const count = c.tools?.length ?? c.items?.length ?? 0;
        return (
          <li key={c.id} className="rounded-2xl border border-ink-700 bg-ink-800" style={{ borderLeft: `4px solid ${c.color ?? '#475569'}` }}>
            <button type="button" aria-expanded={isOpen} aria-controls={`cat-${c.id}`} onClick={() => toggle(c.id)}
              className="flex w-full items-center gap-3 p-4 text-left">
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-semibold text-fg">{c.title}</span>
                <span className="block text-sm text-muted">{c.key ?? c.blurb}</span>
              </span>
              <span className="rounded-full border border-ink-700 px-2 py-0.5 font-mono text-xs text-muted">{count}</span>
              <ChevronDown size={18} aria-hidden className={`shrink-0 text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
              <div id={`cat-${c.id}`} className="border-t border-ink-700 px-4 pb-4 pt-3">
                <p className="mb-3 text-sm text-muted">{c.blurb}</p>
                {c.tools ? (
                  <ul className="space-y-2">
                    {c.tools.map(t => (
                      <li key={t.href}>
                        <ToolAnchor href={t.href} className="block rounded-xl border border-ink-700 bg-ink-900 p-3 active:bg-ink-700">
                          <span className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-fg">{t.title}</span>
                            <span className="shrink-0 rounded-full bg-ink-700 px-2 py-0.5 text-[10px] uppercase tracking-wide text-accent">{t.tag}</span>
                          </span>
                          <span className="mt-1 block text-sm text-muted">{t.desc}</span>
                        </ToolAnchor>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="list-disc space-y-1 pl-5 text-sm text-muted">{c.items?.map(i => <li key={i}>{i}</li>)}</ul>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
