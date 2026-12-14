import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { toolLink } from '@/app/routes';

/** Link to a library tool: router link when migrated, plain anchor to the legacy page otherwise. */
export function ToolAnchor({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const link = toolLink(href);
  return link.kind === 'app'
    ? <Link to={link.to} className={className}>{children}</Link>
    : <a href={link.href} className={className}>{children}</a>;
}
