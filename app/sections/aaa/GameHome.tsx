// The lobby of every Triple A game, each in its own colours: the banner with the cover, the shops, the facts and a quiet
// clip of the game, what a PC needs at the foot of the first screen, then the story, the gallery, the tools, the guides and
// the achievements. Its words and numbers are in each section's home.json, its pictures in public/aaa/home/<key>/.
import './aaa.css';
import './home.css';
import { startTransition, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { gameNav } from '~/shell/nav';
import { withBase } from '~/shell/paths';
import { day } from './Checked';
import { HomeGallery, pic, type Roll } from './HomeGallery';
import type { GuideCard } from './Lobby';
import SHOPS from './shops.json';
import { fullRows, wall } from './slide';
import { Game } from './store';
import { Icon, isCalm, Mark, Seg, Sources, to, type Source } from './ui';

type Pair = [value: string, what: string];
type Spot = [x: number, y: number, size: number];
export interface HomeGame {
  /** Its folder of pictures. */ key: string; name: string; /** Its short name on the switch of a series. */ tab?: string;
  genre: string; year: string; modes: string; by: string; about: [string, string][]; stores: [shop: string, name: string, what: string, href: string][];
  story: string[]; facts: Pair[]; hours: number[]; languages: number; controller: string;
  /** Lowest and recommended. */ specs: Record<string, string[]>; build?: string; dx?: number;
  /** The part of the clip to keep, in %: on a PC, on a phone. */ look: number[]; /** Its colour, and the tone of the ground. */ accent: string; tint: string;
  /** Name, length, YouTube's id. */ clips: string[][]; photos: string[]; /** The map's line, and how far down its picture to look. */ map?: [string, number]; /** How far down side.webp to look where it is wide and low (phones, tablets), in %; 4 if left out. */ side?: number;
  /** The size of cups.webp, and the achievements in it: name, share of players, place. */ sheet: number[]; cups: [string, number, number, number, number][]; /** Which of those pictures stands for a tool. */ icons: Record<string, Spot>;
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
/** A grid whose last row is always full; `first` = the first card takes the empty places, otherwise the last one. */
const Rows = ({ name, n, min, gap, first = false, children }: { name: string; n: number; min: number; gap: number; first?: boolean; children: ReactNode }) => (
  <div className="tga-row"><style dangerouslySetInnerHTML={{ __html: fullRows('.' + name, n, min, gap, first) }} /><div className={`tga-grid ${name}${first ? ' is-first' : ''}`}>{children}</div></div>
);

// ---------- the banner ----------

/** The clip behind the banner, or the photo picked in the row under it. The next one lies over the last until it is fully in. */
function Film({ g, photo, go, state }: { g: HomeGame; photo: string; go: boolean; state: (on: boolean) => void }) {
  const [films, set] = useState([{ n: 0, g, photo }]), top = films.at(-1)!;
  if (top.g !== g || top.photo !== photo) set([...films.slice(-1), { n: top.n + 1, g, photo }]);
  return (
    <div className="tga-art">{films.map(f => {
      const done = () => set(l => l.filter(x => x.n >= f.n));
      return f.photo ? <img key={f.n} className="is-new" src={pic(f.g.key, f.photo)} alt="" decoding="sync" onAnimationEnd={done} />
        : <Clip key={f.n} g={f.g} fade={f.n > 0} go={go} state={f === top ? state : undefined} done={done} />;
    })}</div>
  );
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
  if (k === 'System') return [v + (g.build ? ', ' + g.build.replace(' or newer', '+') : ''), '64-bit' + (g.dx ? ', DirectX ' + g.dx : '')];
  return [a, k === 'Memory' ? 'RAM' : k === 'Storage' ? b.replace('the expansion', 'DLC') || 'Free space' : 'or ' + (b || 'better')];
}
function Needs({ g, end }: { g: HomeGame; end: ReactNode }) {
  const [at, set] = useState<'0' | '1'>('0'), [touched, touch] = useState(false);
  return (
    <section className={'tga-need' + (touched ? ' is-live' : '')} aria-label="What your PC needs">
      <header><h2>What your PC needs</h2><Seg label="Which list" items={[['0', 'Minimum'], ['1', 'Recommended']] as const} value={at} pick={v => { touch(true); set(v); }} />{end}</header>
      <ul aria-live="polite">{Object.entries(PART).map(([k, d]) => { const [a, b] = part(g, k, +at); return <li key={k}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg><div><span>{k}</span><p key={a + b}><b>{a}</b><small>{b}</small></p></div></li>; })}</ul>
    </section>
  );
}

function Banner({ g, games, pick, picked, roll }: { g: HomeGame; games: HomeGame[]; pick?: (key: string) => void; picked: string; roll: Roll }) {
  const box = useRef<HTMLElement>(null), [seen, see] = useState(false), [stop, setStop] = useState(false), [runs, setRuns] = useState(false);
  const [asked, ask] = useState({ g, file: '' }), [shown, show] = useState(asked), photo = asked.g === g ? asked.file : '', big = shown.g === g ? shown.file : '', go = seen && !stop && !big;
  const first = useRef(g), turned = useRef(false); if (g !== first.current) turned.current = true; // the words slide in when the game changes, not as the page opens
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)'), obey = () => setStop(calm.matches || !!(navigator as { connection?: { saveData?: boolean } }).connection?.saveData);
    obey(); calm.addEventListener('change', obey);
    const eye = new IntersectionObserver(([e]) => see(e.isIntersecting), { threshold: 0.1 }); eye.observe(box.current!);
    return () => { eye.disconnect(); calm.removeEventListener('change', obey); };
  }, []);
  // the key answers at once, the photo comes when it is unpacked
  useEffect(() => {
    let live = true;
    void (asked.file ? unpack(pic(asked.g.key, asked.file)) : Promise.resolve()).then(() => live && show(asked));
    return () => { live = false; };
  }, [asked]);
  const clips = Math.max(1, 8 - g.photos.length); // eight in the row: the trailer and seven photos, or both trailers where there are fewer photos
  const trailer = (c: string) => <button type="button" className={'aa-key tga-tr ' + c} onClick={() => roll.current?.()}><Icon n="play" /><span>Watch the trailer</span><small>{g.clips[0][1]}</small></button>;
  const on = go && runs && !photo;
  return (
    <header className="tga-ban" ref={box} data-turned={turned.current || undefined}>
      <div className="tga-back" /><Film g={g} photo={big} go={go} state={setRuns} />
      <div className="tga-body">
        {games.length > 1 && <Seg className="tga-pickg" label="Which game" items={games.map(x => [x.key, x.tab ?? x.name] as const)} value={picked} pick={k => pick?.(k)} />}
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
      <div className="tga-strip" role="group" aria-label="Trailer and photos" key={g.key}>
        {g.clips.slice(0, clips).map(([name], i) => <button key={name} type="button" aria-label={'Watch the trailer: ' + name} title={name} onClick={() => roll.current?.(i)}><img src={pic(g.key, `t${i + 1}-s`)} alt="" width="360" height="203" loading="lazy" decoding="async" /><Icon n="play" /></button>)}
        {g.photos.slice(0, 8 - clips).map((name, i) => { const file = String(i + 1), at = photo === file; return <button key={name} type="button" aria-pressed={at} aria-label={'Photo: ' + name} title={name} onPointerEnter={() => void unpack(pic(g.key, file))} onClick={() => ask({ g, file: at ? '' : file })}><img src={pic(g.key, file + '-s')} alt="" width="360" height="203" loading="lazy" decoding="async" /></button>; })}
      </div>
      <Needs g={g} end={trailer('is-pc')} />
      <button type="button" className="tga-stop" aria-label={on ? 'Pause the video' : 'Play the video'} title={on ? 'Pause the video' : 'Play the video'} onClick={() => { ask({ g, file: '' }); setStop(on); if (on) setRuns(false); }}><Icon n={on ? 'pause' : 'play'} /></button>
    </header>
  );
}

