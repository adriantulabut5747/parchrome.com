// /valorant/: the lobby. The banner is the game's own agent select: all thirty faces, and the picked one stands in a place, alive (Stage.tsx).
// Under it the player tracker, every page, the ranked queue and the leaderboard, a buy menu, the way to the aim lab and the pro matches. What is live comes from live.ts.
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import articles from '~/data/articles.json';
import { gameNav } from '~/shell/nav';
import { agentBySlug, agents, pic } from './agents';
import room from './aim-lab.webp';
import { TaskTile } from './AimTask';
import { TASKS } from './aimTasks';
import { u, vars } from './format';
import { LOOKS, placeOf } from './idle';
import { cardArt, playerHref } from './Leaderboard';
import { got, live, useArmory, useEvents, useLadder, useMatches, useNews, usePool, useResults, type Act, type Ev, type Gun, type Ladder, type Load, type Match } from './live';
import { mapBySlug, mapPic, maps } from './maps';
import { okName, okTag, readRecent, type Recent } from './playerData';
import { cutOf, Stage } from './Stage';
import './lobby.css';

const en = (n: number) => n.toLocaleString('en-US');
const rankPic = (tier: number) => u(`/images/valorant/ranks/${tier}.webp`);
const date = (t: number | string, o: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }) => { const d = new Date(t); return isNaN(+d) ? '' : d.toLocaleDateString('en-US', o); };
const Arrow = () => <svg className="vb-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const Out = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => <a className={className} href={href} target="_blank" rel="noopener">{children}</a>;
/** A picture from another site, which takes itself away when it doesn't load. */
function Pic({ src, className, width, height }: { src?: string; className?: string; width: number; height: number }) {
  const [lost, setLost] = useState('');
  return src && /^https:\/\//.test(src) && lost !== src ? <img className={className} src={src} alt="" width={width} height={height} loading="lazy" decoding="async" onError={() => setLost(src)} /> : null;
}
const Head = ({ id, title, sub, children }: { id: string; title: string; sub?: ReactNode; children?: ReactNode }) => (
  <header className="vb-head"><div><h2 className="vb-h2" id={id}>{title}</h2>{sub && <p>{sub}</p>}</div>{children}</header>
);
const Key = ({ href, children }: { href: string; children: ReactNode }) => <a className="vb-key" href={u(href)}>{children}<Arrow /></a>;

// ---------- banner ----------
const CAST = [...agents].reverse(); // newest first
/** Days while it is far away, hours and minutes on the last day. */
const until = (ms: number) => (ms >= 1728e5 ? `${Math.floor(ms / 864e5)} days` : `${Math.floor(ms / 36e5)}h ${Math.floor(ms / 6e4) % 60}m`);
/** The time, moving on every half minute; 0 in the built page. */
function useClock() {
  const [t, set] = useState(0);
  useEffect(() => { set(Date.now()); const i = setInterval(() => set(Date.now()), 3e4); return () => clearInterval(i); }, []);
  return t;
}

