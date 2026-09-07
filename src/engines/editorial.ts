import type { Engine } from './types.js';
import { el } from './types.js';

// EDITORIAL — magazine spread. Multi-column, drop caps, pull quotes,
// oversized serif display, generous measure.
export const editorial: Engine = {
  id: 'editorial',
  name: 'Editorial',

  render(root, ds, c) {
    root.classList.add('engine-editorial');

    const hero = el('header', { class: 'ed-hero' }, [
      el('div', { class: 'ed-kicker', text: `${c.location}  ·  ${ds.meta.harmony} issue` }),
      el('h1', { class: 'ed-title', text: c.name }),
      el('p', { class: 'ed-role', text: c.role }),
    ]);

    // Lead paragraph with a drop cap via first-letter styling.
    const lead = el('section', { class: 'ed-lead' }, [
      el('p', { text: c.bio }),
    ]);

    // Pull quote.
    const quote = el('blockquote', { class: 'ed-pull' }, [
      el('p', { text: c.quote.text }),
      el('cite', { text: c.quote.author }),
    ]);

    // Projects as a running list with large running numbers.
    const projList = el('ol', { class: 'ed-projects' }, c.projects.map((p, i) =>
      el('li', {}, [
        el('span', { class: 'ed-num', text: `${String(i + 1).padStart(2, '0')}` }),
        el('div', {}, [
          el('h3', {}, [
            el('span', { text: p.name }),
            el('span', { class: 'ed-tag', text: `  ${p.tag}  ·  ${p.year}` }),
          ]),
          el('p', { class: 'ed-blurb', text: p.blurb }),
        ]),
      ]),
    ));

    // Stats as a footer strip.
    const stats = el('section', { class: 'ed-stats' }, c.stats.map((s) =>
      el('div', { class: 'ed-stat' }, [
        el('span', { class: 'ed-stat-value', text: s.value }),
        el('span', { class: 'ed-stat-label', text: s.label }),
      ]),
    ));

    // Sidebar-ish skills + links column.
    const side = el('aside', { class: 'ed-side' }, [
      el('h4', { text: 'Capabilities' }),
      el('ul', { class: 'ed-skills' }, c.skills.map((s) => el('li', { text: s }))),
      el('div', { class: 'ed-links' }, c.links.map((l) =>
        el('a', { href: l.href, text: l.label }),
      )),
    ]);

    const grid = el('div', { class: 'ed-grid' }, [lead, quote, projList, side]);

    root.append(hero, stats, grid);
  },
};
