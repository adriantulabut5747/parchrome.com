// The guide on an agent page (guides/), after the agent's file and abilities: where to smoke, the clips to learn, the quick version,
// the keys, the round, the mindset.
import { useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { pic, type Agent } from './agents';
import { ClipFrame, ClipLoading, useClips, type ClipData } from './clips';
import { day, u } from './format';
import type { Clip, Guide, Place, Side, Smokes } from './guides/types';
import { mapBySlug, mapPic, maps, useRankedPool } from './maps';
import { Pick } from './Pick';
import { Section } from './Section';

type Pairs = Array<[string, string]>;
const callout = (map: string, key: string) => mapBySlug.get(map)!.callouts.flatMap(g => g.items).find(c => c.key === key);
const spot = (map: string, p: Place) => (typeof p === 'string' ? callout(map, p)!.spots[0].slice(0, 2).map(parseFloat) : p);
const standing = (map: string, a: Clip) => (typeof a.from === 'string' ? `Stand around ${callout(map, a.from)!.label}` : '');

// Riot changed parts of these maps on these days: an older clip gets a warning
const CHANGED: Record<string, string> = { abyss: '2025-10-14', breeze: '2026-01-06', corrode: '2026-10-13', lotus: '2026-03' };

/** `children`: the agent's file and abilities, which come before the guide. */
export function AgentGuide({ a, g, children }: { a: Agent; g?: Guide; children: ReactNode }) {
  return g ? <GuideFor a={a} g={g}>{children}</GuideFor> : children;
}

function GuideFor({ a, g, children }: { a: Agent; g: Guide; children: ReactNode }) {
  const [side, setSide] = useState<Side>('A');
  const [picked, setPicked] = useState('');
  const pool = useRankedPool();
  const data = useClips();
  const ranked = (m: string) => !pool || pool.has(mapBySlug.get(m)!.name);
  // ranked maps first, the ones with something to show before the others
  const has = (m: string) => Boolean(g.clips[m] || g.smokes?.maps[m]);
  const list = [...new Set([...Object.keys(g.smokes?.maps || {}), ...Object.keys(g.clips), ...maps.filter(m => pool?.has(m.name)).map(m => m.slug)])]
    .sort((x, y) => Number(ranked(y)) - Number(ranked(x)) || Number(has(y)) - Number(has(x)));
  const map = picked || list[0];
  const sides = (
    <div className="gs-seg vg-side" role="group" aria-label="Your side">
      <button type="button" aria-pressed={side === 'A'} onClick={() => setSide('A')}>Attack</button>
      <button type="button" aria-pressed={side === 'D'} onClick={() => setSide('D')}>Defense</button>
    </div>
  );
  const bar = (
    <div className="vg-bar">
      <Pick label="Map" value={map} onChange={setPicked}
        options={list.map(m => ({ value: m, text: mapBySlug.get(m)!.name + (ranked(m) ? '' : ' (not in ranked now)'), img: u(mapPic(`${m}-card.webp`)) }))} />
      {sides}
    </div>
  );
  return (
    <>
      <nav className="vg-jump" aria-label="On this page">
        <a href="#vgQuick">Quick guide</a>{g.smokes && <a href="#vgSmokes">Where to smoke</a>}<a href="#vgClips">{g.learn[1]}</a><a href="#vgKeys">Your keys</a><a href="#vgRound">The round</a><a href="#vgMind">Mindset</a>
      </nav>

      {children}

      {g.smokes && (
        <Section id="vgSmokes" title="Where to smoke" jett={g.jett.smokes}>
          {bar}
          <SmokeMap key={map + side} map={map} plans={g.smokes.maps[map]?.[side]} rules={g.smokes.rules} />
        </Section>
      )}

      <Section id="vgClips" title={g.learn[0]} jett={g.jett.clips}>
        {bar}
        <Clips key={map} a={a} map={map} clips={g.clips[map]?.[side] || []} data={data} />
        <p className="vln-own">Try each one in a custom game first. Made your own? Save it in the <Link to="/valorant/lineup-builder">Lineup Builder</Link>.</p>
      </Section>

      <Section id="vgQuick" title={`Locked ${a.name}? The quick version`} jett={g.jett.quick}>
        <ol className="vg-quick">{g.quick.map(([lead, rest]) => <li key={lead}><p><b>{lead}</b> {rest}</p></li>)}</ol>
      </Section>

      <Section id="vgKeys" title="Your keys, best first" jett={g.jett.keys}>
        <div className="vg-kit">
          {g.kit.map(k => {
            const ab = a.abilities.find(x => x.key === k.key)!;
            return (
              <article key={k.key} className="vg-key">
                <header><img src={u(pic(`${a.slug}-${k.key.toLowerCase()}.webp`))} alt="" width="44" height="44" /><h3>{ab.name} <kbd>{k.key}</kbd></h3><p>{k.stats}</p></header>
                <Marks title="Do" list={k.yes} /><Marks title="Don't" list={k.no} no />
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="vgRound" title="Your round, step by step" jett={g.jett.round}>
        {sides}
        <ol className="vg-plan">
          {g.plan[side].map(([when, lines]) => <li key={when}><h3>{when}</h3><ul>{lines.map(l => <li key={l}>{l}</li>)}</ul></li>)}
        </ol>
      </Section>

      <Section id="vgMind" title={`Think like a ${a.name}`} jett={g.jett.mind}>
        <div className="vg-mind">
          <div><h3>Keep in mind</h3><Notes list={g.mind} /></div>
          <div><h3>Common mistakes</h3><ul className="vg-swap">{g.mistakes.map(([wrong, right]) => <li key={wrong}><Mark no /><s>{wrong}</s><Mark /><b>{right}</b></li>)}</ul></div>
          <div><h3>Works well with</h3><Notes list={g.team} /><h3>Say this on mic</h3><ul className="vg-say">{g.say.map(s => <li key={s}>{s}</li>)}</ul></div>
        </div>
      </Section>
    </>
  );
}

const Notes = ({ list }: { list: Pairs }) => <ul className="vg-notes">{list.map(([lead, rest]) => <li key={lead}><b>{lead}</b> {rest}</li>)}</ul>;

const Mark = ({ no }: { no?: boolean }) => <svg viewBox="0 0 12 12" aria-hidden="true" data-no={no || undefined}><path d={no ? 'M2 2l8 8M10 2l-8 8' : 'M1.5 6.5l3 3 6-7'} /></svg>;

function Marks({ title, list, no }: { title: string; list: string[]; no?: boolean }) {
  return (
    <>
      <h4>{title}</h4>
      <ul className="vg-marks">
        {list.map(l => <li key={l}><Mark no={no} />{l}</li>)}
      </ul>
    </>
  );
}

function SmokeMap({ map, plans, rules }: { map: string; plans?: Smokes[]; rules: string[] }) {
  const [now, setNow] = useState(0);
  const name = mapBySlug.get(map)!.name;
  return (
    <div className="vg-grid">
      <div className="vln-board vg-map">
        <img src={u(mapPic(`${map}-minimap.webp`))} alt={`${name} minimap`} loading="lazy" draggable={false} />
        {plans?.[now].at.map((p, i) => {
          const [x, y] = spot(map, p);
          return <b key={p} className="vg-smoke" style={{ left: x + '%', top: y + '%' }} title={callout(map, p)!.label}>{i + 1}</b>;
        })}
      </div>
      {plans ? (
        <ol className="vln-rows vg-rows">
          {plans.map((o, i) => (
            <li key={o.text}>
              <button type="button" aria-pressed={i === now} onClick={() => setNow(i)}>
                <span><b>{o.text}</b><em>{o.at.map((p, n) => `${n + 1}. ${callout(map, p)!.label}`).join('   ')}</em><small>{o.why}</small></span>
              </button>
            </li>
          ))}
        </ol>
      ) : <p className="vtm-msg">No smoke map for {name} yet. Attacking, smoke the doors they come back through. Defending, smoke their main way in.</p>}
      <div className="vg-rules"><h3>How to drop them</h3><ul className="vg-notes">{rules.map(r => <li key={r}>{r}</li>)}</ul></div>
    </div>
  );
}

function Clips({ a, map, clips, data }: { a: Agent; map: string; clips: Clip[]; data: ClipData | null | undefined }) {
  const [play, setPlay] = useState({ at: -1, again: 0 }); // again: a new number restarts the clip
  const player = useRef<HTMLDivElement>(null);
  const name = mapBySlug.get(map)!.name;
  const ability = (key: string) => a.abilities.find(x => x.key === key)?.name || 'Several abilities in one clip';
  const on = clips.find(x => x.at === play.at);
  const now = on || clips[0];
  const videos = data?.videos.filter(v => v.map === map && v.agent === a.slug) || [];
  if (!now) {
    return videos.length
      ? <p className="vtm-msg">No good {name} clip for this side yet. <Link to={`/valorant/lineups?map=${map}&agent=${a.slug}`}>See every {a.name} lineup on {name}</Link>.</p>
      : <p className="vtm-msg">No good {a.name} clip for {name} yet. The rest of this guide works on every map.</p>;
  }
  const video = videos.find(v => v.rows.some(r => r[1] === now.at));
  const row = video?.rows.find(r => r[1] === now.at);
  const [x, y] = spot(map, now.to);
  const from = now.from && spot(map, now.from);
  const start = (at: number) => { setPlay(p => ({ at, again: p.again + 1 })); player.current?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  // pins on the same callout sit side by side, towards the middle of the map
  const shift = (i: number) => {
    const at = spot(map, clips[i].to), same = clips.slice(0, i).filter(o => spot(map, o.to).join() === at.join()).length;
    return `calc(${at[0]}% + ${same * (at[0] > 50 ? -34 : 34)}px)`;
  };

  return (
      <div className="vg-grid">
        <div>
          <div className="vln-board vg-map">
            <img src={u(mapPic(`${map}-minimap.webp`))} alt={`${name} minimap`} loading="lazy" draggable={false} />
            {from && <><svg viewBox="0 0 100 100" aria-hidden="true"><line x1={from[0]} y1={from[1]} x2={x} y2={y} /></svg><i style={{ left: from[0] + '%', top: from[1] + '%' }} /></>}
            {clips.map((o, i) => (
              <button key={o.at} type="button" data-key={o.key} aria-pressed={o === now} aria-label={`${i + 1}: ${o.text}`} style={{ left: shift(i), top: spot(map, o.to)[1] + '%' }} onClick={() => start(o.at)}>{i + 1}</button>
            ))}
          </div>
          <p className="vg-hint">Tap a number to watch its YouTube clip. {from ? 'The line goes from where you stand to where it lands. ' : ''}The map shows the area, the clip shows the exact spot.</p>
        </div>
        <ol className="vln-rows vg-rows">
          {clips.map((o, i) => (
            <li key={o.at}>
              <button type="button" aria-pressed={o === now} onClick={() => start(o.at)}>
                <i>{i + 1}</i><span><b>{o.text}</b><small>{[ability(o.key), standing(map, o)].filter(Boolean).join(' · ')}</small></span>
                <span className="vg-watch"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1v10l8-5z" /></svg>{o === on ? 'Playing' : 'Watch'}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="vln-player" ref={player}>
          <div className="vln-screen">
            {on && video && row ? <ClipFrame key={`${now.at}-${play.again}`} video={video} row={row} /> : on && data === undefined ? <ClipLoading /> : (
              <button type="button" className="vg-play" disabled={!row} onClick={() => start(now.at)}>
                {video && <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />}
                <span>{data === null ? "The clips didn't load. Reload the page." : `Watch clip ${clips.indexOf(now) + 1} on YouTube`}</span>
              </button>
            )}
          </div>
          <div className="vln-now">
            <h3>{clips.indexOf(now) + 1}. {now.text}</h3>
            <p>{standing(map, now) || 'Watch where they stand, then copy the aim.'}</p>
            {video && <p>Clip by <a href={`https://www.youtube.com/watch?v=${video.id}&t=${now.at}s`} target="_blank" rel="noopener">{video.by} on YouTube</a>, {day(video.date)}.{video.date < CHANGED[map] ? ' Riot changed parts of this map later, so test it first.' : video.date < '2022' && ' It is an old video, so test it first.'}</p>}
            <div className="vln-keys">
              {on && <button type="button" className="ct-key" onClick={() => start(now.at)}>Replay</button>}
              <Link className="vg-more" to={`/valorant/lineups?map=${map}&agent=${a.slug}`}>{video ? `All ${videos.reduce((n, v) => n + v.rows.length, 0)} on ${name}` : `More on ${name}`}</Link>
            </div>
          </div>
        </div>
      </div>
  );
}
