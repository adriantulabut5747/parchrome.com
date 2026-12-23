// /genshin-impact/artifact-scorer: a 5-star artifact, scored. The game's artifact panel is the form: pick the piece and
// its main stat, set the level, type the four substats. Beside it: how many pieces of the same kind it beats, its crit
// value and rolls, and what the upgrades still to come can do. The numbers are in artifactMath.ts. The piece is kept in
// the address (?a=slot.main.level.stat~value_...&w=the stats you want), so a link shares it.
import { useEffect, useMemo, useState } from 'react';
import { MAIN, SLOTS, SUB, SUB_KEYS, betterThan, candidates, mainFmt, outlook, random, slotOf, solve, subFmt, worth, type Sub } from './artifactMath';
import { Head, CopyKey, More } from './parts';
import { GiMain } from './skeleton';
import './scorer.css';

interface Row { k: string; v: string } // v as typed
interface Piece { slot: string; main: string; lv: number; rows: Row[]; want: string[] }
const four = (r: Row[]) => [0, 1, 2, 3].map(i => r[i] || { k: '', v: '' });
const EXAMPLE: Piece = { slot: 'sands', main: 'atkp', lv: 12, rows: four([{ k: 'cr', v: '3.5' }, { k: 'cd', v: '14' }, { k: 'er', v: '11' }, { k: 'def', v: '23' }]), want: ['cr', 'cd', 'atkp'] };
const WANTS = ['cr', 'cd', 'atkp', 'hpp', 'defp', 'em', 'er', 'hp', 'atk', 'def'];
const PRESETS: [string, string[]][] = [
  ['Damage from ATK', ['cr', 'cd', 'atkp']],
  ['Damage from HP', ['cr', 'cd', 'hpp']],
  ['Damage from DEF', ['cr', 'cd', 'defp']],
  ['Damage from reactions', ['cr', 'cd', 'em']],
  ['Burst damage', ['cr', 'cd', 'er']],
  ['Swirl, Bloom, Hyperbloom', ['em', 'er']],
  ['Healing from HP', ['hpp', 'er']],
];
const same = (a: string[], b: string[]) => a.length === b.length && a.every(k => b.includes(k));
const num = (v: string) => { const n = parseFloat(v.replace(',', '.')); return n > 0 ? n : 0; };

function parse(q: URLSearchParams): Piece | null {
  const m = /^(\w+)\.(\w+)\.(\d{1,2})\.?(.*)$/.exec(q.get('a') || ''), slot = m && slotOf(m[1]);
  if (!m || !slot || !(m[2] in slot.main) || +m[3] > 20) return null;
  const rows = m[4].split('_').map(x => x.split('~')).filter(([k, v], i, all) => Object.hasOwn(SUB, k) && k !== m[2] && /^\d{1,4}(\.\d{1,2})?$/.test(v || '') && all.findIndex(x => x[0] === k) === i).slice(0, 4);
  const w = q.get('w');
  return { slot: m[1], main: m[2], lv: +m[3], rows: four(rows.map(([k, v]) => ({ k, v }))), want: w == null ? EXAMPLE.want : w.split('.').filter(k => Object.hasOwn(SUB, k)) };
}
const query = (p: Piece) => `?a=${p.slot}.${p.main}.${p.lv}.${p.rows.filter(r => r.k && num(r.v)).map(r => r.k + '~' + num(r.v)).join('_')}&w=${p.want.join('.')}`;
const HOME = query(EXAMPLE);

const kleeSays = (r: number, done: boolean) =>
  r >= 0.95 ? 'Wow! Klee would put a lock on this one right away!'
    : r >= 0.75 ? (done ? 'Ooh, a good one! Can Klee borrow it?' : 'Ooh, a good one! Keep going, keep going!')
      : r >= 0.4 ? 'Not bad! Wear it until a luckier one drops.'
        : 'Hmm… Klee thinks this one is snack food for other artifacts.';

