// /clash-royale/ = the Lobby, "the Throne Room" (Oct 31 2026, Adrian's pick). Guide = the Golden Knight (cr.css).
// Order (Nov 13 2026, Adrian's lobby upgrade): 1. Hero: kicker date + battle count in the copy, "Steal the crown" (a random
// deck of the 12 most played, dealt as a hand; Steal another = the next). 2. Every page: game-nav.json (live = cards, soon =
// one line). 3. Crown decks: the 6 best win rates of the 30 most played (Nov 2 2026, Adrian). 4. Win conditions: a bar graph
// of the 8 most played (share of games, win rate under each bar). 5. The Card Wall: every card, brighter = more played
// (?wall= keeps the sort). Every Golden Knight line with a window gets the data's dates + how long ago ("Oct 29–30, 2 weeks ago").
// Data = cr-decks.json + cr-cards.json (scripts/cr-meta.mjs, daily). Real numbers only: a failed file says so.
// Dec 22 2026: the hero is "Spread" (Adrian's pick off the header canvas, mirrored): the title on the left, the five best
// crown decks on the right, one at a time, fanned like a hand. Under the hero: the two clocks we could verify, then Every page, Top 10, Crown decks, Win conditions, the slots
// (evos, heroes, tower troops) and the Card Wall. Styles: ./lobby.css.
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import gameNav from '~/data/game-nav.json';
import * as CR from './core';
import { CardImg, CopyKey, updated, verdict, when } from './parts';
import './lobby.css';

const POOL = 12; // Steal another deals from the 12 most played
const CROWN_POOL = 30; // Crown decks = the best win rates among this many most played (a big sample each, so no lucky streak tops it)
const ROWS = 3; // full rows on the wall before "Show all" (columns come from the CSS grid, so rows never end ragged)
const MIN = 100; // a win rate needs 100 games before it's ranked (fewer = greyed at the end)
const PEN = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>;
const GO = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>;
const SORTS: [string, string][] = [['usage', 'Most used'], ['wr', 'Best win rate'], ['elixir', 'Elixir']];
const NOTES: Record<string, string> = { usage: 'Share of decks that run it', wr: `Win rate, cards with ${MIN}+ games`, elixir: 'Cheapest first' };
const FAIL = <p className="crl-fail">This didn't load. Refresh the page to try again.</p>;

type Lobbied = CR.DeckRow & CR.DeckName & { avg: number; verdict: string; rank: number };
interface TopPlayer { rank: number; tag: string; name: string; elo?: number; clan?: string; deck?: CR.Deck | null; tower?: number }
interface Data { decks: CR.DecksFile; cards: CR.CardsFile; list: Lobbied[]; byGames: Lobbied[]; top: TopPlayer[] | null }

interface NavPage { name: string; link?: string; icon?: string; sub?: string; soon?: boolean }
const PAGES = ((gameNav as unknown as Record<string, { groups: Array<{ name: string; pages?: NavPage[] }> }>)['clash-royale']?.groups || [])
  .flatMap(g => (g.pages || []).map(p => ({ ...p, group: g.name })));
const isLive = (p: NavPage) => !!p.link && !p.soon;

const vars = (v: Record<string, string | number>) => v as CSSProperties;
const pct = (n: number) => n.toFixed(1) + '%';
const crowns = (data: Data, n = 6) => [...data.byGames.slice(0, CROWN_POOL)].sort((a, b) => b.winRate - a.winRate).slice(0, n);
const art = (p: string) => CR.u('/images/clash-royale/' + p);

