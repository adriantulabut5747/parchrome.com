// One page of a section that is a tab of its section's layout (Clash of Clans, the articles, About,
// Tekken, the home page) but still shows its old page body. The body is today's markup; once it has
// shown, the page's old scripts run in today's order, each from its module in wires/ (registry.ts).
// Everything they start (listeners, timers, frames, observers, things added to <body>) stops when the
// page goes, so moving to the next tab starts clean, with no page load.
//
// Scripts from other sites (Google's tag, counter.dev) load once and stay, as on a page load today.
// Firebase isn't loaded here: the pages that keep likes ask ~/shell/feedback for Firestore.

import { useEffect } from 'react';
import { Raw } from '~/shell/Raw';
import type { LegacyPage } from '~/legacy/types';
import { bag } from './bag';
import { WIRES } from './registry';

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

export function TabPage({ page, content, extras }: { page: LegacyPage; content: string; extras: string }) {
  useEffect(() => {
    const b = bag();
    (async () => {
      const list = page.scripts.filter(s => !('src' in s && s.src.split('?')[0] === '/11layout.js'));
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
    })();
    return () => b.done();
  }, [page]);
  return (
    <>
      {page.jsonLd.map((j, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: j }} />)}
      <Raw style={{ display: 'contents' }} html={content} />
      {extras && <Raw style={{ display: 'contents' }} html={extras} />}
    </>
  );
}
