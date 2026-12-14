import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { BottomNav } from './BottomNav';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-ink-950">
      <Header />
      <main className="mx-auto max-w-5xl px-4 pb-28 pt-6">
        <ErrorBoundary>
          <Suspense fallback={<p className="py-16 text-center text-sm text-slate-400" role="status">Loading…</p>}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <BottomNav />
    </div>
  );
}
