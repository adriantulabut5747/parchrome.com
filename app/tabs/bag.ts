// What one page's old scripts start, kept together so all of it stops when the page goes: listeners,
// timers, animation frames, observers and anything they add to <body>. The tab pages (TabPage.tsx)
// hand one bag to each script module in wires/, which were ported from the old site's files with every
// addEventListener, setTimeout, setInterval, requestAnimationFrame, observer and body.appendChild
// routed through here.
//
// The old scripts were written for a page that is still loading: many wait for DOMContentLoaded or
// window "load". A tab has finished loading long before its scripts run, so a listener for one of those
// is called straight away instead of never.

/* eslint-disable @typescript-eslint/no-explicit-any */
export function bag() {
  const off: (() => void)[] = [];
  const b = {
    gone: false,
    on(el: EventTarget | null | undefined, type: string, f: any, opt?: boolean | AddEventListenerOptions) {
      if (!el || !f) return;
      if ((type === 'DOMContentLoaded' && (el === document || el === window)) || (type === 'load' && el === window && document.readyState === 'complete')) {
        b.timeout(() => (typeof f === 'function' ? f.call(el, new Event(type)) : f.handleEvent(new Event(type))), 0);
        return;
      }
      el.addEventListener(type, f, opt);
      off.push(() => el.removeEventListener(type, f, opt));
    },
    timeout(f: any, ms?: number, ...a: any[]) {
      const id = window.setTimeout(() => { if (!b.gone) (typeof f === 'function' ? f(...a) : 0); }, ms);
      off.push(() => clearTimeout(id));
      return id;
    },
    interval(f: any, ms?: number, ...a: any[]) {
      const id = window.setInterval(() => { if (!b.gone) f(...a); }, ms);
      off.push(() => clearInterval(id));
      return id;
    },
    raf(f: FrameRequestCallback) {
      const id = requestAnimationFrame(t => { if (!b.gone) f(t); });
      off.push(() => cancelAnimationFrame(id));
      return id;
    },
    observer<T extends { disconnect(): void }>(Kind: new (...a: any[]) => T, ...a: any[]): T {
      const o = new Kind(...a);
      off.push(() => o.disconnect());
      return o;
    },
    /** parent.appendChild(node), taken out again when the page goes. */
    mount<T extends Node>(parent: Node, node: T): T {
      parent.appendChild(node);
      off.push(() => node.parentNode?.removeChild(node));
      return node;
    },
    add(f: () => void) { off.push(f); },
    done() {
      b.gone = true;
      off.splice(0).reverse().forEach(f => { try { f(); } catch (e) { console.error(e); } });
    },
  };
  return b;
}
export type Bag = ReturnType<typeof bag>;
export type Wire = (BAG: Bag) => void;
