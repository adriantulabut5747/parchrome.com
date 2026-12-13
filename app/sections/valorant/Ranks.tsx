// /valorant/ranks: the ladder (one tab per rank, ?r=<rank>), who can queue
// together, and the top of the ladder live from each region's leaderboard.
// Ported from valorant-ranks.js (Oct 30 2026).

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useHydrated } from '~/shell/useHydrated';
import { u } from './format';
import { JettSays } from './Section';

const BOARD = 'https://parchrome-valorant.adriantulabut5747.workers.dev/api/valorant?type=leaderboard&region=';

// tier ids = valorant-api /competitivetiers (Episode5 table): 3 = Iron 1 ... 24-26 = Immortal, 27 = Radiant
const RANKS = ([
  ['iron', 'Iron', 3, '#a7aaa7'],
  ['bronze', 'Bronze', 6, '#c19a6b'],
  ['silver', 'Silver', 9, '#cfd5d5'],
  ['gold', 'Gold', 12, '#eccf56'],
  ['platinum', 'Platinum', 15, '#5fc0cf'],
  ['diamond', 'Diamond', 18, '#c69ad6'],
  ['ascendant', 'Ascendant', 21, '#6ae2af'],
  ['immortal', 'Immortal', 24, '#e2577f'],
  ['radiant', 'Radiant', 27, '#ffffaa'],
] as const).map(([key, name, first, color]) => ({ key, name, color, tiers: key === 'radiant' ? [27] : [first, first + 1, first + 2] }));
type Rank = (typeof RANKS)[number];

const rankOf = (t: number) => RANKS.find(r => r.tiers.includes(t))!;
const tierName = (t: number) => (t === 27 ? 'Radiant' : rankOf(t).name + ' ' + (rankOf(t).tiers.indexOf(t) + 1));
const icon = (t: number) => u('/images/valorant/ranks/' + t + '.webp');

// Riot's Competitive FAQ (May 2026), duos and trios: lowest Iron/Bronze -> up to Silver 3, Silver -> Gold 3,
// Gold -> Platinum 3, Platinum and up -> exactly one rank (3 tiers) higher, "Platinum 2 up to Diamond 2".
export function partyOK(a: number, b: number) {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  if (lo <= 8) return hi <= 11;
  if (lo <= 11) return hi <= 14;
  if (lo <= 14) return hi <= 17;
  return hi - lo <= 3;
}
const ALL = Array.from({ length: 25 }, (_, i) => i + 3);
const partners = (t: number) => ALL.filter(x => partyOK(t, x));

// Riot's "Rank Rating (RR) for Immortal and Radiant Ranks" (Mar 2026): the least RR each tier needs
const FLOOR: Record<string, Record<number, number>> = {
  na: { 25: 90, 26: 200, 27: 450 },
  eu: { 25: 100, 26: 200, 27: 500 },
  ap: { 25: 80, 26: 200, 27: 400 },
  kr: { 25: 90, 26: 150, 27: 200 },
  latam: { 25: 90, 26: 150, 27: 200 },
  br: { 25: 100, 26: 230, 27: 340 },
};
const REGION: Record<string, string> = { na: 'NA', eu: 'EU', ap: 'AP', kr: 'KR', latam: 'LATAM', br: 'BR' };
const num = (n: number) => (Number.isFinite(n) ? n.toLocaleString('en-US') : '–');

// ---------- live leaderboard ----------
interface Board { total: number; tiers: Record<number, { rr: number; count: number }>; updated?: string; players: Array<Record<string, string | number>> }

