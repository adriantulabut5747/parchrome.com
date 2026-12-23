// /coc/'s Parchrome tools section (Dec 21 2026, Adrian: "give me 3 more designs,
// real redesigns"). Three directions over the same ten tools, picked with
// ?tools=a|b|c on /coc/ while he chooses; the two he doesn't pick get deleted.
//   A  Deploy bar: CoC's battle troop bar. Ten slots; the picked one rises and a
//      stage shows that tool, the Grand Warden giving his tip beside it.
//   B  Workshop bento: tiles of different sizes, real art and screenshots,
//      the Warden in his own tall tile.
//   C  Index: the tool names set big, two to a row. Adrian picked C (Dec 21):
//      two per row, no screenshot frame, no Warden, the Villager's line.
//      It's the default.
// Screenshots: public/clashofclans/home/tools/ (captured from the tools
// themselves at 2x), army-maker + war art from /icons/home/.

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { useSearchParams } from 'react-router';

interface Tool { slug: string; name: string; short: string; line: string; tip: string; icon: string; shot: string }

const TOOLS: Tool[] = [
  { slug: 'player-tracker', name: 'Player Tracker', short: 'Tracker', line: 'Search any player or clan, live from the game.',
    tip: 'Type any #tag to see that player’s profile, live from the game. Yes, you can check your rival. I won’t tell.',
    icon: '/clashofclans/leagues/legend.webp', shot: '/icons/home/tracker-ranks.webp' },
  { slug: 'army-maker', name: 'Army Maker', short: 'Army Maker', line: 'Build an army for TH8 to TH18, open it in game.',
    tip: 'Tap units into your camps, then open the army straight in Clash. Fewer misclicks than training by hand.',
    icon: '/clashofclans/coctools/army-camp.webp', shot: '/icons/home/army-maker.webp' },
  { slug: 'equipment', name: 'Equipment Library', short: 'Equipment', line: 'Compare stats and ore costs for all 44 hero items.',
    tip: 'All 44 hero items, with their stats at every level and the ore each one costs. My Eternal Tome is in there, naturally.',
    icon: '/clashofclans/coctools/units/fireball.webp', shot: '/clashofclans/home/tools/equipment.webp' },
  { slug: 'damage-calculator', name: 'Damage Calculator', short: 'Damage', line: 'See what spells and equipment do to any building.',
    tip: 'Pick your spells and see what’s left of every building. Check it before you spend four Lightnings on one Cannon.',
    icon: '/clashofclans/buildings/monolith/1.webp', shot: '/clashofclans/home/tools/damage-calculator.webp' },
  { slug: 'legend-tracker', name: 'Legend Tracker', short: 'Legends', line: 'Follow every Legend attack and defense of the day.',
    tip: 'Type a Legend player’s tag to see every attack and defense of their day. It refreshes itself every few minutes.',
    icon: '/icons/legend-trophy.webp', shot: '/clashofclans/home/tools/legend-tracker.webp' },
  { slug: 'war-planner', name: 'War Planner', short: 'War Plan', line: 'Assign every attacker a target, then share the plan.',
    tip: 'Give every attacker a target, then send the plan to your clan. No more three people hitting number one.',
    icon: '/icons/war-planner.webp', shot: '/icons/home/tracker.webp' },
  { slug: 'leaderboards', name: 'Leaderboards', short: 'Top 200', line: 'Check this week’s top 200 in PH and the world.',
    tip: 'This week’s top 200 in the world and in the Philippines, with how far each one moved since yesterday.',
    icon: '/icons/leaderboards.webp', shot: '/clashofclans/home/tools/leaderboards.webp' },
  { slug: 'walls', name: 'Wall Calculator', short: 'Walls', line: 'Count wall costs with Hammer Jam savings.',
    tip: 'Pick your walls’ level, the level you want and how many. It counts the gold, Hammer Jam discount included.',
    icon: '/clashofclans/coctools/walls/wall-18.webp', shot: '/clashofclans/home/tools/walls.webp' },
  { slug: 'tier-list', name: 'Clash Tier List', short: 'Tier List', line: 'Rank anything in Clash from S to F, then share it.',
    tip: 'Drag troops or equipment into S to F, then share the link or save the picture. Put me in S, please.',
    icon: '/clashofclans/coctools/units/dragon.webp', shot: '/clashofclans/home/tools/tier-list.webp' },
  { slug: 'slang', name: 'Glossary', short: 'Glossary', line: 'Look up Clash slang and terms in plain English.',
    tip: 'Every word you’ll hear in clan chat and war, in plain English. Even “kiting”, which I do daily.',
    icon: '/icons/Book_of_Everything.webp', shot: '/clashofclans/home/tools/slang.webp' },
];
const href = (t: Tool) => `/coc/tools/${t.slug}`;

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

