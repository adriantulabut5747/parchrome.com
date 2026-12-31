// The lobby of every Triple A game, each in its own colours: the banner with the cover, the shops, the facts and a quiet
// clip of the game, what a PC needs at the foot of the first screen, then the story, all pages as posters, the gallery
// and the achievements. Its words and numbers are in each section's home.json, its pictures in public/aaa/home/<key>/.
import './aaa.css';
import './home.css';
import { startTransition, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { gameNav, type NavPage } from '~/shell/nav';
import { withBase } from '~/shell/paths';
import { day } from './Checked';
import { ZoomView } from './ZoomView';
import { HomeGallery, pic, type Roll } from './HomeGallery';
import SHOPS from './shops.json';
import { inRow } from './slide';
import { Game } from './store';
import { Icon, isCalm, Mark, Seg, Sources, to, type Source } from './ui';

type Pair = [value: string, what: string];
type Spot = [x: number, y: number, size: number];
export interface HomeGame {
  /** Its folder of pictures. */ key: string; name: string; /** Its short name, on the switch of a series and over its pages. */ tab?: string;
  genre: string; year: string; modes: string; by: string; about: [string, string][]; stores: [shop: string, name: string, what: string, href: string][];
  story: string[]; facts: Pair[]; hours: number[]; languages: number; controller: string;
  /** Lowest and recommended. */ specs: Record<string, string[]>; build?: string; dx?: number;
  /** The part of the clip to keep, in %: on a PC, on a phone. */ look: number[]; /** Its colour, and the tone of the ground. */ accent: string; tint: string;
  /** Name, length, YouTube's id. */ clips: string[][]; photos: string[]; /** The map's line, and how far down its picture to look. */ map?: [string, number]; /** How far down side.webp to look where it is wide and low (phones, tablets), in %; 4 if left out. */ side?: number;
  /** The makers' own drawing of its world, atlas.webp: what it is, its size, and who made it (with a link where there is one). */ atlas?: { name: string; text: string; size: [number, number]; credits: [what: string, who: string, href?: string][] };
  /** The size of cups.webp, and the achievements in it: name, share of players, place. */ sheet: number[]; cups: [string, number, number, number, number][];
  /** The posters of its pages, p/<page>.webp by the last word of the address: how far across to look in %. A page that isn't here gets one of the photos. */ art?: Record<string, number>;
}

/** Loads a picture and unpacks it, so it can be shown without a wait. */
const unpack = (src: string) => { const i = new Image(); i.src = src; return i.decode().catch(() => {}); };

/** One achievement picture out of the sheet, whatever size it is shown at. */
function Cup({ g, at: [x, y, s] }: { g: HomeGame; at: Spot }) {
  const [w, h] = g.sheet, p = (v: number) => +(v * 100).toFixed(3) + '%';
  return <i className="tga-cup" style={{ background: `url(${pic(g.key, 'cups')}) ${p(x / (w - s))} ${p(y / (h - s))} / ${p(w / s)} ${p(h / s)}` }} />;
}
const Head = ({ g, children }: { g: HomeGame; children: string }) => <header className="tga-h"><h2>{children}</h2><i /><img src={pic(g.key, 'em')} alt="" loading="lazy" /></header>;
const List = ({ rows }: { rows: string[][] }) => <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;

// ---------- the banner ----------

/** The clip behind the banner. The next game's lies over the last one until it is fully in. */
function Film({ g, go, state }: { g: HomeGame; go: boolean; state: (on: boolean) => void }) {
  const [films, set] = useState([{ n: 0, g }]), top = films.at(-1)!;
  if (top.g !== g) set([...films.slice(-1), { n: top.n + 1, g }]);
  return <div className="tga-art">{films.map(f => <Clip key={f.n} g={f.g} fade={f.n > 0} go={go} state={f === top ? state : undefined} done={() => set(l => l.filter(x => x.n >= f.n))} />)}</div>;
}
function Clip({ g, fade, go, state, done }: { g: HomeGame; fade: boolean; go: boolean; state?: (on: boolean) => void; done: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => { const v = ref.current!; v.muted = true; v.playbackRate = v.defaultPlaybackRate = 0.8; if (go) v.play().catch(() => state?.(false)); else v.pause(); }, [go]); // eslint-disable-line react-hooks/exhaustive-deps
  return <video ref={ref} className={fade ? 'is-new' : undefined} src={withBase(`/aaa/home/${g.key}/calm.mp4`)} poster={pic(g.key, 'calm')} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true"
    onPlay={() => state?.(true)} onAnimationEnd={done} style={{ '--x': g.look[0] + '%', '--px': g.look[1] + '%' } as CSSProperties} />;
}

const PART: Record<string, string> = {
  System: 'M3.500 5.500 10.500 4.500v7h-7zM12.500 4.200 20.500 3v8.500h-8zM3.500 13.500h7v6.500l-7-1zM12.500 13.500h8V21l-8-1.200z',
  Processor: 'M7 7h10v10H7zM10 10h4v4h-4zM9.500 7V4M14.500 7V4M9.500 20v-3M14.500 20v-3M7 9.500H4M7 14.500H4M20 9.500h-3M20 14.500h-3',
  Memory: 'M3 7h18v3.500a1.500 1.500 0 0 0 0 3V17H3v-3.500a1.500 1.500 0 0 0 0-3zM7.500 10v4M12 10v4M16.500 10v4',
  Graphics: 'M3 4v16M3 7h18v9H3M7 16v3h6v-3M12.500 11.500a2.700 2.700 0 1 0 5.400 0 2.700 2.700 0 1 0-5.400 0M6.500 10h2.500M6.500 13h2.500',
  Storage: 'M4 5h16v14H4zM4 14.500h16M16.500 16.800h.500M7 16.800h4',
};
/** One part of the list in two short lines: the part itself, and the other choice or what it is. */
function part(g: HomeGame, k: string, at: number): [string, string] {
  const v = g.specs[k][at], [a, b = ''] = v.split(k === 'Memory' || k === 'Storage' ? ', ' : ' or ');
  if (k === 'System') return [v, (g.build ? g.build.replace(' or newer', '+') + ', ' : '') + '64-bit' + (g.dx ? ', DirectX ' + g.dx : '')];
  return [a, k === 'Memory' ? 'RAM' : k === 'Storage' ? b.replace('the expansion', 'DLC') || 'Free space' : 'or ' + (b || 'better')];
}
function Needs({ g, end }: { g: HomeGame; end: ReactNode }) {
  const [at, set] = useState<'0' | '1'>('0'), [touched, touch] = useState(false);
  return (
    <section className={'tga-need' + (touched ? ' is-live' : '')} aria-label="What your PC needs">
      <div><h2>What your PC needs</h2><Seg label="Which list" items={[['0', 'Minimum'], ['1', 'Recommended']] as const} value={at} pick={v => { touch(true); set(v); }} /></div>
      <ul aria-live="polite">{Object.entries(PART).map(([k, d]) => { const [a, b] = part(g, k, +at); return <li key={k}><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>{k}</span><p key={a + b}><b>{a}</b><small>{b}</small></p></li>; })}</ul>
      {end}
    </section>
  );
}

function Banner({ g, games, pick, picked, link, roll }: { g: HomeGame; games: HomeGame[]; pick?: (key: string) => void; picked: string; link?: (key: string) => string; roll: Roll }) {
  const box = useRef<HTMLElement>(null), [seen, see] = useState(false), [stop, setStop] = useState(false), [runs, setRuns] = useState(false), go = seen && !stop, on = go && runs;
  const first = useRef(g), turned = useRef(false); if (g !== first.current) turned.current = true; // the words slide in when the game changes, not as the page opens
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)'), obey = () => setStop(calm.matches || !!(navigator as { connection?: { saveData?: boolean } }).connection?.saveData);
    obey(); calm.addEventListener('change', obey);
    const eye = new IntersectionObserver(([e]) => see(e.isIntersecting), { threshold: 0.1 }); eye.observe(box.current!);
    return () => { eye.disconnect(); calm.removeEventListener('change', obey); };
  }, []);
  const trailer = (c: string) => <button type="button" className={'aa-key tga-tr ' + c} onClick={() => roll.current?.()}><Icon n="play" /><span>Watch the trailer</span><small>{g.clips[0][1]}</small></button>;
  return (
    <header className="tga-ban" ref={box} data-turned={turned.current || undefined}>
      <div className="tga-back" /><Film g={g} go={go} state={setRuns} />
      <div className="tga-body">
        {games.length > 1 && <Seg className="tga-pickg" label="Which game" items={games.map(x => [x.key, x.tab ?? x.name] as const)} value={picked} pick={k => pick?.(k)} link={link} />}
        <div className="tga-say" key={g.key}>
          <div className="tga-cover"><img src={pic(g.key, 'cover')} alt={`The cover of ${g.name}`} width="600" height="900" fetchPriority="high" /></div>
          <div className="tga-tx">
            <h1 className={g.name.length > 24 ? 'is-long' : undefined}>{g.name}</h1>
            <div className="tga-shops">{g.stores.map(([shop, name, what, href], i) => <a key={href} className={'aa-key' + (i ? '' : ' is-red')} {...to(href)} title={`${name}, ${what}`} aria-label={`Get it on ${name}, ${what}`}><svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SHOPS[shop as keyof typeof SHOPS] }} />{!i && 'Get the game'}</a>)}</div>
            <div className="tga-fx"><List rows={g.about.slice(0, 3)} /><List rows={[['Genre', g.genre], ['Released', g.year], ['Players', g.modes], ...g.about.slice(4)]} /></div>
          </div>
          {trailer('is-phone')}
        </div>
      </div>
      <Needs g={g} end={trailer('is-pc')} />
      <button type="button" className="tga-stop" aria-label={on ? 'Pause the video' : 'Play the video'} title={on ? 'Pause the video' : 'Play the video'} onClick={() => { setStop(on); if (on) setRuns(false); }}><Icon n={on ? 'pause' : 'play'} /></button>
    </header>
  );
}