export function Scorer() {
  const [p, setP] = useState(EXAMPLE);
  const [href, setHref] = useState('');
  useEffect(() => { const got = parse(new URLSearchParams(location.search)); if (got) setP(got); }, []);
  const set = (x: Partial<Piece>) => {
    const n = { ...p, ...x };
    n.rows = four(n.rows.filter(r => r.k !== n.main)); // the main stat can't be a substat too
    setP(n);
    const q = query(n);
    history.replaceState(history.state, '', location.pathname + (q === HOME ? '' : q) + location.hash);
    setHref(location.href);
  };
  useEffect(() => setHref(location.href), []);
  const setRow = (i: number, r: Partial<Row>) => set({ rows: p.rows.map((x, j) => (j === i ? { ...x, ...r } : x)) });

  const { slot, main, lv, rows, want } = p, s = slotOf(slot), u = Math.floor(lv / 4);
  const r = useMemo(() => {
    const at = rows.map((x, i) => ({ k: x.k, v: num(x.v), i })).filter(x => x.k && x.v), subs: Sub[] = at.map(({ k, v }) => ({ k, v }));
    const bad = at.filter(x => !candidates(x.k, x.v).length).map(x => x.i), fit = subs.length ? solve(subs, lv) : null;
    const warn = bad.length ? `No 5★ roll adds up to ${bad.map(i => `${subFmt(rows[i].k, num(rows[i].v))} ${SUB[rows[i].k].n}`).join(' or ')}. Check the number in the game.`
      : subs.length < 3 ? (rows.some(x => x.k && !num(x.v)) || subs.length ? 'Type every substat the piece has. A 5★ has at least three.' : 'Fill in the substats: pick a stat, then type the number the game shows.')
        : subs.length === 3 && u > 0 ? 'From +4 on, a 5★ always has four substats. Add the last one.'
          : fit && !fit.length ? `These numbers don’t fit a +${lv} piece. Check the level and the substats.` : '';
    const ok = !warn && fit;
    return {
      subs, bad, warn,
      fit: rows.map((_, i) => { const j = at.findIndex(x => x.i === i); return j < 0 ? null : fit?.[j] ?? candidates(at[j].k, at[j].v)[0] ?? null; }) as ({ n: number; tiers: number[]; alt?: number | null } | null)[],
      cv: subs.reduce((t, x) => t + (x.k === 'cr' ? 2 * x.v : x.k === 'cd' ? x.v : 0), 0),
      useful: ok ? fit.reduce((t, f, j) => t + (want.includes(subs[j].k) ? f.n : 0), 0) : null,
      total: ok ? fit.reduce((t, f) => t + f.n, 0) : 0,
      rank: ok && want.some(k => k !== main) ? betterThan(subs, main, lv, want) : null,
      left: ok ? outlook(subs, main, lv, want) : null,
    };
  }, [rows, main, lv, want, u]);
  const rv = worth(r.subs, want), preset = PRESETS.findIndex(x => same(x[1], want));
  const pct = r.rank == null ? null : r.rank > 0.995 ? Math.min(99.9, r.rank * 100).toFixed(1) : Math.round(r.rank * 100);
  const crit = r.subs.filter(x => x.k === 'cr' || x.k === 'cd').sort((a, b) => (a.k > b.k ? -1 : 1)).map(x => (x.k === 'cr' ? '2 × ' : '') + x.v).join(' + ');
  const chance = (x: number) => (x >= 0.995 ? '100%' : x > 0 && x < 0.005 ? '<1%' : Math.round(x * 100) + '%');
  const totalW = SUB_KEYS.reduce((t, k) => t + SUB[k].w, 0);

  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee asc">
        <div className="gi-frame">
          <Head title="Artifact scorer" art="/images/genshin/namecard/tools.webp">Fill in your 5★ artifact and see how lucky it is, and what its next upgrades can do.</Head>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p><b>Klee</b><span>Klee’s crit circlet rolled DEF five times. Let’s see if yours did better!</span></p>
          </div>

          <section className="gi-sec" id="score" aria-labelledby="ascT">
            <header className="gi-sec-head"><div><h2 className="gi-title" id="ascT">Your <em>artifact.</em></h2></div></header>
            <div className="gi-sheet">
              <div className="asc-board">
                <div className="asc-piece">
                  <div className="asc-slots" role="group" aria-label="Which piece">
                    {SLOTS.map(x => (
                      <button type="button" key={x.k} aria-pressed={x.k === slot} onClick={() => set({ slot: x.k, main: main in x.main ? main : Object.keys(x.main)[0] })}>
                        <img src={`/images/genshin/artifact/${x.art}.webp`} alt="" width="36" height="36" />{x.s}
                      </button>
                    ))}
                  </div>
                  <div className="asc-card">
                    <div className="asc-top">
                      <h3>{s.n}</h3>
                      <img src={`/images/genshin/artifact/${s.art}.webp`} alt="" width="136" height="136" />
                      <label className="asc-main">Main stat
                        <select value={main} disabled={Object.keys(s.main).length === 1} onChange={e => set({ main: e.target.value })}>
                          {Object.keys(s.main).map(k => <option key={k} value={k}>{MAIN[k].n}</option>)}
                        </select>
                        <b>{mainFmt(main, lv)}</b>
                      </label>
                      <p className="asc-stars" aria-hidden="true">★★★★★</p>
                    </div>
                    <div className="asc-body">
                      <div className="asc-lv">
                        <output htmlFor="ascLv">+{lv}</output>
                        <input type="range" className="gi-range" id="ascLv" min="0" max="20" value={lv} aria-label="Level" style={{ '--p': lv * 5 + '%' } as React.CSSProperties} onChange={e => set({ lv: +e.target.value })} />
                      </div>
                      <ul className="asc-subs">
                        {rows.map((x, i) => {
                          const f = r.fit[i], bad = r.bad.includes(i);
                          return (
                            <li key={i} className={(want.includes(x.k) ? 'is-want' : '') + (bad ? ' is-bad' : '')}>
                              <select value={x.k} aria-label={`Substat ${i + 1}`} onChange={e => { set({ rows: rows.map((y, j) => (j === i ? { k: e.target.value, v: '' } : y)) }); if (e.target.value) e.target.closest('li')!.querySelector('input')!.focus(); }}>
                                <option value="">{i === 3 && lv < 4 ? 'None yet' : 'Pick a stat'}</option>
                                {SUB_KEYS.filter(k => k === x.k || (k !== main && !rows.some(y => y.k === k))).map(k => <option key={k} value={k}>{SUB[k].n}</option>)}
                              </select>
                              <label className="asc-val">
                                <input type="text" inputMode="decimal" autoComplete="off" aria-label={`Value of substat ${i + 1}`} aria-invalid={bad || undefined} placeholder={x.k ? subFmt(x.k, SUB[x.k].t[3]).replace('%', '') : ''} readOnly={!x.k} maxLength={7} value={x.v} onChange={e => setRow(i, { v: e.target.value.replace(/[^\d.,]/g, '') })} />
                                {x.k && !SUB[x.k].flat && <span>%</span>}
                              </label>
                              <span className="asc-rolls">
                                {f && <><i aria-hidden="true">{f.tiers.map((t, j) => <s key={j} style={{ height: 40 + t * 20 + '%' }} />)}</i>{f.alt ? `${Math.min(f.n, f.alt)} or ${Math.max(f.n, f.alt)}` : f.n} {f.n === 1 && !f.alt ? 'roll' : 'rolls'}</>}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                      {r.warn && <p className="asc-warn" role="status">{r.warn}</p>}
                    </div>
                  </div>
                  <div className="asc-acts">
                    <button type="button" className="gi-key" onClick={() => { const x = random(slot, lv); set({ main: x.main, rows: four(x.subs.map(y => ({ k: y.k, v: String(y.v) }))) }); }}>Roll a random one</button>
                    <button type="button" className="gi-key" onClick={() => set({ rows: four([]) })}>Clear</button>
                    <CopyKey code={href} label="Copy a link to this artifact"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.7L12 7M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.7L12 17" /></svg></CopyKey>
                  </div>
                </div>

                <div className="asc-score">
                  <div className="asc-want">
                    <div>
                      <h3 id="ascWantT">Stats you want</h3>
                      <select className="gi-sel" aria-label="What the piece is for" value={preset} onChange={e => set({ want: +e.target.value < 0 ? want : PRESETS[+e.target.value][1] })}>
                        <option value={-1} hidden={preset >= 0}>Your own pick</option>
                        {PRESETS.map(([n], i) => <option key={n} value={i}>{n}</option>)}
                      </select>
                    </div>
                    <div className="asc-chips" role="group" aria-labelledby="ascWantT">
                      {WANTS.map(k => <button type="button" key={k} aria-pressed={want.includes(k)} title={SUB[k].n} onClick={() => set({ want: want.includes(k) ? want.filter(x => x !== k) : [...want, k] })}>{SUB[k].s || SUB[k].n}</button>)}
                    </div>
                  </div>
                  <div className="asc-rank" aria-live="polite">
                    {pct == null ? <p>{want.length ? 'Fill in the panel and its score shows up here.' : 'Pick at least one stat you want, and its score shows up here.'}</p> : (
                      <>
                        <p>Better than</p>
                        <b>{pct}<small>%</small></b>
                        <p>of +{lv} {s.s + (slot === 'sands' ? '' : 's')} with {MAIN[main].n}.</p>
                        <span className="asc-bar" aria-hidden="true"><i style={{ width: pct + '%' }} /></span>
                        <div className="gi-klee">
                          <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                          <p><b>Klee</b><span>{kleeSays(r.rank!, lv === 20)}</span></p>
                        </div>
                      </>
                    )}
                  </div>
                  <dl className="asc-nums">
                    <div><dt>Crit value</dt><dd><b>{r.cv.toFixed(1)}</b>{crit || 'No crit on it'}</dd></div>
                    <div><dt>Roll value</dt><dd><b>{Math.round(rv * 100)}%</b>{rv.toFixed(1)} perfect rolls</dd></div>
                    <div><dt>Useful rolls</dt><dd><b>{r.useful ?? '–'}</b>{r.useful == null ? 'in stats you want' : `of ${r.total} rolls`}</dd></div>
                  </dl>
                  {r.left && (
                    <div className="asc-left">
                      <h3>{r.left.left} {r.left.left === 1 ? 'upgrade' : 'upgrades'} left</h3>
                      <p>{r.left.adds && 'The first one adds a 4th substat. '}How many land in a stat you want:</p>
                      <ul className="asc-dist">
                        {r.left.dist.map((x, k) => <li key={k}><b>{chance(x)}</b><i style={{ '--h': (x / Math.max(...r.left!.dist)) * 100 + '%' } as React.CSSProperties} />{k ? k : 'None'}</li>)}
                      </ul>
                      {r.left.cv > 0 && <p>On average it ends at <b>{(r.cv + r.left.cv).toFixed(1)}</b> crit value at +20.</p>}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className="gi-sec" id="rolls" aria-labelledby="ascRollsT">
            <header className="gi-sec-head"><div><h2 className="gi-title" id="ascRollsT">Roll <em>sizes.</em></h2></div></header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p><b>Klee</b><span>Every roll is one of these four sizes, and each is just as likely. Not even Barbatos can steer it!</span></p>
            </div>
            <div className="gi-sheet asc-table">
              <table>
                <thead><tr><th scope="col">Substat</th><th scope="col">Smallest</th><th scope="col"><span className="gi-vh">Second</span></th><th scope="col"><span className="gi-vh">Third</span></th><th scope="col">Biggest</th><th scope="col"><span className="is-long">Chance to show up</span><span className="is-short">Chance</span></th></tr></thead>
                <tbody>
                  {WANTS.map(k => (
                    <tr key={k}>
                      <th scope="row"><span className="is-long">{SUB[k].n}</span><span className="is-short">{SUB[k].s || SUB[k].n}</span></th>
                      {SUB[k].t.map((v, i) => <td key={i}>{subFmt(k, v)}</td>)}
                      <td>{Math.round((SUB[k].w / totalW) * 100)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="gi-sec" id="faq" aria-labelledby="ascQaT">
            <header className="gi-sec-head"><div><h2 className="gi-title" id="ascQaT">Ask <em>Klee.</em></h2></div></header>
            <div className="gi-qa-list">
              {([
                ['artifact-scorer', 'What is “better than” measured against?', 'Against 10,000 made-up pieces with the same main stat and level, rolled with the game’s own odds. The more a piece rolled into the stats you want, the higher it lands. It only counts the substats, so check the set and the main stat yourself.'],
                ['glossary', 'What are crit value and roll value?', 'Crit value is CRIT DMG plus twice the CRIT Rate, because a CRIT Rate roll is half the size. It says nothing about a piece for a healer. Roll value adds up every stat you want as a share of its biggest roll: 100% is one perfect roll.'],
              ] as [string, string, string][]).map(([ico, q, a]) => (
                <details className="gi-qa-item" name="qa" key={q}>
                  <summary>
                    <span className="gi-qa-ico"><img src={`/images/genshin/nav/${ico}.webp`} alt="" width="28" height="28" loading="lazy" decoding="async" /></span>
                    <span className="gi-qa-q">{q}</span>
                    <i className="gi-qa-tog" aria-hidden="true" />
                  </summary>
                  <div className="gi-qa-a"><p>{a}</p></div>
                </details>
              ))}
            </div>
          </section>
          <More here="/genshin-impact/artifact-scorer">
            <a className="gi-box gi-card" href="/genshin-impact/player">
              <div><b>Player lookup</b><p>Your showcased characters' builds, every artifact scored.</p></div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/artifacts">
              <div><b>Artifacts</b><p>Every set, its bonuses and where it drops.</p></div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
          </More>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Roll values, main stat values and drop odds: the Genshin Impact Wiki's Artifact pages (Fandom, CC BY-SA). Artifact art: Project Amber (gi.yatta.moe).</p>
        </div>
      </GiMain>
    </div>
  );
}