/** The Dragon Warden with the embers off his orb and wings (coc-clan-clock.css .t18-ember, mapped to this picture). */
const Warden = ({ className }: { className: string }) => (
  <div className={className} aria-hidden="true">
    <img src="/clashofclans/coctools/wardendragon-tight.webp" alt="" width="339" height="414" loading="lazy" decoding="async" />
    <span className="t18-band-fx">
      {Array.from({ length: 8 }, (_, i) => <span className="t18-ember" key={i} />)}
    </span>
  </div>
);

const Title = () => (
  <h2 className="lob-title" id="ptTitle">
    Parchrome{' '}<em>tools.</em>
  </h2>
);

const AllTools = () => (
  <a className="art-all" href="/coc/tools/">All tools<Arrow /></a>
);

/* ------------------------------------------------------------------ A */
function DeployBar() {
  const [on, setOn] = useState(0);
  const touch = useRef(false);
  useEffect(() => { touch.current = matchMedia('(hover: none)').matches; }, []);
  // Touch: the first tap on a slot picks it (as in battle), Open on the stage goes.
  const tap = (i: number) => (e: MouseEvent) => { if (touch.current && i !== on) { e.preventDefault(); setOn(i); } };
  const t = TOOLS[on];
  return (
    <section className="ptA" id="clash-tools" aria-labelledby="ptTitle">
      <div className="ptA-in">
        <header className="ptA-head">
          <Title />
          <p className="ptA-sub">Built on the game’s own numbers, free and nothing to install. Pick a slot to see the tool.</p>
        </header>
        <div className="ptA-guide">
          <p className="ptA-say" aria-live="polite"><b>Grand Warden</b><span key={on}>{t.tip}</span></p>
          <Warden className="ptA-fig" />
        </div>
        <div className="ptA-stage">
          {TOOLS.map((x, i) => (
            <div className={'ptA-view' + (i === on ? ' is-on' : '')} key={x.slug} aria-hidden={i !== on}>
              <img className="ptA-shot" src={x.shot} alt="" width="1280" height="720" loading="lazy" decoding="async" />
              <div className="ptA-foot">
                <span className="ptA-key"><img src={x.icon} alt="" width="32" height="32" loading="lazy" decoding="async" /></span>
                <span className="ptA-copy"><b>{x.name}</b><span>{x.line}</span></span>
                <a className="ptA-open" href={href(x)} tabIndex={i === on ? 0 : -1}>Open<Arrow /></a>
              </div>
            </div>
          ))}
        </div>
        <ol className="ptA-bar" aria-label="Clash tools">
          {TOOLS.map((x, i) => (
            <li key={x.slug}>
              <a className={'ptA-slot' + (i === on ? ' is-on' : '')} href={href(x)} aria-label={x.name}
                 onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={tap(i)}>
                <img src={x.icon} alt="" width="44" height="44" loading="lazy" decoding="async" />
                <span>{x.short}</span>
              </a>
            </li>
          ))}
          <li>
            <a className="ptA-slot ptA-slot--all" href="/coc/tools/">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" /></svg>
              <span>All tools</span>
            </a>
          </li>
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ B */
const [PT, AM, EQ, DC, ...REST] = TOOLS;
function Bento() {
  return (
    <section className="ptB" id="clash-tools" aria-labelledby="ptTitle">
      <header className="ptB-head">
        <div>
          <Title />
          <p className="ptB-sub">Built on the game’s own numbers. Free, no sign-up, nothing to install.</p>
        </div>
        <AllTools />
      </header>
      <div className="ptB-grid">
        <a className="ptB-t ptB-pt" href={href(PT)}>
          <img className="ptB-pic" src="/icons/home/tracker-ranks.webp" alt="" width="960" height="540" loading="lazy" decoding="async" />
          <span className="ptB-copy"><b>{PT.name}</b><span>{PT.line}</span></span>
          <span className="ptB-go">Look up a tag<Arrow /></span>
        </a>
        <a className="ptB-t ptB-am" href={href(AM)}>
          <span className="ptB-copy"><b>{AM.name}</b><span>{AM.line}</span></span>
          <img className="ptB-tilt" src={AM.shot} alt="" width="720" height="405" loading="lazy" decoding="async" />
        </a>
        {[EQ, DC].map((x) => (
          <a className={'ptB-t ptB-mid ptB-' + x.slug} href={href(x)} key={x.slug}>
            <img className="ptB-art" src={x.icon} alt="" width="96" height="96" loading="lazy" decoding="async" />
            <span className="ptB-copy"><b>{x.name}</b><span>{x.line}</span></span>
          </a>
        ))}
        <div className="ptB-t ptB-wd">
          <p className="ptB-say"><b>Grand Warden</b>New here, Chief? Build your army first, then check what your spells do to their base.</p>
          <Warden className="ptB-fig" />
        </div>
        {REST.map((x) => (
          <a className={'ptB-t ptB-sm ptB-' + x.slug} href={href(x)} key={x.slug}>
            <img className="ptB-ico" src={x.icon} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <span className="ptB-copy"><b>{x.name}</b><span>{x.line}</span></span>
            <Arrow />
          </a>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ C */
function Index() {
  return (
    <section className="ptC" id="clash-tools" aria-labelledby="ptTitle">
      <div className="ptC-in">
        <header className="ptC-head">
          <Title />
          {/* Villager's line, as on the other /coc/ sections (Dec 21 2026, Adrian). */}
          <div className="cv-say">
            <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Villager</b>Free tools, Chief! No sign-up, nothing to install.</p>
          </div>
        </header>
        <ol className="ptC-list">
          {TOOLS.map((x) => (
            <li key={x.slug}>
              <a className="ptC-row" href={href(x)}>
                <img src={x.icon} alt="" width="40" height="40" loading="lazy" decoding="async" />
                <b>{x.name}</b>
                <span>{x.line}</span>
                <Arrow />
              </a>
            </li>
          ))}
        </ol>
        <a className="ptC-all" href="/coc/tools/">See every tool on one page<Arrow /></a>
      </div>
    </section>
  );
}

const DESIGNS = { a: DeployBar, b: Bento, c: Index } as const;

export function ToolsSection() {
  // The pick is read after hydration: the prerendered page has no query string.
  const [sp] = useSearchParams();
  const [pick, setPick] = useState<keyof typeof DESIGNS>('c');
  useEffect(() => {
    const q = (sp.get('tools') || 'c').toLowerCase();
    setPick(q in DESIGNS ? (q as keyof typeof DESIGNS) : 'c');
  }, [sp]);
  const Design = DESIGNS[pick];
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: SHARED + (pick === 'b' ? CSS_B : pick === 'c' ? CSS_C : CSS_A) }} />
      <Design />
    </>
  );
}

/* ================================================================ CSS */
// The page's `* { font-family: Oxanium }` reset beats inheritance, so every
// text element names its face. Recipes (--lb-*) come from 11layout.css.
const SHARED = `
/* Each section answers to its own width, not the window's: next to the
   desktop nav it gets as little as ~530px at a 971px window. Sizes below are
   the section's: >=1050 full, 740-1049 narrow desktop, under 740 stacked. */
.ptA, .ptB, .ptC {
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background:
    radial-gradient(50% 60% at 15% 70%, rgba(194, 59, 59, 0.09), rgba(194, 59, 59, 0) 70%),
    linear-gradient(180deg, #0a0a0b 0%, #0d0e11 40%, #0b0c0e 100%);
}
.ptA svg, .ptB svg, .ptC svg { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ptA-say, .ptB-say, .ptC-say {
  position: relative;
  margin: 0;
  padding: 10px 14px 11px;
  border: 2px solid var(--lb-edge);
  border-radius: 8px;
  background: var(--lb-box);
  box-shadow: var(--lb-shadow);
  font: 400 13.5px/1.5 'Sora', sans-serif;
  color: #d4d6da;
  text-wrap: pretty;
}
.ptA-say b, .ptB-say b, .ptC-say b {
  display: block;
  margin-bottom: 4px;
  font: 800 11.5px/1 'Sora', sans-serif;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--lb-red-text);
}
.ptA-say span, .ptC-say span { font-family: inherit; display: block; animation: pt-line 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
@keyframes pt-line { from { opacity: 0; transform: translateY(4px); } }
/* Warden boxes keep the picture's shape so the ember points land on him. */
.ptA-fig, .ptB-fig, .ptC-fig { position: relative; aspect-ratio: 339 / 414; pointer-events: none; }
.ptA-fig img, .ptB-fig img, .ptC-fig img {
  display: block;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 16px 22px rgba(0, 0, 0, 0.6));
  transform-origin: 50% 100%;
  animation: pt-breathe 4.2s ease-in-out infinite alternate;
}
.ptA-fig .t18-band-fx, .ptB-fig .t18-band-fx, .ptC-fig .t18-band-fx { height: 100%; }
@keyframes pt-breathe { to { transform: scale(1.01, 1.02); } }
@media (prefers-reduced-motion: reduce) {
  .ptA-fig img, .ptB-fig img, .ptC-fig img, .ptA-say span, .ptC-say span { animation: none; }
}
.ptA-sub, .ptB-sub, .ptC-sub {
  max-width: 520px;
  margin: 12px 0 0;
  font: 400 15.5px/1.6 'Sora', sans-serif;
  color: #a3a7ae;
  text-wrap: pretty;
}
@media (max-width: 970px) {
  .ptA-sub, .ptB-sub, .ptC-sub { font-size: 14px; }
}
`;

/* A: deploy bar ------------------------------------------------------ */
const CSS_A = `
.ptA { padding: 88px 0 96px; }
.ptA-in {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  grid-template-areas: 'head head' 'guide stage' 'bar bar';
  column-gap: 28px;
  margin: 0 var(--coc-side);
}
.ptA-head { grid-area: head; margin-bottom: 32px; }
.ptA-guide {
  grid-area: guide;
  position: relative;
  z-index: 2; /* his boots go over the bar's top edge */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: -30px;
}
.ptA-say { display: flex; flex-direction: column; justify-content: center; align-self: stretch; min-height: 132px; box-sizing: border-box; }
.ptA-say::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -9px;
  width: 14px;
  height: 14px;
  margin-left: -7px;
  border: solid var(--lb-edge);
  border-width: 0 2px 2px 0;
  background: var(--lb-box);
  transform: rotate(45deg);
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
}
.ptA-fig { height: 296px; } /* fills the column under his bubble; under the file's 414px */

.ptA-stage {
  grid-area: stage;
  display: grid;
  overflow: hidden;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-box);
  box-shadow: var(--lb-shadow);
}
.ptA-view {
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.22s ease, visibility 0s 0.22s;
}
.ptA-view.is-on { opacity: 1; visibility: visible; transition: opacity 0.22s ease; }
.ptA-shot {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: left top;
  border-bottom: 2px solid var(--lb-edge);
}
.ptA-view.is-on .ptA-shot { animation: ptA-in 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
@keyframes ptA-in { from { transform: scale(1.03); filter: brightness(0.7); } }
.ptA-foot { display: flex; align-items: center; gap: 14px; padding: 14px 16px; min-width: 0; }
.ptA-key {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  box-sizing: border-box;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-raise);
  box-shadow: var(--lb-btn);
}
.ptA-key img { width: 30px; height: 30px; object-fit: contain; }
.ptA-copy { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.ptA-copy b { font: 800 18px/1.15 'Oxanium', sans-serif; text-transform: uppercase; color: #f2f3f5; }
.ptA-copy span { font: 400 13px/1.45 'Sora', sans-serif; color: #9aa0a8; }
.ptA-open {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  margin-left: auto;
  padding: 0 16px;
  box-sizing: border-box;
  border: 2px solid var(--lb-red-edge);
  border-radius: var(--lb-r);
  background: var(--lb-red);
  box-shadow: var(--lb-btn-red);
  color: #fff;
  font: 700 14px/1 'Sora', sans-serif;
  text-decoration: none;
  transition: background-color 0.15s ease;
}
.ptA-open svg { width: 16px; height: 16px; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1); }
.ptA-open:hover { background: var(--lb-red-hover); }
.ptA-open:hover svg { transform: translateX(2px); }
.ptA-open:active { transform: translateY(1px); }
.ptA-open:focus-visible { outline: 2px solid #f2f3f5; outline-offset: 2px; }

/* The bar: one sunken well, the slots raised keys in it; the picked one rises like a picked troop. */
.ptA-bar {
  grid-area: bar;
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(11, minmax(0, 1fr));
  gap: 8px;
  margin: 24px 0 0;
  padding: 18px 10px 10px;
  list-style: none;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: #0d0e11;
  box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.4), inset 0 14px 22px -14px rgba(0, 0, 0, 0.7), 0 1px 0 rgba(255, 255, 255, 0.05);
}
.ptA-bar li { min-width: 0; }
.ptA-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  height: 96px;
  padding: 9px 4px 7px;
  box-sizing: border-box;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-raise);
  box-shadow: var(--lb-btn);
  text-decoration: none;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.15s ease, box-shadow 0.2s ease, border-color 0.15s ease;
}
.ptA-slot img { width: 44px; height: 44px; object-fit: contain; filter: drop-shadow(0 4px 5px rgba(0, 0, 0, 0.5)); }
.ptA-slot span {
  display: grid;
  place-items: center;
  max-width: 100%;
  min-height: 2.2em;
  font: 800 10px/1.1 'Oxanium', sans-serif;
  letter-spacing: 0.03em;
  text-align: center;
  text-transform: uppercase;
  text-wrap: balance;
  color: #aeb2b9;
}
.ptA-slot:hover { background: var(--lb-raise-hover); }
.ptA-slot.is-on {
  transform: translateY(-10px);
  border-color: var(--lb-red-edge);
  box-shadow: var(--lb-btn), 0 14px 20px -10px rgba(194, 59, 59, 0.55);
}
.ptA-slot.is-on span { color: #fff; }
.ptA-slot:active { transform: translateY(-8px) scale(0.97); }
.ptA-slot:focus-visible { outline: 2px solid #f2f3f5; outline-offset: 2px; }
.ptA-slot--all { justify-content: center; background: transparent; box-shadow: none; border-style: dashed; border-color: #2a2d33; }
.ptA-slot--all svg { width: 26px; height: 26px; color: #8b9099; }
.ptA-slot--all:hover { background: rgba(255, 255, 255, 0.03); }
.ptA-slot--all:hover svg { color: #fff; }

@container (max-width: 1049px) {
  .ptA-in { grid-template-columns: 190px minmax(0, 1fr); column-gap: 20px; }
  .ptA-say { min-height: 182px; font-size: 13px; }
  .ptA-fig { height: 190px; }
  .ptA-guide { margin-bottom: 0; } /* his boots would land on the picked slot here */
  /* two rows of six rather than a row cut off mid-slot */
  .ptA-bar { grid-template-columns: repeat(6, minmax(0, 1fr)); row-gap: 18px; }
}
@container (max-width: 739px) {
  .ptA-in { grid-template-columns: minmax(0, 1fr); grid-template-areas: 'head' 'stage' 'guide' 'bar'; }
  .ptA-head { margin-bottom: 20px; }
  .ptA-guide { flex-direction: row; align-items: flex-end; gap: 8px; margin: 16px 0 -22px; }
  .ptA-say { flex: 1; align-self: center; min-height: 0; margin-bottom: 30px; }
  .ptA-say::after { left: auto; right: -9px; top: 50%; bottom: auto; margin: -7px 0 0; border-width: 2px 2px 0 0; clip-path: polygon(0 0, 100% 0, 100% 100%); }
  .ptA-fig { flex: none; height: 150px; }
  /* Open gets its own full-width row, so every tool's name + line fit in two lines */
  .ptA-foot { flex-wrap: wrap; padding: 12px; gap: 12px; }
  .ptA-copy { flex: 1 1 0; }
  .ptA-copy b { font-size: 16px; }
  .ptA-open { flex: 1 0 100%; justify-content: center; height: 44px; margin: 0; }
}
@container (max-width: 519px) {
  /* phones: one scrolling row like the battle bar; the fade says there's more */
  .ptA-bar {
    display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: 10px; scrollbar-width: none;
    -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 56px), transparent);
    mask-image: linear-gradient(90deg, #000 calc(100% - 56px), transparent);
  }
  .ptA-bar::-webkit-scrollbar { display: none; }
  .ptA-bar li { flex: none; width: 76px; scroll-snap-align: start; }
  .ptA-bar li:last-child { padding-right: 40px; }
  .ptA-slot { height: 92px; }
}
/* Phones: the bar runs edge to edge and is the section's floor, like the battle screen's. */
@media (max-width: 970px) {
  .ptA { padding: 56px 0 0; }
  .ptA-in { margin: 0 5%; }
  .ptA-bar { margin: 0 -5.5vw; padding: 18px 5vw 14px; scroll-padding-inline: 5vw; border-radius: 0; border-width: 2px 0 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ptA-view.is-on .ptA-shot { animation: none; }
  .ptA-slot { transition: none; }
}
`;

/* B: bento ------------------------------------------------------------ */
const CSS_B = `
.ptB { padding: 88px 0 96px; }
.ptB-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  margin: 0 var(--coc-side) 32px;
}
.ptB-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-rows: 176px 176px 148px 148px;
  gap: 12px;
  grid-template-areas:
    'pt pt am am'
    'pt pt eq dc'
    'wd lt wp lb'
    'wd wc tl gl';
  margin: 0 var(--coc-side);
}
.ptB-pt { grid-area: pt; } .ptB-am { grid-area: am; } .ptB-equipment { grid-area: eq; } .ptB-damage-calculator { grid-area: dc; }
.ptB-wd { grid-area: wd; } .ptB-legend-tracker { grid-area: lt; } .ptB-war-planner { grid-area: wp; } .ptB-leaderboards { grid-area: lb; }
.ptB-walls { grid-area: wc; } .ptB-tier-list { grid-area: tl; } .ptB-slang { grid-area: gl; }
.ptB-t {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-width: 0;
  overflow: hidden;
  padding: 16px;
  box-sizing: border-box;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-box);
  box-shadow: var(--lb-btn), 0 10px 22px -14px rgba(0, 0, 0, 0.85);
  text-decoration: none;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
}
a.ptB-t:hover { transform: translateY(-3px); box-shadow: var(--lb-btn), 0 18px 30px -14px rgba(0, 0, 0, 0.95); }
a.ptB-t:active { transform: translateY(0); }
a.ptB-t:focus-visible { outline: 2px solid #f2f3f5; outline-offset: 2px; }
.ptB-copy { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.ptB-copy b { font: 800 16px/1.15 'Oxanium', sans-serif; text-transform: uppercase; color: #f2f3f5; }
.ptB-copy span { font: 400 12.5px/1.45 'Sora', sans-serif; color: #9aa0a8; }

/* Player Tracker: the league badges, the copy on a scrim at the foot. */
.ptB-pt { padding: 22px; }
.ptB-pic {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 30%;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.ptB-pt::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(180deg, rgba(14, 15, 18, 0) 30%, rgba(14, 15, 18, 0.78) 62%, #0e0f12 100%);
}
.ptB-pt:hover .ptB-pic { transform: scale(1.04); }
.ptB-pt .ptB-copy b { font-family: 'Orbitron Title', sans-serif; font-weight: 900; font-size: 28px; }
.ptB-pt .ptB-copy span { font-size: 14px; color: #b5b8c0; }
.ptB-go {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 8px;
  height: 40px;
  margin-top: 16px;
  padding: 0 16px;
  box-sizing: border-box;
  border: 2px solid var(--lb-red-edge);
  border-radius: var(--lb-r);
  background: var(--lb-red);
  box-shadow: var(--lb-btn-red);
  color: #fff;
  font: 700 14px/1 'Sora', sans-serif;
}
.ptB-go svg { width: 16px; height: 16px; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1); }
.ptB-pt:hover .ptB-go { background: var(--lb-red-hover); }
.ptB-pt:hover .ptB-go svg { transform: translateX(2px); }

/* Army Maker: the real screenshot leaning back on the right. */
.ptB-am { justify-content: center; padding-right: 50%; }
.ptB-tilt {
  position: absolute;
  top: 20px;
  right: -60px;
  width: 72%;
  height: auto;
  border: 2px solid var(--lb-edge);
  border-radius: 6px;
  box-shadow: 0 24px 40px -16px rgba(0, 0, 0, 0.9);
  transform: perspective(900px) rotateY(-16deg) rotateX(6deg);
  transform-origin: 100% 50%;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.ptB-am:hover .ptB-tilt { transform: perspective(900px) rotateY(-8deg) rotateX(3deg) translateX(-8px); }

/* Equipment + Damage: the tool's own art, big, top right. */
.ptB-art {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 84px;
  height: 84px;
  object-fit: contain;
  filter: drop-shadow(0 10px 14px rgba(0, 0, 0, 0.6));
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.ptB-mid:hover .ptB-art { transform: translateY(-4px) rotate(-4deg) scale(1.05); }
.ptB-mid::before {
  content: '';
  position: absolute;
  top: -30px;
  right: -30px;
  width: 170px;
  height: 170px;
  z-index: -1;
  background: radial-gradient(closest-side, rgba(255, 150, 70, 0.14), rgba(255, 150, 70, 0));
}

/* Small tiles: icon top left, the name and line at the foot, an arrow that slides in. */
.ptB-sm { justify-content: space-between; }
.ptB-ico { width: 44px; height: 44px; object-fit: contain; filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.55)); }
.ptB-sm svg {
  position: absolute;
  top: 18px;
  right: 16px;
  width: 18px;
  height: 18px;
  color: #6f747c;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), color 0.2s ease;
}
.ptB-sm:hover svg { transform: translateX(3px); color: #fff; }

/* The Warden's tile: his line on top, him standing on the tile's floor. */
.ptB-wd {
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 14px 0;
  background:
    radial-gradient(70% 45% at 50% 78%, rgba(255, 140, 60, 0.18), rgba(194, 59, 59, 0.06) 60%, rgba(194, 59, 59, 0) 100%),
    var(--lb-box);
}
.ptB-say { align-self: stretch; }
.ptB-say::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -9px;
  width: 14px;
  height: 14px;
  margin-left: -7px;
  border: solid var(--lb-edge);
  border-width: 0 2px 2px 0;
  background: var(--lb-box);
  transform: rotate(45deg);
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
}
.ptB-fig { flex: none; height: 180px; margin-bottom: -6px; }

@container (max-width: 1049px) {
  .ptB-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: none;
    grid-auto-rows: 150px;
    grid-template-areas: 'pt pt am' 'pt pt wd' 'eq dc wd' 'lt wp lb' 'wc tl gl';
  }
  .ptB-am { padding-right: 46%; }
  .ptB-tilt { top: 20px; right: -50px; width: 64%; }
  .ptB-copy span { font-size: 12px; }
  .ptB-fig { height: 160px; }
  .ptB-say { font-size: 12.5px; }
}
@container (max-width: 739px) {
  .ptB-head { flex-direction: column; align-items: flex-start; gap: 12px; }
  .ptB-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: 150px;
    gap: 10px;
    grid-template-areas: 'pt pt' 'pt pt' 'am am' 'eq dc' 'wd wd' 'lt wp' 'lb wc' 'tl gl';
  }
  .ptB-t { padding: 12px; }
  .ptB-pt { padding: 16px; }
  .ptB-pt .ptB-copy b { font-size: 22px; }
  .ptB-go { height: 44px; }
  .ptB-copy b { font-size: 14px; }
  .ptB-am { justify-content: center; padding-right: 46%; }
  .ptB-tilt { top: 20px; bottom: auto; right: -50px; width: min(64%, 300px); }
  .ptB-art { width: 60px; height: 60px; top: 10px; right: 10px; }
  .ptB-wd { flex-direction: row; align-items: flex-end; padding: 12px 8px 0 12px; }
  .ptB-say { flex: 1; align-self: center; margin-bottom: 8px; font-size: 12.5px; }
  .ptB-say::after { left: auto; right: -9px; top: 50%; bottom: auto; margin: -7px 0 0; border-width: 2px 2px 0 0; clip-path: polygon(0 0, 100% 0, 100% 100%); }
  .ptB-fig { height: 136px; margin-bottom: -4px; }
}
@container (max-width: 400px) {
  .ptB-am { padding-right: 40%; }
  .ptB-copy span { font-size: 11.5px; }
}
@media (max-width: 970px) {
  .ptB { padding: 56px 0 64px; }
  .ptB-head { margin: 0 5% 20px; }
  .ptB-grid { margin: 0 5%; }
}
@media (prefers-reduced-motion: reduce) {
  .ptB-t, .ptB-pic, .ptB-tilt, .ptB-art { transition: none; }
}
`;

/* C: index ------------------------------------------------------------ */
const CSS_C = `
.ptC { padding: 96px 0 104px; }
.ptC-in { margin: 0 var(--coc-side); }

/* The list: two tools to a row, a hairline between rows. */
.ptC-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 40px;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
}
.ptC-row {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) 18px;
  grid-template-rows: auto auto;
  align-items: center;
  column-gap: 18px;
  row-gap: 3px;
  height: 100%;
  box-sizing: border-box;
  padding: 15px 14px 15px 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  text-decoration: none;
  transition: background-color 0.25s ease;
}
.ptC-list li:nth-last-child(-n + 2) .ptC-row { border-bottom: 1px solid rgba(255, 255, 255, 0.07); }
.ptC-row img {
  grid-row: 1 / 3;
  width: 40px;
  height: 40px;
  object-fit: contain;
  opacity: 0.8;
  filter: saturate(0.7);
  transition: filter 0.25s ease, opacity 0.25s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.ptC-row b {
  font: 900 22px/1.15 'Orbitron Title', sans-serif;
  letter-spacing: -0.3px;
  text-transform: uppercase;
  text-wrap: balance;
  color: #d4d6da;
  transition: color 0.2s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.ptC-row > span { grid-column: 2; text-wrap: pretty; font: 400 13px/1.45 'Sora', sans-serif; color: #8b9099; transition: color 0.2s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.ptC-row svg { grid-column: 3; grid-row: 1 / 3; width: 18px; height: 18px; color: #4b4f56; transition: color 0.2s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
.ptC-row:is(:hover, :focus-visible) { background: linear-gradient(90deg, rgba(194, 59, 59, 0.1), rgba(194, 59, 59, 0) 80%); }
.ptC-row:is(:hover, :focus-visible) img { opacity: 1; filter: none; transform: scale(1.12) rotate(-4deg); }
.ptC-row:is(:hover, :focus-visible) b { color: #fff; transform: translateX(6px); }
.ptC-row:is(:hover, :focus-visible) > span { color: #c9ccd2; transform: translateX(6px); }
.ptC-row:is(:hover, :focus-visible) svg { color: var(--lb-red-text); transform: translateX(3px); }
.ptC-row:active b { transform: translateX(4px); }
.ptC-row:focus-visible { outline: 2px solid #f2f3f5; outline-offset: -2px; }
.ptC-all {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  font: 600 14px/1 'Sora', sans-serif;
  color: #c9ccd2;
  text-decoration: underline;
  text-decoration-color: rgba(255, 255, 255, 0.25);
  text-underline-offset: 4px;
}
.ptC-all svg { width: 16px; height: 16px; }
.ptC-all:hover { color: #fff; text-decoration-color: var(--lb-red-text); }

@container (max-width: 1049px) {
  .ptC-list { column-gap: 24px; }
  .ptC-row { grid-template-columns: 32px minmax(0, 1fr) 18px; column-gap: 14px; padding: 13px 10px 13px 8px; }
  .ptC-row img { width: 32px; height: 32px; }
  .ptC-row b { font-size: 17px; }
  .ptC-row > span { font-size: 12.5px; }
}
@container (max-width: 739px) {
  .ptC-row b { font-size: 15px; }
  .ptC-row img { opacity: 1; filter: none; }
}
/* Phone-width: one tool to a row, or the names break mid-word. */
@container (max-width: 479px) {
  .ptC-list { grid-template-columns: minmax(0, 1fr); }
  .ptC-list li:nth-last-child(2) .ptC-row { border-bottom: 0; }
  .ptC-row b { font-size: 16px; }
  .ptC-row svg { color: #6f747c; }
}
@media (max-width: 970px) {
  .ptC { padding: 56px 0 64px; }
  .ptC-in { margin: 0 5%; }
  .ptC-row:is(:hover, :focus-visible) b, .ptC-row:is(:hover, :focus-visible) img, .ptC-row:is(:hover, :focus-visible) > span { transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ptC-row, .ptC-row b, .ptC-row img, .ptC-row > span { transition: none; }
}
`;
