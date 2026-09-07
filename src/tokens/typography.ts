// Typography generator — picks a font pairing + a modular scale so type
// feels engineered, not arbitrary.

export interface TypeSet {
  heading: string;   // CSS font-family for headings
  body: string;      // CSS font-family for body
  mono: string;
  scale: number;     // modular ratio
  base: number;      // px base size
  weightHeading: number;
  weightBody: number;
  letterSpacingHeading: string;
  lineHeight: number;
}

// Curated pairings — display + neutral. Loaded via Google Fonts at runtime.
const PAIRINGS: Array<{ heading: string; body: string; mood: string }> = [
  { heading: "'Playfair Display', Georgia, serif", body: "'Inter', system-ui, sans-serif", mood: 'editorial' },
  { heading: "'Space Grotesk', system-ui, sans-serif", body: "'Space Grotesk', system-ui, sans-serif", mood: 'geometric' },
  { heading: "'Syne', system-ui, sans-serif", body: "'Inter', system-ui, sans-serif", mood: 'avant' },
  { heading: "'JetBrains Mono', monospace", body: "'JetBrains Mono', monospace", mood: 'mono' },
  { heading: "'Bricolage Grotesque', system-ui, sans-serif", body: "'Inter', system-ui, sans-serif", mood: 'blob' },
  { heading: "'Instrument Serif', Georgia, serif", body: "'Inter', system-ui, sans-serif", mood: 'fancy' },
  { heading: "'Archivo Black', system-ui, sans-serif", body: "'Archivo', system-ui, sans-serif", mood: 'heavy' },
  { heading: "'DM Serif Display', Georgia, serif", body: "'DM Sans', system-ui, sans-serif", mood: 'classic' },
  { heading: "'Cabinet Grotesk', system-ui, sans-serif", body: "'Inter', system-ui, sans-serif", mood: 'clean' },
  { heading: "'Fraunces', Georgia, serif", body: "'Work Sans', system-ui, sans-serif", mood: 'soft' },
];

const SCALES = [1.125, 1.2, 1.25, 1.333, 1.414, 1.5, 1.618];
const MONO = "'JetBrains Mono', 'Fira Code', ui-monospace, monospace";

export function generateType(rng: () => number): TypeSet {
  const pairing = PAIRINGS[Math.floor(rng() * PAIRINGS.length)];
  const scale = SCALES[Math.floor(rng() * SCALES.length)];
  const base = 15 + Math.floor(rng() * 4); // 15–18px
  const tight = rng() > 0.5;

  return {
    heading: pairing.heading,
    body: pairing.body,
    mono: MONO,
    scale,
    base,
    weightHeading: rng() > 0.6 ? 800 : 700,
    weightBody: rng() > 0.5 ? 400 : 300,
    letterSpacingHeading: tight ? '-0.03em' : '0.01em',
    lineHeight: 1.2 + rng() * 0.5,
  };
}
