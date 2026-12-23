// /genshin-impact/nations: pick a nation (?n=<key>), then who rules it, who comes from it and what you farm there.
// Data: genshin-nations.json (the wiki's facts, bosses, specialties), the feed (characters, talent books, weapon materials),
// genshin-artifacts.json (artifact domains) and genshin-weapons.json (which weapons a material is for).
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { MONTHS, NATIONS, charHref, elIcon, feed as getFeed, gameDay, json, track, u, useServer, type FeedChar } from './core';
import { Head, More, Tile } from './parts';
import { GiMain } from './skeleton';
import './nations.css';

interface Drop { name: string; icon: string; rarity?: number; users: string[] }
interface Nat {
  key: string; name: string; version: string; versionDate: string; tagline: string; element: string; archon: string; archonAs: string; archonNote: string;
  ideal: string; capital: string; ruled: string; festivals: string[]; specialties: Drop[];
  bosses: { name: string; area: string; drop: Drop }[]; weekly: { name: string; area: string; drops: Drop[] }[];
}
interface Book { city: string; series: string; icon: string; domain?: string; tiers?: [string, string][]; users: { name: string }[] }
interface Mat { city: string; name: string; icon: string; domain?: string; tiers?: [string, string][] }
interface ArtSet { slug: string; name: string; rarity: number | number[]; pieces: { art: string }[]; domain?: { name: string; area: string; region: string } }
interface Weapon { name: string; icon: string; rarity: number; forge?: [number, string] }
interface Data { nations: Nat[]; chars: FeedChar[]; farm: Record<string, { books?: Book[]; weapons?: Mat[] }>; sets: ArtSet[]; weapons: Weapon[] }

const GROUPS = ['monday', 'tuesday', 'wednesday'];
const DAYS = [[1, 4], [2, 5], [3, 6]]; // each group's two days; Sunday opens every domain
const SAID = ['Mon, Thu, Sun', 'Tue, Fri, Sun', 'Wed, Sat, Sun'];
const slug = (s: string, to = '-') => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, ' ').trim().replace(/ /g, to);
const mark = (key: string) => { const n = NATIONS.find(x => x.key === key)!; return n.el ? elIcon(n.el) : u(n.icon!); };
const plural = (n: number, w: string) => n + ' ' + w + (n === 1 ? '' : 's');
// Who stands for a nation whose archon isn't a playable character.
const FACE: Record<string, [string, string]> = { fontaine: ['Furina', 'Furina, who played the Hydro Archon'], nodkrai: ['Columbina', 'Columbina, the moon goddess'] };

const WAIT: Nat = {
  key: 'mondstadt', name: 'Mondstadt', version: '1.0', versionDate: '2020-09-28', tagline: 'A city of freedom that lies in the northeast of Teyvat.', element: 'Anemo', archon: 'Barbatos', archonAs: 'Venti', archonNote: '',
  ideal: 'Freedom', capital: 'Mondstadt City', ruled: 'Knights of Favonius', festivals: ['Windblume Festival', 'Weinlesefest'], specialties: [], weekly: [],
  bosses: Array.from({ length: 5 }, (_, i) => ({ name: 'Boss ' + i, area: 'Where it is', drop: { name: 'Its material', icon: '', users: [] } })),
};

/** Up to six faces, then how many more there are. */
function Who({ label, links }: { label: string; links: { name: string; icon: string; rarity: number; href: string }[] }) {
  const some = links.length > 6 ? links.slice(0, 5) : links;
  return (
    <span className="gi-who"><span>{label}</span>
      {some.map(x => <a key={x.name} href={x.href} title={x.name}><Tile icon={x.icon} rarity={x.rarity} name={x.name} /></a>)}
      {links.length > some.length ? <small>+{links.length - some.length}</small> : links.length ? null : <small>No one yet</small>}
    </span>
  );
}
const Sec = ({ id, title, em, sub, children }: { id: string; title: string; em: string; sub?: string; children: ReactNode }) => (
  <section className="gi-sec" id={id} aria-labelledby={id + 'T'}>
    <header className="gi-sec-head"><div><h2 className="gi-title" id={id + 'T'}>{title}{' '}<em>{em}</em></h2>{sub ? <p className="mch-sec-sub">{sub}</p> : null}</div></header>
    {children}
  </section>
);
const pics = (px: number) => ({ '--pics': px + 'px' }) as CSSProperties;