/** One of the four live cards. Without `big` it is still asking. */
const Card = ({ href, label, big, small, art, children }: { href: string; label: string; big?: ReactNode; small?: ReactNode; art?: ReactNode; children?: ReactNode }) => (
  <a href={href} className={big ? '' : 'is-wait'}>{art && <span className="vb-card-art">{art}</span>}{children}<dt>{label}</dt><dd key={big ? 'in' : 'wait'}><b>{big || '\u00a0'}</b><small>{small || '\u00a0'}</small></dd></a>
);
function Strip({ act, ladder, pool, matches }: { act: Load<Act>; ladder: Load<Ladder>; pool: ReturnType<typeof usePool>; matches: Load<Match[]> }) {
  const now = useClock(), a = got(act), one = got(ladder)?.top[0], p = got(pool), m = got(matches)?.[0], first = p && mapBySlug.get(p.names[0].toLowerCase());
  const left = a && now ? Math.max(0, Date.parse(a.end) - now) : 0, to = m?.utc && now ? Date.parse(m.utc) - now : 0;
  return (
    <dl className="vb-strip">
      <Card href={u('/valorant/ranks')} label={a ? `${a.ep ?? ''} ${a.name}`.trim() : 'This act'} big={a ? until(left) : act && 'Ranks'} small={a ? 'Until ranks reset' : 'From Iron to Radiant'}><img className="vb-card-ico" src={rankPic(27)} alt="" width={128} height={128} /></Card>
      <Card href={one?.name ? playerHref(one) : u('/valorant/leaderboard')} label={ladder === 'fail' ? 'Player rankings' : 'First in North America'} big={one ? <span className="vb-name">{one.name || 'Secret Agent'}</span> : ladder && 'Leaderboards'} small={one ? `${en(one.rr)} RR` : 'Top players by region'} art={<Pic src={cardArt(one?.card, 'wideart')} width={452} height={128} />} />
      <Card href="#ranked" label="Ranked map pool" big={p ? `${p.names.length} maps` : pool && 'Maps'} small={p ? p.names.slice(0, 2).join(', ') + ' and more' : 'Callouts and site guides'} art={<img src={u(mapPic(`${first?.slug ?? 'ascent'}-card.webp`))} alt="" width={720} height={405} />} />
      <Card href="#pro" label={m && live(m) ? 'Pro match on now' : matches && !m ? 'Pro scene' : 'Next pro match'} big={m ? (live(m) ? 'Live' : to > 0 ? until(to) : 'Starting') : matches && 'Pro teams'} small={m ? m.teams.map(t => t.name).join(' v ') : 'Rosters and results'}>{m && <span className="vb-card-vs">{m.teams.map(t => <Pic key={t.name} src={t.logo} width={64} height={64} />)}</span>}</Card>
    </dl>
  );
}

function Banner(live: Parameters<typeof Strip>[0]) {
  const [slug, setSlug] = useState(CAST[0].slug), a = agentBySlug.get(slug)!, grid = useRef<HTMLDivElement>(null);
  const kit = ['C', 'Q', 'E', 'X'].flatMap(k => a.abilities.find(x => x.key === k) ?? []);
  const move = (e: KeyboardEvent) => {
    const row = getComputedStyle(grid.current!).gridTemplateColumns.split(' ').length, by = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: row, ArrowUp: -row }[e.key];
    if (!by) return;
    e.preventDefault();
    const i = (CAST.findIndex(x => x.slug === slug) + by + CAST.length) % CAST.length;
    setSlug(CAST[i].slug); (grid.current!.children[i] as HTMLElement).focus();
  };
  return (
    <section className="vb-top" aria-labelledby="vbT" style={vars({ '--light': LOOKS[slug]?.light ?? '#f3efec' })}>
      <Stage slug={slug} />
      <div className="vb-in">
        <h1 className="vb-t" id="vbT">Clutch or <br /><em>get carried</em></h1>
        <p className="vb-line">Pick an agent to see who they are and what they bring.</p>
        <div className="vb-pick" ref={grid} role="radiogroup" aria-label="Agents, newest first" onKeyDown={move}>
          {CAST.map(x => (
            <button key={x.slug} type="button" role="radio" aria-checked={x.slug === slug} aria-label={x.name} title={x.name} tabIndex={x.slug === slug ? 0 : -1} style={vars({ '--place': LOOKS[x.slug]?.place ?? x.c1 })}
              onClick={() => setSlug(x.slug)} onPointerEnter={() => { new Image().src = cutOf(x.slug); }}><img src={u(pic(x.slug + '-icon.webp'))} alt="" width={160} height={160} /></button>
          ))}
        </div>
        <div className="vb-who" aria-live="polite">
          <div key={slug}><b>{a.name}</b><a href={u('/valorant/agents/' + slug)}><img src={u(pic(`role-${a.role.toLowerCase()}.webp`))} alt="" width={16} height={16} /><span>{a.role}<i>, see all abilities</i></span><Arrow /></a></div>
          <ul key={slug + 'k'}>{kit.map(x => <li key={x.key} title={x.name}><img src={u(pic(`${slug}-${x.key.toLowerCase()}.webp`))} alt={x.name} width={96} height={96} /><kbd aria-hidden="true">{x.key}</kbd></li>)}</ul>
        </div>
      </div>
      <Strip {...live} />
    </section>
  );
}

