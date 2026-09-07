// Color system generator. Everything is HSL-derived so harmonies are
// mathematically real — each refresh gets a coherent palette, not noise.

export interface ColorSet {
  bg: string;        // page background
  surface: string;   // cards / panels
  surfaceAlt: string;
  text: string;      // primary text
  textMuted: string;
  accent: string;    // primary accent
  accent2: string;   // secondary accent
  accent3: string;   // tertiary pop
  border: string;
}

export type Harmony =
  | 'analogous'
  | 'complementary'
  | 'triadic'
  | 'split-complementary'
  | 'tetradic'
  | 'monochrome';

const HARMONIES: Harmony[] = [
  'analogous',
  'complementary',
  'triadic',
  'split-complementary',
  'tetradic',
  'monochrome',
];

export const pick = <T>(arr: T[], rng: () => number): T =>
  arr[Math.floor(rng() * arr.length)];

export const range = (min: number, max: number, rng: () => number): number =>
  min + rng() * (max - min);

/** Format HSL, allowing alpha via hsla. */
const hsl = (h: number, s: number, l: number, a?: number): string => {
  const hue = ((h % 360) + 360) % 360;
  return a === undefined
    ? `hsl(${hue.toFixed(1)} ${s.toFixed(1)}% ${l.toFixed(1)}%)`
    : `hsl(${hue.toFixed(1)} ${s.toFixed(1)}% ${l.toFixed(1)}% / ${a})`;
};

/**
 * Generate a full palette from a single base hue + a harmonic scheme.
 * Lightness/saturation roles are randomized per-call so the same hue
 * can read as neon, pastel, earthy, or ink-dark.
 */
export function generateColors(rng: () => number): ColorSet {
  const baseHue = rng() * 360;
  const harmony = pick(HARMONIES, rng);

  // Decide the "mood" — controls the lightness curve of the whole system.
  const mood = pick<'dark' | 'light' | 'contrast' | 'pastel' | 'neon'>(
    ['dark', 'light', 'contrast', 'pastel', 'neon'],
    rng,
  );

  const satBase = range(45, 90, rng);
  const satMuted = range(15, 35, rng);

  // Hue offsets per harmony.
  const offsets: Record<Harmony, number[]> = {
    analogous: [0, 30, 60],
    complementary: [0, 180],
    triadic: [0, 120, 240],
    'split-complementary': [0, 150, 210],
    tetradic: [0, 90, 180, 270],
    monochrome: [0],
  };

  const hues = offsets[harmony].map((o) => baseHue + o);
  const [h1, h2, h3, h4] = [
    hues[0],
    hues[1] ?? hues[0] + 40,
    hues[2] ?? hues[0] + 180,
    hues[3] ?? hues[0] + 220,
  ];

  // Lightness palettes per mood.
  const L: Record<string, { bg: number; surface: number; text: number }> = {
    dark: { bg: range(4, 9, rng), surface: range(11, 17, rng), text: range(90, 97, rng) },
    light: { bg: range(97, 100, rng), surface: range(92, 97, rng), text: range(8, 16, rng) },
    contrast: { bg: range(98, 100, rng), surface: range(4, 8, rng), text: range(95, 99, rng) },
    pastel: { bg: range(94, 98, rng), surface: range(88, 94, rng), text: range(18, 28, rng) },
    neon: { bg: range(3, 7, rng), surface: range(10, 14, rng), text: range(88, 96, rng) },
  };
  const l = L[mood];

  const accentSat = mood === 'pastel' ? satBase * 0.8 : satBase;
  const accentLight = mood === 'dark' || mood === 'neon' ? 60 : 50;

  return {
    bg: hsl(h1, satMuted * 0.4, l.bg),
    surface: hsl(h1, satMuted * 0.5, l.surface),
    surfaceAlt: hsl(h2, satMuted * 0.6, l.surface + (l.text > 50 ? -3 : 3)),
    text: hsl(h1, satMuted * 0.3, l.text),
    textMuted: hsl(h1, satMuted * 0.25, l.text > 50 ? l.text - 35 : l.text + 35),
    accent: hsl(h1, accentSat, accentLight),
    accent2: hsl(h2, accentSat * 0.9, accentLight),
    accent3: hsl(h3, accentSat * 0.85, accentLight + 5),
    border: hsl(h4, satMuted * 0.4, l.text > 50 ? l.text - 15 : l.text + 15, 0.18),
  };
}
