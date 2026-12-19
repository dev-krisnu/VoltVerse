import { Link } from 'react-router-dom';
import { BRAND } from '@/config/brand';
import { toolLink } from '@/app/routes';
import type { CataloguePage } from './types';

export function CatalogueNav({ page }: { page: CataloguePage }) {
  return (
    <nav className="vk-nav" aria-label="Main">
      <ul>
        <li style={{ display: 'contents' }}><Link to="/"><img src={BRAND.mark} alt="" />Home</Link></li>
        {page.nav.filter(n => n.file !== 'index.html').map(n => {
          const link = toolLink(n.file);
          const inner = <>{n.icon ? <i className={`fa-solid ${n.icon}`} aria-hidden /> : null}<span>{n.label}</span></>;
          return (
            <li key={n.file} style={{ display: 'contents' }}>
              {link.kind === 'app' ? <Link to={link.to} aria-current={n.current ? 'page' : undefined}>{inner}</Link> : <a href={link.href} aria-current={n.current ? 'page' : undefined}>{inner}</a>}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
