import type { Engine } from './types.js';
import { el } from './types.js';

// SWISS / BAUHAUS — strict modular grid, geometric, primary-color blocks,
// asymmetric balance, lots of white space, systematic.
export const swiss: Engine = {
  id: 'swiss',
  name: 'Swiss',

  render(root, ds, c) {
    root.classList.add('engine-swiss');

    // Decorative geometric shapes driven by accent colors.
    const shapes = el('div', { class: 'sw-shapes' }, [
      el('div', { class: 'sw-circle' }),
      el('div', { class: 'sw-bar' }),
      el('div', { class: 'sw-square' }),
    ]);

    const header = el('header', { class: 'sw-head' }, [
      el('div', { class: 'sw-col' }, [
        el('h1', { text: c.name }),
        el('p', { class: 'sw-role', text: c.role }),
      ]),
      el('div', { class: 'sw-col sw-loc' }, [
        el('span', { text: c.location }),
        el('span', { class: 'sw-sep' }),
        el('span', { text: ds.meta.harmony }),
      ]),
    ]);

    const lead = el('section', { class: 'sw-lead' }, [
      el('p', { text: c.bio }),
    ]);

    // Projects in a strict 2-col grid with row rules.
    const projects = el('section', { class: 'sw-projects' }, [
      el('h2', { class: 'sw-section-title', text: 'Selected Work' }),
      el('div', { class: 'sw-proj-grid' }, c.projects.map((p) =>
        el('article', { class: 'sw-proj' }, [
          el('span', { class: 'sw-proj-year', text: p.year }),
          el('h3', { text: p.name }),
          el('span', { class: 'sw-proj-tag', text: p.tag }),
          el('p', { text: p.blurb }),
        ]),
      )),
    ]);

    // Stats — full-bleed band.
    const stats = el('section', { class: 'sw-stats' }, c.stats.map((s) =>
      el('div', { class: 'sw-stat' }, [
        el('span', { class: 'sw-stat-v', text: s.value }),
        el('span', { class: 'sw-stat-l', text: s.label }),
      ]),
    ));

    // Footer: skills + links + quote.
    const footer = el('footer', { class: 'sw-foot' }, [
      el('div', {}, [
        el('h4', { text: 'Expertise' }),
        el('ul', { class: 'sw-skills' }, c.skills.map((s) => el('li', { text: s }))),
      ]),
      el('div', {}, [
        el('h4', { text: 'Connect' }),
        el('nav', { class: 'sw-links' }, c.links.map((l) => el('a', { href: l.href, text: l.label }))),
      ]),
      el('div', { class: 'sw-quote' }, [
        el('blockquote', { text: c.quote.text }),
      ]),
    ]);

    root.append(shapes, header, lead, projects, stats, footer);
  },
};
