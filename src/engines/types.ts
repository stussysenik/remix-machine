import type { DesignSystem } from '../tokens/index.js';
import type { SiteContent } from '../content/site.js';

// An Engine is a layout paradigm. Given the same content + design system,
// each one produces a completely different DOM structure and feel.
export interface Engine {
  id: string;
  name: string;
  /** Build the page into the target element. Returns cleanup fn if needed. */
  render(root: HTMLElement, ds: DesignSystem, content: SiteContent): void;
}

/** Helper: create an element with props + children. */
export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<Record<string, string>> = {},
  children: (Node | string)[] = [],
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else node.setAttribute(k, v);
  }
  for (const c of children) {
    node.append(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return node;
}
