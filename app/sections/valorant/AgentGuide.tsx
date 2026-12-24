// The guide on an agent page (guides/): how to play them, the smokes and clips of every map, their abilities, the round and who to
// play with. Styles in agent.css.
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Link } from 'react-router';
import { AgentIcon } from './AgentBits';
import { agentBySlug, pic, type Agent } from './agents';
import { ClipFrame, ClipLoading, useClips, type ClipData } from './clips';
import { day, u, vars } from './format';
import { siteOf, type Clip, type Guide, type Place, type Side, type Smokes } from './guides/types';
import { mapBySlug, mapPic, useRankedPool } from './maps';
import { Pick } from './Pick';
import { Section } from './Section';

// Riot changed parts of these maps on these days: an older clip gets a warning
const CHANGED: Record<string, string> = { abyss: '2025-10-14', breeze: '2026-01-06', corrode: '2026-10-13', lotus: '2026-03' };

const callout = (map: string, key: string) => mapBySlug.get(map)!.callouts.flatMap(g => g.items).find(c => c.key === key)!;
const spot = (map: string, p: Place) => {
  const [x, y] = typeof p === 'string' ? callout(map, p).spots[0].map(parseFloat) : p;
  return { left: x + '%', top: y + '%' };
};
const nameOf = (map: string, p: Place) => (typeof p === 'string' ? callout(map, p).label : p[2]);
const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

export function AgentGuide({ a, g, children }: { a: Agent; g: Guide; children: ReactNode }) {
  const [side, setSide] = useState<Side>('A');
  const sides = (
    <div className="gs-seg ag-side" role="group" aria-label="Your side">
      <button type="button" aria-pressed={side === 'A'} onClick={() => setSide('A')}>Attack</button>
      <button type="button" aria-pressed={side === 'D'} onClick={() => setSide('D')}>Defense</button>
    </div>
  );
  return (
    <>
      <Section id="agPlay" title={`How to play ${a.name}`} jett={g.jett}>
        <ol className="ag-quick">{g.quick.map(([lead, rest]) => <li key={lead}><p><b>{lead}</b> {rest}</p></li>)}</ol>
      </Section>
      <Section id="agLineups" title={g.learn}><Lineups a={a} g={g} side={side} sides={sides} /></Section>
      <Section id="agAbilities" title="Abilities"><Abilities a={a} g={g} /></Section>
      <Section id="agRound" title="Your round, step by step">
        {sides}
        <ol className="ag-plan">
          {g.plan[side].map(([when, lines]) => <li key={when}><h3>{when}</h3><ul>{lines.map(l => <li key={l}>{l}</li>)}</ul></li>)}
        </ol>
      </Section>
      <Section id="agTeam" title="Good teammates">
        <ul className="ag-team">
          {g.team.map(([who, slugs, why]) => (
            <li key={who}>
              <h3>{who}</h3><p>{why}</p>
              <div>{slugs.map(s => agentBySlug.get(s)!).map(x => <Link key={x.slug} to={`/valorant/agents/${x.slug}`}><AgentIcon a={x} size={44} />{x.name}</Link>)}</div>
            </li>
          ))}
        </ul>
      </Section>
      {children}
    </>
  );
}

interface Row { id: string; group?: string; icon: string; title: string; small: ReactNode; end?: ReactNode; stage?: ReactNode }

/** Rows to pick from beside the picked one. In a narrow page the picked one opens under its own row instead (agent.css). */
function Bench({ rows, now, label, color, onPick }: { rows: Row[]; now: string; label: string; color: string; onPick: (id: string) => void }) {
  const list = useRef<HTMLOListElement>(null);
  const held = useRef<{ row: HTMLElement; top: number } | null>(null);
  const pick = (id: string, e: MouseEvent<HTMLElement>) => {
    if (id !== now) held.current = { row: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top };
    onPick(id);
  };
  // the row above closes as this one opens: keep this row under the finger, then bring what it opened into view
  useLayoutEffect(() => {
    if (!held.current) return;
    const { row, top } = held.current;
    held.current = null;
    scrollBy({ top: row.getBoundingClientRect().top - top, behavior: 'instant' });
    list.current?.querySelector('[data-on] > .ag-stage')?.scrollIntoView({ block: 'nearest', behavior: smooth() });
  }, [now]);
  const groups = new Set(rows.map(r => r.group).filter(Boolean)).size;
  return (
    <div className="ag-bench" style={vars({ '--ac': color })}>
      <ol ref={list} aria-label={label} style={{ gridTemplateRows: `repeat(${rows.length + groups}, auto) 1fr` }}>
        {rows.map((r, i) => (
          <li key={r.id} data-on={r.id === now || undefined}>
            {r.group && r.group !== rows[i - 1]?.group && <h3>{r.group}</h3>}
            <button type="button" aria-pressed={r.id === now} onClick={e => pick(r.id, e)}>
              <img src={u(pic(r.icon))} alt="" width="32" height="32" loading="lazy" decoding="async" /><span><b>{r.title}</b><small>{r.small}</small></span>{r.end}
            </button>
            {r.stage && <div className="ag-stage">{r.stage}</div>}
          </li>
        ))}
      </ol>
    </div>
  );
}

