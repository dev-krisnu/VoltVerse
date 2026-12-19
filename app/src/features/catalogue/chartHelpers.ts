/** Chart drawing helpers that the model data files call as window.CATCHART (ported from the old cat-app.js, now theme-aware). */
interface GridOpts { l?: number; b?: number; t?: number; r?: number; nx?: number; ny?: number; yl?: (v: number) => string; xl?: (v: number) => string; xt?: string }
const light = () => document.documentElement.getAttribute('data-theme') === 'light';

export function installChartHelpers(): void {
  window.CATCHART = {
    grid(x: CanvasRenderingContext2D, w: number, h: number, o: GridOpts = {}) {
      const l = o.l ?? 36, b = o.b ?? 24, t = o.t ?? 10, r = o.r ?? 10, ny = o.ny ?? 4, nx = o.nx ?? 5, lt = light();
      x.strokeStyle = lt ? 'rgba(15,26,46,.14)' : 'rgba(148,163,184,.14)'; x.lineWidth = 1; x.fillStyle = lt ? '#475569' : '#7d90a8';
      x.font = '10.5px Inter,Arial,sans-serif'; x.textAlign = 'right'; x.textBaseline = 'middle';
      for (let i = 0; i <= ny; i++) { const yy = t + (h - t - b) * i / ny; x.beginPath(); x.moveTo(l, yy); x.lineTo(w - r, yy); x.stroke(); if (o.yl) x.fillText(o.yl(1 - i / ny), l - 5, yy); }
      x.textAlign = 'center'; x.textBaseline = 'top';
      for (let i = 0; i <= nx; i++) { const xx = l + (w - l - r) * i / nx; x.beginPath(); x.moveTo(xx, t); x.lineTo(xx, h - b); x.stroke(); if (o.xl) x.fillText(o.xl(i / nx), xx, h - b + 5); }
      x.strokeStyle = lt ? 'rgba(15,26,46,.45)' : 'rgba(148,163,184,.45)'; x.beginPath(); x.moveTo(l, t); x.lineTo(l, h - b); x.lineTo(w - r, h - b); x.stroke();
      if (o.xt) { x.fillStyle = lt ? '#334155' : '#93a4b8'; x.textAlign = 'right'; x.textBaseline = 'bottom'; x.fillText(o.xt, w - r, h - 1); }
      return { l, t, r: w - r, b: h - b, w: w - l - r, h: h - t - b };
    },
    line(x: CanvasRenderingContext2D, pts: [number, number][], col: string, wd?: number, dash?: number[]) {
      if (!pts.length) return; x.save(); x.strokeStyle = col; x.lineWidth = wd ?? 2; x.lineJoin = 'round'; x.setLineDash(dash ?? []); x.beginPath();
      pts.forEach((p, i) => { if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); }); x.stroke(); x.restore();
    },
    dot(x: CanvasRenderingContext2D, px: number, py: number, col: string) {
      x.save(); x.fillStyle = col; x.shadowColor = col; x.shadowBlur = 10; x.beginPath(); x.arc(px, py, 4.5, 0, 7); x.fill(); x.restore();
    },
  };
}
