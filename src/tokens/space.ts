// Spacing + geometry generator. Radii, shadows, borders — the "texture"
// layer that makes a system feel soft, brutal, glassy, or sharp.

import { pick } from './color.js';

export interface SpaceSet {
  unit: number;      // base px unit
  radiusSm: string;
  radiusMd: string;
  radiusLg: string;
  radiusPill: boolean;
  shadows: {
    sm: string;
    md: string;
    lg: string;
    accent: string;
  };
  borderWidth: number;
  style: 'soft' | 'brutal' | 'glass' | 'sharp' | 'none';
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function generateSpace(rng: () => number, bgIsDark: boolean): SpaceSet {
  const style = pick<SpaceSet['style']>([
    'soft', 'brutal', 'glass', 'sharp', 'none',
  ], rng);
  const unit = pick([4, 6, 8, 10], rng);

  // Radius philosophy is a spectrum per style.
  const radiusFor = (size: 'sm' | 'md' | 'lg'): string => {
    const map: Record<SpaceSet['style'], Record<string, number[]>> = {
      soft:   { sm: [4, 8],  md: [10, 16], lg: [20, 32] },
      brutal: { sm: [0, 0],  md: [0, 0],   lg: [0, 4]  },
      glass:  { sm: [8, 12], md: [14, 20], lg: [24, 40] },
      sharp:  { sm: [0, 2],  md: [2, 4],   lg: [4, 8]  },
      none:   { sm: [0, 0],  md: [0, 0],   lg: [0, 0]  },
    };
    const [lo, hi] = map[style][size];
    return `${lerp(lo, hi, rng())}px`;
  };

  // Shadow philosophy.
  const shadowColor = bgIsDark
    ? '0 0% 0%'
    : '0 0% 50%';
  const shadows = {
    sm: `0 1px 2px hsl(${shadowColor} / 0.10)`,
    md: style === 'brutal'
      ? `4px 4px 0 0 hsl(0 0% 0% / 0.8)`
      : `0 4px 14px hsl(${shadowColor} / 0.12)`,
    lg: style === 'brutal'
      ? `8px 8px 0 0 hsl(0 0% 0% / 0.7)`
      : `0 12px 40px hsl(${shadowColor} / 0.18)`,
    accent: `0 8px 30px hsl(0 0% 0% / 0.15)`,
  };

  const borderWidth = style === 'brutal' ? 2 + Math.floor(rng() * 2) : 1;

  return {
    unit,
    radiusSm: radiusFor('sm'),
    radiusMd: radiusFor('md'),
    radiusLg: radiusFor('lg'),
    radiusPill: style === 'glass' || rng() > 0.7,
    shadows,
    borderWidth,
    style,
  };
}
