import { useEffect, useState, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Tags } from 'lucide-react';
import './vk.css';
import './catalogue.css';
import './vk-light.css';
import NotFound from '@/pages/NotFound';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { pageTitle } from '@/config/brand';
import { localCatalogueRepository } from '@/services/local/catalogueRepository';
import { CatalogueController, type StageState } from './controller';
import { CatalogueNav } from './CatalogueNav';
import { CatalogueStage } from './CatalogueStage';
import { InfoCard } from './InfoCard';
import { installChartHelpers } from './chartHelpers';
import { loadEngine, loadTopic } from './legacyRuntime';
import type { CatConfig, CataloguePage as PageMeta } from './types';

const EMPTY: StageState = { ready: false, curId: null, mode: null, selected: null, status: 'Ready', statusColor: '#22c55e', hasAction: false, actionLabel: '', view: 'iso', labels: false, spin: false, slider: 0, error: null };
const noopSubscribe = () => () => undefined;

function ensureFontAwesome(): void {
  if (document.getElementById('sx-fa')) return;
  const l = document.createElement('link'); l.id = 'sx-fa'; l.rel = 'stylesheet'; l.href = '/css/fa/fa.css'; document.head.appendChild(l);
}

export default function CataloguePage({ slug }: { slug: string }) {
  const page = localCatalogueRepository.getBySlug(slug);
  if (!page) return <NotFound />;
  return <ErrorBoundary key={slug}><Loader page={page} /></ErrorBoundary>;
}

function Loader({ page }: { page: PageMeta }) {
  const [cfg, setCfg] = useState<CatConfig | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let live = true; ensureFontAwesome(); installChartHelpers(); document.title = pageTitle(page.title);
    loadEngine().then(() => loadTopic(page.scripts)).then(c => { if (live) setCfg(c); }, (e: unknown) => { if (live) setError(e instanceof Error ? e.message : 'Could not load the model data.'); });
    return () => { live = false; };
  }, [page]);
  if (error) return <div role="alert" className="vk-fallback" style={{ position: 'static', minHeight: '60vh' }}><b>3D viewer unavailable</b><p>{error}</p><button type="button" onClick={() => location.reload()}>Reload</button></div>;
  if (!cfg) return <p role="status" className="py-24 text-center text-sm text-muted">Loading {page.title}…</p>;
  return <View page={page} cfg={cfg} />;
}

function View({ page, cfg }: { page: PageMeta; cfg: CatConfig }) {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [ctrl, setCtrl] = useState<CatalogueController | null>(null);
  useEffect(() => {
    if (!host) return;
    const c = new CatalogueController(cfg, host); setCtrl(c);
    const start = location.hash.slice(1);
    void c.start(cfg.order.includes(start) ? start : (cfg.order[0] ?? ''));
    const onHash = () => { const h = location.hash.slice(1); if (cfg.models[h] && h !== c.getState().curId) c.show(h); };
    window.addEventListener('hashchange', onHash);
    return () => { window.removeEventListener('hashchange', onHash); c.dispose(); setCtrl(null); };
  }, [cfg, host]);
  const state = useSyncExternalStore(ctrl ? ctrl.subscribe : noopSubscribe, ctrl ? ctrl.getState : () => EMPTY);
  const id = state.curId;
  return (
    <div className="vk">
      <header className="vk-head">
        <Link className="back" to={{ pathname: '/', hash: '#library' }} aria-label="Back to library"><ArrowLeft size={16} aria-hidden /></Link>
        <div className="ttl"><h1>{page.title}</h1><p>{id ? cfg.models[id]?.title : page.sub}</p></div>
        <button type="button" className="vk-ibtn" aria-pressed={state.labels} aria-label="Show part names" onClick={() => ctrl?.toggleLabels()}><Tags size={16} aria-hidden /></button>
      </header>
      <div className="vk-wrap">
        <CatalogueStage hostRef={setHost} ctrl={ctrl} state={state} />
        <main className="vk-body">
          <div className="vk-cat" role="tablist" aria-label="Type">
            {cfg.order.map(k => <button key={k} type="button" role="tab" aria-selected={k === id} onClick={() => ctrl?.show(k)}>{cfg.models[k]?.short ?? cfg.models[k]?.title}</button>)}
          </div>
          {ctrl && id && <InfoCard id={id} C={cfg} ctrl={ctrl} state={state} />}
        </main>
      </div>
      <CatalogueNav page={page} />
    </div>
  );
}
