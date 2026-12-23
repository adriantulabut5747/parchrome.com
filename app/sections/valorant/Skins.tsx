// /valorant/skins: every skin line with its guns and tiers, ?set=<name> opens one. The list is skins.json
// (scripts/valorant-skins.mjs, from the game files), pictures come from valorant-api.com. The game files hold no
// prices: the three fixed ones are Riot's (support-valorant.riotgames.com, article 360048520913); Riot lists Exclusive,
// Ultra, melees and whole bundles as "varies", so no price is shown for those.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { vars } from './format';
import { useParam } from './param';
import { Pick } from './Pick';
import { Section } from './Section';
import { Banner } from './Banner';

type Row = [gun: number, id: string, tier: number, colours: number, levels: number, name?: string | 0, chroma?: string];
interface Line { n: string; b: string | null; s: Row[] }
interface Data { updated: string; guns: string[]; sets: Line[] }

const TIERS = [
  { name: 'Select', price: '875', color: '#5a9fe2' },
  { name: 'Deluxe', price: '1,275', color: '#1ba88f' },
  { name: 'Premium', price: '1,775', color: '#d1548d' },
  { name: 'Exclusive', price: '', color: '#f5955b' },
  { name: 'Ultra', price: '', color: '#fad663' },
];
const MEDIA = 'https://media.valorant-api.com/';
const pic = (s: Row) => (s[6] ? `${MEDIA}weaponskinchromas/${s[6]}/fullrender.png` : `${MEDIA}weaponskins/${s[1]}/displayicon.png`);
const slug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const PAGE = 24;
const FRONT = ['Vandal', 'Phantom', 'Operator', 'Sheriff', 'Ghost', 'Spectre'];

