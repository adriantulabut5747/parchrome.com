// /clash-royale/ = the lobby, "The Heist" (Dec 23 2026, Adrian's pick of three designs, with his changes).
// Order: 1. the Bandit's banner and the five best win rates of the 30 most played decks. 2. This season.
// 3. All Clash Royale tools. 4. Card tiers and their filters. 5. Most played decks. 6. Card numbers. 7. Best in the world.
// Data = cr-decks.json + cr-cards.json + cr-top.json (scripts/cr-meta.mjs, daily). Real numbers only: a failed file says so.
// Until they load, every box draws empty card places, so nothing below it moves.
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import gameNav from '~/data/game-nav.json';
import { useHydrated } from '~/shell/useHydrated';
import champs from './art/champs.webp';
import heist from './art/heist.webp';
import party from './art/season.webp';
import * as CR from './core';
import { CopyKey, days, Rest } from './parts';
import { useParts, type Part } from './PartKeys';
import { BALANCE, events, season, SEASON, through } from './season';
import { useLook } from './useLook';
import './lobby.css';

const art = import.meta.glob<string>('./art/{win,paint,ico}/*.webp', { eager: true, query: '?url', import: 'default' });
const pic = (dir: 'win' | 'paint' | 'ico', n: string | number) => art[`./art/${dir}/${n}.webp`] as string | undefined;
const game = (p: string) => CR.u('/images/clash-royale/' + p);
const cardLink = (id: number) => '/clash-royale/cards?card=' + id;
const decksWith = (id: number) => CR.u('/clash-royale/decks?with=' + id);
const p1 = (n: number) => n.toFixed(1);

type Row = CR.DeckRow & CR.DeckName & { avg: number; cyc: number };
interface Player { rank: number; tag: string; name: string; elo?: number; clan?: string; deck?: CR.Deck | null; tower?: number }
interface Data { file: CR.DecksFile; cards: CR.CardsFile; played: Row[]; best: Row[]; top: Player[] | null }

function read(file: CR.DecksFile, cards: CR.CardsFile, top: Player[] | null): Data {
  const { byId } = cards;
  const played = file.decks.map(d => {
    const deck = CR.order(d.cards, byId);
    return { ...d, cards: deck, ...CR.name(deck, byId), avg: CR.avgElixir(deck, byId), cyc: CR.cycle(deck, byId) };
  }).sort((a, b) => b.games - a.games);
  return { file, cards, played, top, best: played.slice(0, 30).sort((a, b) => b.winRate - a.winRate).slice(0, 5) };
}

// ---------- small pieces ----------
const Arrow = () => <svg className="ry-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const Turn = ({ back }: { back?: boolean }) => <svg className="ry-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d={back ? 'M14.5 6l-6 6 6 6' : 'M9.5 6l6 6-6 6'} /></svg>;
const Glass = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.500 4.500" /></svg>;
const Say = ({ face, children }: { face: string; children: ReactNode }) => (
  <div className="ry-say"><img src={game(`knight/${face}.webp`)} alt="" width="44" height="44" loading="lazy" decoding="async" /><p><b>Goldie</b>{children}</p></div>
);
const Head = ({ id, title, sub, action }: { id: string; title: string; sub: ReactNode; action?: ReactNode }) => (
  <header className="ry-head"><div><h2 id={id}>{title}</h2>{typeof sub === 'string' ? <p className="ry-sub">{sub}</p> : sub}</div>{action}</header>
);
const More = ({ to, children }: { to: string; children: ReactNode }) => <a className="ry-key" href={CR.u(to)}>{children}<Arrow /></a>;
const Meter = ({ v, red }: { v: number; red?: boolean }) => <span className="ry-meter"><i className={red ? 'is-red' : undefined} style={{ width: Math.min(100, Math.max(2, v)) + '%' }} /></span>;
const Fail = () => <p className="ry-fail">This did not load. Refresh the page to try again.</p>;

