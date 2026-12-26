// /clash-royale/ = the lobby, "The Heist" (Dec 23 2026), every part under it from Adrian's picks of Dec 26 2026.
// Order: 1. the Bandit's banner, alive, and the five best win rates of the 30 most played decks. 2. This season as a calendar.
// 3. The tools under the royal court. 4. Card tiers. 5. Hall of Fame, the best decks. 6. The card map. 7. The ten best players.
// Data = cr-decks.json + cr-cards.json + cr-top.json. Real numbers only, with their date: a failed file says so.
// Until they load, every box draws empty card places, so nothing below it moves.
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { useSeen } from '~/shell/seen';
import { useHydrated } from '~/shell/useHydrated';
import heist from './art/heist.webp';
import party from './art/season.webp';
import * as CR from './core';
import { CardMap } from './CardMap';
import { Fig } from './figures';
import { cardName, CopyKey, counted, Rest, Tabs, tone, updated } from './parts';
import { BALANCE, calendar, season, SEASON } from './season';
import '~/sections/ml/tiers.css';
import './lobby.css';
import './phone.css';

const game = (p: string) => CR.u('/images/clash-royale/' + p);
const cardLink = (id: number) => '/clash-royale/cards?card=' + id;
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
  return { file, cards, played, top, best: played.slice(0, 30).sort((a, b) => b.winRate - a.winRate) };
}

// ---------- small pieces ----------
const Arrow = () => <svg className="ry-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const Turn = ({ back }: { back?: boolean }) => <svg className="ry-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d={back ? 'M14.5 6l-6 6 6 6' : 'M9.5 6l6 6-6 6'} /></svg>;
const Glass = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.500 4.500" /></svg>;
const Head = ({ id, title, sub, action }: { id: string; title: string; sub?: ReactNode; action?: ReactNode }) => (
  <header className="ry-head"><div><h2 id={id}>{title}</h2>{sub && <p className="ry-sub">{sub}</p>}</div>{action}</header>
);
const More = ({ to, children }: { to: string; children: ReactNode }) => <a className="ry-key" href={CR.u(to)}>{children}<Arrow /></a>;
const Fail = () => <p className="ry-fail">This did not load. Refresh the page to try again.</p>;