// ---------- under it ----------

/** Every page of the game: the map and the tools on top, the archive as posters, the resources as low tiles. */
function Pages({ g, base, groups }: { g: HomeGame; base: string; groups: { name: string; pages: NavPage[] }[] }) {
  const of = (name: string) => groups.find(x => x.name === name)?.pages ?? [], tools = of('Tools'), res = of('Resources'), all = [...tools, ...of('Archive')];
  // how many share its row on a wide page, a narrower one, a tablet and a phone: home.css picks one
  const row = (i: number, n: number, ...most: number[]) => Object.fromEntries(most.map((m, k) => ['--k' + k, inRow(i, n, m)])) as CSSProperties;
  const poster = (t: NavPage, i: number, list: NavPage[]) => { const id = t.link!.split('/').pop()!, x = g.art?.[id]; return <a key={t.link} className="tga-po" style={row(i, list.length, list.length > 14 ? 8 : 7, 4, list === tools ? 4 : 3, 2)} {...to(t.link!)}><img src={pic(g.key, x === undefined ? (all.indexOf(t) % g.photos.length) + 1 + '-m' : 'p/' + id)} alt="" loading="lazy" decoding="async" style={{ objectPosition: `${x ?? 50}% 50%` }} /><span><b>{t.name}</b>{t.sub}</span></a>; };
  return (
    <section className="tga-sec tga-in" aria-label="All pages">
      <Head g={g}>{`All ${g.tab ?? g.name} pages`}</Head>
      <div className="tga-all">
        <div className={'tga-first' + (g.map ? '' : ' is-low')}>{g.map && <a className="tga-po is-map" {...to(base + '/map')}><img src={pic(g.key, 'map')} alt="" loading="lazy" decoding="async" style={{ objectPosition: `50% ${g.map[1]}%` }} /><span><span><b>Map</b>{g.map[0]}</span><i className="aa-key"><Mark src="/aaa/nav/map.svg" />Open</i></span></a>}{tools.map(poster)}</div>
        <div className="tga-rest">{of('Archive').map(poster)}</div>
        <div className="tga-res">{res.map((t, i) => <a key={t.link} style={row(i, res.length, 7, 3, 2, 1)} {...to(t.link!)}><Mark src={t.icon} /><span><b>{t.name}</b>{t.sub}</span></a>)}</div>
      </div>
    </section>
  );
}