/** One card. It opens the card's own numbers. */
function Card({ id, evo, cards, eager }: { id: number; evo?: number; cards: CR.CardsFile; eager?: boolean }) {
  const c = cards.byId.get(id), name = (evo === 1 ? 'Evo ' : evo === 2 ? 'Hero ' : '') + (c?.name || 'Card');
  return <a className="ry-c" href={CR.u(cardLink(id))} title={name} aria-label={name}><img src={CR.img(id, evo)} alt="" width="136" height="200" loading={eager ? undefined : 'lazy'} decoding="async" /></a>;
}
const Tabs = <T extends string>({ label, items, value, on, className = '' }: { label: string; items: readonly (readonly [T, string])[]; value: T; on: (v: T) => void; className?: string }) => (
  <div className={'ry-tabs ' + className} role="group" aria-label={label}>{items.map(([k, t]) => <button key={k} type="button" aria-pressed={k === value} onClick={() => on(k)}>{t}</button>)}</div>
);
const EMPTY = Array.from({ length: 8 }, (_, i) => i);
const Hand = ({ deck, data, eager }: { deck?: CR.Deck; data: Data | null; eager?: boolean }) => (
  <ul className="ry-hand" aria-label="Cards in this deck">
    {deck && data ? deck.map(([id, e]) => <li key={id}><Card id={id} evo={e} cards={data.cards} eager={eager} /></li>) : EMPTY.map(i => <li key={i}><span className="ry-c" /></li>)}
  </ul>
);
const Copy = ({ d, k, className = 'ry-key', children }: { d?: { cards: CR.Deck; tower?: number }; k: string; className?: string; children: ReactNode }) =>
  d ? <CopyKey className={className} copyKey={k} deck={d.cards} tower={d.tower}>{children}</CopyKey> : <span className={className + ' is-wait'} aria-hidden="true">{children}</span>;

/** Type a name, get the card's page. */
function CardFind({ cards }: { cards?: CR.CardsFile }) {
  const [q, setQ] = useState(''), [open, setOpen] = useState(false), [sel, setSel] = useState(0);
  const box = useRef<HTMLDivElement>(null), id = useId(), go = useNavigate();
  const hits = useMemo(() => {
    const flat = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, ''), t = flat(q); // "pekka" finds P.E.K.K.A
    if (!t || !cards) return [];
    return cards.cards.map(c => [c, flat(c.name)] as const).filter(([, n]) => n.includes(t)).sort((a, b) => +b[1].startsWith(t) - +a[1].startsWith(t) || a[1].localeCompare(b[1])).slice(0, 6).map(x => x[0]);
  }, [q, cards]);
  useEffect(() => {
    const out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', out); return () => document.removeEventListener('pointerdown', out);
  }, []);
  const take = (c?: CR.Card) => { if (c) go(cardLink(c.id)); };
  const key = (e: React.KeyboardEvent) => {
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && hits.length) { e.preventDefault(); setSel(s => (s + (e.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length); }
    else if (e.key === 'Enter') { e.preventDefault(); take(hits[sel]); }
    else if (e.key === 'Escape') setOpen(false);
  };
  const show = open && q.trim() !== '';
  return (
    <div className="ry-find" ref={box}>
      <label className="ry-field"><Glass />
        <input type="text" value={q} placeholder="Look up any card" aria-label="Look up any card" autoComplete="off" spellCheck={false} role="combobox" aria-expanded={show} aria-controls={id} aria-activedescendant={show && hits[sel] ? id + sel : undefined}
          onChange={e => { setQ(e.target.value); setSel(0); setOpen(true); }} onFocus={() => setOpen(true)} onKeyDown={key} />
      </label>
      {show && (
        <ul className="ry-hits" id={id} role="listbox" aria-label="Cards">
          {hits.map((c, i) => (
            <li key={c.id} id={id + i} role="option" aria-selected={i === sel} onPointerEnter={() => setSel(i)} onClick={() => take(c)}>
              <img src={CR.img(c.id)} alt="" width="136" height="200" /><b>{c.name}</b><small>{c.elixir == null ? '' : c.elixir + ' elixir'}</small>
            </li>
          ))}
          {!hits.length && <li className="is-none">{cards ? 'No card is called that. Check the spelling.' : 'The cards are still loading.'}</li>}
        </ul>
      )}
    </div>
  );
}

