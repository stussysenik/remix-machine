import type { Engine } from './types.js';
import { el } from './types.js';

// BENTO — asymmetric grid of cards. Big hero tile, scattered project
// tiles, stats as a row, skills as a cloud. Dashboard-as-portfolio.
export const bento: Engine = {
  id: 'bento',
  name: 'Bento',

  render(root, _ds, c) {
    root.classList.add('engine-bento');

    const cards: HTMLElement[] = [];

    // Hero — spans 2 cols.
    cards.push(el('section', { class: 'bn-card bn-hero' }, [
      el('span', { class: 'bn-kicker', text: c.location }),
      el('h1', { text: c.name }),
      el('p', { class: 'bn-role', text: c.role }),
      el('p', { class: 'bn-bio', text: c.bio }),
    ]));

    // Quote — tall accent card.
    cards.push(el('section', { class: 'bn-card bn-quote' }, [
      el('span', { class: 'bn-accent-mark', text: '❝' }),
      el('blockquote', { text: c.quote.text }),
      el('cite', { text: c.quote.author }),
    ]));

    // Projects — each its own tile.
    c.projects.forEach((p) => {
      cards.push(el('section', { class: 'bn-card bn-proj' }, [
        el('span', { class: 'bn-proj-year', text: p.year }),
        el('h3', { text: p.name }),
        el('span', { class: 'bn-proj-tag', text: p.tag }),
        el('p', { text: p.blurb }),
      ]));
    });

    // Stats — horizontal row card.
    cards.push(el('section', { class: 'bn-card bn-stats' }, [
      el('h4', { text: 'By the numbers' }),
      el('div', { class: 'bn-stats-row' }, c.stats.map((s) =>
        el('div', {}, [
          el('span', { class: 'bn-stat-v', text: s.value }),
          el('span', { class: 'bn-stat-l', text: s.label }),
        ]),
      )),
    ]));

    // Skills — cloud card.
    cards.push(el('section', { class: 'bn-card bn-skills' }, [
      el('h4', { text: 'Toolkit' }),
      el('div', { class: 'bn-cloud' }, c.skills.map((s) =>
        el('span', { class: 'bn-chip', text: s }),
      )),
    ]));

    // Links — nav card.
    cards.push(el('section', { class: 'bn-card bn-links' }, [
      el('nav', { class: 'bn-nav' }, c.links.map((l) =>
        el('a', { href: l.href, text: l.label }, [
          el('span', { class: 'bn-arrow', text: '↗' }),
        ]),
      )),
    ]));

    const grid = el('div', { class: 'bn-grid' }, cards);
    root.append(grid);
  },
};
