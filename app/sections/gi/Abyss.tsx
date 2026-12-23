// /genshin-impact/abyss: this period's floors 9 to 12 on one sheet. The tabs pick a floor (12 first; ?floor= keeps it in
// the address), then its ley line disorder and a row per chamber: the star times, each half's waves, and what every
// enemy resists or is weak to. Data: the feed's endgame.abyss + challenges (period, reward) + genshin-enemies.json.
import { useEffect, useState } from 'react';
import { MONTHS, elIcon, feed as getFeed, json, now, pad, u, type Feed } from './core';
import { Head, Cd, More, SI, Svg, type Floor } from './parts';
import { GiMain } from './skeleton';
import './abyss.css';

const day = (t: number) => {
  const d = new Date((t + 8 * 3600) * 1000);
  return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate();
};
const lastDay = (t: number) => day(t - 4 * 3600); // modes end at 03:59, which still belongs to the day before
/** "95 to 100": the floor's lowest and highest chamber level. */
function levels(f: Floor) {
  const l = f.chambers.map(c => c.level).filter(Boolean);
  if (!l.length) return '';
  const lo = Math.min(...l), hi = Math.max(...l);
  return lo === hi ? String(lo) : lo + '–' + hi;
}

// Resistance order = the data's (as Enemies.wire.ts). 'I' = immune, 10 = everyone's usual.
const ELS = ['Pyro', 'Hydro', 'Anemo', 'Electro', 'Dendro', 'Cryo', 'Geo', 'Physical'];
interface Known { name: string; slug: string; icon?: string; variants: string[]; titles: string[]; forms: { states: [string, (number | 'I' | null)[]][] }[] }
/** Only what changes who you bring: immune, 30% or more, or below the usual 10%. */
function Res({ e }: { e: Known }) {
  const r = e.forms[0]?.states[0]?.[1] || [];
  const of = (test: (v: number | 'I') => boolean) => ELS.filter((_, i) => r[i] != null && test(r[i]!));
  const rows: [string, string[]][] = [
    ['Immune to', of(v => v === 'I')], ['Resists', of(v => v !== 'I' && v >= 30)], ['Weak to', of(v => v !== 'I' && v < 10)],
  ];
  return <>{rows.filter(x => x[1].length).map(([say, els]) => (
    <small key={say} className={say === 'Weak to' ? 'is-weak' : undefined}>{say} {els.map(el => (
      <span key={el}>{el === 'Physical' ? <Svg inner={SI.phys} viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true" /> : <img src={elIcon(el.toLowerCase())} alt="" width="16" height="16" />}{el}</span>
    ))}</small>
  ))}</>;
}
function Foe({ e, icon, known }: { e: { name: string; n: number }; icon?: string; known?: Known }) {
  const inner = <>
    <span className="ab-pic">{icon || known?.icon ? <img src={icon || known!.icon} alt="" width="46" height="46" loading="lazy" decoding="async" /> : null}</span>
    <span><b>{e.name}{e.n > 1 ? <em> ×{e.n}</em> : null}</b>{known ? <Res e={known} /> : null}</span>
  </>;
  return known ? <a className="ab-foe" href={u('/genshin-impact/enemies?e=' + known.slug)}>{inner}</a> : <div className="ab-foe">{inner}</div>;
}
/** "(180/300/420) sec" -> the time left on the timer for one, two and three stars. */
function Stars({ t }: { t: string }) {
  const m = t.match(/\((\d+)\/(\d+)\/(\d+)\)\s*(sec|%)/);
  if (!m) return <p>{t}</p>;
  const pct = m[4] === '%';
  return <>
    <p>{pct ? 'Monolith HP left' : 'Time left on the timer'}</p>
    <ul>{[3, 2, 1].map(n => <li key={n}><span role="img" aria-label={n + (n > 1 ? ' stars' : ' star')}>{'★'.repeat(n)}</span><b>{pct ? m[n] + '%' : Math.floor(+m[n] / 60) + ':' + pad(+m[n] % 60)}</b></li>)}</ul>
  </>;
}

export function Abyss() {
  const [data, setData] = useState<Feed | null | false>(null); // false = failed
  const [floor, setFloor] = useState(0);
  const [known, setKnown] = useState<Known[]>([]);
  useEffect(() => {
    getFeed().then(setData, err => { console.error('Abyss failed to load:', err); setData(false); });
    json<{ enemies: Known[] }>('/genshin-enemies.json').then(d => setKnown(d.enemies), () => {}); // extra: the page works without it
  }, []);
  const eg = (data && data.endgame) || {};
  const a = eg.abyss as { floors?: Floor[]; version?: string; start?: string; end?: string } | undefined;
  const floors = (a && a.floors) || [];
  const tower = data ? (data.challenges || []).find(c => c.type === 'ActTypeTower' && c.end > now()) : undefined;
  const first = floors.length ? (floors.find(f => f.floor === 12) || floors[0]).floor : 0;
  useEffect(() => {
    if (!floors.length) return;
    const asked = +new URLSearchParams(location.search).get('floor')!;
    setFloor(floors.some(f => f.floor === asked) ? asked : first);
  }, [data]); // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (n: number) => {
    setFloor(n);
    const url = new URL(location.href);
    if (n === first) url.searchParams.delete('floor');
    else url.searchParams.set('floor', String(n));
    history.replaceState(history.state, '', url);
  };
  const by = (n: string) => known.find(e => e.name === n) || known.find(e => e.variants.includes(n) || e.titles.includes(n));
  const find = (n: string) => by(n) || by(n.replace(/^(Battle-Hardened|Abyss-Corroded|Sky-Searing|Radiant)\s+/, ''));
  const icons = (eg.icons || {}) as Record<string, string>;
  // The wiki lists a new period's floors some days late: until then these are the last period's, and the page says so.
  const old = !!a?.end && a.end < new Date((now() + 4 * 3600) * 1000).toISOString().slice(0, 10); // the day flips at 04:00 UTC+8
  const said = (d: string) => MONTHS[+d.slice(5, 7) - 1] + ' ' + +d.slice(8);
  const wait = data === null;
  const cur = wait ? WAIT : floors.find(f => f.floor === floor);
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee ab">
        <div className="gi-frame">
          <Head title="Spiral Abyss" art="/images/genshin/endgame/abyss.webp">Floors 9 to 12: every enemy, what it resists, and the times you need for three stars.</Head>
          <section className="gi-sec ab-first" id="floors" aria-labelledby="abFloorT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="abFloorT">
                  {old ? 'Last' : 'This'} period's{' '}
                  <em>floors.</em>
                </h2>
                <p className="mch-sec-sub" id="abSub">
                  {old ? <>These are the floors of <b>{said(a!.start || a!.end!)} to {said(a!.end!)}</b>. Floors 11 and 12 have changed since, and show up here once they're listed. Floors 9 and 10 usually stay the same.</>
                    : tower && floors.length ? <>The Abyssal Moon Spire, {day(tower.start)} to {lastDay(tower.end)}. Resets in <Cd as="b" srv end={+tower.end} />.</> : 'The Abyssal Moon Spire, floors 9 to 12.'}
                </p>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Claim your star Primogems before the reset. Nothing gets mailed after!</span>
              </p>
            </div>
            {data === false ? <p className="gi-box gi-empty">Couldn't load the floors right now. Try again in a bit.</p>
              : !cur && !wait && !floors.length ? <p className="gi-box gi-empty">This period's floors aren't listed yet.</p>
                : cur ? (
                  <div className="gi-sheet" data-gk={wait ? '' : undefined} inert={wait}>
                    <div className="ab-tabs" role="group" aria-label="Floor">
                      {(wait ? [9, 10, 11, 12].map(n => ({ ...WAIT, floor: n })) : floors).map(f => (
                        <button key={f.floor} type="button" aria-pressed={f.floor === cur.floor} data-floor={f.floor} onClick={() => pick(f.floor)}><b><span>Floor </span>{f.floor}</b><small>Lv. {levels(f)}</small></button>
                      ))}
                    </div>
                    <div className="ab-dis"><h3>Ley line disorder</h3><ul>{cur.disorders.map((d, i) => {
                      const m = d.match(/^(First|Second) Half:\s*(.*)$/i);
                      return <li key={i}>{m ? <><b>{m[1]} half</b> {m[2]}</> : d}</li>;
                    })}</ul></div>
                    {cur.chambers.map((c, i) => (
                      <article key={cur.floor + '-' + i} className="ab-ch">
                        <header><h3>Chamber {i + 1}</h3><p>Enemies Lv. {c.level}</p><div className="ab-stars"><Stars t={c.target} /></div></header>
                        {c.halves.map((waves, h) => (
                          <div key={h} className="ab-half">
                            <h4>{h ? 'Second half' : 'First half'}</h4>
                            {waves.length ? waves.map((w, k) => (
                              <div key={k} className="ab-wave">{waves.length > 1 ? <p>Wave {k + 1}</p> : null}{w.map((e, x) => <Foe key={x} e={e} icon={icons[e.name]} known={find(e.name)} />)}</div>
                            )) : <p>Not listed yet.</p>}
                            {(c.spawns || [])[h] ? <p className="ab-spawn">{c.spawns![h].replace(/ x(\d)/g, ' ×$1')}</p> : null}
                          </div>
                        ))}
                      </article>
                    ))}
                  </div>
                ) : null}
          </section>
          <More here="/genshin-impact/abyss">
            <a className="gi-box gi-card" href="/genshin-impact/all-events">
              <div>
                <b>All events</b>
                <p>Every event this version on one timeline, plus the Theater season.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/enemies">
              <div>
                <b>Enemies</b>
                <p>Enemy resistances, HP by level, drops and attacks.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">"×3" means three of that enemy in that wave, shown where it's known. Most enemies take 10% less of every element: only the ones that differ say so.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Period and rewards: ennead.cc. Abyss floors, the Abyss emblem and portal art, and enemy pictures: the Genshin Impact Fandom wiki (CC BY-SA). Refreshed every three hours.</p>
        </div>
      </GiMain>
    </div>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const FOES = [[{ name: 'Winged Halberd-Knight', n: 0 }]];
const WAIT: Floor = {
  floor: 12, disorders: ['Stellar Swirl DMG dealt by all characters increased by 50%.'],
  chambers: [95, 98, 100].map(level => ({ level, target: '(180/300/420) sec', halves: [FOES, FOES] })),
};