export function Lobby() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let on = true;
    Promise.all([CR.json<CR.DecksFile>('/cr-decks.json'), CR.cards(), CR.json<{ players?: TopPlayer[] }>('/cr-top.json').catch(() => null)])
      .then(([decks, cards, top]) => {
        if (!on) return;
        const { byId } = cards;
        const list = decks.decks.map(d0 => {
          const cards8 = CR.order(d0.cards, byId);
          return { ...d0, cards: cards8, ...CR.name(cards8, byId), avg: CR.avgElixir(cards8, byId), verdict: verdict(d0.winRate, d0.games).verdict, rank: 0 };
        });
        const byGames = [...list].sort((a, b) => b.games - a.games);
        byGames.forEach((d, i) => (d.rank = i + 1));
        const players = top?.players ? top.players.filter(p => p && p.tag).sort((a, b) => a.rank - b.rank) : null;
        setData({ decks, cards, list, byGames, top: players });
      })
      .catch(e => { console.error(e); if (on) setFailed(true); });
    return () => { on = false; };
  }, []);
  const deckWhen = data?.decks.from && data.decks.to ? when(data.decks.from, data.decks.to) : '';
  const cardsWhen = data?.cards.from && data.cards.to ? when(data.cards.from, data.cards.to) : '';
  const soon = PAGES.filter(p => !isLive(p));

  return (
    <>
      <Hero data={data} failed={failed} />
      <Clocks />
      {/* EVERY PAGE (moved under the hero, Nov 13 2026): live pages as cards, the "soon" ones as one quiet line.
          From game-nav.json, so a page that ships moves from the line to the cards by itself. */}
      <section className="ct-sec crp-sec" aria-labelledby="crpT">
        <header className="ct-head">
          <h2 className="ct-title" id="crpT">Every page</h2>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={art('knight/face-mew.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>Oh hi! Pick a page and dash in. More are on the way while I fix my hair.</p>
          </div>
        </header>
        <div className="crp" id="crpPages">
          <div className="crp-live">
            {PAGES.filter(isLive).map(p => (
              <a key={p.name} className="crp-card" href={CR.u(p.link!)}>
                <span className="crp-ico" aria-hidden="true">{p.icon && <img src={CR.u(p.icon)} alt="" width="96" height="96" loading="lazy" decoding="async" />}</span>
                <span className="crp-txt"><small>{p.group}</small><b>{p.name}</b><span>{p.sub || ''}</span></span>
                <span className="crp-go" aria-hidden="true">{GO}</span>
              </a>
            ))}
          </div>
          {soon.length > 0 && (
            <p className="crp-soon">
              <span className="crp-soon-k">Coming soon</span>
              {soon.map(p => <span key={p.name} className="crp-soon-i" title={p.sub || ''}>{p.icon && <img src={CR.u(p.icon)} alt="" width="40" height="40" loading="lazy" decoding="async" />}{p.name}</span>)}
            </p>
          )}
        </div>
      </section>
      {/* TOP 10 (Dec 21 2026): the ten best right now with the deck each last played (cr-top.json); a row = their drawer on the Leaderboard */}
      <section className="ct-sec crt-sec" aria-labelledby="crtT">
        <header className="ct-head crl-head">
          <div>
            <h2 className="ct-title" id="crtT">Top 10 right now</h2>
            <div className="cv-say">
              <img className="cv-face cr-knight" src={art('knight/face-shock.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p><b>Goldie</b>The ten best players in the world and the deck each one last played. Tap a name for their page, or copy the deck.</p>
            </div>
          </div>
          {' '}
          <a className="cr-key crl-all" href={CR.u('/clash-royale/leaderboard')}>Leaderboard{GO}</a>
        </header>
        {failed ? FAIL : data && <Top10 data={data} />}
      </section>
      {/* CROWN DECKS: the 6 best win rates among the 30 most played (phones: 3). Nov 2 2026, Adrian */}
      <section className="ct-sec" aria-labelledby="crlDecksT">
        <header className="ct-head crl-head">
          <div>
            <h2 className="ct-title" id="crlDecksT">Crown decks</h2>
            <div className="cv-say">
              <img className="cv-face cr-knight" src={art('knight/face.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p><b>Goldie</b>The six best win rates among the 30 decks the top 1,000 players use most<span className="cr-when" data-when="">{deckWhen}</span>. Copy one and climb.</p>
            </div>
          </div>
          {' '}
          <a className="cr-key crl-all" href={CR.u('/clash-royale/decks')}>All decks{GO}</a>
        </header>
        <div className="crl-decks" id="crlDecks">{failed ? FAIL : data && <CrownDecks data={data} />}</div>
      </section>
      {/* WIN CONDITIONS (Nov 13 2026; a bar graph since the same day, Adrian: "more technical"): the 8 most played win
          conditions across the listed decks, tallest = most played, win rate under each bar. A deck without one ("X Control")
          isn't counted. Tap a bar = every deck with it. */}
      <section className="ct-sec" aria-labelledby="crxT">
        <header className="ct-head">
          <h2 className="ct-title" id="crxT">Win conditions</h2>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={art('knight/face-laugh.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>What the top 1,000 players took towers with<span className="cr-when" data-when="">{deckWhen}</span>. The taller the bar, the more games it was in. Tap one for its decks.</p>
          </div>
        </header>
        <div className="crx" id="crxChart">{failed ? FAIL : data && <WinCons data={data} />}</div>
      </section>
      {/* THE SLOTS (Dec 21 2026): which evolution, hero and tower troop the top 1,000 put in, from cr-cards.json */}
      <section className="ct-sec" aria-labelledby="crsT">
        <header className="ct-head">
          <h2 className="ct-title" id="crsT">Evos, heroes and towers</h2>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={art('knight/face.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>The special slots: which evolutions, heroes and tower troops the top 1,000 picked<span className="cr-when" data-when="cards">{cardsWhen}</span>. I'd pick me, but I'm not on the list.</p>
          </div>
        </header>
        {failed ? FAIL : data && <Slots cards={data.cards} />}
      </section>
      {/* THE CARD WALL: every card, brighter = more played by the top 1,000; tap = every deck with it */}
      <section className="ct-sec ct-sec--last" aria-labelledby="crwT">
        <header className="ct-head">
          <h2 className="ct-title" id="crwT">The Card Wall</h2>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={art('knight/face.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>Every card in the game, brighter the more the top 1,000 players used it<span className="cr-when" data-when="cards">{cardsWhen}</span>. Tap one to see every deck with it. I'm the shiny one.</p>
          </div>
        </header>
        <Wall cards={data?.cards} failed={failed} />
      </section>
    </>
  );
}

// a hand: 8 card pictures, each a link to "every deck with it" (cost drops only where the cards are big enough).
function Hand({ deck, byId, cost = true }: { deck: CR.Deck; byId: Map<number, CR.Card>; cost?: boolean }) {
  return (
    <>
      {deck.map(([id, e], i) => {
        const n = (e === 1 ? 'Evo ' : e === 2 ? 'Hero ' : '') + (byId.get(id)?.name || id);
        return (
          <li key={id + '-' + i} style={vars({ '--i': i })}>
            <a className="crd-card" href={CR.u('/clash-royale/decks?with=' + id)} title={n + ': every deck with it'}>
              <CardImg id={id} evo={e} alt={n} w={150} h={200} />
              {cost && <span className="crd-cost">{byId.get(id)?.elixir ?? '?'}</span>}
            </a>
          </li>
        );
      })}
    </>
  );
}
const variants = (deck: CR.Deck, byId: Map<number, CR.Card>) => CR.specials(deck, byId).join(' · ') || 'No evolutions';
// win conditions: every listed deck's games go to its win condition (decks without one only count in the total)
function winCons(data: Data) {
  const total = data.list.reduce((s, d) => s + d.games, 0) || 1;
  const wcs = new Map<number, { id: number; games: number; wins: number; decks: number }>();
  for (const d of data.list) {
    if (!d.hasWin || d.wincon == null) continue;
    const w = wcs.get(d.wincon) || { id: d.wincon, games: 0, wins: 0, decks: 0 };
    w.games += d.games;
    w.wins += d.wins ?? (d.winRate * d.games) / 100;
    w.decks++;
    wcs.set(d.wincon, w);
  }
  return { total, top: [...wcs.values()].sort((a, b) => b.games - a.games).slice(0, 8) };
}

// ---- the hero (Dec 22 2026, "Spread"): the title on the left; on the right the five best win rates of the 30 most played
// (the Crown decks' first five), one at a time, its eight cards fanned like a hand. Shorter than the canvas board (Adrian). ----
const BACK = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6" /></svg>;
function Hero({ data, failed }: { data: Data | null; failed: boolean }) {
  const decks = useMemo(() => (data ? crowns(data, 5) : []), [data]);
  const [at, setAt] = useState(0);
  const n = decks.length;
  const d = decks[at];
  const byId = data?.cards.byId;
  const step = (by: number) => setAt(i => (i + by + n) % n);
  return (
    <section className="crv" aria-labelledby="crhTitle">
      <div className="crv-bg" aria-hidden="true"><img src={art('banner-battle.webp')} alt="" width="1800" height="1013" fetchPriority="high" decoding="async" /></div>
      <div className="crv-in">
        <header className="crv-head">
          <p className="crv-eye"><span>Ranked top 1,000</span><span>{data ? updated(data.decks.updated) : 'Updated daily'}</span></p>
          <h1 className="crv-title" id="crhTitle">Clash<br /><em>Royale</em></h1>
          <p className="crv-desc">Decks the top 1,000 win with, the #1 player in the world, and a deck builder that copies straight into the game.</p>
          <div className="crv-keys">
            <a className="cr-key" href={CR.u('/clash-royale/decks')}>All decks</a>
            <a className="cr-key" href={CR.u('/clash-royale/deck-builder')}>Deck builder</a>
          </div>
        </header>
        <div className="crv-deck" aria-live="polite">
          <ol className="crv-fan" aria-label="Cards" key={d ? CR.key(d.cards) : 'none'}>{d && byId && <Hand deck={d.cards} byId={byId} cost={false} />}</ol>
          <small>Deck {n ? at + 1 : 1} of {n || 5} · wins most</small>
          <h2>{d ? d.name : failed ? "The decks didn't load" : ' '}</h2>
          <p>{d ? <><b>{pct(d.winRate)}</b> win · {CR.num(d.games)} games</> : failed ? 'Refresh the page to try again.' : ' '}</p>
          <div className="crv-act">
            {d ? <CopyKey className="cr-key cr-key--red crv-copy" copyKey={'hero-' + at} deck={d.cards} tower={d.tower} title={null}>Copy deck</CopyKey> : <a className="cr-key cr-key--red crv-copy" href={CR.u('/clash-royale/decks')}>Copy deck</a>}
            <div className="crv-nav">
              <button type="button" aria-label="Previous deck" disabled={n < 2} onClick={() => step(-1)}>{BACK}</button>
              <button type="button" aria-label="Next deck" disabled={n < 2} onClick={() => step(1)}>{GO}</button>
            </div>
            <a className="art-all crv-all" href={CR.u('/clash-royale/decks')}>View all{GO}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---- the clocks we could verify (Dec 21 2026): the season ends on the first Monday of each month (Supercell gives no hour,
// so it's counted in days), and war decks refresh at 10:00 UTC every day (Supercell, Clan Wars 2 notes). Drawn after
// hydration: the time is the visitor's. ----
function Clocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const day = now && new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const firstMonday = (y: number, m: number) => { const d = new Date(y, m, 1); d.setDate(1 + ((8 - d.getDay()) % 7)); return d; };
  let end = day && firstMonday(day.getFullYear(), day.getMonth());
  if (day && end && end <= day) end = firstMonday(day.getFullYear(), day.getMonth() + 1);
  const days = day && end ? Math.round((+end - +day) / 864e5) : null;
  const isNew = day && +firstMonday(day.getFullYear(), day.getMonth()) === +day;
  const war = now && new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + (now.getUTCHours() >= 10 ? 1 : 0), 10));
  const left = now && war ? Math.max(0, Math.floor((+war - +now) / 1000)) : null;
  const hms = (s: number) => [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map(n => String(n).padStart(2, '0')).join(':');
  return (
    <section className="crk" aria-label="Clocks">
      <div className="crk-c">
        <img src={art('lobby/crown-blue.webp')} alt="" width="400" height="300" loading="lazy" decoding="async" />
        <p><small>{isNew ? 'New season' : 'Season ends'}</small><b>{isNew ? 'Today' : days != null ? `${days} day${days === 1 ? '' : 's'}` : '–'}</b><span>{end ? end.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }) : 'First Monday of the month'}</span></p>
      </div>
      <div className="crk-c">
        <img src={art('nav/river-race.webp')} alt="" width="96" height="96" loading="lazy" decoding="async" />
        <p><small>War decks refresh</small><b className="crk-t">{left != null ? hms(left) : '–'}</b><span>Every day at 10:00 UTC{war ? ` (${war.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })} your time)` : ''}</span></p>
      </div>
    </section>
  );
}

// ---- Top 10: the ten best, each with the deck they last played; a row opens their drawer on the Leaderboard ----
function Top10({ data }: { data: Data }) {
  const { byId } = data.cards;
  const list = (data.top || []).slice(0, 10);
  if (!list.length) return <p className="crl-fail">The leaderboard didn't load. Refresh the page to try again.</p>;
  return (
    <ol className="crt">
      {list.map(p => {
        const deck = p.deck ? CR.order(p.deck, byId) : null;
        return (
          <li key={p.tag} className={'crt-row' + (p.rank <= 3 ? ' is-podium' : '')}>
            <a className="crt-who" href={CR.u('/clash-royale/leaderboard?player=' + p.tag.replace('#', ''))}>
              <span className="crt-rank">{p.rank}</span>
              <span className="crt-name"><b>{p.name}</b><small>{p.clan || 'No clan'}</small></span>
              <span className="crt-elo">{p.elo != null ? CR.num(p.elo) : ''}</span>
            </a>
            {deck ? (
              <div className="crt-deck">
                <span className="crt-hand" aria-label={CR.name(deck, byId).name}>{deck.map(([id, e], i) => <CardImg key={i} id={id} evo={e} w={150} h={200} alt={byId.get(id)?.name || ''} />)}</span>
                <CopyKey className="cr-key crt-copy" copyKey={'t-' + p.tag} deck={deck} tower={p.tower} title={'Copy ' + p.name + "'s deck"}>Copy</CopyKey>
              </div>
            ) : <p className="crt-none">No ranked deck in their last 30 battles.</p>}
          </li>
        );
      })}
    </ol>
  );
}

// ---- The slots: evolutions and heroes by share of decks, tower troops by pick rate with their win rate ----
function Slots({ cards }: { cards: CR.CardsFile }) {
  const games = cards.games || cards.cards.reduce((s, c) => s + (c.games || 0), 0) || 1;
  const evo = cards.cards.filter(c => c.evoGames).sort((a, b) => b.evoGames! - a.evoGames!).slice(0, 5);
  const hero = cards.cards.filter(c => c.heroGames).sort((a, b) => b.heroGames! - a.heroGames!).slice(0, 5);
  const towers = [...cards.towers].sort((a, b) => (b.usage || 0) - (a.usage || 0));
  const col = (title: string, list: CR.Card[], e: 1 | 2, n: (c: CR.Card) => number) => {
    const top = n(list[0]) || 1;
    return (
      <div className={'crs-col crs-col--' + (e === 1 ? 'evo' : 'hero')}>
        <h3>{title}</h3>
        <ol>
          {list.map(c => (
            <li key={c.id}>
              <a href={CR.u('/clash-royale/decks?with=' + c.id)} title={`${e === 1 ? 'Evo' : 'Hero'} ${c.name}: every deck with ${c.name}`}>
                <CardImg id={c.id} evo={e} w={150} h={200} />
                <span className="crs-bar"><b>{c.name}</b><i style={vars({ '--w': n(c) / top })} /></span>
                <span className="crs-v">{pct((n(c) / games) * 100)}<small>of decks</small></span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    );
  };
  return (
    <div className="crs">
      {col('Evolutions', evo, 1, c => c.evoGames!)}
      {col('Heroes', hero, 2, c => c.heroGames!)}
      <div className="crs-col crs-col--tower">
        <h3>Tower troops</h3>
        <ol>
          {towers.map(t => (
            <li key={t.id}>
              <span className="crs-tw">
                <CardImg id={t.id} w={150} h={200} />
                <span className="crs-bar"><b>{t.name}</b><i style={vars({ '--w': (t.usage || 0) / (towers[0].usage || 1) })} /></span>
                <span className="crs-v">{pct(t.usage || 0)}<small className={(t.winRate || 0) >= 50 ? 'is-up' : undefined}>{t.games ? pct(t.winRate || 0) + ' win' : 'no games'}</small></span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

// ---- 3. Crown decks: the most played decks, best win rate first ----
function CrownDecks({ data }: { data: Data }) {
  const { byId } = data.cards;
  // Nov 13 2026 cleanup: no art behind the name, no crown icons; win rate up beside the name, games + elixir as one
  // quiet line, the pen beside Copy deck. The verdict stays on the top edge.
  return (
    <>
      {data.byGames.slice(0, CROWN_POOL).sort((a, b) => b.winRate - a.winRate).slice(0, 6).map((d, i) => (
        <article key={CR.key(d.cards)} className="crl-deck" data-v={d.verdict}>
          <header className="crl-deck-head">
            <span className="crl-rank" title={'Most played #' + d.rank}>{i + 1}</span>
            <div className="crl-id"><h3>{d.name}</h3><p>{variants(d.cards, byId)}</p></div>
            <span className="crl-wr" title={'Win rate over ' + CR.num(d.games) + ' games'}><b>{d.winRate.toFixed(1)}%</b><small>win rate</small></span>
          </header>
          <ol className="crl-hand" aria-label="Cards"><Hand deck={d.cards} byId={byId} /></ol>
          <footer className="crl-foot">
            <span className="crl-meta">{CR.num(d.games)} games<i aria-hidden="true" />{d.avg.toFixed(1)} elixir</span>
            <a className="cr-key crl-pen" href={CR.builderLink(d.cards, d.tower)} aria-label={'Edit ' + d.name + ' in the Deck Builder'} title="Edit in the Deck Builder">{PEN}</a>
            <CopyKey className="cr-key crl-copy" copyKey={CR.key(d.cards)} deck={d.cards} tower={d.tower}>Copy deck</CopyKey>
          </footer>
        </article>
      ))}
    </>
  );
}

// ---- 4. Win conditions, a bar graph: every listed deck's games go to its win condition (decks without one only count
// in the total). Most played first, so the tallest bar (the peak, brightest) is on the left; y axis = % of games. ----
function WinCons({ data }: { data: Data }) {
  const { byId } = data.cards;
  const { total, top } = winCons(data);
  if (!top.length) return <p className="crl-fail">No win condition has enough games yet. Check back tomorrow.</p>;
  const share = (w: { games: number }) => (w.games / total) * 100;
  const peak = share(top[0]);
  const step = peak <= 8 ? 2 : peak <= 20 ? 5 : 10; // gridline every 2 / 5 / 10 %
  const ceil = Math.max(step, Math.ceil(peak / step) * step);
  const ticks = Array.from({ length: ceil / step + 1 }, (_, k) => k * step);
  const y = (v: number) => ((v / ceil) * 100).toFixed(2) + '%';
  return (
    <>
      <div className="crx-y" aria-hidden="true"><span className="crx-unit">% of games</span>{ticks.map(v => <span key={v} style={{ bottom: y(v) }}>{v}%</span>)}</div>
      <div className="crx-area">
        <div className="crx-grid" aria-hidden="true">{ticks.map(v => <i key={v} style={{ bottom: y(v) }} />)}</div>
        <ol className="crx-bars" style={vars({ '--n': top.length })}>
          {top.map((w, i) => {
            const n = byId.get(w.id)?.name || String(w.id);
            const wr = (w.wins / w.games) * 100;
            return (
              <li key={w.id}>
                <a className={'crx-col' + (i === 0 ? ' is-peak' : '')} href={CR.u('/clash-royale/decks?with=' + w.id)} title={`${n}: ${CR.num(w.games)} games over ${w.decks} deck${w.decks > 1 ? 's' : ''}`} aria-label={`${n}: ${share(w).toFixed(1)}% of games, ${wr.toFixed(1)}% win rate`}>
                  <span className="crx-track"><span className="crx-bar" style={{ height: y(share(w)) }}><b>{share(w).toFixed(1)}%</b></span></span>
                  <span className="crx-lab"><CardImg id={w.id} w={150} h={200} /><span className="crx-name">{n}</span><span className={'crx-wr' + (wr >= 50 ? ' is-up' : '')}>{wr.toFixed(1)}%<small>win rate</small></span></span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}

// ---- 5. The Card Wall ----
function Wall({ cards, failed }: { cards?: CR.CardsFile; failed: boolean }) {
  const grid = useRef<HTMLOListElement>(null);
  const [sort, setSort] = useState('usage');
  const [all, setAll] = useState(false);
  const [cols, setCols] = useState(0);
  // "Show fewer" takes you back up to the wall's title once the list is short again
  const up = useRef(false);
  useEffect(() => { if (up.current) document.getElementById('crwT')?.scrollIntoView({ block: 'start' }); up.current = false; }, [all]);
  // the sort lives in the address (?wall=)
  useEffect(() => {
    const w = new URLSearchParams(location.search).get('wall');
    if (SORTS.some(([k]) => k === w)) setSort(w!);
  }, []);
  // columns come from the CSS grid; a width change can change them (phones fire resize on scroll, so compare the width)
  useLayoutEffect(() => {
    const measure = () => grid.current && setCols(getComputedStyle(grid.current).gridTemplateColumns.split(' ').length || 8);
    measure();
    let w = innerWidth;
    const on = () => innerWidth !== w && ((w = innerWidth), measure());
    addEventListener('resize', on);
    return () => removeEventListener('resize', on);
  }, [!!cards]); // eslint-disable-line react-hooks/exhaustive-deps

  const list = useMemo(() => (cards ? cards.cards.filter(c => c.elixir != null || c.games) : []), [cards]);
  const maxUse = Math.max(...list.map(c => c.usage || 0)) || 1;
  const ranked = (c: CR.Card) => (sort === 'wr' ? (c.games || 0) >= MIN : (c.games || 0) > 0);
  const sorted = [...list].sort(
    (a, b) =>
      +ranked(b) - +ranked(a) ||
      (sort === 'wr' ? (b.winRate || 0) - (a.winRate || 0) : sort === 'elixir' ? (a.elixir ?? 99) - (b.elixir ?? 99) || (b.usage || 0) - (a.usage || 0) : (b.usage || 0) - (a.usage || 0)),
  );
  const cap = (cols || 8) * ROWS;
  const shown = all ? sorted : sorted.slice(0, cap);
  const pick = (k: string) => {
    setSort(k);
    const url = new URL(location.href);
    if (k === 'usage') url.searchParams.delete('wall'); else url.searchParams.set('wall', k);
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
  };

  return (
    <div className="crw">
      <div className="crw-bar">
        <div className="crd-styles crw-sort" id="crwSort" role="group" aria-label="Sort cards">
          {cards && SORTS.map(([k, t]) => <button key={k} type="button" className="crd-st" data-sort={k} aria-pressed={k === sort} onClick={() => pick(k)}>{t}</button>)}
        </div>
        {' '}
        <span className="crw-note" id="crwNote">{cards ? NOTES[sort] : ''}</span>
      </div>
      <ol className="crw-grid" id="crwGrid" ref={grid}>
        {failed ? FAIL : cards && shown.map(c => {
          const val = !c.games ? 'Unplayed' : sort === 'wr' ? (c.games >= MIN ? c.winRate!.toFixed(1) + '%' : 'Few games') : c.usage!.toFixed(1) + '%';
          const tip = `${c.name}: ${c.games ? `in ${c.usage!.toFixed(1)}% of decks, ${c.winRate!.toFixed(1)}% win rate over ${CR.num(c.games)} games` : 'no games in the top 1,000 yet'}`;
          return (
            <li key={c.id}>
              <a className={'crw-c' + (ranked(c) ? '' : ' is-cold')} href={CR.u('/clash-royale/decks?with=' + c.id)} title={tip} style={vars({ '--u': Math.sqrt((c.usage || 0) / maxUse).toFixed(3) })}>
                <CardImg id={c.id} alt={c.name} w={150} h={200} />
                <span className="crd-cost">{c.elixir ?? '?'}</span>
                <span className="crw-v">{val}</span>
              </a>
            </li>
          );
        })}
      </ol>
      {' '}
      <button type="button" className="cr-key crw-more" id="crwMore" hidden={!cards || list.length <= cap} onClick={() => { up.current = all; setAll(!all); }}>
        {cards ? (all ? 'Show fewer cards' : `Show all ${list.length} cards`) : ''}
      </button>
    </div>
  );
}