// ---------- 1. the banner ----------
function Banner({ data, failed }: { data: Data | null; failed: boolean }) {
  const [at, setAt] = useState(0), n = data?.best.length || 0, d = data?.best[at];
  const step = (by: number) => setAt(i => (i + by + n) % n);
  return (
    <section className="ry-he" aria-labelledby="ryT">
      <img className="ry-he-art" src={heist} alt="" width="1800" height="1013" fetchPriority="high" decoding="async" />
      <div className="ry-he-in">
        <h1 id="ryT">Steal their<br />best deck</h1>
        <p className="ry-lead">See what the top 1,000 players use, and copy it straight into your game.</p>
        <CardFind cards={data?.cards} />
      </div>
      <div className="ry-tray ry-box">
        <div className="ry-tray-i" aria-live="polite">
          <small>Best win rate, {at + 1} of {n || 5}</small>
          <h2>{d ? d.name : failed ? 'No decks yet' : '\u00a0'}</h2>
          <p>{d ? <><b>{p1(d.winRate)}%</b> wins in {CR.num(d.games)} games</> : failed ? 'Refresh the page to try again.' : '\u00a0'}</p>
          <div>
            <Copy d={d} k={'hero-' + at} className="ry-key ry-key--red">Copy deck</Copy>
            <button type="button" className="ry-key ry-key--sq" aria-label="Previous deck" disabled={n < 2} onClick={() => step(-1)}><Turn back /></button>
            <button type="button" className="ry-key ry-key--sq" aria-label="Next deck" disabled={n < 2} onClick={() => step(1)}><Turn /></button>
          </div>
        </div>
        <div className="ry-tray-c">
          <Hand key={at} deck={d?.cards} data={data} eager />
          <div className="ry-elx"><span>{d ? p1(d.avg) : '0.0'} elixir</span><i aria-hidden="true"><u style={{ width: `calc(${d ? d.avg * 10 : 0}% - 4px)` }} /></i><span>{d ? d.cyc : 0} to cycle</span></div>
        </div>
      </div>
    </section>
  );
}

