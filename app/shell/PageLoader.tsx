// The first-load screen: nine shuffling boxes and a word under them that
// changes from Parchrome to the section's name, Rendering, Joining and
// Loading (at 0, 1, 3, 5 and 7 seconds from when the page started). It fades
// once the page has fully loaded. Ported from 11layout.js "PARCHROME LOADER".

import { useEffect, useState } from 'react';

const SECTION_NAMES: Record<string, string> = {
  coc: 'Clash of Clans',
  minecraft: 'Minecraft',
  'call-of-duty-mobile': 'CoD Mobile',
  'genshin-impact': 'Genshin Impact',
  tekken: 'Tekken',
  valorant: 'Valorant',
};
const STARTS = [0, 1000, 3000, 5000, 7000];

export function PageLoader({ path }: { path: string }) {
  const words = ['Parchrome', SECTION_NAMES[path.split('/')[1]] || 'Joining', 'Rendering', 'Joining', 'Loading'];
  const [step, setStep] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let timer = 0;
    let shown = 0;
    const tick = () => {
      const t = performance.now();
      let i = STARTS.length - 1;
      while (STARTS[i] > t) i--;
      if (i !== shown) {
        setPrev(shown);
        shown = i;
        setStep(i);
        window.setTimeout(() => setPrev(null), 350);
      }
      if (i < STARTS.length - 1) timer = window.setTimeout(tick, STARTS[i + 1] - t);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const done = () => {
      setHidden(true);
      window.setTimeout(() => setGone(true), 400);
    };
    if (document.readyState === 'complete') done();
    else window.addEventListener('load', done, { once: true });
    return () => window.removeEventListener('load', done);
  }, []);

  // Once gone it stays in place, empty and hidden, rather than unmounting:
  // some old page scripts remove #page-loader themselves (Minecraft), and
  // React would then fail removing it a second time.
  if (gone) return <div id="page-loader" className="hidden" style={{ display: 'none' }} />;
  return (
    <div id="page-loader" className={hidden ? 'hidden' : undefined}>
      <div className="parchrome-fade">
        <div className="parchrome-loader">
          {Array.from({ length: 9 }, (_, i) => <div key={i} className="parchrome-loader__box" />)}
        </div>
      </div>
      <span className="parchrome-label">
        {prev != null && <span className="parchrome-word-out">{words[prev]}</span>}
        <span className={step === 0 && prev == null ? undefined : 'parchrome-word-in'}>{words[step]}</span>
      </span>
    </div>
  );
}