/** The makers' own drawing of the world, with who drew it and where it comes from beside it. */
function Atlas({ g, a: { name, text, size: [w, h], credits }, base }: { g: HomeGame; a: NonNullable<HomeGame['atlas']>; base: string }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="tga-sec tga-in" aria-label={name}>
      <Head g={g}>{name}</Head>
      <figure className="tga-atlas">
        <button type="button" aria-label={'Open the picture: ' + name} onClick={() => setOpen(true)}><img src={pic(g.key, 'atlas')} alt={`${name}, drawn by ${credits[0][1]}`} width={w} height={h} loading="lazy" decoding="async" /></button>
        <figcaption><p>{text}</p>
          <dl>{credits.map(([what, who, href]) => <div key={what}><dt>{what}</dt><dd>{href ? <a {...to(href)}>{who}<Icon n="ext" /></a> : who}</dd></div>)}</dl>
          {g.map && <a className="aa-key" {...to(base + '/map')}><Mark src="/aaa/nav/map.svg" />Open the map with pins</a>}</figcaption>
      </figure>
      <ZoomView src={`/aaa/home/${g.key}/atlas.webp`} alt={`${name}, by ${credits[0][1]}`} w={w} h={h} open={open} close={() => setOpen(false)} />
    </section>
  );
}