// ---------- under it ----------

/** Every achievement at once, rarest first. */
const Cups = ({ g }: { g: HomeGame }) => (
  <section className="tga-sec tga-in" aria-label="Achievements">
    <Head g={g}>Achievements, rarest first</Head>
    <div className="tga-row"><style dangerouslySetInnerHTML={{ __html: wall('.tga-cups', g.cups.length, 118, 10) }} />
      <ul className="tga-cups">{g.cups.map(([name, share, x, y, s]) => <li key={name}><Cup g={g} at={[x, y, s]} /><div><b>{share}%</b><span>{name}</span></div></li>)}</ul>
    </div>
  </section>
);

function Below({ g, home, guides, skip, roll }: { g: HomeGame; home: string; guides: readonly GuideCard[]; skip: readonly string[]; roll: Roll }) {
  const tools = !g.map ? [] : (gameNav[home.slice(1)]?.groups ?? []).find(x => x.name === 'Tools')?.pages.filter(p => p.link && !p.soon && !skip.includes(p.link)) ?? [];
  const [hours, all] = g.hours, numbers = [...g.facts, [hours + ' hours', 'to finish the story'], [all + ' hours', 'to do everything'], [g.languages + ' languages', 'on Steam'], ['Controller', g.controller + ' support']];
  return (
    <>
      <section className="tga-sec tga-in" aria-label="About the game">
        <Head g={g}>About the game</Head>
        <div className="tga-about"><img src={pic(g.key, 'side')} alt="" loading="lazy" decoding="async" style={{ '--sy': (g.side ?? 4) + '%' } as CSSProperties} /><div><div>{g.story.map(p => <p key={p}>{p}</p>)}</div><dl>{numbers.map(([v, k]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div></div>
      </section>
      <section className="tga-sec" aria-label="Gallery"><div className="tga-in"><Head g={g}>Gallery</Head></div><HomeGallery g={g} roll={roll} /></section>
      {tools.length > 0 && <section className="tga-sec tga-in" aria-label="Tools">
        <Head g={g}>Tools</Head>
        <a className="tga-map" {...to(home + '/map')}><img src={pic(g.key, 'map')} alt="" loading="lazy" decoding="async" style={{ objectPosition: `50% ${g.map![1]}%` }} /><span><b>Map</b>{g.map![0]}</span><i className="aa-key"><Icon n="map" />Open</i></a>
        <Rows name="tga-tools" n={tools.length} min={236} gap={12}>{tools.map(t => <a key={t.link} {...to(t.link!)}>{g.icons[t.name] ? <Cup g={g} at={g.icons[t.name]} /> : <Mark svg={t.icon} className="tga-cup" />}<span><b>{t.name}</b>{t.sub}</span></a>)}</Rows>
      </section>}
      {guides.length > 0 && <section className="tga-sec tga-in" aria-label="Guides">
        <Head g={g}>Guides</Head>
        <Rows name="tga-guides" n={guides.length} min={250} gap={14} first>{guides.map((x, i) => <a key={x.href} {...to(x.href)}><img src={withBase(i ? x.img : x.img.replace('-s.webp', '.webp'))} alt="" loading="lazy" decoding="async" /><span><b>{x.title}</b>{x.sub}</span></a>)}</Rows>
      </section>}
      <Cups g={g} />
    </>
  );
}

export interface GameHomeProps {
  /** The games of this section, the picked one, and what the switch does. */ games: HomeGame[]; at?: string; pick?: (key: string) => void;
  /** The section's address: "/gta-5". */ home: string; guides: (key: string) => readonly GuideCard[]; /** Tools of the other game only. */ skip?: (key: string) => readonly string[];
  /** The day the facts were read, and where. */ checked: string; sources: (key: string) => readonly Source[];
}
export function GameHome({ games, at = games[0].key, pick, home, guides, skip, checked, sources }: GameHomeProps) {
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
  const dress = (x: HomeGame) => ({ '--a': x.accent, '--t': x.tint, '--pat': `url(${pic(x.key, 'tex')})` }) as CSSProperties;
  return (
    <Game.Provider value={home.slice(1)}>
      <div className="coc-content">
        <div className="aa is-lobby tga" style={dress(g)}>
          <Banner g={g} games={games} picked={next.key} pick={k => { tapped.current = true; pick?.(k); }} roll={roll} />
          <div key={low.key} style={dress(low)} className="tga-low">
            <Below g={low} home={home} guides={guides(low.key)} skip={skip?.(low.key) ?? []} roll={roll} />
            <p className="tga-src">Pictures and trailers: {low.by}, from Steam and the makers’ own pages. Achievement numbers and PC needs: Steam, <time dateTime={checked}>{day(checked)}</time>. Hours: averages from HowLongToBeat and game sites, rounded.</p>
          </div>
          <Sources list={sources(low.key)} />
        </div>
      </div>
    </Game.Provider>
  );
}
