import type { DesignSystem } from './index.js';

/** Inject the design system as CSS custom properties on :root. */
export function applyCssVars(ds: DesignSystem): void {
  const { colors, type, space } = ds;
  const r = document.documentElement;

  const set = (k: string, v: string | number) =>
    r.style.setProperty(`--${k}`, String(v));

  // Colors
  set('bg', colors.bg);
  set('surface', colors.surface);
  set('surface-alt', colors.surfaceAlt);
  set('text', colors.text);
  set('text-muted', colors.textMuted);
  set('accent', colors.accent);
  set('accent-2', colors.accent2);
  set('accent-3', colors.accent3);
  set('border', colors.border);

  // Type
  set('font-heading', type.heading);
  set('font-body', type.body);
  set('font-mono', type.mono);
  set('type-scale', type.scale);
  set('type-base', `${type.base}px`);
  set('weight-heading', type.weightHeading);
  set('weight-body', type.weightBody);
  set('tracking-heading', type.letterSpacingHeading);
  set('line-height', type.lineHeight);

  // Modular scale sizes
  const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'];
  sizes.forEach((name, i) => {
    const exp = i - 2; // xs = -2, sm = -1, md = 0, lg = +1 ...
    set(`size-${name}`, `${type.base * Math.pow(type.scale, exp)}px`);
  });

  // Space
  set('unit', `${space.unit}px`);
  set('radius-sm', space.radiusSm);
  set('radius-md', space.radiusMd);
  set('radius-lg', space.radiusLg);
  set('shadow-sm', space.shadows.sm);
  set('shadow-md', space.shadows.md);
  set('shadow-lg', space.shadows.lg);
  set('shadow-accent', space.shadows.accent);
  set('border-width', `${space.borderWidth}px`);
  set('style', space.style);

  // A few computed convenience tokens
  set('pad', `${space.unit * 4}px`);
  set('pad-lg', `${space.unit * 8}px`);
  set('gap', `${space.unit * 3}px`);
  set('gap-lg', `${space.unit * 6}px`);
}
