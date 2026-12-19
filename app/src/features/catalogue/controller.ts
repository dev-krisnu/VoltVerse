import type { Action, CatConfig, CatModelData, LegacyModel, LegacyView, Vec3Like } from './types';

export type ViewKind = 'iso' | 'top' | 'front';
export interface StageState {
  ready: boolean; curId: string | null; mode: string | null; selected: string | null;
  status: string; statusColor: string; hasAction: boolean; actionLabel: string;
  view: ViewKind; labels: boolean; spin: boolean; slider: number; error: string | null;
}

const COLORS = { idle: '#22c55e', moving: '#facc15', done: '#22d3ee' } as const;

/**
 * Drives the old 3D engine for one catalogue page. All per-frame work (animation progress, model updates, chart drawing)
 * stays here, outside React. React only sees the small StageState snapshot, which changes on discrete events.
 */
export class CatalogueController {
  private view!: LegacyView;
  private cache = new Map<string, LegacyModel>();
  private cur: LegacyModel | null = null;
  private curId: string | null = null;
  private tT = 0; private aT = 0; private mode: string | null = null;
  private chartDirty = true; private chart: HTMLCanvasElement | null = null;
  private lastStatus = ''; private disposed = false; private timer = 0;
  private listeners = new Set<() => void>();
  private state: StageState = { ready: false, curId: null, mode: null, selected: null, status: 'Ready', statusColor: COLORS.idle, hasAction: false, actionLabel: '', view: 'iso', labels: false, spin: false, slider: 0, error: null };

  constructor(private readonly C: CatConfig, private readonly host: HTMLElement) {}

  /* ---- store for React ---- */
  subscribe = (fn: () => void): (() => void) => { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; };
  getState = (): StageState => this.state;
  private set(patch: Partial<StageState>): void {
    const next = { ...this.state, ...patch };
    if ((Object.keys(patch) as (keyof StageState)[]).every(k => next[k] === this.state[k])) return;
    this.state = next; this.listeners.forEach(f => f());
  }

  private get V() { const v = window.VK; if (!v) throw new Error('3D engine is not loaded'); return v; }
  private get T() { const t = window.THREE; if (!t) throw new Error('THREE is not loaded'); return t; }
  private data(): CatModelData | undefined { return this.curId ? this.C.models[this.curId] : undefined; }
  currentMode = (): string | null => { const d = this.data(); return this.mode ?? (d?.modes ? (d.modes[0]?.[0] ?? null) : null); };
  currentModel = (): LegacyModel | null => this.cur;
  progress = (): number => this.aT;

  async start(startId: string): Promise<void> {
    try {
      this.view = this.V.viewer(this.host, { pos: [4, 3, 5], target: [0, 1, 0], min: .6, max: 40, size: 40, fog: .02, auto: false, exposure: 1.1, warm: true, shiftY: .05, shadows: false, ...(this.C.viewer ?? {}) });
    } catch (e) {
      this.set({ error: 'WebGL could not be initialized. Use a browser with hardware acceleration enabled.' }); console.error('[SimulateX]', e); return;
    }
    this.view.onSelect = id => this.onSelect(id);
    this.view.hooks.push((dt, time) => this.frame(dt, time));
    (window as unknown as { CATAPI: unknown }).CATAPI = { view: this.view, show: (id: string) => this.show(id), cur: () => this.cur, mode: this.currentMode, t: () => this.aT };
    this.V.setProgress(.3);
    await this.V.nextFrame();
    if (this.disposed) return;
    this.show(startId, true);
    this.V.setProgress(1, 'Ready');
    await this.V.nextFrame(); await this.V.nextFrame();
    this.timer = window.setTimeout(() => { if (!this.disposed) this.V.loaderDone(); }, 250);
    this.set({ ready: true });
  }

  private build(id: string): LegacyModel {
    const hit = this.cache.get(id); if (hit) return hit;
    const build = this.C.build[id]; if (!build) throw new Error(`No model builder for "${id}"`);
    const m = build(); m.group.visible = false; this.view.root.add(m.group); this.cache.set(id, m); return m;
  }
  private box() {
    const cur = this.cur; if (!cur) throw new Error('No model');
    cur.group.updateMatrixWorld(true);
    const b = new this.T.Box3();
    for (const k of Object.keys(cur.parts)) { const p = cur.parts[k]; if (p) b.union(new this.T.Box3().setFromObject(p.obj)); }
    return b;
  }
  private dirFor(v: ViewKind): Vec3Like {
    const V3 = this.T.Vector3;
    if (v === 'top') return new V3(.001, 1, .1);
    if (v === 'front') return new V3(0, .12, 1);
    return new V3().fromArray(this.C.dir ?? [.6, .35, 1]);
  }