const PLAY = <svg className="ag-play" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1v10l8-5z" /></svg>;

function Lineups({ a, g, side, sides }: { a: Agent; g: Guide; side: Side; sides: ReactNode }) {
  const [picked, setPicked] = useState('');
  const [id, setId] = useState('');
  const [play, setPlay] = useState({ id: '', again: 0 }); // again: a new number restarts the clip
  const pool = useRankedPool();
  const data = useClips();
  const ranked = (m: string) => !pool || pool.has(mapBySlug.get(m)!.name);
  const list = [...new Set([...Object.keys(g.smokes?.maps || {}), ...Object.keys(g.clips)])].sort((x, y) => Number(ranked(y)) - Number(ranked(x)));
  const map = picked || list[0], mapName = mapBySlug.get(map)!.name;
  const icon = (key: string) => `${a.slug}-${key.toLowerCase() || 'icon'}.webp`; // no key: several abilities in one clip
  const ability = (key: string) => a.abilities.find(x => x.key === key)?.name;
  const videos = data?.videos.filter(v => v.map === map && v.agent === a.slug) || [];
  const start = (at: string) => setPlay(p => ({ id: at, again: p.again + 1 }));

  useEffect(() => setPlay(p => ({ ...p, id: '' })), [map, side]); // coming back to a side doesn't start its video again

  const smokes = (g.smokes?.maps[map]?.[side] || []).map(o => ({ o, id: `${map}${side}${o.text}`, site: siteOf(o.text) }));
  const clips = (g.clips[map]?.[side] || []).map(o => ({ o, id: `${map}${side}${o.at}`, site: siteOf(o.text, o.to) }));
  const all = [...smokes, ...clips];
  const now = all.some(x => x.id === id) ? id : all.sort((x, y) => x.site.localeCompare(y.site))[0]?.id;
  const rows = (['A', 'B', 'C', 'Mid'] as const).flatMap((site): Row[] => [
    ...smokes.filter(s => s.site === site).map(({ o, id }) => ({
      id, icon: icon('E'), title: o.text, small: `Smoke ${o.at.map(p => nameOf(map, p)).join(', ')}`,
      stage: id === now && <SmokeStage map={map} o={o} />,
    })),
    ...clips.filter(c => c.site === site).map(({ o, id }) => ({
      id, icon: icon(o.key), title: o.text, small: [ability(o.key) || 'Whole setup', o.from && nameOf(map, o.from) && `from ${nameOf(map, o.from)}`].filter(Boolean).join(' '), end: PLAY,
      stage: id === now && <ClipStage map={map} o={o} icon={icon(o.key)} data={data} videos={videos} playing={play.id === id ? play.again : 0} start={() => start(id)} />,
    })),
  ].map(r => ({ ...r, group: site === 'Mid' ? 'Mid' : `${site} site` })));
  const count = videos.reduce((n, v) => n + v.rows.length, 0);

  return (
    <>
      <div className="ag-bar">
        <Pick label="Map" value={map} onChange={setPicked} options={list.map(m => ({ value: m, text: mapBySlug.get(m)!.name + (ranked(m) ? '' : ' (not in ranked)'), img: u(mapPic(`${m}-card.webp`)) }))} />
        {sides}
      </div>
      {rows.length ? <Bench rows={rows} now={now} label={`${a.name} on ${mapName}`} color={a.c1} onPick={at => { setId(at); if (clips.some(c => c.id === at)) start(at); }} />
        : <p className="ag-none">No {side === 'A' ? 'attack' : 'defense'} lineup on {mapName} yet. Try the other side or another map.</p>}
      <p className="vln-own">
        {count > 0 && <><Link to={`/valorant/lineups?map=${map}&agent=${a.slug}`}>See all {count} {a.name} clips on {mapName}</Link>, or save </>}{count ? 'your own' : 'Save your own'} in the <Link to="/valorant/lineup-builder">Lineup Builder</Link>.
      </p>
    </>
  );
}

/** The minimap with its site letters; `children` are the marks on it. */
function Board({ map, children }: { map: string; children: ReactNode }) {
  return (
    <div className="ag-map">
      <img src={u(mapPic(`${map}-minimap.webp`))} alt={`${mapBySlug.get(map)!.name} minimap`} width={1024} height={1024} loading="lazy" decoding="async" />
      {['a', 'b', 'c'].filter(s => callout(map, `${s}-site`)).map(s => <b key={s} style={spot(map, `${s}-site`)}>{s.toUpperCase()}</b>)}
      {children}
    </div>
  );
}

