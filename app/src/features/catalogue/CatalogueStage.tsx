import { Play, RefreshCw, RotateCcw } from 'lucide-react';
import type { CatalogueController, StageState, ViewKind } from './controller';

/* The engine removes the loading overlay itself, so React must not own that node: it is injected as static markup. */
const LOADER_HTML = '<div class="vk-load" aria-hidden="true"><div class="bolt"><svg viewBox="0 0 24 24"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg></div><div class="bar"><i></i></div><small>Building model…</small></div>';

const VIEWS: [ViewKind, string][] = [['iso', '3D'], ['top', 'Top'], ['front', 'Front']];

/** The 3D stage: the engine draws into the host element; the buttons are React. */
export function CatalogueStage({ hostRef, ctrl, state }: { hostRef: (el: HTMLDivElement | null) => void; ctrl: CatalogueController | null; state: StageState }) {
  return (
    <section className="vk-stage" aria-label="3D viewer" data-sx-stage>
      <div className="cv" ref={hostRef} role="img" aria-label="Interactive 3D model" />
      <div className="vk-ov tl">
        <span className="vk-pill" role="status">
          <span className="sd" style={{ width: 8, height: 8, borderRadius: '50%', background: state.statusColor }} />
          <span>{state.status}</span>
        </span>
        <span style={{ display: 'flex', gap: 6 }}>
          {VIEWS.map(([k, label]) => (
            <button key={k} type="button" className="vk-pill" aria-pressed={state.view === k} style={{ height: 32, padding: '0 11px' }} onClick={() => ctrl?.setView(k)}>{label}</button>
          ))}
        </span>
      </div>
      <div className="vk-ov tr">
        <button type="button" className="vk-ibtn" aria-label="Reset view" onClick={() => ctrl?.reset()}><RotateCcw size={16} aria-hidden /></button>
        <button type="button" className="vk-ibtn" aria-label="Auto rotate" aria-pressed={state.spin} onClick={() => ctrl?.toggleSpin()}><RefreshCw size={16} aria-hidden /></button>
      </div>
      {state.hasAction && (
        <div className="vk-ov" style={{ left: 10, right: 10, bottom: 10, justifyContent: 'center', gap: 8 }}>
          <button type="button" className="vk-pill" style={{ height: 42, padding: '0 20px', fontSize: 13.5, background: 'rgba(8,145,178,.55)', borderColor: '#22d3ee' }} onClick={() => ctrl?.toggleAction()}>
            <Play size={14} aria-hidden /><span>{state.actionLabel}</span>
          </button>
        </div>
      )}
      {state.error ? (
        <div className="vk-fallback" role="alert"><b>3D viewer unavailable</b><p>{state.error}</p><button type="button" onClick={() => location.reload()}>Reload viewer</button></div>
      ) : (
        <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: LOADER_HTML }} />
      )}
    </section>
  );
}