/** One card. It opens the card's own numbers. */
function Card({ id, evo, cards, eager }: { id: number; evo?: number; cards: CR.CardsFile; eager?: boolean }) {
  const name = cardName(cards.byId, id, evo);
  return <a className="ry-c" href={CR.u(cardLink(id))} title={name} aria-label={name}><img src={CR.img(id, evo)} alt="" width="136" height="200" loading={eager ? undefined : 'lazy'} decoding="async" /></a>;
}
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
// How far each leaf starts from the left (%), its seconds, its head start and its size. Fixed, so the server draws the same ones.
const LEAVES = Array.from({ length: 14 }, (_, i) => [8 + i * 7, 9 + ((i * 37) % 8), (i * 53) % 14, 0.7 + (i % 4) * 0.2]);
const GLINTS = [[35.5, 36], [39.5, 34.5], [44.6, 67], [47.8, 63], [43.2, 74], [57.6, 76.5], [64, 72]]; // on the painting's gold, %
function Banner({ data, failed }: { data: Data | null; failed: boolean }) {
  const [art, seen] = useSeen<HTMLDivElement>();
  const [at, setAt] = useState(0), n = Math.min(5, data?.best.length || 0), d = data?.best[at];
  const step = (by: number) => setAt(i => (i + by + n) % n);
  return (
    <section className="ry-he" aria-labelledby="ryT">
      <div className={'ry-he-art' + (seen ? '' : ' is-off')} ref={art} aria-hidden="true">
        <div>
          <img src={heist} alt="" width="1800" height="1013" fetchPriority="high" decoding="async" />
          {GLINTS.map(([x, y], i) => <i key={x} className="ry-glint" style={{ left: x + '%', top: y + '%', animationDelay: i * 0.7 + 's' }} />)}
        </div>
        {[18, 34, 47].map((x, i) => <i key={x} className="ry-ray" style={{ left: x + '%', animationDelay: i * -2.3 + 's' }} />)}
        {LEAVES.map(([x, s, late, size]) => <i key={x} className="ry-leaf" style={{ left: x + '%', animationDuration: s + 's', animationDelay: -late + 's', scale: size }} />)}
      </div>
      <div className="ry-he-in">
        <h1 id="ryT">Steal their<br />best deck</h1>
        <p className="ry-lead">See what the top 1,000 players use, and copy it straight into your game.</p>
        <CardFind cards={data?.cards} />
      </div>
      <div className="ry-tray ry-box">
        <div className="ry-tray-i" aria-live="polite">
          <small>Best win rate, {at + 1} of {n || 5}</small>
          <h2>{d ? d.name : failed ? 'No decks yet' : '\u00a0'}</h2>
          <p>{d ? <><b>{p1(d.winRate)}%</b> win rate in {CR.num(d.games)} matches</> : failed ? 'Refresh the page to try again.' : '\u00a0'}</p>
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
const STATE = { '-1': 'is-over', 0: 'is-now', 1: undefined } as Record<number, string | undefined>;
function Season({ now }: { now: number | null }) {
  const s = now ? season(now) : null, known = !s || s.n === SEASON.n;
  return (
    <section className="ry-sec" id="season" aria-labelledby="rySeason">
      <Head id="rySeason" title="This season." />
      <div className={'ry-cal ry-box' + (known ? '' : ' is-bare')}>
        {known && (
          <ol className="ry-wks" aria-label="Events, week by week">
            <li className="ry-wd" aria-hidden="true">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <span key={d}>{d}</span>)}</li>
            {calendar(now).map((w, i) => (
              <li key={i}>
                {w.days.map((d, k) => <span key={k} className={STATE[now ? d.at : 1]} style={{ gridArea: `1 / ${k + 1}` }}>{d.date}</span>)}
                {w.bars.map(b => <b key={b.name + b.from} className={b.on ? 'is-' + 'abc'[b.hue] : b.over ? 'is-over' : undefined} style={{ gridArea: `${b.lane + 2} / ${b.from + 1} / auto / ${b.to + 1}` }} title={`${b.name}, ${b.when}`}>{b.name}<span className="ry-sr">, {b.when}</span></b>)}
              </li>
            ))}
          </ol>
        )}
        <div className="ry-post">
          {known && <img src={party} alt="The Barbarian King and the Archer Queen fight over a ham at a holiday dinner" width="1200" height="734" loading="lazy" decoding="async" />}
          <div>
            <h3>{known ? SEASON.name : `Season ${s!.n}`}</h3>
            <p>{s ? <><b>{s.left < 1 ? 'Last day' : s.left === 1 ? '1 day' : s.left + ' days'}</b>until {new Date(s.end).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</> : <b>{'\u00a0'}</b>}</p>
          </div>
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
const TOOLS: [name: string, link: string, icon: string, line: string][] = [
  ['Decks', '/clash-royale/decks', 'decks', 'What the top players use'],
  ['Cards', '/clash-royale/cards', 'cards', 'Every card and how it does'],
  ['Card Tiers', '#tiers', 'card-tiers', 'Every card, best first'],
  ['Leaderboard', '/clash-royale/leaderboard', 'leaderboard', 'The best players and their decks'],
  ['Deck Builder', '/clash-royale/deck-builder', 'deck-builder', 'Pick eight, copy to the game'],
  ['Deck Check', '/clash-royale/deck-check', 'deck-check', 'Finds what your deck is missing'],
  ['Deck Roulette', '/clash-royale/deck-roulette', 'deck-roulette', 'Rolls a real deck to play'],
  ['Elixir Trainer', '/clash-royale/elixir-trainer', 'elixir-trainer', 'Learn every cost by heart'],
];
const Tools = () => (
  <section className="ry-sec" id="tools" aria-labelledby="ryTools">
    <Head id="ryTools" title="All Clash Royale tools." />
    <div className="ry-court ry-box">
      <div><img src={game('lobby/court.webp')} alt="Goldie, the Skeleton King and the Archer Queen in the castle" width="1600" height="900" loading="lazy" decoding="async" /></div>
      <ul>
        {TOOLS.map(([name, link, icon, line]) => (
          <li key={name}><a href={link[0] === '#' ? link : CR.u(link)}><img src={game(`nav/${icon}.webp`)} alt="" width="96" height="96" loading="lazy" /><span><b>{name}</b><small>{line}</small></span></a></li>
        ))}
      </ul>
    </div>
  </section>
);

// ---------- 4. card tiers ----------
const ENOUGH = 100; // a win rate needs this many matches before it is ranked
const TIERS = {
  usage: { tab: 'Most played', cut: [20, 12, 7, 4, 2, 0], names: ['20% and up', '12 to 20%', '7 to 12%', '4 to 7%', '2 to 4%', 'Under 2%'], sub: 'How many of the top 1,000’s decks have each card' },
  winRate: { tab: 'Win rate', cut: [53, 52, 51, 50, 49, 0], names: ['53% and up', '52 to 53%', '51 to 52%', '50 to 51%', '49 to 50%', 'Under 49%'], sub: `The win rate of every card with ${ENOUGH} matches or more` },
};
type By = keyof typeof TIERS;
const SORTS = (Object.keys(TIERS) as By[]).map(k => [k, TIERS[k].tab] as const);
const TYPES = [['', 'All'], ['troop', 'Troops'], ['building', 'Buildings'], ['spell', 'Spells']] as const;
function Tiers({ cards, failed }: { cards?: CR.CardsFile; failed: boolean }) {
  const [by, setBy] = useState<By>('usage'), [type, setType] = useState<(typeof TYPES)[number][0]>(''), t = TIERS[by];
  const list = useMemo(() => (cards?.cards || []).filter(c => (!type || c.type === type) && (by === 'usage' || (c.games || 0) >= ENOUGH)).map(c => ({ c, v: c[by] || 0 })).sort((a, b) => b.v - a.v), [cards, by, type]);
  return (
    <section className="ry-sec" id="tiers" aria-labelledby="ryTiers">
      <Head id="ryTiers" title="Card tiers." sub={t.sub + (cards ? `, ${updated(cards)}.` : '.')} action={!failed && (
        <div className="ry-ti-bar"><Tabs label="Sort the tiers by" items={SORTS} value={by} on={setBy} /><Tabs label="Card type" items={TYPES} value={type} on={setType} /></div>
      )} />
      {failed ? <Fail /> : (<>
        <div className={'tt ry-box' + (cards ? '' : ' is-wait')} key={by + type}>
          {t.cut.map((v, i) => {
            const row = list.filter(x => x.v >= v && (!i || x.v < t.cut[i - 1]));
            return (!cards || row.length > 0) && (
              <section key={v} className={'tt-row is-' + 'SABCDE'[i]} aria-label={`${'SABCDE'[i]} tier, ${t.names[i]}`}>
                <div className="tt-k"><h3 className="tt-t">{'SABCDE'[i]}<small>{t.names[i]}</small></h3></div>
                <ul>{row.map(x => <li key={x.c.id}><a href={CR.u(cardLink(x.c.id))}><span className="ry-c"><img src={CR.img(x.c.id)} alt="" width="136" height="200" loading="lazy" decoding="async" /></span><span className="tt-n">{x.c.name}</span><span className="tt-v">{p1(x.v)}%</span></a></li>)}</ul>
              </section>
            );
          })}
        </div>
        {!type && by === 'usage' && cards && <Rest>All {list.length} cards</Rest>}
      </>)}
    </section>
  );
}

// ---------- 5. hall of fame ----------
/** Even stands in the middle. It grows green to the right when it wins and red to the left when it loses, full at 60 and 40%. */
const Gauge = ({ w }: { w: number }) => { const v = Math.max(-50, Math.min(50, (w - 50) * 5)); return <span className="ry-gauge" aria-hidden="true"><i className={v < 0 ? 'is-red' : undefined} style={{ left: (v < 0 ? 50 + v : 50) + '%', width: Math.max(1.5, Math.abs(v)) + '%' }} /></span>; };
const HALL = {
  winRate: { tab: 'Win rate', sort: '?sort=wr', sub: 'The best win rates among the 30 decks the top 1,000 players use most' },
  games: { tab: 'Matches', sort: '', sub: 'The decks with the most matches among the top 1,000 players' },
};
const RANKED = (Object.keys(HALL) as (keyof typeof HALL)[]).map(k => [k, HALL[k].tab] as const);
const HallRows = ({ data, rows }: { data: Data | null; rows?: Row[] }) => (
  <ol className="ry-rw">
    {(rows ? rows.slice(0, 7) : EMPTY.slice(1).map(() => undefined)).map((d, i) => (
      <li className="ry-box" key={d ? CR.key(d.cards) : i}>
        <Fig id={d?.wincon}><b>{i + 1}</b></Fig>
        <div className="ry-rw-n"><h3>{d?.name || '\u00a0'}</h3><p>{d ? <>{p1(d.avg)} elixir<i>, </i><span>{CR.num(d.games)} matches</span></> : '\u00a0'}</p></div>
        <Hand deck={d?.cards} data={data} />
        <p className="ry-rw-w"><b className={d && tone(d.winRate)}>{d ? p1(d.winRate) + '%' : '\u00a0'}</b><small>win rate</small><Gauge w={d?.winRate ?? 50} /></p>
        <Copy d={d} k={'hof-' + (i + 1)} className="ry-key ry-key--sm">Copy</Copy>
      </li>
    ))}
  </ol>
);
function Hall({ data, failed }: { data: Data | null; failed: boolean }) {
  const [by, setBy] = useState<keyof typeof HALL>('winRate'), t = HALL[by];
  return (
    <section className="ry-sec" id="hall-of-fame" aria-labelledby="ryHall">
      <Head id="ryHall" title="Hall of Fame." sub={t.sub + (data ? ', ' + counted(data.file) : '') + '.'} action={!failed && (
        <div className="ry-ti-bar"><Tabs label="Rank the decks by" items={RANKED} value={by} on={setBy} /><More to={'/clash-royale/decks' + t.sort}>All {data?.played.length || ''} decks</More></div>
      )} />
      {failed ? <Fail /> : <HallRows data={data} rows={data?.[by === 'games' ? 'played' : 'best']} />}
    </section>
  );
}

// ---------- 7. best in the world ----------
const playerLink = (p?: Player) => p && CR.u('/clash-royale/leaderboard?player=' + p.tag.replace('#', ''));
function Best({ data }: { data: Data | null }) {
  const byId = data?.cards.byId, [one, ...rest] = data ? data.top!.slice(0, 10) : [undefined, ...EMPTY.map(() => undefined), undefined];
  const hand = one?.deck && byId ? CR.order(one.deck, byId) : undefined;
  return (
    <div className="ry-thr ry-box">
      <div>
        <img src={game('lobby/throne.webp')} alt="A skeleton reaches for the king’s crown" width="1000" height="502" loading="lazy" decoding="async" />
        <div className="ry-one">
          <header><h3><a href={playerLink(one)}>{one?.name || '\u00a0'}</a><small>{one ? one.clan || 'No clan' : '\u00a0'}</small></h3><strong>{one?.elo != null ? CR.num(one.elo) : ''}</strong></header>
          {hand || !one ? <><Hand deck={hand} data={data} /><Copy d={hand && { cards: hand, tower: one!.tower }} k="top-0" className="ry-key ry-key--red">Copy this deck</Copy></> : <p>No ranked deck in their last 30 battles.</p>}
        </div>
      </div>
      <ol start={2}>
        {rest.map((p, i) => {
          const d = p?.deck && byId ? CR.name(CR.order(p.deck, byId), byId) : undefined;
          return <li key={p?.tag || i}><a href={playerLink(p)}><b>{p?.rank || i + 2}</b><Fig id={d?.wincon}>{p && !d && <img className="is-none" src={game('nav/players.webp')} alt="" width="96" height="96" loading="lazy" />}</Fig><span><span>{p?.name || '\u00a0'}</span><small>{p ? d?.name || 'No ranked deck' : '\u00a0'}</small></span><strong>{p?.elo != null ? CR.num(p.elo) : ''}</strong></a></li>;
        })}
      </ol>
    </div>
  );
}

export function Lobby() {
  const [data, setData] = useState<Data | null>(null), [failed, setFailed] = useState(false);
  const now = useHydrated() ? Date.now() : null;
  useEffect(() => {
    let on = true;
    Promise.all([CR.json<CR.DecksFile>('/cr-decks.json'), CR.cards(), CR.json<{ players?: Player[] }>('/cr-top.json').catch(() => null)])
      .then(([file, cards, top]) => { if (on) setData(read(file, cards, top?.players?.filter(p => p?.tag).sort((a, b) => a.rank - b.rank) || null)); })
      .catch(e => { console.error(e); if (on) setFailed(true); });
    return () => { on = false; };
  }, []);
  return (
    <div className="ry ph">
      <Banner data={data} failed={failed} />
      <Season now={now} />
      <Tools />
      <Tiers cards={data?.cards} failed={failed} />
      <Hall data={data} failed={failed} />
      <section className="ry-sec" id="map" aria-labelledby="ryMap">
        <Head id="ryMap" title="The card map." sub="Further right is played more, higher up has a better win rate. Tap a card to open it." action={<More to="/clash-royale/cards">All {data?.cards.cards.length || ''} cards</More>} />
        {failed ? <Fail /> : <CardMap cards={data?.cards.cards} />}
      </section>
      <section className="ry-sec" id="best" aria-labelledby="ryBest">
        <Head id="ryBest" title="Best in the world." sub={`The ten players at the top${data ? ', ' + updated(data.file) : ''}.`} action={<More to="/clash-royale/leaderboard">Leaderboard</More>} />
        {failed || (data && !data.top?.length) ? <Fail /> : <Best data={data} />}
      </section>
    </div>
  );
}
