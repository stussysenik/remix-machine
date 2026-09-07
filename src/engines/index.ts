import type { Engine } from './types.js';
import { editorial } from './editorial.js';
import { brutalist } from './brutalist.js';
import { terminal } from './terminal.js';
import { bento } from './bento.js';
import { swiss } from './swiss.js';
import { flux } from './flux.js';

export const engines: Engine[] = [editorial, brutalist, terminal, bento, swiss, flux];

export function pickEngine(rng: () => number): Engine {
  return engines[Math.floor(rng() * engines.length)];
}