// thresholds[].start_index = the board place where that tier starts (Radiant first), so the gap to the
// next one is the tier's size and the last one runs to the end of the board (total).
function parseBoard(j: { total?: unknown; thresholds?: unknown; updated_at?: string; players?: unknown }): Board {
  const total = Number(j.total);
  const th = (Array.isArray(j.thresholds) ? j.thresholds : [])
    .map((t: { tier?: { id?: unknown }; start_index?: unknown; threshold?: unknown }) => ({ id: Number(t.tier && t.tier.id), start: Number(t.start_index), rr: Number(t.threshold) }))
    .filter(t => Number.isFinite(t.id) && Number.isFinite(t.start))
    .sort((a, b) => a.start - b.start);
  const base = th.length ? th[0].start : 1; // 0- or 1-based, either works
  const tiers: Board['tiers'] = {};
  th.forEach((t, i) => {
    const next = th[i + 1];
    const count = next ? next.start - t.start : Number.isFinite(total) ? total - (t.start - base) : NaN;
    if (t.id >= 24) tiers[t.id] = { rr: t.rr, count: Math.max(0, count) };
  });
  return { total, tiers, updated: j.updated_at, players: Array.isArray(j.players) ? j.players : [] };
}

const boards: Record<string, Promise<Board | null>> = {};
function getBoard(region: string) {
  return (boards[region] ||= fetch(BOARD + region)
    .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
    .then(parseBoard)
    .catch(err => {
      console.warn('Leaderboard unavailable:', err);
      delete boards[region]; // try again on the next pick
      return null;
    }));
}

const cardPic = (c: unknown) => {
  const s = String(c || '');
  return /^[0-9a-f-]{36}$/i.test(s) ? 'https://media.valorant-api.com/playercards/' + s + '/smallart.png' : /^https:\/\//.test(s) ? s : '';
};

