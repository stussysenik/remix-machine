import { generateColors } from './color.js';
import { generateType } from './typography.js';
import { generateSpace } from './space.js';
import type { ColorSet } from './color.js';
import type { TypeSet } from './typography.js';
import type { SpaceSet } from './space.js';

export interface DesignSystem {
  colors: ColorSet;
  type: TypeSet;
  space: SpaceSet;
  meta: {
    harmony: string;
    mood: string;
    seed: string;
  };
}

const MOODS = ['Editorial', 'Brutal', 'Glass', 'Sovereign', 'Terminal', 'Bauhaus', 'Liminal', 'Safari', 'Flux', 'Monolith'];

/** A tiny seedable PRNG (mulberry32) so a seed reproduces a whole system. */
export function mulberry32(seed: number): () => number {
  let a = seed | 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomSeed(): string {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

export function buildSystem(rng: () => number, seed: string): DesignSystem {
  const colors = generateColors(rng);
  const type = generateType(rng);
  const space = generateSpace(rng, isDark(colors.bg));
  const harmony = MOODS[Math.floor(rng() * MOODS.length)];

  return {
    colors,
    type,
    space,
    meta: { harmony, mood: harmony, seed },
  };
}

function isDark(bg: string): boolean {
  const m = bg.match(/(\d+\.?\d*)%\s*\)?$/);
  return m ? parseFloat(m[1]) < 50 : false;
}
