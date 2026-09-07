import type { Engine } from './types.js';
import { el } from './types.js';

// TERMINAL — monospace, command-line aesthetic, scanline, typed feel.
// Everything reads like output from a shell that knows design.
export const terminal: Engine = {
  id: 'terminal',
  name: 'Terminal',

  render(root, ds, c) {
    root.classList.add('engine-terminal');

    const $ = (cmd: string, out: (Node | string)[]) =>
      el('div', { class: 'tm-line' }, [
        el('span', { class: 'tm-prompt', text: `$ ${cmd}` }),
        ...out,
      ]);

    const body = el('div', { class: 'tm-body' }, [
      $('whoami', [el('strong', { text: c.name })]),
      $('role --long', [el('span', { text: `${c.role} @ ${c.location}` })]),
      $('cat bio.txt', [el('p', { class: 'tm-out', text: c.bio })]),
      $('ls -la work/', c.projects.map((p) =>
        el('div', { class: 'tm-ls' }, [
          el('span', { class: 'tm-perm', text: p.year }),
          el('span', { class: 'tm-fname', text: `${p.name.toLowerCase().replace(/\s+/g, '.')}` }),
          el('span', { class: 'tm-desc', text: `# ${p.tag} — ${p.blurb}` }),
        ]),
      )),
      $('skills --list', [
        el('code', { class: 'tm-skills', text: c.skills.join('   ') }),
      ]),
      $('uptime --stats', [
        el('div', { class: 'tm-stats' }, c.stats.map((s) =>
          el('span', { class: 'tm-stat', text: `${s.value} ${s.label}  ` }),
        )),
      ]),
      $('fortune', [el('em', { class: 'tm-quote', text: `> ${c.quote.text}` })]),
      $('links', [
        el('nav', { class: 'tm-links' }, c.links.map((l) =>
          el('a', { href: l.href, text: `→ ${l.label}` }),
        )),
      ]),
      el('div', { class: 'tm-cursor' }, [
        el('span', { class: 'tm-prompt', text: '$ _' }),
      ]),
    ]);

    const chrome = el('div', { class: 'tm-chrome' }, [
      el('span', { class: 'tm-dot' }),
      el('span', { class: 'tm-dot' }),
      el('span', { class: 'tm-dot' }),
      el('span', { class: 'tm-title', text: `portfolio — ${ds.meta.harmony.toLowerCase()} — bash` }),
    ]);

    const wrap = el('div', { class: 'tm-wrap' }, [chrome, body]);
    root.append(wrap);
  },
};