const TIERS = [[0, 5, 'Under 5%', 26], [5, 10, '5 to 10%', 19], [10, 20, '10 to 20%', 13], [20, 40, '20 to 40%', 8], [40, 101, '40% and up', 4]] as const;
/** Every achievement at once, by how many players have it. The picked one is named on top. */
function Cups({ g }: { g: HomeGame }) {
  const [at, set] = useState(0), [name, share, x, y, s] = g.cups[at];
  return (
    <section className="tga-sec tga-in" aria-label="Achievements">
      <Head g={g}>{`${g.cups.length} achievements`}</Head>
      <div className="tga-cups">
        <header><Cup g={g} at={[x, y, s]} /><div><b>{name}</b>Players on Steam who have it</div><strong>{share}%</strong></header>
        {TIERS.map(([from, end, label, deep]) => { const list = g.cups.map((c, i) => [c, i] as const).filter(([c]) => c[1] >= from && c[1] < end); return list.length > 0 && <div key={label} className="tga-tier" style={{ '--deep': deep + '%' } as CSSProperties}><h3>{label}<small>{list.length} of them</small></h3>
          <ul>{list.map(([c, i]) => <li key={c[0]}><button type="button" aria-pressed={i === at} aria-label={`${c[0]}, ${c[1]}% of players`} onClick={() => set(i)} onFocus={() => set(i)} onPointerEnter={e => e.pointerType === 'mouse' && set(i)}><Cup g={g} at={[c[2], c[3], c[4]]} />{c[1]}%</button></li>)}</ul></div>; })}
      </div>
    </section>
  );
}