function Nation({ n, D }: { n: Nat; D: Data | null }) {
  useServer(); // "Open today" follows the saved server
  const by: Record<string, FeedChar> = {};
  D?.chars.forEach(c => (by[c.name] = c));
  const best = (a: { rarity: number; name: string }, b: { rarity: number; name: string }) => b.rarity - a.rarity || a.name.localeCompare(b.name);
  const link = (c: FeedChar) => ({ name: c.name, icon: c.icon, rarity: c.rarity, href: charHref(c.name) });
  const who = (names: string[]) => [...new Set(names)].filter(x => by[x]).map(x => link(by[x])).sort(best);
  const people = D ? D.chars.filter(c => c.region === n.name).sort(best) : Array.from({ length: 12 }, (_, i) => ({ id: i, name: 'Name', rarity: 5, icon: '' }) as FeedChar);
  const wd = gameDay().getUTCDay();
  const open = (g: number) => <span className="nt-mid">{wd === 0 || DAYS[g].includes(wd) ? <em className="gi-flag">Open today</em> : null}{SAID[g]}</span>;
  const books = GROUPS.map((g, i) => ({ i, x: D?.farm[g]?.books?.find(b => b.city === n.name) })).filter(r => r.x);
  const mats = GROUPS.map((g, i) => ({ i, x: D?.farm[g]?.weapons?.find(m => m.city === n.name) })).filter(r => r.x);
  const domains = new Map<string, { area: string; sets: ArtSet[] }>();
  D?.sets.forEach(s => {
    if (s.domain?.region !== n.name) return;
    if (!domains.has(s.domain.name)) domains.set(s.domain.name, { area: s.domain.area, sets: [] });
    domains.get(s.domain.name)!.sets.push(s);
  });
  const face = FACE[n.key], c = by[face ? face[0] : n.archonAs];
  const facts: [string, ReactNode][] = [
    ['Archon', n.archon ? <>{n.archon}{n.archonAs ? <small> ({n.archonAs})</small> : null}</> : <>None{n.archonNote ? <small> ({n.archonNote.toLowerCase()})</small> : null}</>],
    ['Ideal', n.ideal || 'None'], ['Capital', n.capital], ['Governed by', n.ruled], [n.festivals.length > 1 ? 'Festivals' : 'Festival', n.festivals.join(', ')],
    ['Opened', `${MONTHS[+n.versionDate.slice(5, 7) - 1]} ${n.versionDate.slice(0, 4)} (version ${n.version})`],
  ];
  const tiers = (x: { icon: string; name?: string; series?: string; tiers?: [string, string][] }, from: number) => (
    <span className="gi-tiers">{(x.tiers || [[x.series || x.name || '', x.icon] as [string, string]]).map(([name, icon], i, a) => <Tile key={i} icon={icon} rarity={a.length > 1 ? from + i : 4} name={name} />)}</span>
  );
  return (
    <>
      <div className="nt-hero" style={{ '--art': `url('${u(`/images/genshin/nation/${n.key}.webp`)}')` } as CSSProperties}>
        <div>
          <div className="nt-say"><h2><img src={mark(n.key)} alt="" />{n.name}</h2><p>{n.tagline}</p></div>
          <dl className="nt-facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
        <figure className="nt-face">
          {c ? <a href={charHref(c.name)}><img src={c.strip || c.icon} alt={c.name} width="320" height="512" decoding="async" /></a> : <span><img src={mark(n.key)} alt="" /></span>}
          <figcaption>{face ? face[1] : n.archonAs ? `${n.archonAs}, the ${n.element} Archon` : `${n.archon}, the ${n.element} Archon. Not playable yet.`}</figcaption>
        </figure>
      </div>

      <Sec id="people" title="People of" em={n.name + '.'} sub={`${plural(people.length, 'playable character')}. Tap one for the build.`}>
        <div className="gi-sheet"><ul className="nt-people">{people.map(x => <li key={x.id}><a href={charHref(x.name)}><Tile icon={x.icon} rarity={x.rarity} name="" />{x.name}</a></li>)}</ul></div>
      </Sec>

      {books.length + mats.length > 0 ? (
        <Sec id="farm" title="Books and" em="materials.">
          <div className="gi-sheet" style={pics(178)}>
            <div className="nt-head"><span>Talent book</span><span>Open</span><span>Needed by</span></div>
            <ul>{books.map(({ i, x }) => <li key={i} className="nt-row">{tiers(x!, 2)}<span className="nt-name">{x!.series}{x!.domain ? <small>{x!.domain}</small> : null}</span>{open(i)}<Who label="Needed by" links={who(x!.users.map(y => y.name))} /></li>)}</ul>
            <div className="nt-head"><span>Weapon material</span><span>Open</span><span>Used for</span></div>
            <ul>{mats.map(({ i, x }) => (
              <li key={i} className="nt-row">{tiers(x!, 2)}<span className="nt-name">{x!.name}{x!.domain ? <small>{x!.domain}</small> : null}</span>{open(i)}
                <Who label="Used for" links={D!.weapons.filter(w => w.forge && w.forge[0] === i && w.forge[1] === n.name).sort(best).map(w => ({ ...w, href: '/genshin-impact/weapons?w=' + slug(w.name) }))} />
              </li>))}</ul>
          </div>
        </Sec>
      ) : null}

      <Sec id="bosses" title="Bosses and" em="drops.">
        <div className="gi-sheet" style={pics(132)}>
          <div className="nt-head"><span>World boss</span><span>Drops</span><span>Needed by</span></div>
          <ul>{n.bosses.map(b => (
            <li key={b.name} className="nt-row"><span className="gi-tiers"><Tile icon={b.drop.icon} rarity={b.drop.rarity || 4} name={b.drop.name} /></span>
              <span className="nt-name"><a href={'/genshin-impact/enemies?e=' + slug(b.name, '_')}>{b.name}</a><small>{b.area}</small></span><span className="nt-mid">{b.drop.name}</span><Who label="Needed by" links={who(b.drop.users)} /></li>))}</ul>
          {n.weekly.length ? <>
            <div className="nt-head"><span>Weekly boss</span><span>Drops</span><span>Needed by</span></div>
            <ul>{n.weekly.map(b => (
              <li key={b.name} className="nt-row"><span className="gi-tiers">{b.drops.map(d => <Tile key={d.name} icon={d.icon} rarity={d.rarity || 5} name={d.name} />)}</span>
                <span className="nt-name"><a href={'/genshin-impact/enemies?e=' + slug(b.name, '_')}>{b.name}</a><small>{b.area}</small></span><span className="nt-mid">{plural(b.drops.length, 'talent material')}</span><Who label="Needed by" links={who(b.drops.flatMap(d => d.users))} /></li>))}</ul>
          </> : null}
        </div>
      </Sec>

      {n.specialties.length ? (
        <Sec id="specialties" title="Local" em="specialties." sub="They only grow here. Characters need them to ascend.">
          <div className="gi-sheet"><ul className="nt-specs">{n.specialties.map(s => (
            <li key={s.name}><Tile icon={s.icon} rarity={3} name="" /><span className="nt-name">{s.name}</span><span className="gi-who">{who(s.users).slice(0, 3).map(x => <a key={x.name} href={x.href} title={x.name}><Tile icon={x.icon} rarity={x.rarity} name={x.name} /></a>)}{s.users.length > 3 ? <small>+{s.users.length - 3}</small> : s.users.length ? null : <small>No one yet</small>}</span></li>))}</ul></div>
        </Sec>
      ) : null}

      {domains.size ? (
        <Sec id="artifacts" title="Artifact" em="domains." sub="Open every day. Each drops two sets.">
          <div className="gi-sheet"><ul>{[...domains].map(([name, d]) => (
            <li key={name} className="nt-row nt-dom"><span className="nt-name">{name}<small>{d.area}</small></span>
              <span className="nt-sets">{d.sets.map(s => <a key={s.slug} href={'/genshin-impact/artifacts?s=' + s.slug}><Tile icon={s.pieces[0]?.art || ''} rarity={Math.max(...[s.rarity].flat())} name="" />{s.name}</a>)}</span></li>))}</ul></div>
        </Sec>
      ) : null}
    </>
  );
}

