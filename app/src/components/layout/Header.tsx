import { Link } from 'react-router-dom';
import { BRAND } from '@/config/brand';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-700 bg-ink-900 pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-14 max-w-5xl items-center px-4">
        <Link to="/" className="flex items-center gap-3" aria-label={`${BRAND.product} home`}>
          <img src={BRAND.mark} alt="" width={42} height={31} className="h-8 w-auto" />
          <span className="leading-none">
            <span className="block whitespace-nowrap bg-gradient-to-r from-cyan-200 to-sky-400 bg-clip-text font-brand text-base font-black tracking-[.12em] text-transparent sm:text-lg sm:tracking-[.24em]">{BRAND.wordmark}</span>
            <span className="mt-1 block font-brand text-[9px] uppercase tracking-[.42em] text-cyan-300/70">{BRAND.tag}</span>
          </span>
        </Link>
      </div>
    </header>
  );
}
