// /valorant/lineups: moments in creators' own YouTube videos (lineups.json, scripts/valorant-lineups.mjs), the videos of one
// map and agent in one list. ?map=&agent= picks the list, &at=<second> opens a lineup. The player loads only when one is opened.
import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { agentBySlug, agents, pic } from './agents';
import { ClipFrame, useClips, type Row, type Video } from './clips';
import { copyText } from './crosshair';
import { useFlash } from './flash';
import { day, u } from './format';
import { mapBySlug, mapPic } from './maps';
import { useParam } from './param';
import { Pick } from './Pick';
import { Section } from './Section';
import { Banner } from './Banner';

const SIDES = { A: 'Attack', D: 'Defense' };
const SITES = { A: 'A site', B: 'B site', C: 'C site', M: 'Mid' };
const icon = (agent: string, key: string) => u(pic(`${agent}-${key.toLowerCase() || 'icon'}.webp`)); // no ability named: a whole setup
const abilityName = (agent: string, key: string) => agentBySlug.get(agent)?.abilities.find(x => x.key === key)?.name || '';
const time = (s: number) => (s < 60 ? `${s} sec` : `${Math.floor(s / 60)} min ${s % 60 ? `${s % 60} sec` : ''}`.trim());
// some creators time every lineup, others a whole group of them ("A site flashes", two minutes)
const grouped = (rows: Row[]) => rows.reduce((n, r) => n + r[2] - r[1], 0) / rows.length > 45;
const amount = (rows: Row[]) => `${rows.length} ${grouped(rows) ? 'clip' : 'lineup'}${rows.length > 1 ? 's' : ''}`;
const search = (v: Video, at?: number) => `?map=${v.map}&agent=${v.agent}` + (at === undefined ? '' : `&at=${at}`);

export function Lineups() {
  const data = useClips();
  const map = useParam('map') || 'summit', agent = useParam('agent') || 'sova';
  const go = useNavigate();
  const here = data?.videos.filter(v => v.map === map) || [];
  const video = here.find(v => v.agent === agent) || here[0] || data?.videos[0];
  const of = (a: string) => here.filter(v => v.agent === a);
  const open = (m: string, a: string) => {
    const list = data!.videos.filter(v => v.map === m);
    go({ search: search(list.find(v => v.agent === a) || list[0]) }, { preventScrollReset: true, replace: true });
  };
  const missing = agents.filter(a => !here.some(v => v.agent === a.slug)).map(a => a.name);
  return (
    <>
      <Banner agent="sova" color="#355285" title="Lineups">Pick a map and an agent, then watch the exact lineup.</Banner>
      <Section id="vlnClips" last title="Pick a lineup" jett="Pick one, watch it, copy the aim. Practise it in a custom game first. Nobody waits for you to read.">
        {!data || !video ? <p className="vtm-msg">{data === null ? "The lineups didn't load. Reload the page to try again." : 'Loading the lineups…'}</p> : (
          <>
            <div className="vln-pick">
            <Pick label="Map" showLabel value={video.map} onChange={m => open(m, video.agent)}
              options={[...new Set(data.videos.map(v => v.map))].map(m => ({ value: m, text: mapBySlug.get(m)?.name || m, img: u(mapPic(`${m}-card.webp`)) }))} />
              <div className="vln-agents" role="group" aria-label="Agent">
                {[...new Set(here.map(v => v.agent))].map(a => (
                  <button key={a} type="button" aria-pressed={a === video.agent} onClick={() => open(video.map, a)}>
                    <img src={u(pic(`${a}-icon.webp`))} alt="" width="36" height="36" /><span><b>{agentBySlug.get(a)?.name}</b><small>{amount(of(a).flatMap(v => v.rows))}</small></span>
                  </button>
                ))}
              </div>
              {missing.length > 0 && <p className="vln-none">No good video for this map yet: {missing.join(', ')}.</p>}
            </div>
            <Clips key={video.agent + video.map} videos={here.length ? of(video.agent) : [video]} />
            <p className="vln-own">Found one of your own? Mark it on the map in the <Link to="/valorant/lineup-builder">Lineup Builder</Link> and send it to your team.</p>
          </>
        )}
      </Section>
    </>
  );
}