function SmokeStage({ map, o }: { map: string; o: Smokes }) {
  return (
    <div className="ag-smokes">
      <Board map={map}>{o.at.map((p, i) => <i key={p} className="ag-smoke" style={{ ...spot(map, p), animationDelay: `${i * 0.12}s` }}>{i + 1}</i>)}</Board>
      <div>
        <h4>{o.at.length > 1 ? 'Smoke these spots' : 'Smoke this spot'}</h4>
        <ol>{o.at.map(p => <li key={p}>{nameOf(map, p)}</li>)}</ol>
        <p>{o.why}.</p>
      </div>
    </div>
  );
}

function ClipStage({ map, o, icon, data, videos, playing, start }: {
  map: string; o: Clip; icon: string; data: ClipData | null | undefined; videos: ClipData['videos']; playing: number; start: () => void;
}) {
  const video = videos.find(v => v.rows.some(r => r[1] === o.at)), row = video?.rows.find(r => r[1] === o.at);
  const to = spot(map, o.to), from = o.from && spot(map, o.from);
  return (
    <>
      <div className="vln-screen">
        {playing && video && row ? <ClipFrame key={playing} video={video} row={row} /> : playing && data === undefined ? <ClipLoading /> : (
          <button type="button" className="ag-watch" disabled={!row} onClick={start}>
            {video && <img src={`https://i.ytimg.com/vi/${video.id}/sddefault.jpg`} alt="" loading="lazy" decoding="async" />}
            <span>{data === null ? "The clips didn't load. Reload the page." : <>{PLAY}Play the clip</>}</span>
          </button>
        )}
      </div>
      <div className="ag-where">
        <Board map={map}>
          {from && <><svg viewBox="0 0 100 100" aria-hidden="true"><line pathLength={1} x1={parseFloat(from.left)} y1={parseFloat(from.top)} x2={parseFloat(to.left)} y2={parseFloat(to.top)} /></svg><i className="ag-stand" style={from} /></>}
          <i className="ag-target" style={to}><img src={u(pic(icon))} alt="" width="20" height="20" /></i>
        </Board>
        <dl>
          {o.key && <div><dt><i className="ag-stand" />Stand</dt><dd>{o.from ? nameOf(map, o.from) || 'See the map' : 'See the clip'}</dd></div>}
          <div><dt><i className="ag-target" />{o.key ? 'Aim for' : 'Where'}</dt><dd>{nameOf(map, o.to) || 'See the map'}</dd></div>
        </dl>
        <div className="ag-credit">
          {video && <p>Clip by <a href={`https://www.youtube.com/watch?v=${video.id}&t=${o.at}s`} target="_blank" rel="noopener">{video.by} on YouTube</a>, {day(video.date)}.{video.date < CHANGED[map] ? ' Riot changed parts of this map later, so test it first.' : video.date < '2022' && ' It is an old video, so test it first.'}</p>}
          {playing > 0 && <button type="button" className="ag-again" onClick={start}>Watch again</button>}
        </div>
      </div>
    </>
  );
}

function Abilities({ a, g }: { a: Agent; g: Guide }) {
  const [key, setKey] = useState(g.kit[0].key);
  const order = [...g.kit.map(k => k.key), ...a.abilities.filter(x => !x.key).map(x => x.key)];
  return (
    <Bench now={key} label={`${a.name}'s abilities`} color={a.c1} onPick={setKey} rows={order.map(k => {
      const ab = a.abilities.find(x => x.key === k)!, tips = g.kit.find(x => x.key === k), icon = `${a.slug}-${(k || 'p').toLowerCase()}.webp`;
      return {
        id: k, icon, title: ab.name, small: ab.kind, end: k && <kbd>{k}</kbd>,
        stage: (
          <div className="ag-ab">
            <header><span className="va-ab-ico"><img src={u(pic(icon))} alt="" width="40" height="40" loading="lazy" decoding="async" /></span><div><h3>{ab.name}</h3>{tips && <p>{tips.stats}</p>}</div></header>
            {/* Riot's ability text, already turned into our markup by the page script. */}
            <div className="va-ab-desc" dangerouslySetInnerHTML={{ __html: ab.html }} />
            {tips && <div className="ag-tips"><Tips title="Do" list={tips.yes} /><Tips title="Don't" list={tips.no} no /></div>}
          </div>
        ),
      };
    })} />
  );
}

const Tips = ({ title, list, no }: { title: string; list: string[]; no?: boolean }) => (
  <div>
    <h4>{title}</h4>
    <ul>{list.map(l => <li key={l}><svg viewBox="0 0 12 12" aria-hidden="true" data-no={no}><path d={no ? 'M2 2l8 8M10 2l-8 8' : 'M1.5 6.5l3 3 6-7'} /></svg>{l}</li>)}</ul>
  </div>
);
