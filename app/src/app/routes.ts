/**
 * Strangler map. Every page of the old site is still served as a static file (`breakers.html`).
 * When a page is rebuilt in React, add it here: its library link then points at the new route instead.
 * Keys are legacy file names, values are router paths.
 */
import catalogue from '@/data/catalogue.json';

export const MIGRATED: Readonly<Record<string, string>> = Object.fromEntries(catalogue.map(p => [p.file, `/${p.slug}`]));

export type ToolLink = { kind: 'app'; to: string } | { kind: 'legacy'; href: string };

export function toolLink(href: string): ToolLink {
  const file = href.split('#')[0] ?? href;
  const to = MIGRATED[file];
  return to ? { kind: 'app', to } : { kind: 'legacy', href: `/${href}` };
}
