// Runs a page's old scripts after the new layout has shown it, in the order
// today's browser runs them. While a section still uses its old page body,
// this is what fills in its live parts: the CoC layout grids, the article
// tables of contents, the Genshin character pages, the tools.
//
// The old scripts were written for a page that is still loading: many wait
// for DOMContentLoaded or window "load". By the time they run here both may
// have passed, so while they load, a listener added for an event that has
// already happened is called straight away instead of never.

import { withBase } from '~/shell/paths';
import type { LegacyScript } from './types';

let ran = false;

export async function runLegacyScripts(scripts: LegacyScript[], inlineJs: Record<string, string>) {
  if (ran || !scripts.length) return; // once per page load, like today
  ran = true;
  const restore = patchLateListeners();
  try {
    for (const s of scripts) {
      const el = document.createElement('script');
      if (s.module) el.type = 'module';
      if ('src' in s) {
        el.src = s.src.startsWith('/') ? withBase(s.src) : s.src;
        el.async = false;
        await new Promise<void>(done => {
          el.onload = el.onerror = () => done();
          document.body.appendChild(el);
        });
      } else {
        el.textContent = inlineJs[s.inline] || '';
        document.body.appendChild(el); // runs now (a module runs a moment later)
      }
    }
  } finally {
    // Give modules and the last listeners a moment, then stop patching.
    setTimeout(restore, 0);
  }
}

function patchLateListeners() {
  const docAdd = document.addEventListener;
  const winAdd = window.addEventListener;
  const late = (type: string, target: 'doc' | 'win') =>
    (type === 'DOMContentLoaded' && document.readyState !== 'loading') ||
    (type === 'load' && target === 'win' && document.readyState === 'complete');
  const callSoon = (listener: EventListenerOrEventListenerObject, type: string, self: EventTarget) => {
    setTimeout(() => {
      const ev = new Event(type);
      if (typeof listener === 'function') listener.call(self, ev);
      else listener.handleEvent(ev);
    }, 0);
  };
  document.addEventListener = function (this: Document, type: string, listener: any, options?: any) {
    if (listener && late(type, 'doc')) return callSoon(listener, type, document);
    return docAdd.call(this, type, listener, options);
  } as typeof document.addEventListener;
  window.addEventListener = function (this: Window, type: string, listener: any, options?: any) {
    if (listener && late(type, 'win')) return callSoon(listener, type, window);
    if (listener && type === 'DOMContentLoaded' && document.readyState !== 'loading') return callSoon(listener, type, window);
    return winAdd.call(this, type, listener, options);
  } as typeof window.addEventListener;
  return () => {
    document.addEventListener = docAdd;
    window.addEventListener = winAdd;
  };
}
