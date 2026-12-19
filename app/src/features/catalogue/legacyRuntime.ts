import type { CatConfig } from './types';

/**
 * The 3D engine and the model code of the old site are plain scripts that use global THREE.
 * They are kept as they are (see docs/MIGRATION_PLAN.md) and loaded here, on demand, only when a model page opens.
 */
const engine: { p: Promise<void> | null } = { p: null };

function appendScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const el = document.createElement('script');
    el.src = src; el.async = false;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error(`Could not load ${src}`));
    document.head.appendChild(el);
  });
}

async function inOrder(srcs: string[]): Promise<void> { for (const s of srcs) await appendScript(s); }

export function loadEngine(): Promise<void> {
  engine.p ??= inOrder(['/vendor/three.min.js', '/vendor/OrbitControls.js', '/js/vk-engine.js', '/js/kit.js']).catch(e => { engine.p = null; throw e; });
  return engine.p;
}

const readCat = (): CatConfig | undefined => window.CAT;

/** Topic scripts run on every visit: each one assigns window.CAT, so a cached run would leave another topic's data behind. */
export async function loadTopic(scripts: string[]): Promise<CatConfig> {
  delete window.CAT;
  await inOrder(scripts.map(s => `/js/${s}`));
  const cfg = readCat();
  if (!cfg || !Array.isArray(cfg.order) || !cfg.models || !cfg.build) throw new Error('The model data could not be read.');
  return cfg;
}
