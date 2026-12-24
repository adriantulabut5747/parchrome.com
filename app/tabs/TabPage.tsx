// One page of a section that is a tab of its section's layout (Clash of Clans, the articles, About,
// the home page). The body is the page's React markup (pages/<page>.tsx), drawn once; once it
// has shown, the page's own code runs in today's order, each from its module in wires/ (registry.ts).
// Everything they start (listeners, timers, frames, observers, things added to <body>) stops when the
// page goes, so moving to the next tab starts clean, with no page load.
//
// Scripts from other sites (Google's tag, counter.dev) load once and stay, as on a page load today.
// Firebase isn't loaded here: the pages that keep likes ask ~/shell/feedback for Firestore.

import { memo, useEffect, useLayoutEffect, useRef, type ComponentType } from 'react';
import type { LegacyPage } from '~/legacy/types';
import { track } from '~/shell/busy';
import { bag } from './bag';
import { WIRES } from './registry';
import './articles.css';

const external = new Set<string>();
function loadOnce(src: string) {
  if (external.has(src)) return;
  external.add(src);
  const s = document.createElement('script');
  s.src = src;
  s.async = true;
  document.head.appendChild(s);
}

const wireId = (s: LegacyPage['scripts'][number]) =>
  'src' in s ? s.src.split('?')[0].replace(/^.*\//, '').replace(/\.js$/, '') : s.inline.replace(/\.js$/, '');

// Drawn once and never again, so React and the page's code never touch the same nodes.
const Once = memo(function Once({ C }: { C: ComponentType }) {
  return <div style={{ display: 'contents' }}><C /></div>;
});

export function TabPage({ page, Body, Extras }: { page: LegacyPage; Body: ComponentType; Extras?: ComponentType }) {
  // The loading screens wait for the page's code from before its first paint until it has run.
  const ran = useRef(() => {});
  useLayoutEffect(() => {
    track(new Promise<void>(r => { ran.current = r; }));
    return () => ran.current();
  }, [page]);
  useEffect(() => {
    const b = bag();
    (async () => {
      const list = page.scripts.filter(s => !('src' in s && /^\/(11layout|coc-more)\.js/.test(s.src))); // the old shared layout and More sheet
      for (const s of list) if ('src' in s && /^https?:/.test(s.src) && !s.src.includes('/firebasejs/')) loadOnce(s.src);
      const mods = await Promise.all(list.filter(s => !('src' in s && /^https?:/.test(s.src))).map(s => {
        const load = WIRES[wireId(s)];
        if (!load) { console.warn('No module for the old script', wireId(s)); return null; }
        return load().catch(e => { console.error(e); return null; });
      }));
      for (const m of mods) {
        if (b.gone) return;
        if (!m) continue;
        try { m.default(b); } catch (e) { console.error(e); }
      }
    })().finally(ran.current);
    return () => b.done();
  }, [page]);
  return (
    <>
      {page.jsonLd.map((j, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: j }} />)}
      <Once C={Body} />
      {Extras && <Once C={Extras} />}
    </>
  );
}