// ---------- player tracker ----------
function Find() {
  const name = useRef<HTMLInputElement>(null), tag = useRef<HTMLInputElement>(null), [said, say] = useState('');
  const go = (e: FormEvent) => {
    e.preventDefault();
    // a whole ID pasted into the first box works too
    const [n, t = tag.current!.value.trim().replace(/^#/, '')] = name.current!.value.trim().split('#').map(x => x.trim());
    if (!okName(n) || !okTag(t)) return say('A Riot ID is a name of 3 to 16 characters and a tag of 3 to 5 letters or numbers.');
    location.href = playerHref({ name: n, tag: t });
  };
  return (
    <form className="vb-find" role="search" noValidate onSubmit={go}>
      <div>
        <input ref={name} type="text" aria-label="Riot ID" placeholder="Riot ID" maxLength={22} autoComplete="off" autoCapitalize="none" spellCheck={false} onInput={() => say('')} />
        <span aria-hidden="true">#</span>
        <input ref={tag} type="text" aria-label="Tag" placeholder="Tag" maxLength={6} autoComplete="off" autoCapitalize="none" spellCheck={false} onInput={() => say('')} />
        <button type="submit">Search</button>
      </div>
      <p role="status">{said}</p>
    </form>
  );
}

/** Cypher and his tripwire, which runs from his hand into the search. */
function Tracker() {
  const [late, setLate] = useState<Recent[]>([]), cut = placeOf('cypher');
  useEffect(() => setLate(readRecent().slice(0, 3)), []);
  return (
    <section className="vb-sec vb-track" aria-labelledby="vbF">
      <div className="vb-trip">
        <div className="vb-trip-bg"><img {...shot(mapBySlug.get(LOOKS.cypher.map)!, WIDE)} loading="lazy" /></div>
        <span className="vb-wire" aria-hidden="true" />
        <div className="vb-trip-man" aria-hidden="true"><img src={cutOf('cypher')} alt="" width={cut.w} height={cut.h} loading="lazy" decoding="async" /><span /></div>
        <div className="vb-trip-in">
          <header><h2 className="vb-h2" id="vbF">Player tracker</h2></header>
          <Find />
          <p>See anyone’s rank, last 50 games, and best agents, maps and guns.</p>
          {late.length > 0 && <div className="vb-late"><h3>Opened lately</h3><ul>{late.map(x => <li key={x.n + '#' + x.t}><a href={playerHref({ name: x.n, tag: x.t })} title={x.n + '#' + x.t}><Pic src={x.card} width={128} height={128} /><span>{x.n}</span></a></li>)}</ul></div>}
        </div>
      </div>
    </section>
  );
}

// ---------- every page ----------
const GROUPS = gameNav.valorant.groups!.filter(g => g.pages.length);
const HEADS: Record<string, string> = { Tracker: 'fade', Archive: 'sova', Tools: 'killjoy' }; // who stands on each heading
/** An agent's face in the middle of a heading's end. */
function Face({ slug }: { slug: string }) {
  const { head: [x, y], place } = LOOKS[slug], cut = placeOf(slug);
  return <span className="vb-pages-art" style={vars({ '--place': place, '--x': cut.x - x, '--y': cut.y - y, '--w': cut.w })}><img src={cutOf(slug)} alt="" width={cut.w} height={cut.h} loading="lazy" /></span>;
}
const thumb = (link = '') => articles.articles.find(a => link === `/articles/${a.game}/${a.id}`)?.image.replace(/(\/valorant\/maps\/[a-z-]+)\.webp$/, '$1-card.webp'); // a map has a small copy
const Pages = () => (
  <section className="vb-sec" aria-labelledby="vbP">
    <Head id="vbP" title="All Valorant pages" />
    <div className="vb-pages vb-box">
      {GROUPS.map(g => (
        <div key={g.name} className={'is-' + g.name.toLowerCase()}>
          <h3>{HEADS[g.name] && <Face slug={HEADS[g.name]} />}<img src={u(g.img!)} alt="" width={36} height={36} />{g.name}<small>{g.pages.length} pages</small></h3>
          <ul>{g.pages.map(p => { const shot = thumb(p.link), row = <>{shot ? <img className="vb-thumb" src={u(shot)} alt="" width={1600} height={900} loading="lazy" /> : p.icon && <img src={u(p.icon)} alt="" width={26} height={26} loading="lazy" />}<span><b>{p.name}</b>{p.sub && !shot && <small>{p.sub}</small>}</span></>; return <li key={p.name}>{p.soon ? <span>{row}</span> : <a href={u(p.link!)}>{row}</a>}</li>; })}</ul>
        </div>
      ))}
    </div>
  </section>
);

// ---------- ranked ----------
type Place = (typeof maps)[number];
/** A map's picture: the small copy where that is enough. */
const shot = (m: Place, sizes?: string) => ({ src: u(mapPic(m.slug + '-card.webp')), srcSet: sizes && `${u(mapPic(m.slug + '-card.webp'))} 720w, ${u(mapPic(m.slug + '.webp'))} 1600w`, sizes, alt: '', width: 720, height: 405, decoding: 'async' as const });
const WIDE = '(max-width: 600px) 240px, 1200px';
/** One map large, and all of them in a row under it. A picked one sweeps in over the last, once its picture is here. */
function MapPool({ list }: { list: Place[] }) {
  const [slug, setSlug] = useState(''), [under, setUnder] = useState(''), m = list.find(x => x.slug === slug) ?? list[0], old = list.find(x => x.slug === under);
  return (
    <div className="vb-pool" aria-busy={!m}>
      {m ? (
        <a className="vb-map" href={u('/valorant/maps/' + m.slug)}>
          {old && <img className="is-in" {...shot(old, WIDE)} />}
          <img key={m.slug} {...shot(m, WIDE)} onLoad={e => e.currentTarget.classList.add('is-in')} onAnimationEnd={() => setUnder(m.slug)} />
          {m.minimap && <div key={'plan' + m.slug} className="vb-mini"><img src={u(mapPic(m.slug + '-minimap.webp'))} alt="" width={1024} height={1024} loading="lazy" decoding="async" /></div>}
          <span key={'in' + m.slug}><b>{m.name}</b><small>{m.place}</small><i>Callouts and site guides<Arrow /></i></span>
        </a>
      ) : <div className="vb-map" />}
      <ul className="vb-maps">
        {m ? list.map(x => <li key={x.slug}><button type="button" aria-pressed={x === m} onClick={() => setSlug(x.slug)}><img {...shot(x)} loading="lazy" /><b>{x.name}</b></button></li>) : Array.from({ length: 7 }, (_, i) => <li key={i} />)}
      </ul>
    </div>
  );
}
function Ranked({ pool, retry }: { pool: ReturnType<typeof usePool>; retry: () => void }) {
  const p = got(pool), list = p ? p.names.flatMap(n => mapBySlug.get(n.toLowerCase()) ?? []) : pool === 'fail' ? maps.filter(m => m.mode === maps[0].mode).slice(0, 7) : [];
  return (
    <section className="vb-sec" id="ranked" aria-labelledby="vbR">
      <Head id="vbR" title="Current competitive map pool" sub={p?.old ? <>The ranked queue isn’t answering. This is the map pool from {date(p.t)}.</> : pool === 'fail' ? 'The ranked queue isn’t answering, so these are the newest maps, not today’s pool.' : 'The maps you can get in the ranked queue today.'}>
        {(p?.old || pool === 'fail') && <button type="button" className="vb-key" onClick={retry}>Try again</button>}
        <Key href="/valorant/maps/">All maps</Key>
      </Head>
      <MapPool list={list} />
    </section>
  );
}

// ---------- the leaderboard ----------
function Best({ ladder }: { ladder: Load<Ladder> }) {
  const l = got(ladder);
  return (
    <section className="vb-sec" aria-labelledby="vbL">
      <Head id="vbL" title="Best of the act" sub="The first nine in North America, and players per rank."><Key href="/valorant/leaderboard">Full list</Key></Head>
      {ladder === 'fail' ? <p className="vb-none vb-box">The leaderboard isn’t answering right now.</p> : (
        <div className="vb-ladder">
          <ol className="vb-podium">
            {Array.from({ length: 3 }, (_, i) => { const x = l?.top[i], inner = x && <><Pic src={cardArt(x.card, 'largeart')} width={268} height={640} /><i>{x.rank}</i><span><b>{x.name || 'Secret Agent'}</b><small>{en(x.rr)} RR{!!x.wins && <span>, {en(x.wins)} wins</span>}</small></span></>; return <li key={i} className={x ? '' : 'is-wait'}>{x?.name ? <a href={playerHref(x)}>{inner}</a> : <div>{inner}</div>}</li>; })}
          </ol>
          <ol className="vb-rest" start={4}>
            {Array.from({ length: 6 }, (_, i) => { const x = l?.top[i + 3], inner = x && <><i>{x.rank}</i><span><Pic src={cardArt(x.card, 'smallart')} width={128} height={128} /></span><b>{x.name || 'Secret Agent'}</b><small>{en(x.rr)} RR</small></>; return <li key={i}>{x?.name ? <a href={playerHref(x)}>{inner}</a> : <div>{inner}</div>}</li>; })}
          </ol>
          <ul className="vb-split" aria-label="Players in each of the top ranks">{l?.rows.map(t => <li key={t.id}><img src={rankPic(t.id)} alt="" width={128} height={128} loading="lazy" /><span><b>{en(t.count)}</b><small>{t.name}</small></span></li>)}</ul>
        </div>
      )}
    </section>
  );
}

// ---------- buy menu ----------
const COLUMNS = [['Sidearms'], ['SMGs', 'Shotguns'], ['Assault Rifles', 'Rifles'], ['Sniper Rifles', 'Heavy Weapons']];
const HEALTH = 150; // 100, and heavy shields for 50: the weapons page counts the same way
type Row = [gun: number, id: string, tier: number, colours: number, levels: number, name?: string | 0, chroma?: string]; // skins.json
interface Skin { name: string; src: string }
/** The dearest skins of every gun, the ones from store bundles first. */
function useSkins() {
  const [all, set] = useState<Record<string, Skin[]>>({});
  useEffect(() => { import('~/data/valorant/skins.json').then(({ default: d }) => {
    const sets = d.sets as unknown as { n: string; b: string | null; s: Row[] }[], by: Record<string, Skin[]> = {};
    for (const store of [true, false]) for (const s of sets) if (!!s.b === store) for (const r of s.s) if (r[2] >= 3) (by[d.guns[r[0]]] ??= []).push({ name: s.n, src: `https://media.valorant-api.com/${r[6] ? `weaponskinchromas/${r[6]}/fullrender` : `weaponskins/${r[1]}/displayicon`}.png` });
    set(by);
  }, () => {}); }, []);
  return all;
}
function Buy({ guns }: { guns: Load<Gun[]> }) {
  const list = got(guns), [id, setId] = useState('vandal'), [n, setN] = useState(0), skins = useSkins(), shops = useRef<HTMLDivElement>(null);
  const g = list?.find(x => x.id === id) ?? list?.[0], mine = (g && skins[g.name]) || [], skin = mine[n % Math.max(1, mine.length)], near = g?.ranges[0];
  const cols = COLUMNS.map((c, i) => [...c, ...(i === 3 ? [...new Set(list?.map(x => x.shop))].filter(s => !COLUMNS.flat().includes(s)) : [])]); // a shop the game adds later joins the last column
  const hit = (d: number) => (g!.pellets > 1 ? `${Math.round(d)} a pellet` : `${Math.ceil(HEALTH / d)} ${Math.ceil(HEALTH / d) === 1 ? 'shot' : 'shots'}`);
  useEffect(() => { const s = shops.current, on = s?.querySelector<HTMLElement>('[aria-pressed="true"]'); if (s && on) s.scrollLeft = on.offsetLeft - 60; }, [list]); // on phones the guns are one row to swipe: it opens at the picked one
  useEffect(() => { if (mine.length > 1) new Image().src = mine[(n + 1) % mine.length].src; }, [mine, n]);
  return (
    <section className="vb-sec" aria-labelledby="vbB">
      <Head id="vbB" title="Buy menu" sub="Pick a gun to see how fast it kills, in its best skins."><Key href="/valorant/weapons">Compare guns</Key></Head>
      {guns === 'fail' ? <p className="vb-none vb-box">The gun list didn’t load. The <a href={u('/valorant/weapons')}>weapons page</a> has them all.</p> : (
        <div className="vb-buy vb-box">
          <div className="vb-show" aria-live="polite">
            {g && near && (
              <>
                <div className="vb-gun" key={skin?.src ?? g.id}><Pic src={skin?.src ?? g.icon} width={512} height={148} /></div>
                <div className="vb-gun-n"><h3>{g.name}</h3><p>{skin?.name ?? 'Standard'}</p>{mine.length > 1 && <button type="button" className="vb-key" onClick={() => setN((n + 1) % mine.length)}>Next skin</button>}</div>
                <dl>
                  <div><dt>Price</dt><dd>{g.cost ? en(g.cost) : 'Free'}</dd></div>
                  <div><dt>Head</dt><dd>{hit(near.head)}</dd></div>
                  <div><dt>Body</dt><dd>{hit(near.body)}</dd></div>
                  <div><dt>Magazine</dt><dd>{g.mag}</dd></div>
                </dl>
                <p className="vb-fine">{g.pellets > 1 ? `Damage of one of its ${g.pellets} pellets` : 'Shots to kill through heavy shields'}, up to {near.to} metres away. <a href={u('/valorant/weapons?w=' + encodeURIComponent(g.id))}>All {g.name} numbers</a></p>
              </>
            )}
          </div>
          <div className="vb-shops" ref={shops}>
            {cols.map((c, i) => <div key={i}>{c.map(s => { const row = list?.filter(x => x.shop === s); return (!list || row!.length > 0) && <div key={s}><h4>{s}</h4><ul>{row?.map(x => <li key={x.id}><button type="button" aria-pressed={x === g} onClick={() => { setId(x.id); setN(0); }}><Pic src={x.icon} width={512} height={148} /><b>{x.name}</b><small>{x.cost ? en(x.cost) : 'Free'}</small></button></li>)}</ul></div>; })}</div>)}
          </div>
        </div>
      )}
    </section>
  );
}

// ---------- aim ----------
// Only a picture and links: the lab itself loads on its own page.
const Aim = () => (
  <section className="vb-sec" aria-labelledby="vbA">
    <Head id="vbA" title="Aim lab" sub="Six tasks of one minute each, at your own sensitivity. After a round you see where your shots land." />
    <a className="vb-map" href={u('/valorant/aim-lab')}>
      <img className="is-in" src={room} alt="" width={1499} height={720} loading="lazy" decoding="async" />
      <span><b>{TASKS[0].name}</b><small>{TASKS[0].how}</small><span className="hh-key is-red">Play</span></span>
    </a>
    <ul className="lab-tasks">{TASKS.map(t => <li key={t.id}><a href={u('/valorant/aim-lab?task=' + t.id)}><TaskTile t={t} /></a></li>)}</ul>
  </section>
);

// ---------- pro scene ----------
const stage = (m: Match) => m.event.split(/[–-]/).pop()!.trim();
const Teams = ({ m }: { m: Match }) => <span className="vb-vs">{m.teams.map((t, i) => <span key={i} className={t.won === false ? 'is-out' : ''}><span><Pic src={t.logo} width={64} height={64} /></span><b>{t.name}</b>{t.score != null && <em>{t.score}</em>}</span>)}</span>;
const country = (c = '') => (c === 'un' ? 'Worldwide' : /^[a-z]{2}$/.test(c) ? new Intl.DisplayNames(['en'], { type: 'region' }).of(c.toUpperCase()) : ''); // VLR gives two letters; "un" is its worldwide flag
const Part = ({ title, sub, href, more, state, what, children }: { title: string; sub: string; href: string; more: string; state: Load<unknown>; what: string; children: ReactNode }) => (
  <div><header><h3>{title}<small>{sub}</small></h3><Out className="vb-key" href={href}>{more}<Arrow /></Out></header>{state === 'fail' ? <p className="vb-none">{what} aren’t answering right now.</p> : <ul aria-busy={!state}>{children}</ul>}</div>
);
const PARTS = ['Matches', 'Results', 'Events', 'News'];
function Pro({ matches }: { matches: Load<Match[]> }) {
  const results = useResults(), events = useEvents(), news = useNews(), [at, setAt] = useState(0);
  const dates = (e: Ev) => String(e.dates || '').replace(/^([A-Za-z]{3} \d+) ((?:[A-Za-z]{3} )?\d+)$/, '$1 to $2');
  return (
    <section className="vb-sec" id="pro" aria-labelledby="vbS">
      <Head id="vbS" title="Pro scene"><Key href="/valorant/teams">Pro teams</Key></Head>
      <div className="vb-keys" role="group" aria-label="Pro scene">{PARTS.map((t, i) => <button key={t} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{t}</button>)}</div>
      <div className="vb-pro vb-box" data-at={at}>
        <Part title="Next matches" sub="In your own time" href="https://www.vlr.gg/matches" more="All" state={matches} what="The matches">
          {got(matches)?.map(m => <li key={m.id}><Out href={'https://www.vlr.gg/' + m.id}><Teams m={m} /><span className="vb-when"><b className={live(m) ? 'is-live' : ''}>{live(m) ? 'Live now' : m.utc && new Date(m.utc).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</b><small>{m.tournament}, {stage(m)}</small></span></Out></li>)}
        </Part>
        <Part title="Results" sub="The latest matches" href="https://www.vlr.gg/matches/results" more="All" state={results} what="The results">
          {got(results)?.map(m => <li key={m.id}><Out href={'https://www.vlr.gg/' + m.id}><Teams m={m} /><span className="vb-when"><b>{m.ago?.split(' ')[0]} ago</b><small>{m.tournament}, {stage(m)}</small></span></Out></li>)}
        </Part>
        <Part title="Events" sub="Riot’s own tour first" href="https://www.vlr.gg/events" more="All" state={events} what="The events">
          {got(events)?.map(e => <li key={e.id}><Out className="vb-ev" href={/^\d+$/.test(e.id) ? 'https://www.vlr.gg/event/' + e.id : 'https://www.vlr.gg/events'}><span><Pic src={e.img} width={64} height={64} /></span><span><b>{e.name}</b><small>{[dates(e), country(e.country)].filter(Boolean).join(', ')}</small></span>{e.status === 'ongoing' && <em>On now</em>}</Out></li>)}
        </Part>
        <Part title="News" sub="From VLR.gg" href="https://www.vlr.gg/news" more="All" state={news} what="The headlines">
          {got(news)?.map(x => <li key={x.link}><Out className="vb-news" href={x.link}><b>{x.title}</b><small>{date(x.on)}</small></Out></li>)}
        </Part>
      </div>
    </section>
  );
}

export function Lobby() {
  const [again, setAgain] = useState(0), armory = useArmory(), pool = usePool(again), ladder = useLadder(), matches = useMatches();
  const a = armory === 'fail' ? armory : armory && { act: armory.act ?? ('fail' as const), guns: armory.guns }, act = a === 'fail' ? a : a && a.act, guns = a === 'fail' ? a : a && a.guns; // between two acts there is none
  return (
    <div className="vb">
      <Banner act={act} ladder={ladder} pool={pool} matches={matches} />
      <Tracker />
      <Pages />
      <Ranked pool={pool} retry={() => setAgain(again + 1)} />
      <Best ladder={ladder} />
      <Buy guns={guns} />
      <Aim />
      <Pro matches={matches} />
    </div>
  );
}
