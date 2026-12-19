import { z } from 'zod';

/** Pages listed in data/catalogue.json (generated from the old pages by tools/export-catalogue.mjs). */
export const CataloguePageSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  file: z.string().regex(/\.html$/),
  title: z.string().min(1),
  sub: z.string(),
  icon: z.string().nullable(),
  nav: z.array(z.object({ file: z.string(), icon: z.string().nullable(), label: z.string(), current: z.boolean() })),
  scripts: z.array(z.string().regex(/^[a-z0-9-]+\.js$/)).min(1),
});
export const CatalogueSchema = z.array(CataloguePageSchema);
export type CataloguePage = z.infer<typeof CataloguePageSchema>;

/* ---- the old viewer engine (js/vk-engine.js) and model data (js/*-data.js, *-models.js) ---- */
export interface Vec3Like { x: number; y: number; z: number }
export interface Box3Like { union(b: Box3Like): Box3Like; setFromObject(o: unknown): Box3Like }
export interface PartEntry { obj: unknown; label: string; zoom?: number }
export type PartMap = Record<string, PartEntry>;
export interface LegacyModel {
  group: { visible: boolean; updateMatrixWorld(force: boolean): void };
  parts: PartMap;
  tick?: boolean;
  update?(t: number, time: number, mode: string | null): void;
}
export interface Action { on: string; off: string; idleText: string; onText: string; offText: string; doneText: string }
export interface CatChart { title: string; h?: number; note?: string; live?: boolean; draw(ctx: CanvasRenderingContext2D, w: number, h: number, a: number, t: number, mode: string | null): void }
export interface CatSlider { title?: string; label: string; fmt?(v: number): string }
export interface CatModelData {
  title: string; short?: string; std?: string; desc: string;
  rating?: [string, string][]; principle?: string;
  modes?: [string, string][]; modesTitle?: string; modeInfo?: Record<string, string>;
  slider?: CatSlider; chart?: CatChart; parts?: Record<string, string>;
  pros?: string[]; rows?: [string, string][]; table?: { title: string; head: string[]; body: string[][] };
  html?: string; facts?: string[]; idle?: string; linear?: boolean;
  act?: Action | ((mode: string | null) => Action | null);
  statusFn?(a: number, mode: string | null): string;
  speed?(mode: string | null, t: number): number;
}
export interface CatConfig {
  order: string[]; models: Record<string, CatModelData>; build: Record<string, () => LegacyModel>;
  generic?: Record<string, string>; act?: Action | ((mode: string | null) => Action | null);
  viewer?: Record<string, unknown>; dir?: [number, number, number]; fit?: number; speed?: number;
  principleTitle?: string; prosTitle?: string; rowsTitle?: string;
  extra?(d: CatModelData, id: string): string | undefined;
  afterRender?(id: string, el: HTMLElement): void;
}
export interface LegacyView {
  root: { add(o: unknown): void }; sel: string | null; onSelect: ((id: string | null) => void) | null;
  hooks: ((dt: number, time: number) => void)[];
  controls: { minDistance: number; maxDistance: number };
  frame(box: Box3Like, k: number, dir: Vec3Like): { pos: Vec3Like; tgt: Vec3Like };
  setHome(box: Box3Like, k: number, dir: Vec3Like): { pos: Vec3Like; tgt: Vec3Like };
  flyTo(pos: Vec3Like, tgt: Vec3Like, ms: number): void;
  select(id: string | null, zoom: boolean): void;
  registerParts(p: PartMap): void; buildLabels(): void; setLabels(on: boolean): void; setAuto(on: boolean): void;
  reset(ms: number): void; dispose(): void;
}
export interface Vk {
  viewer(el: HTMLElement, opts: Record<string, unknown>): LegacyView;
  setProgress(p: number, text?: string): void; loaderDone(): void; nextFrame(): Promise<void>;
}
export interface ThreeLike { Box3: new () => Box3Like; Vector3: new (x?: number, y?: number, z?: number) => Vec3Like & { fromArray(a: number[]): Vec3Like } }
declare global {
  interface Window { THREE?: ThreeLike; VK?: Vk; CAT?: CatConfig; CATCHART?: unknown }
}
