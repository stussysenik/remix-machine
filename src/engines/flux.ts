import type { Engine } from './types.js';
import { el } from './types.js';

// FLUX — overlapping cards, slight rotations, layered depth, sticky-note
// chaos held together by the token system. The most "remix" of the set.
export const flux: Engine = {
  id: 'flux',
  name: 'Flux',

  render(root, ds, c) {
    root.classList.add('engine-flux');

    // Name — huge, tilted hero.
    const hero = el('div', { class: 'fx-hero' }, [
      el('span', { class: 'fx-kicker', text: `${c.location}  ·  ${ds.meta.harmony}` }),
      el('h1', { text: c.name }),
      el('p', { class: 'fx-role', text: c.role }),
    ]);

    // Bio card.
    const bio = el('div', { class: 'fx-card fx-bio' }, [
      el('h3', { text: 'About' }),
      el('p', { text: c.bio }),
    ]);

    // Quote card — accent, rotated the other way.
    const quote = el('div', { class: 'fx-card fx-quote' }, [
      el('blockquote', { text: c.quote.text }),
      el('cite', { text: c.quote.author }),
    ]);

    // Projects — scattered cards.
    const projCards = c.projects.map((p, i) =>
      el('div', { class: 'fx-card fx-proj', style: `z-index: ${10 + i}` }, [
        el('span', { class: 'fx-proj-year', text: p.year }),
        el('h3', { text: p.name }),
        el('span', { class: 'fx-proj-tag', text: p.tag }),
        el('p', { text: p.blurb }),
      ]),
    );

    // Stats — a row of pills.
    const stats = el('div', { class: 'fx-stats' }, c.stats.map((s) =>
      el('div', { class: 'fx-stat' }, [
        el('span', { class: 'fx-stat-v', text: s.value }),
        el('span', { class: 'fx-stat-l', text: s.label }),
      ]),
    ));

    // Skills — ribbon.
    const skills = el('div', { class: 'fx-skills' }, [
      el('span', { class: 'fx-skills-label', text: '· skills' }),
      el('div', { class: 'fx-skills-track' }, c.skills.map((s) =>
        el('span', { class: 'fx-chip', text: s }),
      )),
    ]);

    // Links — bottom bar.
    const links = el('nav', { class: 'fx-links' }, c.links.map((l) =>
      el('a', { href: l.href, text: l.label }),
    ));

    const scatter = el('div', { class: 'fx-scatter' }, [bio, quote, ...projCards]);
    root.append(hero, scatter, stats, skills, links);
  },
};