// ---------- 2. this season ----------
function Season({ now }: { now: number | null }) {
  const s = now ? season(now) : null, list = now ? events(now) : [], known = !s || s.n === SEASON.n;
  const date = (t: number, o: Intl.DateTimeFormatOptions) => new Date(t).toLocaleString('en-US', o);
  return (
    <section className="ry-sec" id="season" aria-labelledby="rySeason">
      <Head id="rySeason" title="This season." sub={`What is on now, and what the ${BALANCE.date} update changed.`} />
      <div className="ry-ss ry-box">
        {known && <img src={party} alt="The Barbarian King and the Archer Queen fight over a ham at a holiday dinner" width="1200" height="734" loading="lazy" decoding="async" />}
        <div>
          <h3>{known ? SEASON.name : `Season ${s!.n}`}</h3>
          <p><b>{!s ? '\u00a0' : s.left < 1 ? 'Ends today' : s.left === 1 ? 'Ends tomorrow' : `${s.left} days left`}</b>{s && `Season ${s.n} ends ${date(s.end, { weekday: 'long', month: 'long', day: 'numeric' })} at ${date(s.end, { hour: 'numeric', minute: '2-digit' })}.`}</p>
          {(!s || list.length > 0) && (
            <div className="ry-ev">
              <ul>
                {(s ? list : EMPTY.slice(3)).map((e, i) => typeof e === 'number' ? <li key={i}><b>{'\u00a0'}</b><i /></li> : (
                  <li key={e.name} className={e.on ? 'is-on' : undefined}><b>{e.name}</b><i aria-hidden="true">{e.bars.map(b => <u key={b.left} className={b.on ? 'is-on' : undefined} style={{ left: b.left + '%', width: b.width + '%' }} />)}</i><small>{e.when}</small></li>
                ))}
              </ul>
              {s && <p aria-hidden="true"><span>{date(s.end - s.days * 864e5, { month: 'short', day: 'numeric' })}</span><em style={{ left: through(now!) + '%' }}>Today</em><span>{date(s.end, { month: 'short', day: 'numeric' })}</span></p>}
            </div>
          )}
        </div>
      </div>
      <div className="ry-bal ry-box">
        <header><h3>{BALANCE.date} balance changes</h3><a href={BALANCE.link} target="_blank" rel="noopener">All changes<Arrow /></a></header>
        <ul>
          {BALANCE.list.map(b => (
            <li key={b.id}><span className="ry-c"><img src={CR.img(b.id, b.evo)} alt="" width="136" height="200" loading="lazy" decoding="async" /></span><span><b>{b.name}</b><em className={b.up ? 'is-up' : 'is-down'}>{b.up ? 'Stronger' : 'Weaker'}</em><small>{b.line}</small></span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ---------- 3. all tools ----------
interface Tool { name: string; link?: string; icon?: string; ico?: string; sub?: string; soon?: boolean }
const NAV = (gameNav as unknown as Record<string, { groups: { name: string; img: string; pages?: Tool[] }[] }>)['clash-royale'].groups;
// What the menu does not list yet. A link = it already works on this page or on another one; the rest are planned.
const EXTRA: Record<string, Tool[]> = {
  Meta: [
    { name: 'Card Tier List', ico: 'tier', link: '#tiers', sub: 'Every card sorted into tiers' },
    { name: 'Evos and Heroes', ico: 'hero', link: '/clash-royale/cards?type=evo', sub: 'How often each one gets played' },
    { name: 'Card Swap', ico: 'swap', sub: 'What to play when you miss a card' },
    { name: 'Spell Damage', ico: 'potion', sub: 'Which spells kill which troops' },
  ],
  Players: [
    { name: 'Season Timers', ico: 'scroll', link: '#season', sub: 'What is on and when it ends' },
    { name: 'Player Tracker', ico: 'people', sub: 'Trophies, levels and decks by tag' },
    { name: 'Clan Lookup', ico: 'tourney', sub: 'Members, trophies and war results' },
    { name: 'Trophy Goal', ico: 'trophy', sub: 'Wins left until your next arena' },
  ],
  Tools: [
    { name: 'Deck Roulette', ico: 'cube', sub: 'Rolls a real deck for you to play' },
    { name: 'Deck Check', ico: 'draft', sub: 'Finds what your deck is missing' },
    { name: 'Elixir Trainer', ico: 'elixir', sub: 'Learn every cost by heart' },
  ],
};
const live = (t: Tool) => !!t.link && !t.soon;
const TOOLS = NAV.filter(g => g.pages?.length).map(g => {
  const own = g.pages!, all = [...own, ...(EXTRA[g.name] || []).filter(x => !own.some(p => p.name === x.name))];
  return { ...g, pages: all.sort((a, b) => +live(b) - +live(a)) };
});
const READY = TOOLS.flatMap(g => g.pages).filter(live).length;
const WORDS = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const Tools = () => (
  <section className="ry-sec" id="tools" aria-labelledby="ryTools">
    <Head id="ryTools" title="All Clash Royale tools." sub={`${WORDS[READY] || READY} you can use today. The rest are on the way.`} />
    <div className="ry-tc">
      <div className="ry-host ry-box">
        <img src={champs} alt="Goldie with the Skeleton King and the Archer Queen" width="800" height="653" loading="lazy" decoding="async" />
        <p><b>Goldie</b>I brought friends. They carry the tools, I carry the looks.</p>
      </div>
      <div className="ry-tl ry-box">
        {TOOLS.map(g => (
          <div key={g.name}>
            <h3><img src={CR.u(g.img)} alt="" width="96" height="96" loading="lazy" />{g.name}<small>{g.pages.length} tools</small></h3>
            <ul>
              {g.pages.map(p => {
                const row = <><img src={p.ico ? pic('ico', p.ico) : CR.u(p.icon!)} alt="" width="96" height="96" loading="lazy" /><b>{p.name}</b></>;
                return <li key={p.name} title={p.sub}>{live(p) ? <a href={p.link![0] === '#' ? p.link : CR.u(p.link!)}>{row}</a> : <span>{row}<small>Soon</small></span>}</li>;
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ---------- 4. card tiers ----------
const ENOUGH = 100; // a win rate needs this many games before it is ranked
const FORM = { cut: [10, 7, 5, 3, 1.5, 0], names: ['10% and up', '7 to 10%', '5 to 7%', '3 to 5%', '1.5 to 3%', 'Under 1.5%'] };
const TIERS = {
  usage: { tab: 'Most played', cut: [20, 12, 7, 4, 2, 0], names: ['20% and up', '12 to 20%', '7 to 12%', '4 to 7%', '2 to 4%', 'Under 2%'], sub: 'Every card, sorted by how many of the top 1,000’s decks have it.' },
  winRate: { tab: 'Win rate', cut: [53, 52, 51, 50, 49, 0], names: ['53% and up', '52 to 53%', '51 to 52%', '50 to 51%', '49 to 50%', 'Under 49%'], sub: `Every card with ${ENOUGH} games or more, sorted by how often it wins.` },
  evo: { tab: 'Evolutions', ...FORM, sub: 'Every evolution, sorted by how many of the top 1,000’s decks play it.' },
  hero: { tab: 'Heroes', ...FORM, sub: 'Every hero, sorted by how many of the top 1,000’s decks play it.' },
};
type By = keyof typeof TIERS;
const SORTS = (Object.keys(TIERS) as By[]).map(k => [k, TIERS[k].tab] as const);
const TYPES = [['', 'All'], ['troop', 'Troops'], ['building', 'Buildings'], ['spell', 'Spells']] as const;
const RARE = [['', 'All'], ['common', 'Common'], ['rare', 'Rare'], ['epic', 'Epic'], ['legendary', 'Legendary'], ['champion', 'Champion']] as const;
const COSTS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const NONE = { type: '', rarity: '', cost: 0 };
function Tiers({ cards, failed }: { cards?: CR.CardsFile; failed: boolean }) {
  const [by, setBy] = useState<By>('usage'), [f, setF] = useState(NONE), [open, setOpen] = useState(false), t = TIERS[by];
  const on = [f.type, f.rarity, f.cost].filter(Boolean).length, form = by === 'evo' ? 1 : by === 'hero' ? 2 : undefined;
  const list = useMemo(() => {
    const share = (n?: number) => ((n || 0) / (cards?.games || 1)) * 100;
    return (cards?.cards || []).map(c => ({ c, v: by === 'evo' ? share(c.evoGames) : by === 'hero' ? share(c.heroGames) : c[by] || 0 }))
      .filter(({ c, v }) => (by === 'usage' || (by === 'winRate' ? (c.games || 0) >= ENOUGH : v > 0))).sort((a, b) => b.v - a.v);
  }, [cards, by]);
  const show = list.filter(({ c }) => (!f.type || c.type === f.type) && (!f.rarity || c.rarity === f.rarity) && (!f.cost || c.elixir === f.cost));
  return (
    <section className="ry-sec" id="tiers" aria-labelledby="ryTiers">
      <Head id="ryTiers" title="Card tiers." sub={t.sub} action={!failed && (
        <div className="ry-ti-n">
          <p role="status">{cards ? `${on ? show.length + ' of ' : ''}${list.length} ${by === 'evo' ? 'evolutions' : by === 'hero' ? 'heroes' : 'cards'}` : '\u00a0'}{on > 0 && <button type="button" onClick={() => setF(NONE)}>Reset</button>}</p>
          <button type="button" className="ry-key ry-ti-open" aria-expanded={open} aria-controls="ryTiF" onClick={() => setOpen(!open)}>Filters{on > 0 && <b>{on}</b>}</button>
        </div>
      )} />
      {failed ? <Fail /> : (<>
        <div className="ry-ti-bar">
          <Tabs label="Sort the tiers by" items={SORTS} value={by} on={setBy} className="ry-tabs--wrap" />
          <div id="ryTiF" className={open ? 'is-open' : undefined}>
            <Tabs label="Card type" items={TYPES} value={f.type} on={type => setF({ ...f, type })} />
            <Tabs label="Rarity" items={RARE} value={f.rarity} on={rarity => setF({ ...f, rarity })} className="ry-tabs--wrap" />
            <div className="ry-drops" role="group" aria-label="Elixir cost">{COSTS.map(n => <button key={n} type="button" aria-pressed={f.cost === n} aria-label={n + ' elixir'} onClick={() => setF({ ...f, cost: f.cost === n ? 0 : n })}>{n}</button>)}</div>
          </div>
        </div>
        <ol className={'ry-ti ry-box' + (cards ? '' : ' is-wait')} key={by}>
          {t.cut.map((v, i) => {
            const row = show.filter(x => x.v >= v && (!i || x.v < t.cut[i - 1]));
            return (!on || row.length > 0) && (
              <li key={v} className={'is-' + 'SABCDE'[i]}>
                <span className="ry-ti-l"><b>{'SABCDE'[i]}</b><small>{t.names[i]}</small></span>
                <ul>
                  {row.map(({ c, v }) => <li key={c.id}><Card id={c.id} evo={form} cards={cards!} /><span className="ry-tip" aria-hidden="true"><b>{form === 1 ? 'Evo ' : form ? 'Hero ' : ''}{c.name}</b>{form ? `In ${p1(v)}% of decks` : `Played ${p1(c.usage || 0)}%, wins ${p1(c.winRate || 0)}%`}</span></li>)}
                  {cards && !row.length && <li className="is-none">No card is here right now.</li>}
                </ul>
              </li>
            );
          })}
          {on > 0 && !show.length && <li className="is-none">No card is all of that. Take one filter off.</li>}
        </ol>
        {!on && by === 'usage' && cards && <Rest>All {list.length} cards</Rest>}
      </>)}
    </section>
  );
}

// ---------- 5. most played decks ----------
/** The card a deck wins with, standing in front of its own painting. */
const Stage = ({ d, rank }: { d?: Row; rank: number }) => (
  <div className="ry-st" aria-hidden="true">
    <div>{d?.wincon != null && <img src={pic('paint', d.wincon) || CR.img(d.wincon)} alt="" width="260" height="300" loading="lazy" decoding="async" />}</div>
    {d?.wincon != null && <img className={pic('win', d.wincon) ? undefined : 'is-card'} src={pic('win', d.wincon) || CR.img(d.wincon)} alt="" width="560" height="560" loading="lazy" decoding="async" />}
    <b>{rank}</b>
  </div>
);
function Played({ data }: { data: Data | null }) {
  const [style, setStyle] = useState('');
  const list = data ? data.played.filter(d => !style || d.style === style) : [];
  const rows = data ? list.slice(1, 1 + Math.min(6, (list.length - 1) & ~1)) : Array.from({ length: 6 }, () => undefined); // an even number, so the last line is full
  const d = list[0] as Row | undefined, win = d?.hasWin && data ? data.cards.byId.get(d.wincon!)!.name : '', same = d && data ? data.played.filter(x => x.cards.some(c => c[0] === d.wincon)).length : 0;
  const kind = CR.STYLES.find(x => x[0] === style)?.[1];
  return (
    <>
      <Tabs label="Pick a playstyle" className="ry-tabs--wrap" value={style} on={setStyle} items={[['', 'All'] as [string, string], ...CR.STYLES].filter(([k]) => !k || !data || data.played.some(x => x.style === k))} />
      <div className="ry-mp" key={style}>
        <article className="ry-one ry-box">
          <Stage d={d} rank={1} />
          <div>
            <header><h3>{d?.name || '\u00a0'}</h3><p>{d ? `Most played ${kind ? kind + ' ' : ''}deck${win ? `, built around ${win}` : ''}.` : '\u00a0'}</p></header>
            <dl>
              <div><dt>Wins</dt><dd>{d ? p1(d.winRate) + '%' : '\u00a0'}</dd></div>
              <div><dt>Used in</dt><dd>{d ? p1(d.usage ?? (d.games / data!.file.games) * 100) + '%' : '\u00a0'}<small> of decks</small></dd></div>
              <div><dt>Elixir</dt><dd>{d ? p1(d.avg) : '\u00a0'}</dd></div>
              <div><dt>Games</dt><dd>{d ? CR.num(d.games) : '\u00a0'}</dd></div>
            </dl>
            <Hand deck={d?.cards} data={data} />
            <div className="ry-act">
              <Copy d={d} k={'mp-1' + style} className="ry-key ry-key--red">Copy deck</Copy>
              {d && <a className="ry-key" href={CR.builderLink(d.cards, d.tower)} aria-label={`Edit ${d.name} in the Deck Builder`}>Edit</a>}
              {win && same > 1 && <a className="ry-link" href={decksWith(d!.wincon!)}>{same === 2 ? 'Both' : `All ${same}`} {win} decks<Arrow /></a>}
            </div>
          </div>
        </article>
        {rows.length > 0 && (
          <ol className="ry-rows" start={2}>
            {rows.map((r, i) => (
              <li className="ry-box" key={r ? CR.key(r.cards) : i}>
                <Stage d={r} rank={i + 2} />
                <div>
                  <div className="ry-top"><div><h3>{r?.name || '\u00a0'}</h3><p>{r ? `${p1(r.avg)} elixir, ${CR.num(r.games)} games` : '\u00a0'}</p></div>{r && <strong>{p1(r.winRate)}%<small>wins</small></strong>}</div>
                  <Hand deck={r?.cards} data={data} />
                  <Copy d={r} k={'mp-' + (i + 2) + style} className="ry-key ry-key--sm">Copy deck</Copy>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </>
  );
}

// ---------- 6. card numbers ----------
function Numbers({ cards }: { cards?: CR.CardsFile }) {
  const list = cards ? [...cards.cards].sort((a, b) => (b.usage || 0) - (a.usage || 0)).slice(0, 8) : [];
  const peak = list[0]?.usage || 1;
  return (
    <table className="ry-cn ry-box">
      <thead><tr><td /><th scope="col">Card</th><th scope="col">Played</th><th scope="col">Wins</th><th scope="col">Elixir</th></tr></thead>
      <tbody>
        {cards ? list.map((c, i) => (
          <tr key={c.id}>
            <td>{i + 1}</td>
            <th scope="row"><Card id={c.id} cards={cards} /><span><b>{c.name}</b><small>{c.rarity[0].toUpperCase() + c.rarity.slice(1)}</small></span></th>
            <td><span>{p1(c.usage || 0)}%<Meter v={((c.usage || 0) / peak) * 100} red /></span></td>
            {/* the bar runs from 40% to 60%: every played card wins about half the time */}
            <td><span>{p1(c.winRate || 0)}%<Meter v={((c.winRate || 0) - 40) * 5} /></span></td>
            <td>{c.elixir ?? '?'}</td>
          </tr>
        )) : EMPTY.map(i => <tr key={i}><td colSpan={5}>{'\u00a0'}</td></tr>)}
      </tbody>
    </table>
  );
}

// ---------- 7. best in the world ----------
const Best = ({ data }: { data: Data | null }) => (
  <ol className="ry-po">
    {(data ? data.top!.slice(0, 3) : [undefined, undefined, undefined]).map((p, i) => {
      const deck = p?.deck && data ? CR.order(p.deck, data.cards.byId) : undefined, page = p && CR.u('/clash-royale/leaderboard?player=' + p.tag.replace('#', ''));
      return (
        <li className="ry-box" key={p?.tag || i}>
          <a href={page} title={p?.name}><span>{p?.rank || i + 1}</span><span><b>{p?.name || '\u00a0'}</b><small>{p ? p.clan || 'No clan' : '\u00a0'}</small></span><strong>{p?.elo != null ? CR.num(p.elo) : ''}</strong></a>
          {deck || !p ? <><Hand deck={deck} data={data} /><Copy d={deck && { cards: deck, tower: p!.tower }} k={'top-' + i} className="ry-key ry-key--sm">Copy this deck</Copy></>
            : <><p>No ranked deck in their last 30 battles.</p><a className="ry-key ry-key--sm" href={page}>See this player</a></>}
        </li>
      );
    })}
  </ol>
);

const PARTS: Part[] = [['Decks', 'played'], ['Cards', 'tiers', 'numbers'], ['Season', 'season'], ['Best', 'best'], ['Tools', 'tools']];
export function Lobby() {
  const look = useLook(), { at, keys } = useParts(PARTS, look === 'b');
  const [data, setData] = useState<Data | null>(null), [failed, setFailed] = useState(false);
  const now = useHydrated() ? Date.now() : null;
  useEffect(() => {
    let on = true;
    Promise.all([CR.json<CR.DecksFile>('/cr-decks.json'), CR.cards(), CR.json<{ players?: Player[] }>('/cr-top.json').catch(() => null)])
      .then(([file, cards, top]) => { if (on) setData(read(file, cards, top?.players?.filter(p => p?.tag).sort((a, b) => a.rank - b.rank) || null)); })
      .catch(e => { console.error(e); if (on) setFailed(true); });
    return () => { on = false; };
  }, []);
  const when = data ? days(data.file) : '';
  return (
    <div className="ry" data-look={look} data-part={at}>
      <Banner data={data} failed={failed} />
      {keys}
      <Season now={now} />
      <Tools />
      <Tiers cards={data?.cards} failed={failed} />
      <section className="ry-sec" id="played" aria-labelledby="ryPlayed">
        <Head id="ryPlayed" title="Most played decks." sub={`What the top 1,000 players used most${when && ' on ' + when}. Pick a playstyle, then copy the deck.`} action={<More to="/clash-royale/decks">All {data?.played.length || ''} decks</More>} />
        {failed ? <Fail /> : <Played data={data} />}
      </section>
      <section className="ry-sec" id="numbers" aria-labelledby="ryNumbers">
        <Head id="ryNumbers" title="Card numbers." sub="How often the top 1,000 play each card, and how often it wins." action={<More to="/clash-royale/cards">All {data?.cards.cards.length || ''} cards</More>} />
        {failed ? <Fail /> : <Numbers cards={data?.cards} />}
      </section>
      <section className="ry-sec" id="best" aria-labelledby="ryBest">
        <Head id="ryBest" title="Best in the world." sub={<Say face="face-shock">These three led the world{data ? ' on ' + days({ updated: data.file.updated }) : ''}. I would be there too, but the helmet ruins my hair.</Say>} action={<More to="/clash-royale/leaderboard">Top 1,000</More>} />
        {failed || (data && !data.top?.length) ? <Fail /> : <Best data={data} />}
      </section>
    </div>
  );
}