function Clips({ videos }: { videos: Video[] }) {
  const [key, setKey] = useState('');
  const [side, setSide] = useState('');
  const [site, setSite] = useState('');
  const [again, setAgain] = useState(0); // a new number restarts the player
  const at = useParam('at');
  const player = useRef<HTMLDivElement>(null);
  const { flash, label, cls } = useFlash();
  const rows = videos.flatMap(v => v.rows);
  const list = rows.filter(r => (!key || r[3] === key) && (!side || r[4] === side) && (!site || r[5] === site));
  const now = at ? rows.find(r => r[1] === Number(at)) : undefined;
  const next = now && list.find(r => rows.indexOf(r) > rows.indexOf(now));
  const first = now || list[0] || rows[0];
  const video = videos.find(v => v.rows.includes(first))!;
  const { agent } = video;
  const watch = `https://www.youtube.com/watch?v=${video.id}` + (now ? `&t=${now[1]}s` : '');
  const about = (r: Row) => [r[4] && SIDES[r[4]], r[5] && SITES[r[5]], time(r[2] - r[1])].filter(Boolean).join(' · ');
  const show = () => player.current?.scrollIntoView({ block: 'nearest' });

  const filter = (name: string, value: string, set: (v: string) => void, options: [string, string][]) => options.length > 1 && (
    <div className="gs-seg vln-filter" role="group" aria-label={name}>
      <button type="button" aria-pressed={!value} onClick={() => set('')}>All</button>
      {options.map(([v, text]) => <button key={v} type="button" aria-pressed={value === v} onClick={() => set(v)}>{text}</button>)}
    </div>
  );
  const used = (i: 3 | 4 | 5, names: Record<string, string>) => Object.entries(names).filter(([v]) => rows.some(r => r[i] === v));
  const sided = rows.filter(r => r[4]).length > rows.length / 2; // some creators don't say which side a lineup is for

  return (
    <>
      <div className="vln-filters">
        {filter('Ability', key, setKey, used(3, Object.fromEntries(['C', 'Q', 'E', 'X'].map(k => [k, abilityName(agent, k)]))))}
        {sided && filter('Side', side, setSide, used(4, SIDES))}
        {filter('Site', site, setSite, used(5, SITES))}
      </div>
      <div className="vln-clips">
        <div className="vln-player" ref={player}>
          <div className="vln-screen">
            {now
              ? <ClipFrame key={`${now[1]}-${again}`} video={video} row={now} />
              : <Link to={{ search: search(video, first[1]) }} preventScrollReset replace>
                  <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" decoding="async" />
                  <span>Play the first lineup</span>
                </Link>}
          </div>
          <div className="vln-now">
            <h3>{now ? now[0] : `${agentBySlug.get(agent)?.name} on ${mapBySlug.get(video.map)?.name}`}</h3>
            <p>{now ? [abilityName(agent, now[3]), about(now)].filter(Boolean).join(' · ') : amount(rows)}</p>
            <p>Video by <a href={watch} target="_blank" rel="noopener">{video.by} on YouTube</a>, {day(video.date)}.{video.date < '2026' && ' It is an older video, so the map may have changed since.'}</p>
            {now && (
              <div className="vln-keys">
                <button type="button" className="ct-key" onClick={() => setAgain(again + 1)}>Replay</button>
                {next && <Link className="xh-key" to={{ search: search(video, next[1]) }} preventScrollReset replace>Next</Link>}
                <button type="button" className={cls('clip', 'xh-key')} onClick={() => copyText(location.origin + location.pathname + search(video, now[1]), () => flash('clip', 'Copied'), () => flash('clip', "Didn't copy"))}>{label('clip', 'Copy link')}</button>
              </div>
            )}
          </div>
        </div>
        {list.length ? (
          <ol className="vln-rows">
            {list.map(r => (
              <li key={r[1]}>
                <Link to={{ search: search(video, r[1]) }} preventScrollReset replace aria-current={r === now || undefined} onClick={show}>
                  <img src={icon(agent, r[3])} alt={abilityName(agent, r[3])} width="28" height="28" loading="lazy" />
                  <span><b>{r[0]}</b><small>{about(r)}</small></span>
                </Link>
              </li>
            ))}
          </ol>
        ) : <p className="vtm-msg">No lineup fits all of that. Set one of the filters back to All.</p>}
      </div>
    </>
  );
}
