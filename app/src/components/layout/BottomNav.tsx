import { Link, NavLink } from 'react-router-dom';
import { Home, Library } from 'lucide-react';

const item = 'flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium text-muted';

export function BottomNav() {
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-700 bg-ink-900 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-lg gap-1 px-2 pt-1">
        <NavLink to="/" end className={({ isActive }) => `${item} ${isActive ? 'bg-ink-700 text-accent' : ''}`}><Home size={20} aria-hidden /><span>Home</span></NavLink>
        <Link to={{ pathname: '/', hash: '#library' }} className={item}><Library size={20} aria-hidden /><span>Library</span></Link>
      </div>
    </nav>
  );
}