export function Skins() {
  const [data, setData] = useState<Data | null | undefined>(undefined); // null = failed
  const [query, setQuery] = useState('');
  const [tier, setTier] = useState(-1);
  const [gun, setGun] = useState(-1);
  const [store, setStore] = useState(true);
  const [count, setCount] = useState(PAGE);
  const openSlug = useParam('set');
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => { import('~/data/valorant/skins.json').then(m => setData(m.default as unknown as Data), () => setData(null)); }, []);

  const melee = data ? data.guns.indexOf('Melee') : -1;
  const tierOf = (l: Line) => (l.s.find(s => s[0] !== melee) || l.s[0])[2];
  const words = query.trim().toLowerCase();
  const list = useMemo(() => (data?.sets || []).filter(l =>
    (!store || l.b) && (!words || l.n.toLowerCase().includes(words)) && (tier < 0 || l.s.some(s => s[2] === tier && (gun < 0 || s[0] === gun))) && (gun < 0 || l.s.some(s => s[0] === gun))),
  [data, store, words, tier, gun]);
  const open = data?.sets.find(l => slug(l.n) === openSlug);
  const front = (l: Line) => (gun >= 0 && l.s.find(s => s[0] === gun)) || FRONT.map(g => l.s.find(s => data!.guns[s[0]] === g)).find(Boolean) || l.s[0];
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setCount(PAGE); };

  useEffect(() => { if (open) panel.current?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }, [open]);

  const cost = (l: Line, s: Row) => {
    if (!l.b) return 'Not from a store bundle';
    const p = s[0] === melee ? '' : TIERS[s[2]].price;
    return p ? `${p} VP` : 'Price varies';
  };

  return (
    <>
      <Banner agent="reyna" color="#662d62" title="Skins & Bundles">Every skin line: its guns, its tier and what that tier costs.</Banner>

      {open && data && (
        <section className="ct-sec vsk-open" ref={panel} aria-labelledby="vskOpen">
          <div className="vsk-hero" style={vars({ '--tier': TIERS[tierOf(open)].color })}>
            {open.b ? <img src={`${MEDIA}bundles/${open.b}/displayicon.png`} alt="" decoding="async" /> : <img className="is-gun" src={pic(front(open))} alt="" decoding="async" />}
            <div>
              <p>{TIERS[tierOf(open)].name} · {open.s.length} skin{open.s.length > 1 ? 's' : ''}</p>
              <h2 className="ct-title" id="vskOpen">{open.n}</h2>
            </div>
            <Link className="xh-key" to={{ search: '' }} preventScrollReset>Close</Link>
          </div>
          <ul className="vsk-guns">
            {open.s.map(s => (
              <li key={s[1]} style={vars({ '--tier': TIERS[s[2]].color })}>
                <span><img src={pic(s)} alt="" loading="lazy" decoding="async" /></span>
                <b>{s[5] || `${open.n} ${data.guns[s[0]]}`}</b>
                <small>{TIERS[s[2]].name} · {s[3]} colour{s[3] > 1 ? 's' : ''} · {s[4]} level{s[4] > 1 ? 's' : ''}</small>
                <em>{cost(open, s)}</em>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Section id="vskTitle" title="Find a skin" jett="Search a name, or pick a tier and a gun. Skins don't make you better. They make you look better losing.">
        <div className="vsk-bar">
          <label className="lb-search" htmlFor="vskQ">
            <input className="lb-search-input" id="vskQ" type="search" placeholder="Reaver, Prime, Kuronami…" autoComplete="off" spellCheck={false} maxLength={40} value={query} onChange={e => reset(setQuery)(e.target.value)} />
          </label>
          <Pick label="Gun" value={gun} onChange={reset(setGun)} options={[{ value: -1, text: 'Every gun' }, ...(data?.guns || []).map((g, i) => ({ value: i, text: g }))]} />
          <div className="gs-seg" role="group" aria-label="Where it comes from">
            <button type="button" aria-pressed={store} onClick={() => reset(setStore)(true)}>Store bundles</button>
            <button type="button" aria-pressed={!store} onClick={() => reset(setStore)(false)}>Everything</button>
          </div>
        </div>
        <div className="gs-seg vsk-tiers" role="group" aria-label="Tier">
          <button type="button" aria-pressed={tier < 0} onClick={() => reset(setTier)(-1)}>All tiers</button>
          {TIERS.map((t, i) => <button key={t.name} type="button" aria-pressed={tier === i} onClick={() => reset(setTier)(i)}><i style={{ background: t.color }} />{t.name}</button>)}
        </div>
        {!data ? <p className="vtm-msg">{data === null ? "The skin list didn't load. Reload the page to try again." : 'Loading the skins…'}</p> : (
          <>
            <ul className="vsk-list">
              {list.slice(0, count).map(l => (
                <li key={l.n}>
                  <Link to={{ search: '?set=' + slug(l.n) }} preventScrollReset aria-current={l === open || undefined} style={vars({ '--tier': TIERS[tierOf(l)].color })}>
                    <span><img src={pic(front(l))} alt="" loading="lazy" decoding="async" /></span>
                    <b>{l.n}</b><small>{TIERS[tierOf(l)].name} · {l.s.length} skin{l.s.length > 1 ? 's' : ''}</small>
                  </Link>
                </li>
              ))}
            </ul>
            {!list.length && <p className="vtm-msg">No skin line matches. Try Everything instead of Store bundles.</p>}
            {list.length > count && <button type="button" className="xh-key vsk-more" onClick={() => setCount(count + PAGE)}>Show more ({list.length - count} left)</button>}
          </>
        )}
      </Section>

      <Section id="vskPrice" title="What a tier costs" last jett="Riot sets these three prices. The fancy tiers change from bundle to bundle. My wallet noticed.">
        <div className="gs-table-wrap">
          <table className="gs-table">
            <caption className="gs-sr">Store price of one gun skin by tier</caption>
            <thead><tr><th scope="col">Tier</th><th scope="col">One gun skin</th></tr></thead>
            <tbody>{TIERS.map(t => <tr key={t.name}><td><span className="vsk-tier"><i style={{ background: t.color }} />{t.name}</span></td><td>{t.price ? `${t.price} VP` : 'Varies: check the store'}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="ve-wait">Melee skins and whole bundles have their own price each time. Skin lines that never had a store bundle came from Battle Passes, events or agent contracts, so they show no price.</p>
      </Section>
    </>
  );
}
