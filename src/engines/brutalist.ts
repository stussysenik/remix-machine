import type { Engine } from './types.js';
import { el } from './types.js';

// BRUTALIST — hard edges, chunky borders, monospace, raw grid, no radius.
// Loud, structural, deliberately un-pretty.
export const brutalist: Engine = {
  id: 'brutalist',
  name: 'Brutalist',

  render(root, ds, c) {
    root.classList.add('engine-brutalist');

    const marquee = el('div', { class: 'br-mrq' }, [
      el('span', { text: `${c.name}  //  ${c.role}  //  ${c.location}  //  ${ds.meta.harmony}  //  ` }),
      el('span', { text: `${c.name}  //  ${c.role}  //  ${c.location}  //  ${ds.meta.harmony}  //  ` }),
    ]);

    const grid = el('div', { class: 'br-grid' }, [
      // Name block — huge, boxed.
      el('section', { class: 'br-block br-name' }, [
        el('span', { class: 'br-tag', text: 'IDENT' }),
        el('h1', { text: c.name }),
        el('p', { class: 'br-sub', text: c.role }),
      ]),

      // Bio block.
      el('section', { class: 'br-block br-bio' }, [
        el('span', { class: 'br-tag', text: '> BIO' }),
        el('p', { text: c.bio }),
      ]),

      // Stats — 2x2.
      el('section', { class: 'br-block br-stats' }, [
        el('span', { class: 'br-tag', text: 'METRICS' }),
        el('div', { class: 'br-stats-grid' }, c.stats.map((s) =>
          el('div', { class: 'br-stat' }, [
            el('span', { class: 'br-stat-v', text: s.value }),
            el('span', { class: 'br-stat-l', text: s.label }),
          ]),
        )),
      ]),

      // Projects — stacked rows.
      el('section', { class: 'br-block br-proj' }, [
        el('span', { class: 'br-tag', text: 'WORK' }),
        ...c.projects.map((p) =>
          el('div', { class: 'br-row' }, [
            el('span', { class: 'br-row-year', text: p.year }),
            el('span', { class: 'br-row-name', text: p.name }),
            el('span', { class: 'br-row-tag', text: p.tag }),
          ]),
        ),
      ]),

      // Skills — tag wall.
      el('section', { class: 'br-block br-skills' }, [
        el('span', { class: 'br-tag', text: 'STACK' }),
        el('div', { class: 'br-tags' }, c.skills.map((s) =>
          el('span', { class: 'br-chip', text: s }),
        )),
      ]),

      // Quote.
      el('section', { class: 'br-block br-quote' }, [
        el('span', { class: 'br-tag', text: 'MEMO' }),
        el('blockquote', { text: c.quote.text }),
      ]),

      // Links.
      el('section', { class: 'br-block br-links' }, [
        el('span', { class: 'br-tag', text: 'LINKS' }),
        el('nav', {}, c.links.map((l) => el('a', { href: l.href, text: `[ ${l.label} ]` }))),
      ]),
    ]);

    root.append(marquee, grid);
  },
};
