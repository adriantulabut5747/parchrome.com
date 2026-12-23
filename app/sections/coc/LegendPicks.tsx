// /coc/tools/equipment: "Most picked in Legend League" (Dec 21 2026, Adrian: moved
// here from /coc/, then "redesign it to fit well there"). The page's own box
// (.am) and its equipment tiles (.gd-eq, coc-guides.css), one group per hero:
// each hero's top 3 pieces among the world's top 200 this week, from
// /coc-lobby-home.json (scripts/lobby-stats.mjs, weekly). A tile links to
// #<piece id>, which opens the page's stats panel (coc-guides.wire.ts hashchange).

import { useEffect, useState } from 'react';

interface Piece { id: string; name: string; img: string; hero: number; rarity: string }
interface EqFile { equipment: Piece[]; heroes: Record<string, { name: string; img: string }> }
interface WeekFile {
  updated: string;
  sample: number;
  heroes: { name: string; owners: number; avgLevel: number; maxLevel: number; equipment: { name: string; count: number }[] }[];
}
interface Pick { name: string; pct: number; piece?: Piece }
interface Group { name: string; img: string; avg: number; max: number; picks: Pick[] }

const UNITS = '/clashofclans/coctools/units/';
const HERO_ORDER = [0, 1, 6, 2, 4, 7]; // the order heroes unlock, as in the grid above

/** The league week a file was saved in: Monday 05:00 UTC to the next ("Dec 14 – 21"). */
function weekOf(iso: string) {
  const WEEK = 7 * 864e5;
  const MON = Date.UTC(2026, 9, 19, 5); // a Monday 05:00 UTC
  const start = MON + Math.floor((+new Date(iso) - MON) / WEEK) * WEEK;
  const md = (t: number) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).split(' ');
  const [a, b] = [md(start), md(start + WEEK)];
  return a[0] + ' ' + a[1] + ' – ' + (a[0] === b[0] ? b[1] : b.join(' '));
}

function build(eq: EqFile, wk: WeekFile): Group[] {
  const byName = new Map(eq.equipment.map((p) => [p.name, p]));
  return HERO_ORDER.flatMap((i) => {
    const hero = eq.heroes[String(i)];
    const h = hero && wk.heroes.find((x) => x.name === hero.name);
    if (!h) return [];
    return [{
      name: h.name, img: hero.img, avg: h.avgLevel, max: h.maxLevel,
      picks: h.equipment.slice(0, 3).map((x) => ({ name: x.name, pct: Math.round((x.count / h.owners) * 100), piece: byName.get(x.name) })),
    }];
  });
}

function Tile({ p, rank }: { p: Pick; rank: number }) {
  const inner = (
    <>
      <span className="lp-rank" data-r={rank} aria-label={'Rank ' + rank}>{rank}</span>
      <span className="gd-eq-pct" title={'Equipped by ' + p.pct + '% of the top 200 who have this hero'}>{p.pct}%</span>
      <span className="gd-eq-pic">
        {p.piece
          ? <img src={UNITS + p.piece.img} alt="" width="128" height="128" loading="lazy" decoding="async" />
          : <span className="lp-new">New</span>}
      </span>
      <span className="gd-eq-name">{p.name}</span>
      <span className="gd-eq-meta">{p.piece ? p.piece.rarity : 'Stats soon'}</span>
    </>
  );
  // A piece the equipment list doesn't have yet (a brand-new one) has no stats panel to open.
  return p.piece
    ? <a className={'gd-eq lp-eq is-' + p.piece.rarity.toLowerCase()} href={'#' + p.piece.id} aria-haspopup="dialog">{inner}</a>
    : <span className="gd-eq lp-eq is-common lp-eq--new">{inner}</span>;
}

