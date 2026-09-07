import './style.css';
import { buildSystem, mulberry32, randomSeed } from './tokens/index.js';
import { applyCssVars } from './tokens/css.js';
import { pickEngine } from './engines/index.js';
import { content } from './content/site.js';
import { el } from './engines/types.js';

// ── Remix Machine ──────────────────────────────────────────────────────
// Every refresh: new seed → new design system → new layout engine.
// Same content, entirely different structure + skin.

// The hack IS the refresh: every page load is a brand-new remix.
// Only a ?seed=XYZ in the URL reproduces a specific look (so you can
// share or revisit one you loved).

function currentSeed(): string {
  const params = new URLSearchParams(location.search);
  if (params.get('seed')) return params.get('seed')!;
  return randomSeed();
}

function seedToNum(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return h >>> 0;
}

function remix(seedOverride?: string): void {
  const seed = seedOverride ?? randomSeed();
  const rng = mulberry32(seedToNum(seed));
  const ds = buildSystem(rng, seed);
  const engine = pickEngine(rng);

  // Inject tokens as CSS variables.
  applyCssVars(ds);

  // Reset page state.
  const root = document.getElementById('app')!;
  root.className = '';
  root.innerHTML = '';
  document.body.dataset.engine = engine.id;

  // Render the chosen engine.
  engine.render(root, ds, content);

  // HUD — shows what you're looking at + lets you remix / save a seed.
  renderHud(seed, engine.id, ds.meta.harmony);
}

function renderHud(seed: string, engineId: string, harmony: string): void {
  const existing = document.getElementById('hud');
  if (existing) existing.remove();

  const seedEl = el('code', { class: 'hud-seed', title: 'copy shareable link', text: seed });
  seedEl.addEventListener('click', () => {
    const url = new URL(location.href);
    url.searchParams.set('seed', seed);
    history.replaceState({}, '', url);
    navigator.clipboard?.writeText(url.href).then(
      () => seedEl.classList.add('copied'),
      () => {},
    );
    setTimeout(() => seedEl.classList.remove('copied'), 1200);
  });

  const hud = el('div', { id: 'hud' }, [
    el('div', { class: 'hud-left' }, [
      el('span', { class: 'hud-dot' }),
      el('span', { class: 'hud-engine', text: engineId.toUpperCase() }),
      el('span', { class: 'hud-sep', text: '·' }),
      el('span', { class: 'hud-harmony', text: harmony }),
    ]),
    el('div', { class: 'hud-right' }, [
      seedEl,
      el('button', { class: 'hud-btn', type: 'button' }, [el('span', { text: 'remix' })]),
    ]),
  ]);

  hud.querySelector('button')!.addEventListener('click', () => {
    // Animate out, then remix.
    document.body.classList.add('is-remixing');
    setTimeout(() => {
      remix();
      document.body.classList.remove('is-remixing');
    }, 250);
  });

  document.body.append(hud);
}

// ── Boot ───────────────────────────────────────────────────────────────
remix(currentSeed());

// Keyboard: press R to remix without reload.
window.addEventListener('keydown', (e) => {
  if (e.key === 'r' && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    remix();
  }
});