  show(id: string, instant = false): void {
    if (!this.C.models[id] || this.disposed) return;
    if (this.cur) this.cur.group.visible = false;
    this.cur = this.build(id); this.curId = id; this.cur.group.visible = true;
    this.view.select(null, false); this.tT = 0; this.aT = 0; this.mode = null;
    this.cur.update?.(0, 0, this.currentMode());
    this.view.registerParts(this.cur.parts); this.view.buildLabels();
    const fit = innerWidth < 700 ? (this.C.fit ?? 1.3) : (this.C.fit ? this.C.fit * .96 : 1.25);
    const f = this.view.setHome(this.box(), fit, this.dirFor('iso')); this.view.flyTo(f.pos, f.tgt, instant ? 0 : 900);
    this.view.controls.minDistance = .5; this.view.controls.maxDistance = 60;
    this.cur.update?.(0, 0, this.currentMode());
    this.chartDirty = true; this.lastStatus = '';
    this.set({ curId: id, mode: this.currentMode(), selected: null, slider: 0, view: 'iso' });
    this.status(true);
    history.replaceState(null, '', `#${id}`);
  }

  setView(v: ViewKind, quiet = false): void {
    this.set({ view: v });
    if (quiet) return;
    this.view.select(null, false);
    const f = this.view.frame(this.box(), v === 'iso' ? 1.0 : 1.05, this.dirFor(v)); this.view.flyTo(f.pos, f.tgt, 850);
  }
  reset(): void { this.view.select(null, false); this.setView('iso', true); this.view.reset(900); }
  toggleLabels(): void { const on = !this.state.labels; this.view.setLabels(on); this.set({ labels: on }); }
  toggleSpin(): void { const on = !this.state.spin; this.view.setAuto(on); this.set({ spin: on }); }
  toggleAction(): void { this.tT = this.tT > .5 ? 0 : 1; this.status(true); }
  setMode(m: string): void {
    this.mode = m; this.tT = 0; this.aT = 0; this.cur?.update?.(0, 0, m);
    this.set({ mode: m, slider: 0 }); this.status(true); this.chartDirty = true;
  }
  setSlider(v: number): void {
    const d = this.data(); this.tT = this.aT = v;
    this.cur?.update?.(d?.linear ? v : v * v * (3 - 2 * v), 0, this.currentMode());
    this.set({ slider: v }); this.status(true); this.chartDirty = true;
  }
  selectPart(id: string): void { if (this.view.sel === id) this.view.select(null, false); else this.view.select(id, true); }
  private onSelect(id: string | null): void { this.set({ selected: id }); }
  setChartCanvas(c: HTMLCanvasElement | null): void { this.chart = c; this.chartDirty = true; }
  markChartDirty(): void { this.chartDirty = true; }

  private action(): Action | null {
    const d = this.data(); let a = d?.act ?? this.C.act ?? null;
    if (typeof a === 'function') a = a(this.currentMode());
    return a;
  }
  private status(force: boolean): void {
    const d = this.data(); if (!d) return;
    const a = this.action(); const color = this.aT > .97 ? COLORS.done : this.aT < .03 ? COLORS.idle : COLORS.moving;
    if (!a) {
      const text = d.statusFn ? d.statusFn(this.aT, this.currentMode()) : (d.idle ?? 'Ready');
      this.lastStatus = text; this.set({ status: text, statusColor: color, hasAction: false });
      return;
    }
    const text = this.aT > .97 ? a.doneText : this.aT < .03 ? a.idleText : (this.tT > this.aT ? a.onText : a.offText);
    if (text !== this.lastStatus || force) this.lastStatus = text;
    this.set({ status: text, statusColor: color, hasAction: true, actionLabel: this.tT > .5 ? a.off : a.on });
  }

  /** Runs inside the render loop of the engine, not through React. */
  private frame(dt: number, time: number): void {
    if (this.disposed) return;
    let changed = false; const d = this.data();
    const sp = (d?.speed ? d.speed(this.currentMode(), this.tT) : (this.C.speed ?? .45)) * dt;
    if (Math.abs(this.aT - this.tT) > .0005) {
      this.aT += Math.max(-sp, Math.min(sp, this.tT - this.aT));
      if (Math.abs(this.aT - this.tT) < .004) this.aT = this.tT;
      changed = true;
    }
    const cur = this.cur;
    if (cur?.update && (changed || cur.tick)) { const e = d?.linear ? this.aT : this.aT * this.aT * (3 - 2 * this.aT); cur.update(e, time, this.currentMode()); if (changed) this.status(false); }
    if (changed || this.chartDirty || d?.chart?.live) { this.chartDirty = false; this.drawChart(); }
  }
  private drawChart(): void {
    const d = this.data(), cv = this.chart; if (!d?.chart || !cv?.parentElement) return;
    const w = cv.parentElement.clientWidth - 2; if (w < 40) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2), h = d.chart.h ?? 190;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = `${w}px`; cv.style.height = `${h}px`; }
    const x = cv.getContext('2d'); if (!x) return;
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
    d.chart.draw(x, w, h, this.aT, this.tT, this.currentMode());
  }

  dispose(): void {
    this.disposed = true; window.clearTimeout(this.timer); this.listeners.clear();
    try { this.view?.dispose(); } catch (e) { console.error('[SimulateX]', e); }
    this.cache.clear(); this.cur = null; delete (window as unknown as { CATAPI?: unknown }).CATAPI;
  }
}