export function LegendPicks() {
  const [data, setData] = useState<{ groups: Group[]; week: string; sample: number } | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    const get = (u: string) => fetch(u).then((r) => { if (!r.ok) throw new Error(u); return r.json(); });
    Promise.all([get('/coc-equipment.json'), get('/coc-lobby-home.json')])
      .then(([eq, wk]: [EqFile, WeekFile]) => {
        if (live) setData({ groups: build(eq, wk), week: weekOf(wk.updated), sample: wk.sample });
      })
      .catch(() => live && setFailed(true));
    return () => { live = false; };
  }, []);
  if (failed) return null; // the page works without it

  return (
    <section className="am gd lp" id="legendPicks" aria-labelledby="lpTitle" aria-busy={!data}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <header className="am-head">
        <div className="lp-copy">
          <h2 className="am-title" id="lpTitle">Most picked in Legend League</h2>
          <p className="lp-sub">
            {data ? `The world’s top ${data.sample}, week of ${data.week}.` : 'The world’s top 200 this week.'}
          </p>
        </div>
        <a className="lp-all" href="/coc/tools/leaderboards#equipment">
          Full stats
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
      </header>
      <div className="am-part lp-grid">
        {(data ? data.groups : Array.from({ length: 6 }, () => null)).map((g, i) => (
          <div className="lp-hero" key={g ? g.name : i}>
            <h3 className="lp-head">
              {g ? <img src={UNITS + g.img} alt="" width="28" height="28" loading="lazy" decoding="async" /> : <i className="lp-sk lp-sk--ico" />}
              {g ? g.name : <i className="lp-sk lp-sk--txt" />}
              {g && <span title="Average hero level in the top 200">Lv {g.avg}<small>/{g.max}</small></span>}
            </h3>
            <ol className="lp-row">
              {g
                ? g.picks.map((p, r) => <li key={p.name}><Tile p={p} rank={r + 1} /></li>)
                : [0, 1, 2].map((r) => <li key={r}><span className="gd-eq lp-eq lp-sk-tile" /></li>)}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}

// The box, tiles, hero heading and chips are the page's own (coc-armymaker.css,
// coc-guides.css); this only lays them out. The page's `* { font-family }` reset
// means every text element names its face.
const CSS = `
.lp { margin-top: 32px; }
/* One row; on a narrow box the link wraps under the line, at the left. */
.lp .am-head { flex-direction: row; flex-wrap: wrap; align-items: flex-end; gap: 10px 16px; }
.lp-copy { min-width: 0; }
.lp-sub {
  margin: 6px 0 0;
  font: 400 13px/1.5 'Sora', sans-serif;
  color: var(--am-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.lp-all {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font: 600 13px/1 'Sora', sans-serif;
  color: #c9ccd2;
  text-decoration: underline;
  text-decoration-color: rgba(255, 255, 255, 0.25);
  text-underline-offset: 4px;
}
.lp-all svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.lp-all:hover { color: #fff; text-decoration-color: var(--lb-red-text, #e05252); }

/* Two heroes to a row on a wide box, one on a narrow one. */
.lp-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 28px; }
@container (max-width: 640px) { .lp-grid { grid-template-columns: minmax(0, 1fr); } }
.lp-hero { min-width: 0; }
.lp-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 2px 10px;
  font: 800 15px/1.2 'Oxanium', sans-serif;
  letter-spacing: 0.2px;
  color: #eff1f4;
}
.lp-head img {
  width: 28px;
  height: 28px;
  border: 2px solid var(--lb-edge);
  border-radius: 6px;
  object-fit: cover;
  background: #1f2025;
}
.lp-head span {
  margin-left: auto;
  padding: 3px 7px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.06);
  font: 700 11px/1.3 'Sora', sans-serif;
  font-variant-numeric: tabular-nums;
  color: var(--am-text);
}
.lp-head small { font: inherit; color: var(--am-muted); }
.lp-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin: 0; padding: 0; list-style: none; }
.lp-row li { display: flex; min-width: 0; }
/* 28px top: on a phone the tile is narrow enough that the % and rank badges would sit on the picture. */
.lp-eq { flex: 1; padding-top: 28px; text-decoration: none; }

/* Rank, top right: gold, silver, bronze (the % sits top left). */
.lp-rank {
  position: absolute;
  top: 6px;
  right: 6px;
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  border-radius: 4px;
  box-shadow: inset 0 -2px 0 rgba(0, 0, 0, 0.25);
  font: 800 10px/1 'Oxanium', sans-serif;
  color: #1a1206;
}
.lp-rank[data-r='1'] { background: linear-gradient(180deg, #ffe08a, #d9a33a); }
.lp-rank[data-r='2'] { background: linear-gradient(180deg, #eef1f5, #a9b0ba); }
.lp-rank[data-r='3'] { background: linear-gradient(180deg, #f0b27a, #b86a32); }

/* A piece the list doesn't have yet: no picture, no panel. */
.lp-eq--new { cursor: default; }
.lp-eq--new:hover { background: #101114; box-shadow: var(--lb-shadow); transform: none; }
.lp-new {
  font: 800 11px/1 'Oxanium', sans-serif;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #8fbdf2;
}

/* Loading: the frame at its final size, so nothing jumps when the data lands. */
.lp-sk { display: inline-block; border-radius: 6px; background: rgba(255, 255, 255, 0.05); }
.lp-sk--ico { width: 28px; height: 28px; }
.lp-sk--txt { width: 120px; height: 14px; }
.lp-sk-tile { min-height: 150px; cursor: default; }
.lp-sk-tile:hover { transform: none; background: #101114; }

@media (max-width: 970px) {
  .lp { margin-top: 24px; }
  .lp-row { gap: 8px; }
  .lp-sk-tile { min-height: 132px; }
}
`;
