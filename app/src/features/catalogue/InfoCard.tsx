import { useEffect, useMemo, useRef } from 'react';
import type { CatalogueController, StageState } from './controller';
import type { CatConfig, CatModelData } from './types';

/** The data files carry trusted, local HTML for a few fields (desc, principle, html, extra). Everything else is plain text. */
const Html = ({ html, tag: Tag = 'div' }: { html: string; tag?: 'div' | 'p' }) => <Tag dangerouslySetInnerHTML={{ __html: html }} />;

export function InfoCard({ id, C, ctrl, state }: { id: string; C: CatConfig; ctrl: CatalogueController; state: StageState }) {
  const d: CatModelData | undefined = C.models[id];
  const root = useRef<HTMLElement>(null);
  const chartRef = useRef<HTMLCanvasElement>(null);
  const extra = useMemo(() => (d ? C.extra?.(d, id) ?? '' : ''), [C, d, id]);
  const model = ctrl.currentModel();
  const parts = model ? Object.keys(model.parts) : [];

  useEffect(() => { ctrl.setChartCanvas(chartRef.current); return () => ctrl.setChartCanvas(null); }, [ctrl, id]);
  useEffect(() => { if (root.current) C.afterRender?.(id, root.current); }, [C, id]);
  useEffect(() => { const on = () => ctrl.markChartDirty(); window.addEventListener('resize', on); return () => window.removeEventListener('resize', on); }, [ctrl]);

  if (!d) return null;
  const sel = state.selected, own = sel ? d.parts?.[sel] : undefined, generic = sel ? C.generic?.[sel] : undefined;
  const selLabel = sel && model?.parts[sel]?.label;
  return (
    <article key={id} ref={root} className="vk-card vk-fade" id="info">
      <h2>{d.title}</h2>
      {d.std !== undefined && <p className="cat-std">{d.std}</p>}
      <Html tag="p" html={d.desc} />
      {d.rating && <div className="cat-rate">{d.rating.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}</div>}
      {d.principle && <><h3>{C.principleTitle ?? 'How it works'}</h3><Html tag="p" html={d.principle} /></>}
      {d.modes && (
        <>
          <h3>{d.modesTitle ?? 'Choose a fault'}</h3>
          <div className="cat-seg" role="group">
            {d.modes.map(([key, label]) => <button key={key} type="button" aria-pressed={state.mode === key} onClick={() => ctrl.setMode(key)}>{label}</button>)}
          </div>
          {d.modeInfo && <p className="cat-note cat-minfo">{d.modeInfo[state.mode ?? ''] ?? ''}</p>}
        </>
      )}
      {d.slider && (
        <>
          <h3>{d.slider.title ?? 'Try it'}</h3>
          <div className="cat-slide">
            <div><span>{d.slider.label}</span><b>{d.slider.fmt ? d.slider.fmt(state.slider) : '0'}</b></div>
            <input type="range" min={0} max={1000} value={Math.round(state.slider * 1000)} aria-label={d.slider.label}
              style={{ ['--p' as string]: `${state.slider * 100}%` }} onChange={e => ctrl.setSlider(Number(e.target.value) / 1000)} />
          </div>
        </>
      )}
      {d.chart && (
        <>
          <h3>{d.chart.title}</h3>
          <div className="cat-chart"><canvas ref={chartRef} height={d.chart.h ?? 190} />{d.chart.note && <p className="cat-note">{d.chart.note}</p>}</div>
        </>
      )}
      <h3>Tap a part</h3>
      <div className="vk-parts">
        {parts.map(k => <button key={k} type="button" aria-pressed={sel === k} onClick={() => ctrl.selectPart(k)}>{model?.parts[k]?.label}</button>)}
      </div>
      {sel && (
        <div className="cat-pinfo vk-fade"><b>{selLabel}</b>{own && <p>{own}</p>}{generic && <p className="g">{generic}</p>}</div>
      )}
      {d.pros && <><h3>{C.prosTitle ?? 'Where it is used'}</h3><ul>{d.pros.map(x => <li key={x}>{x}</li>)}</ul></>}
      {d.rows && <><h3>{C.rowsTitle ?? 'Specifications'}</h3><div className="vk-xwrap"><table className="cat-tbl"><tbody>{d.rows.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table></div></>}
      {d.table && (
        <><h3>{d.table.title}</h3><div className="vk-xwrap"><table className="cat-grid"><thead><tr>{d.table.head.map(x => <th key={x}>{x}</th>)}</tr></thead>
          <tbody>{d.table.body.map((r, i) => <tr key={i}>{r.map((x, j) => <td key={j}>{x}</td>)}</tr>)}</tbody></table></div></>
      )}
      {d.html && <Html html={d.html} />}
      {d.facts && <><h3>Good to know</h3><ul>{d.facts.map(x => <li key={x}>{x}</li>)}</ul></>}
      {extra && <Html html={extra} />}
    </article>
  );
}