export function Nations() {
  const [D, setD] = useState<Data | null | false>(null);
  const [cur, setCur] = useState('mondstadt');
  useEffect(() => {
    const asked = new URLSearchParams(location.search).get('n') || '';
    if (NATIONS.some(n => n.key === asked)) setCur(asked);
    track(Promise.all([
      json<{ nations: Nat[] }>('/genshin-nations.json'), getFeed(),
      json<{ sets: ArtSet[] }>('/genshin-artifacts.json').catch(() => ({ sets: [] })), json<{ weapons: Weapon[] }>('/genshin-weapons.json').catch(() => ({ weapons: [] })),
    ])).then(([a, f, s, w]) => setD({ nations: a.nations, chars: f.characters || [], farm: (f.farm || {}) as Data['farm'], sets: s.sets, weapons: w.weapons }), err => { console.error('Nations failed to load:', err); setD(false); });
  }, []);
  const pick = (key: string) => {
    setCur(key);
    const url = new URL(location.href);
    if (key === 'mondstadt') url.searchParams.delete('n'); else url.searchParams.set('n', key);
    history.replaceState(history.state, '', url);
  };
  const n = D ? D.nations.find(x => x.key === cur) : D === null ? WAIT : null;
  const wait = D === null;
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee nt">
        <div className="gi-frame">
          <Head title="Nations of Teyvat" art="/images/genshin/art/teyvat-map.webp">Who rules each nation, who comes from it, and what you farm there.</Head>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p><b>Klee</b><span>Pick a nation and Klee shows you around. Mondstadt is Klee's home!</span></p>
          </div>
          <div className="gi-tray nt-keys" role="group" aria-label="Nation">
            {NATIONS.map(x => <button key={x.key} type="button" className={'gi-tab' + (x.key === cur ? ' active' : '')} aria-pressed={x.key === cur} onClick={() => pick(x.key)}><img src={mark(x.key)} alt="" />{x.name}</button>)}
          </div>
          {n ? <div data-gk={wait ? '' : undefined} inert={wait}><Nation key={n.key} n={n} D={D || null} /></div> : <div className="gi-sheet"><p className="gi-none">Couldn't load the nations. Refresh to try again.</p></div>}

          <More here="/genshin-impact/nations">
            <a className="gi-box gi-card" href="/genshin-impact/farm">
              <div>
                <b>Daily domains</b>
                <p>Which domains are open today on your server, and who of yours needs them.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/characters">
              <div>
                <b>All characters</b>
                <p>Every playable character, by nation or newest first.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Nation facts, versions and boss lists: the Genshin Impact Wiki (Fandom, CC BY-SA). Characters, materials and who uses them: Project Amber (gi.yatta.moe). Checked daily.</p>
        </div>
      </GiMain>
    </div>
  );
}
