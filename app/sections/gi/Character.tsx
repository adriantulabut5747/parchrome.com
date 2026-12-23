// /genshin-impact/characters/<slug> (Dec 23 2026): one page per character, in the order a player asks: how to build
// them, who to play them with, what to farm, what each talent does, which constellations matter, when they were on
// the wish. The words come from the old site's prebuilt pages, read into data at build time (character.server.ts);
// the wish history is live (genshin-history.json + the feed).
import { useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import type { CharacterData, Mat, Pick, Talent } from './character.server';
import { EL, MONTHS, call, charHref, feed as getFeed, gameDay, glide, json, now, u, useServer, type FeedChar } from './core';
import { Head, Cd, Tile } from './parts';
import { GiMain } from './skeleton';
import './characters.css';
import './character.css';

const HERO = import.meta.glob<string>('./art/hero/*.webp', { eager: true, query: '?url', import: 'default' });
const hero = (icon: string) => HERO[`./art/hero/${/UI_AvatarIcon_(\w+)/.exec(icon)?.[1]}.webp`];

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TAG: Record<string, string> = { BiS: 'Best', Best: 'Best', F2P: 'Free to play' };
const CROWN = '104319';
const num = (n: number) => Math.round(n).toLocaleString('en-US');
const and = (l: string[]) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]);
/** The name players use in a team: "Kokomi", not "Sangonomiya Kokomi" (a long family name comes first). */
const Go = () => <svg className="gc-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>;

const Sec = ({ id, title, sub, children }: { id: string; title: ReactNode; sub?: ReactNode; children: ReactNode }) => (
  <section className="gi-sec" id={id} aria-labelledby={id + 'T'}>
    <header className="gi-sec-head"><div><h2 className="gi-title" id={id + 'T'}>{title}</h2>{sub ? <p className="mch-sec-sub">{sub}</p> : null}</div></header>
    {children}
  </section>
);

/** A level slider over a table: one column of numbers, the ones of the picked level. */
function Levels({ label, steps, start, rows, con }: { label: string; steps: string[]; start: number; rows: [string, string[]][]; con?: string }) {
  const [i, setI] = useState(start);
  return (
    <div className="gc-lv">
      <label><span>{label}</span><b>{steps[i]}</b>{con && i > 9 ? <small>Needs {con}</small> : null}
        <input className="gi-range" type="range" min={0} max={steps.length - 1} value={i} aria-valuetext={'Level ' + steps[i]} onChange={e => setI(+e.target.value)} style={{ '--p': (i / (steps.length - 1)) * 100 + '%' } as CSSProperties} /></label>
      <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v[i]}</dd></div>)}</dl>
    </div>
  );
}

const pieces = (p: Pick) => (p.items[0].n ? [p.items.length > 1 ? `${p.items[0].n} pieces each` : `${p.items[0].n} pieces`, ...new Set(p.items.map(x => x.note).filter(Boolean))].join(' · ') : p.line);

/** Five on a wide sheet; a narrow one starts with the best three (character.css). */
function Picks({ list }: { list: Pick[] }) {
  const [all, setAll] = useState(false);
  return <>
  <ol className={all ? 'is-all' : ''}>
    {list.map(p => (
      <li key={p.href + p.items[0].name}>
        <a className="gc-pick" href={p.href}>
          <span className="gc-pics">{p.items.map(x => <Tile key={x.name} icon={x.icon} rarity={x.r} />)}</span>
          <span className="gc-pick-t">
            <b>{p.items.map((x, i) => <span key={x.name}>{i ? ' + ' : ''}{x.name}</span>)}{TAG[p.tag || ''] ? <em className="gi-flag">{TAG[p.tag!]}</em> : null}</b>
            <small>{pieces(p)}</small>
            <span>{p.why}</span>
          </span>
          <Go />
        </a>
      </li>
    ))}
  </ol>
  {!all && list.length > 3 ? <button type="button" className="gc-more" onClick={() => setAll(true)}>Show {list.length - 3} more</button> : null}
  </>;
}

