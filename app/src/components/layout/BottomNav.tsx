import { NavLink } from 'react-router-dom';
import { Cpu, GraduationCap, HelpCircle, Home } from 'lucide-react';
import type { ReactNode } from 'react';

const item = 'flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium text-slate-400';

function Legacy({ href, icon, label }: { href: string; icon: ReactNode; label: string }) {
  return <a href={href} className={item}>{icon}<span>{label}</span></a>;
}

export function BottomNav() {
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-700 bg-ink-900 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-lg gap-1 px-2 pt-1">
        <NavLink to="/" end className={({ isActive }) => `${item} ${isActive ? 'bg-ink-700 text-cyan-300' : ''}`}><Home size={20} aria-hidden /><span>Home</span></NavLink>
        <Legacy href="/hobby-electronics.html" icon={<Cpu size={20} aria-hidden />} label="Hobby" />
        <Legacy href="/quiz.html" icon={<GraduationCap size={20} aria-hidden />} label="Quiz" />
        <Legacy href="/faq.html" icon={<HelpCircle size={20} aria-hidden />} label="FAQ" />
      </div>
    </nav>
  );
}