const GROUPS = ['Resources', 'Tools', 'Archive'];
function Below({ g, home, skip, roll }: { g: HomeGame; home: string; skip: readonly string[]; roll: Roll }) {
  const own = gameNav[`${home.slice(1)}/${g.key}`], base = own ? `${home}/${g.key}` : home; // a series where each game has a menu of its own
  const groups = !g.map && !own && home !== '/' + g.key ? [] : ((own ?? gameNav[home.slice(1)])?.groups ?? []).filter(x => GROUPS.includes(x.name)).map(x => ({ name: x.name, pages: x.pages.filter(p => p.link && !p.soon && p.link !== base + '/map' && !skip.includes(p.link)) }));
  const [hours, all] = g.hours, numbers = [...g.facts, [hours + ' hours', 'to finish the story'], [all + ' hours', 'to do everything'], [g.languages + ' languages', 'on Steam'], ['Controller', g.controller + ' support']];
  return (
    <>
      <section className="tga-sec tga-in" aria-label="About the game">
        <Head g={g}>About the game</Head>
        <div className="tga-about"><img src={pic(g.key, 'side')} alt="" loading="lazy" decoding="async" style={{ '--sy': (g.side ?? 4) + '%' } as CSSProperties} /><div><div>{g.story.map(p => <p key={p}>{p}</p>)}</div><dl>{numbers.map(([v, k]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div></div>
      </section>
      {groups.length > 0 && <Pages g={g} base={base} groups={groups} />}
      {g.atlas && <Atlas g={g} a={g.atlas} base={base} />}
      <section className="tga-sec tga-in" aria-label="Gallery"><Head g={g}>Gallery</Head><HomeGallery g={g} roll={roll} /></section>
      <Cups g={g} />
    </>
  );
}

export interface GameHomeProps {
  /** The games of this section, the picked one, and what the switch does. */ games: HomeGame[]; at?: string; pick?: (key: string) => void;
  /** The section's address: "/horizon". Or each game's own, and the switch leads there: "/gta-4". */ home: string | ((key: string) => string); /** Pages of the other game only. */ skip?: (key: string) => readonly string[];
  /** The day the facts were read, and where. */ checked: string; sources: (key: string) => readonly Source[];
}
export function GameHome({ games, at = games[0].key, pick, home, skip, checked, sources }: GameHomeProps) {
  const next = games.find(x => x.key === at) ?? games[0], [g, setG] = useState(next), [low, setLow] = useState(next), roll = useRef<Roll['current']>(null), tapped = useRef(false);
  // the switch answers at once; the banner turns when its two pictures are in, and the page below once the banner has turned
  useEffect(() => {
    if (next === low && next === g) return;
    if (!tapped.current) { setG(next); setLow(next); return; } // the game kept on this device, as the page opens
    let live = true, t = 0;
    const load = ['calm', 'cover'].map(f => unpack(pic(next.key, f)));
    void Promise.race([Promise.all(load), new Promise(r => setTimeout(r, 600))]).then(() => { if (!live) return; setG(next); t = window.setTimeout(() => startTransition(() => setLow(next)), isCalm() ? 0 : 420); });
    return () => { live = false; clearTimeout(t); };
  }, [next]); // eslint-disable-line react-hooks/exhaustive-deps
  const own = typeof home === 'function' ? home : undefined, homeOf = own ?? (() => home as string);
  const dress = (x: HomeGame) => ({ '--a': x.accent, '--t': x.tint, '--pat': `url(${pic(x.key, 'tex')})` }) as CSSProperties;
  return (
    <Game.Provider value={homeOf(low.key).slice(1)}>
      <div className="coc-content">
        <div className="aa is-lobby tga" style={dress(g)} data-turns={own && games.map(x => own(x.key)).join(' ')}>
          <Banner g={g} games={games} picked={next.key} link={own && (k => own(k) + '/')} pick={k => { tapped.current = true; pick?.(k); }} roll={roll} />
          <div key={low.key} style={dress(low)} className="tga-low">
            <Below g={low} home={homeOf(low.key)} skip={skip?.(low.key) ?? []} roll={roll} />
            <p className="tga-src">Pictures and trailers: {low.by}, from Steam and the makers’ own pages. Achievement numbers and PC needs: Steam, <time dateTime={checked}>{day(checked)}</time>. Hours: averages from HowLongToBeat and game sites, rounded.</p>
          </div>
          <Sources list={sources(low.key)} />
        </div>
      </div>
    </Game.Provider>
  );
}
