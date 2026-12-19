import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { toolLink } from '@/app/routes';

/** Set VITE_LEGACY_LINKS=1 only when the app is served beside the old .html site. Otherwise unmigrated tools are shown as coming soon. */
const LEGACY_LINKS = import.meta.env.VITE_LEGACY_LINKS === '1';

export function ToolAnchor({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const link = toolLink(href);
  if (link.kind === 'app') return <Link to={link.to} className={className}>{children}</Link>;
  if (LEGACY_LINKS) return <a href={link.href} className={className}>{children}</a>;
  return <div className={`${className ?? ''} opacity-60`} aria-disabled="true"><span className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-muted">Coming soon</span>{children}</div>;
}