export function Ranks() {
  const hydrated = useHydrated();
  const [picked, setPicked] = useState<Rank | null>(null);
  const fromAddress = hydrated ? RANKS.find(r => r.key === new URLSearchParams(location.search).get('r')) : undefined;
  const rank = picked || fromAddress || RANKS[0];
  const [region, setRegion] = useState('na');
  const [live, setLive] = useState<Board | null>(null);
  const [radFact, setRadFact] = useState<{ region: string; rr: number } | null>(null);
  const [a, setA] = useState(13);
  const [b, setB] = useState(16);

  useEffect(() => {
    let on = true;
    setLive(null);
    getBoard(region).then(bd => {
      if (!on) return; // another region was picked meanwhile
      setLive(bd);
      const rad = bd && bd.tiers[27];
      if (rad && Number.isFinite(rad.rr)) setRadFact({ region, rr: rad.rr });
    });
    return () => { on = false; };
  }, [region]);

  // The tray starts with the address's rank in view.
  const tray = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const t = tray.current;
    const on = t?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (t && on) t.scrollLeft = on.offsetLeft - (t.clientWidth - on.offsetWidth) / 2;
  }, [hydrated]);

  const pick = (r: Rank) => {
    setPicked(r);
    const url = new URL(location.href);
    url.searchParams.set('r', r.key);
    history.replaceState(history.state, '', url);
  };

  const divLine = (t: number) => {
    if (t === 24) return 'Starts at 10 RR';
    if (t > 24) {
      const now = live && live.tiers[t];
      const rr = now && Number.isFinite(now.rr) ? now.rr : FLOOR[region][t];
      return 'From ' + num(rr) + ' RR in ' + REGION[region] + (t === 27 ? ', top 500 only' : '');
    }
    return '100 RR to move up';
  };
  const top = rank.tiers[0] >= 24;
  const lo = Math.min(a, b);
  const lim = partners(lo);
  const ok = partyOK(a, b);
  const updated = live && live.updated ? new Date(live.updated) : null;

  return (
    <>
      <header className="cb" aria-labelledby="cbTitle">
        <span className="cb-art" aria-hidden="true" />
        {' '}
        <span className="cb-ico" aria-hidden="true"><img id="cbIco" src={u('/icons/valorant-nav/ranks.webp')} alt="" width="128" height="128" decoding="async" /></span>
        {' '}
        <div className="cb-copy">
          <p className="cb-kicker">Valorant</p>
          <h1 className="cb-title" id="cbTitle">Ranks</h1>
          <p className="cb-text">Every rank from Iron to Radiant: how RR works, who can queue together and the live top of the ladder.</p>
          <div className="cb-strip">
            <span className="cb-fact"><small>Ranks</small><b>9</b><em>25 divisions</em></span>
            {' '}
            <span className="cb-fact"><small>Move up</small><b>100 RR</b><em>Per division</em></span>
            {' '}
            <span className="cb-fact" id="vrRadFact" hidden={!radFact}>
              <small>{radFact ? 'Radiant · ' + REGION[radFact.region] : 'Radiant'}</small>
              <b>{radFact ? num(radFact.rr) + ' RR' : ' '}</b>
              <em>{radFact ? 'Live cutoff' : ' '}</em>
            </span>
          </div>
        </div>
      </header>

      {/* Tiers and icons: valorant-api /competitivetiers (baked to /images/valorant/ranks/<tier>.webp); rules: Riot's
          support pages (Oct 2026); live numbers: the Worker's type=leaderboard (HenrikDev). */}
      <section className="ct-sec" aria-labelledby="vrRankTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="vrRankTitle">{rank.name}</h2>
          <JettSays>Pick a rank in the tray to see its divisions and who you can queue with. Radiant's at the top. Try to keep up!</JettSays>
        </header>
        <div className="cb-tabs cb-tabs--many vr-tray" id="vrTabs" role="tablist" aria-label="Ranks" ref={tray}>
          {RANKS.map(r => (
            <button key={r.key} type="button" role="tab" data-r={r.key} aria-selected={r === rank} onClick={() => pick(r)}>
              <img src={icon(r.tiers[r.tiers.length - 1])} alt="" width="24" height="24" decoding="async" />{r.name}
            </button>
          ))}
        </div>
        <div className="vr-panel" id="vrPanel" style={{ '--vr-c': rank.color } as React.CSSProperties}>
          <div className="vr-divs">
            {rank.tiers.map(t => {
              const p = partners(t);
              const now = live && live.tiers[t];
              return (
                <div key={t} className="vr-div">
                  <span className="vr-div-ico"><img src={icon(t)} alt="" width="96" height="96" decoding="async" /></span>
                  <b>{tierName(t)}</b><small>{divLine(t)}</small>
                  <span className="vr-div-q"><em>Duo / trio with</em>{tierName(p[0]) + ' – ' + tierName(p[p.length - 1])}</span>
                  {now && <small className="vr-div-n">{num(now.count) + ' players in ' + REGION[region]}</small>}
                </div>
              );
            })}
          </div>
          <p className="vr-sizes">
            {(top ? 'Solo, duo or 5-stack' : 'Solo, duo, trio or 5-stack') + '. ' +
              (top ? 'From Immortal up, only wins and losses change your RR.' : 'Two rank shields when you reach ' + rank.name + ' 1.')}
          </p>
        </div>
      </section>

      <section className="ct-sec" aria-labelledby="vrRRTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="vrRRTitle">How RR works</h2>
          <JettSays>Wins give you RR, losses take it away, and 100 RR moves you up a division. Win big for a bigger jump. Me? I just win.</JettSays>
        </header>
        <div className="vr-factors">
          <div className="vr-box"><b>Win or lose</b><p>The result sets the base amount. A loss never gives you RR, however well you played.</p></div>
          <div className="vr-box"><b>Round difference</b><p>A 13-2 win gives more RR than a 13-9 win.</p></div>
          <div className="vr-box"><b>Your play</b><p>Counts for less than the result, and only from Iron to Ascendant. From Immortal up, only wins and losses count.</p></div>
          <div className="vr-box"><b>Hidden MMR</b><p>If your hidden skill rating is above your rank, you gain more and lose less until your rank catches up. Below it, the opposite.</p></div>
        </div>
        <dl className="vr-rules">
          <div><dt>Moving up</dt><dd>Reach 100 RR to go up a division. You start the next one with at least 10 RR, and a big win can skip a division (Gold 1 to Gold 3).</dd></div>
          <div><dt>Dropping down</dt><dd>Hit 0 RR, then lose again. You land on at least 70 RR in the division below.</dd></div>
          <div><dt>Rank shields</dt><dd>Reaching division 1 of a rank gives you 2 shields. Each one blocks a drop into the rank below. They don't stop drops between divisions of the same rank, and dodges or remakes don't use one.</dd></div>
          <div><dt>Immortal and up</dt><dd>Immortal 1 starts at 10 RR. Immortal 2, Immortal 3 and Radiant go by RR cutoffs set for each region (below), and Radiant also needs a top 500 spot.</dd></div>
        </dl>
      </section>

      <section className="ct-sec" aria-labelledby="vrPartyTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="vrPartyTitle">Who can queue together</h2>
          <JettSays>Pick your rank and your friend's to see if you can duo or trio. Five-stacks can always go, but they lose some RR. Worth it for the memes.</JettSays>
        </header>
        <div className="vr-party">
          <div className="vr-box vr-check">
            <div className="vr-picks">
              <label className="vr-pick"><span>You</span><select id="vrA" value={a} onChange={e => setA(Number(e.target.value))}>{ALL.map(t => <option key={t} value={t}>{tierName(t)}</option>)}</select></label>
              {' '}
              <label className="vr-pick"><span>Your friend</span><select id="vrB" value={b} onChange={e => setB(Number(e.target.value))}>{ALL.map(t => <option key={t} value={t}>{tierName(t)}</option>)}</select></label>
            </div>
            <p className="vr-verdict" id="vrVerdict" aria-live="polite" data-ok={ok ? 'yes' : 'no'}>
              {ok ? (
                <><b>Yes</b>{Math.max(a, b) >= 24 ? "You can duo. Immortal 1 and up can't trio." : 'You can duo, or trio with a third player inside the same limits.'}</>
              ) : (
                <><b>No</b>{'With ' + tierName(lo) + ' as the lowest rank, the highest allowed is ' + tierName(lim[lim.length - 1]) + '. A 5-stack can still queue, for less RR.'}</>
              )}
            </p>
          </div>
          <div className="gs-table-wrap">
            <table className="gs-table vr-table">
              <caption className="gs-sr">Duo and trio rank limits</caption>
              <thead><tr><th scope="col">Lowest rank in the party</th><th scope="col">Highest rank allowed</th></tr></thead>
              <tbody>
                <tr><td>Iron or Bronze</td><td>Silver 3</td></tr>
                <tr><td>Silver</td><td>Gold 3</td></tr>
                <tr><td>Gold</td><td>Platinum 3</td></tr>
                <tr><td>Platinum and up</td><td>One rank higher, same division (Platinum 2 up to Diamond 2)</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <dl className="vr-rules">
          <div><dt>Party sizes</dt><dd>Solo, duo, trio or a 5-stack. Four-player parties can't queue. Immortal 1 and up can only go solo, duo or in a 5-stack.</dd></div>
          <div><dt>5-stacks</dt><dd>Any ranks can play together, but for less RR. Everyone Ascendant 3 or below: 25% less, and only if someone is outside the limits above. Anyone Immortal: 25% less. Anyone Radiant: 75% less, or 90% if someone in the party is below Radiant.</dd></div>
        </dl>
      </section>

      <section className="ct-sec" aria-labelledby="vrTopTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="vrTopTitle">Top of the ladder</h2>
          <JettSays>Live from each region's leaderboard: the RR you need for each Immortal division and Radiant, plus the top 10. Catch me there!</JettSays>
        </header>
        <div className="gs-seg vr-regions" id="vrRegions" role="group" aria-label="Region">
          {Object.entries(REGION).map(([k, label], i) => (
            <Fragment key={k}>{i > 0 && ' '}<button type="button" data-region={k} aria-pressed={region === k} onClick={() => setRegion(k)}>{label}</button></Fragment>
          ))}
        </div>
        <div className="vr-top">
          <div className="gs-table-wrap">
            <table className="gs-table vr-cuts">
              <caption className="gs-sr">RR cutoffs and player counts</caption>
              <thead><tr><th scope="col">Rank</th><th scope="col">Cutoff now</th><th scope="col">Players</th><th scope="col">Riot's floor</th></tr></thead>
              <tbody id="vrCuts">
                {[27, 26, 25, 24].map(t => {
                  const now = live && live.tiers[t];
                  const rr = now && Number.isFinite(now.rr) ? num(now.rr) + ' RR' : '–';
                  return (
                    <tr key={t}>
                      <td><span className="vr-cell"><img src={icon(t)} alt="" width="28" height="28" decoding="async" />{tierName(t)}</span></td>
                      <td>{t === 24 ? (live ? '0 RR' : '–') : rr}</td>
                      <td>{now ? num(now.count) : '–'}</td>
                      <td>{t === 24 ? 'Reach it' : FLOOR[region][t] + ' RR'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="gs-table-wrap">
            <table className="gs-table vr-board">
              <caption className="gs-sr">Top 10 players</caption>
              <thead><tr><th scope="col">#</th><th scope="col">Player</th><th scope="col">RR</th><th scope="col">Wins</th></tr></thead>
              <tbody id="vrBoard">
                {live && live.players.length ? live.players.map((p, i) => {
                  const pic = cardPic(p.card);
                  return (
                    <tr key={i}>
                      <td>{num(Number(p.rank))}</td>
                      <td><span className="vr-cell">
                        {pic && <img className="vr-card" src={pic} alt="" width="28" height="28" loading="lazy" decoding="async" />}
                        <span>{p.name ? <>{String(p.name)}<small>#{String(p.tag)}</small></> : 'Secret Agent'}</span>
                      </span></td>
                      <td>{num(Number(p.rr))}</td>
                      <td>{num(Number(p.wins))}</td>
                    </tr>
                  );
                }) : (
                  <tr><td colSpan={4} className="gs-empty">{live ? 'No players on this board yet.' : "The live board isn't answering right now. Riot's floors still apply."}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        <p className="vr-note" id="vrTopNote">
          {live
            ? num(live.total) + ' players on the ' + REGION[region] + ' leaderboard (Immortal 1 and up)' +
              (updated && !isNaN(+updated) ? ', updated ' + updated.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }) : '') +
              ". Riot doesn't publish how many players are in the ranks below."
            : "Riot doesn't publish how many players are in each rank below Immortal."}
        </p>
        {' '}
        <a className="vr-more" href={u('/valorant/leaderboard')}>Full leaderboard</a>
      </section>

      <section className="ct-sec ct-sec--last" aria-labelledby="vrPlaceTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="vrPlaceTitle">Placements and resets</h2>
          <JettSays>You need account level 20 to play ranked, then a few placement matches set your rank. Don't dodge them, I'm watching.</JettSays>
        </header>
        <ol className="ct-steps">
          <li>Competitive unlocks at account level 20.</li>
          <li>At the start of a season and at mid-season, everyone plays 5 placement matches. You start on 50 RR in the rank you land.</li>
          <li>Nobody places straight into Immortal: the highest first rank is Ascendant.</li>
          <li>At every other act, 1 placement match updates your rank, and a bad one can drop it. Immortal and Radiant players lose 90% of their RR there, and Radiants go back to Immortal.</li>
          <li>Ranks never decay, but Immortal and Radiant players must play at least once every 7 days to stay on the leaderboard.</li>
          <li>Lost RR to a cheater? Riot refunds some of it, up to a limit each act.</li>
        </ol>
      </section>
    </>
  );
}