/** Now and goal for the level and each talent, and everything that costs, a row per thing with where it comes from. */
function Farm({ c }: { c: CharacterData }) {
  const { caps, asc, tal, items } = c.calc;
  const [goal, setGoal] = useState<Record<string, [number, number]>>({ Level: [0, caps.length - 1], Normal: [1, c.goal.normal || 1], Skill: [1, c.goal.skill || 1], Burst: [1, c.goal.burst || 1] });
  useServer(); // the book's day follows the picked server
  const need: Record<string, number> = {};
  let mora = 0;
  const add = ([coin, cost]: [number, Record<string, number>]) => { mora += coin; Object.entries(cost).forEach(([id, n]) => (need[id] = (need[id] || 0) + n)); };
  asc.slice(goal.Level[0], goal.Level[1]).forEach(add);
  ['Normal', 'Skill', 'Burst'].forEach(k => tal.slice(goal[k][0] - 1, goal[k][1] - 1).forEach(add));
  const set = (k: string, end: 0 | 1, v: number) => setGoal(g => {
    const n: [number, number] = [...g[k]];
    n[end] = v;
    if (n[0] > n[1]) n[1 - end] = v; // "now" never passes the goal: the other end follows
    return { ...g, [k]: n };
  });
  const pick = (k: string, end: 0 | 1) => (
    <select className="gi-sel" aria-label={`${k}, ${end ? 'goal' : 'now'}`} value={goal[k][end]} onChange={e => set(k, end, +e.target.value)}>
      {k === 'Level' ? caps.map((v, i) => <option key={v} value={i}>{i ? v : 1}</option>) : Array.from({ length: 10 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
    </select>
  );
  const wd = gameDay().getUTCDay();
  const when = (open: number[]) => {
    if (open.includes(wd)) return <em className="gi-flag">Open today</em>;
    const next = [1, 2, 3].find(i => open.includes((wd + i) % 7))!;
    return <>Opens {next === 1 ? 'tomorrow' : 'on ' + DAYS[(wd + next) % 7]}</>;
  };
  const row = (key: string, kind: string, name: string, where: ReactNode, ids: string[], href?: string) => {
    const total = ids.reduce((n, id) => n + (need[id] || 0), 0);
    const words = <><b>{name}</b><small>{kind}</small></>;
    return (
      <li key={key} className={total ? '' : 'is-done'}>
        <span className="gc-mat-n">{href ? <a href={href}>{words}</a> : words}</span>
        <span className="gc-mat-w">{where}</span>
        <ul>{ids.map(id => <li key={id}><Tile icon={items[id][2]} rarity={items[id][1]} name={items[id][0]} /><b>{num(need[id] || 0)}</b></li>)}</ul>
      </li>
    );
  };
  const mat = (m: Mat) => row(m.kind, m.kind, m.name, m.open ? <>{when(m.open)}<small>{and([...m.open].sort((a, b) => (a || 7) - (b || 7)).map(d => DAYS[d].slice(0, 3)))}</small></> : m.where, m.ids, m.href);
  return (
    <div className="gi-sheet gc-farm">
      <div className="gc-goal" role="group" aria-label="Levels to plan for">
        {Object.keys(goal).map(k => <div key={k}><span>{k === 'Normal' ? 'Normal attack' : k}</span>{pick(k, 0)}<i>to</i>{pick(k, 1)}</div>)}
      </div>
      <ul className="gc-mats">
        {c.mats.map(mat)}
        {row('crown', 'For talent level 10', 'Crown of Insight', 'Big limited events', [CROWN])}
        <li className={mora ? '' : 'is-done'}><span className="gc-mat-n"><b>Mora</b><small>Coins</small></span><span className="gc-mat-w">Yellow ley lines</span><strong aria-live="polite">{num(mora)}</strong></li>
      </ul>
      <p className="gc-foot">EXP books aren't counted.</p>
    </div>
  );
}

const talent = (t: Talent) => {
  const goal = t.chips.find(x => x[0] === 'Level to')?.[1];
  const facts = t.chips.filter(x => x[0] === 'Cooldown' || x[0] === 'Energy').map(([k, v]) => `${k} ${v}`).join(', ');
  return (
    <li key={t.kind + t.name}>
      <details className="gc-tal">
        <summary><img src={t.icon} alt="" width="44" height="44" loading="lazy" decoding="async" /><span><b>{t.name}</b><small>{t.kind}{facts ? `. ${facts}` : ''}</small></span>{goal ? <em className="gi-flag">Level {goal}</em> : null}<Go /></summary>
        <div className="gc-tal-in">
          {t.why ? <p className="gc-why">{t.why}</p> : null}
          <div className="gc-text" dangerouslySetInnerHTML={{ __html: t.html }} />
          {t.stats ? <Levels label="Talent level" steps={t.stats.rows[0].map((_, i) => String(i + 1))} start={9} con={t.stats.con} rows={t.stats.labels.map((k, i) => [k, t.stats!.rows[i]])} /> : null}
          {t.tech ? <details className="gc-tech"><summary>Hit data for theorycrafters<Go /></summary><div dangerouslySetInnerHTML={{ __html: t.tech }} /></details> : null}
        </div>
      </details>
    </li>
  );
};

interface Run { version: string; start: number; end: number; kind: string; five: string[]; four: string[] }
interface Live { runs: Run[]; cast: Record<string, FeedChar>; end: number }
const date = (t: number) => { const d = new Date((t + 8 * 3600) * 1000); return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`; };
const SHOW = 5;

function Wishes({ c, live }: { c: CharacterData; live: Live | null | false }) {
  const [all, setAll] = useState(false);
  if (live === false) return <p className="gi-sheet gi-none">The wish history didn't load. Try again in a moment.</p>;
  if (!live) return <div className="gi-sheet gc-runs" data-gk="" inert><p>Two banners since version 1.0.</p><ol>{[0, 1].map(i => <li key={i}><b>1.0</b><span>Jan 1, 2023</span></li>)}</ol></div>;
  const { runs, cast, end } = live;
  if (!runs.length) return <p className="gi-sheet gi-none">{c.name} hasn't been on an event wish yet.</p>;
  const t = now();
  const past = runs.filter(r => r.start <= t);
  const days = (s: number) => num(s / 86400);
  const gaps = past.slice(1).map((r, i) => r.start - past[i].end).filter(g => g > 0);
  const last = past[past.length - 1];
  const list = [...runs].reverse();
  return (
    <div className="gi-sheet gc-runs">
      <p>{runs.length === 1 ? 'One banner so far' : `${runs.length} banners since version ${runs[0].version}`}.
        {last && !end && t > last.end ? <> The last one ended <b>{days(t - last.end)} days ago</b>.</> : null}
        {gaps.length > 1 ? <> The usual wait is <b>{days(gaps.reduce((a, b) => a + b, 0) / gaps.length)} days</b>.</> : null}</p>
      <ol>
        {(all ? list : list.slice(0, SHOW)).map(r => (
          <li key={r.version + r.start + r.kind}>
            <b>{r.version}</b><span>{date(r.start)}</span>
            <span className="gc-mates">{[...r.five, ...(r.kind === 'event' ? r.four : [])].filter(n => n !== c.name && cast[n]).map(n => <a key={n} href={u(charHref(n))}><Tile icon={cast[n].icon} rarity={cast[n].rarity} name={n} /></a>)}</span>
            {r.start > t ? <em className="gi-flag">Soon</em> : r.end > t ? <em className="gi-flag">On now</em> : r.kind === 'event' ? null : <small>Chronicled</small>}
          </li>
        ))}
      </ol>
      {!all && list.length > SHOW ? <button type="button" className="gc-more" onClick={() => setAll(true)}>Show all {list.length}</button> : null}
    </div>
  );
}

const JUMP: [string, string][] = [['build', 'Build'], ['teams', 'Teams'], ['mats', 'Materials'], ['talents', 'Talents'], ['cons', 'Constellations'], ['wishes', 'Wishes'], ['about', 'About']];

export function Character({ c }: { c: CharacterData }) {
  const [live, setLive] = useState<Live | null | false>(null);
  const [play, setPlay] = useState(false);
  const [bday, setBday] = useState<number | null>(null); // days until it, on the picked server
  const server = useServer();
  useEffect(() => {
    let gone = false;
    Promise.all([getFeed(), json<{ banners: Run[] }>('/genshin-history.json')]).then(([f, h]) => {
      if (gone) return;
      const five = c.rarity === 5;
      const mine = h.banners.map(b => ({ ...b, start: +b.start, end: +b.end })).filter(b => (five ? b.five.includes(c.name) : b.four.includes(c.name) && b.kind === 'event')).sort((a, b) => a.start - b.start);
      const on = (f.banners || []).find(b => (b.characters || []).some((x: FeedChar) => x.id === c.id) && +b.end > now());
      setLive({ runs: mine, cast: Object.fromEntries(f.characters.map(x => [x.name, x])), end: on ? +on.end : 0 });
    }).catch(() => { if (!gone) setLive(false); });
    return () => void (gone = true);
  }, [c]);
  useEffect(() => {
    if (!c.birthday) return;
    const d = gameDay();
    const today = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
    const at = (y: number) => Date.UTC(y, c.birthday![0] - 1, c.birthday![1]);
    const y = d.getUTCFullYear();
    setBday(Math.round((at(at(y) < today ? y + 1 : y) - today) / 864e5));
  }, [c, server]);

  const jump = (e: MouseEvent<HTMLAnchorElement>) => {
    const to = document.getElementById(e.currentTarget.hash.slice(1));
    if (!to || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    history.replaceState(history.state, '', e.currentTarget.hash);
    glide(to);
  };
  const { build, video } = c;
  const from = c.region && c.region !== 'No nation' ? ' from ' + c.region : '';
  const facts: [string, ReactNode][] = [
    ['Known as', c.title],
    ['Birthday', c.birthday && <>{MONTHS[c.birthday[0] - 1]} {c.birthday[1]}{bday ? `, in ${bday} day${bday > 1 ? 's' : ''}` : ''}</>],
    ['Group', c.affiliation],
    ['Constellation', c.constellation],
    ['Came out', c.released.replace(/^v([\d.]+) · /, 'Version $1, ')],
    ['Voice', c.voice.length ? c.voice.map(([k, v]) => <span key={k}>{v} <small>{k === 'JP' ? 'Japanese' : 'English'}</small></span>) : null],
  ];
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee gc" style={{ '--gi-el': EL[c.el] } as CSSProperties}>
        <div className="gi-frame">
          <Head title={c.name} icon={c.icon} art={<div className="pb-art gc-hero" aria-hidden="true"><img className="gc-card" src={c.card} alt="" />{hero(c.icon) ? <img className="gc-art" src={hero(c.icon)} alt="" width="720" height="432" fetchPriority="high" /> : null}</div>}>{c.rarity}★ {c.el} {c.weapon.toLowerCase()}{from}. {c.role}.</Head>
          {bday === 0 || (live && live.end) ? (
            <div className="gi-klee">
              <img className="gi-klee-face" src={u('/images/genshin/klee/face.webp')} alt="" width="44" height="44" decoding="async" />
              <p><b>Klee</b>{bday === 0 ? `Happy birthday, ${c.name}! Klee made a cake. It only explodes a little!` : <>{c.name} is on the wish right now! Only <Cd end={(live as Live).end} srv className="gc-left" /> left!</>}</p>
            </div>
          ) : null}
          <nav className="gi-tray gc-jump" aria-label="On this page">{JUMP.map(([k, v]) => <a key={k} className="gi-tab" href={'#' + k} onClick={jump}>{v}</a>)}</nav>

          <Sec id="build" title={<>Best <em>build.</em></>} sub={c.about}>
            <div className="gi-sheet gc-build">
              <div className="gc-two"><div><h3>Weapon</h3><Picks list={build.weapons} /></div><div><h3>Artifacts</h3><Picks list={build.sets} /></div></div>
              <dl className="gc-aims">
                <div><dt>Main stats</dt><dd>{build.mains.map(([k, v]) => <span key={k}><small>{k}</small>{v}</span>)}</dd></div>
                <div><dt>Substats, best first</dt><dd><ol>{build.subs.map(s => <li key={s}>{s}</li>)}</ol></dd></div>
                <div><dt>Talents, in this order</dt><dd><ol>{build.talents.map(s => <li key={s}>{s.replace(/ (\d+)$/, ' to level $1')}</li>)}</ol></dd></div>
              </dl>
            </div>
          </Sec>

          <Sec id="teams" title={<>Best <em>teams.</em></>}>
            <ul className="gi-sheet gc-teams">
              {c.teams.map(t => (
                <li key={t.name}>
                  <div><h3>{t.name}</h3><small>{t.tag === 'F2P' ? 'Free to play' : t.tag}</small><p>{t.why}</p></div>
                  <ul>{t.faces.map(f => {
                    const inner = <><Tile icon={f.icon} rarity={f.r} />{f.el ? <img className="gc-el" src={f.el} alt="" width="20" height="20" /> : null}<b title={f.name}>{call(f.name)}</b><small>{f.role}</small></>;
                    return <li key={f.name}>{f.href ? <a href={f.href}>{inner}</a> : <span>{inner}</span>}</li>;
                  })}</ul>
                </li>
              ))}
            </ul>
          </Sec>

          <Sec id="mats" title={<>What to <em>farm.</em></>} sub="Set where you are and where you want to be. It starts on the levels this build needs."><Farm c={c} /></Sec>

          <Sec id="talents" title="Talents."><ul className="gi-sheet gc-tals">{c.talents.map(talent)}</ul></Sec>

          <Sec id="cons" title="Constellations." sub={c.cons.note}>
            {c.cons.list.length ? (
              <ol className="gi-sheet gc-cons">{c.cons.list.map((k, i) => (
                <li key={k.name}><img src={k.icon} alt="" width="44" height="44" loading="lazy" decoding="async" /><div><h3><span>C{i + 1}</span>{k.name}</h3><div className="gc-text" dangerouslySetInnerHTML={{ __html: k.html }} /></div></li>
              ))}</ol>
            ) : <p className="gi-sheet gi-none">{c.name} has no constellations.</p>}
          </Sec>

          <Sec id="stats" title={<>Base <em>stats.</em></>} sub="Before any weapon or artifacts.">
            <div className="gi-sheet gc-base"><Levels label="Character level" steps={c.stats.levels} start={7} rows={c.stats.rows.map(([k, v], i) => [i > 2 ? `${k.replace(/^(HP|ATK|DEF)$/, '$1 bonus')}` : k, v])} /></div>
          </Sec>

          {video ? (
            <Sec id="video" title={<>Video <em>guide.</em></>}>
              <div className="gi-sheet"><div className={'gc-video' + (play ? ' is-on' : '')}>
                {play ? <iframe src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?autoplay=1&rel=0`} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
                  : <button type="button" aria-label={'Play ' + video.title} onClick={() => setPlay(true)}><img src={video.thumb} alt="" width="1280" height="720" loading="lazy" decoding="async" /><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg></button>}
                <div><h3>{video.title}</h3><p>By <a href={video.byHref} target="_blank" rel="noopener">{video.by}</a>, {video.date}</p>{video.note ? <p>{video.note}</p> : null}</div>
              </div></div>
            </Sec>
          ) : null}

          <Sec id="wishes" title={<>Wish <em>history.</em></>}><Wishes c={c} live={live} /></Sec>

          <Sec id="about" title={<>About <em>{c.name}.</em></>}>
            <div className="gi-sheet gc-about">
              {c.quote ? <blockquote>{c.quote}</blockquote> : null}
              <dl>{facts.map(([k, v]) => (v ? <div key={k}><dt>{k}</dt><dd>{v}</dd></div> : null))}</dl>
              {c.story.length ? <details><summary>Read {c.her} story<Go /></summary>{c.story.map(p => <p key={p}>{p}</p>)}</details> : null}
            </div>
          </Sec>

          <Sec id="similar" title={<>More like <em>{c.name}.</em></>}>
            <ul className="cl-grid gc-like">{c.similar.map(s => (
              <li key={s.name}><a className={'cl-card r' + s.r} href={s.href}><img className="cl-art" src={s.art} alt="" width="320" height="512" loading="lazy" decoding="async" /><span className="cl-el">{s.el ? <img src={s.el} alt="" width="24" height="24" /> : null}</span><span className="cl-foot"><b>{s.name}</b><small>{s.why}</small></span></a></li>
            ))}</ul>
          </Sec>
          <p className="gi-credit">{c.credit}</p>
        </div>
      </GiMain>
    </div>
  );
}
