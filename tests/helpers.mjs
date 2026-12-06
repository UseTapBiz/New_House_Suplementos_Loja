import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const htmlPath = join(root, 'New House Suplementos _ Loja (protótipo).html');
export const html = readFileSync(htmlPath, 'utf8');

export function loadStore() {
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const nodes = new Map();
  const node = sel => ({
    innerHTML: '', textContent: '', value: '', href: '', files: [],
    hidden: ['#ov', '#adm', '#t'].includes(sel),
    dataset: {}, style: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    addEventListener() {},
  });
  const sandbox = {
    console,
    document: {
      body: { style: {} },
      querySelector(s) { if (!nodes.has(s)) nodes.set(s, node(s)); return nodes.get(s); },
      getElementById(s) { return this.querySelector('#' + s); },
      addEventListener() {},
    },
    addEventListener() {},
    location: { hash: '' },
    localStorage: {
      _d: new Map(),
      getItem(k) { return this._d.has(k) ? this._d.get(k) : null; },
      setItem(k, v) { this._d.set(k, String(v)); },
    },
    window: { open() {} },
    setTimeout() { return 0; },
    clearTimeout() {},
    URL, Date, Math, Number, String, Array, Object, JSON, Image: class {},
  };
  const context = vm.createContext(sandbox);
  vm.runInContext(script, context);
  return {
    context,
    run: expr => vm.runInContext(expr, context),
    el: sel => sandbox.document.querySelector(sel),
  };
}
