// Fill both teams as the draft goes and get the best free heroes for a lane, with the reason for each.
import { useEffect, useState } from 'react';
import { H, LANES, win, type Lane } from './data';
import { clashes, DRAFT_RANK, suggest, taken, type Draft, type Reason } from './pairs';
import { Arrow, calm, Face, LaneIco, splash, toolLink } from './parts';
import { HeroGrid, plus, Sheet, Top } from './tools';
import { useLook } from './useLook';

type Seat = { side: 'ally' | 'enemy'; k: number };
type At = Seat | { side: 'ban' };
const EMPTY: Draft = { ally: [null, null, null, null, null], enemy: [null, null, null, null, null], ban: [] }, KEY = 'ml-draft', BANS = 10;
const why = (x: Reason) => (x.foe ? `${plus(x.v)} against ${H[x.h].n}` : `${plus(x.v)} next to ${H[x.h].n}`);
/** What your team still needs, in Dori's words. */
const advice = (d: Draft) => {
  const mine = d.ally.filter(i => i !== null), has = (r: string) => mine.some(i => H[i].r.includes(r));
  if (!mine.length && !d.enemy.some(i => i !== null)) return 'Tap a place, then a hero. I will write down who fits best. V-\u2060very neatly.';
  if (mine.length > 2 && !has('Tank')) return 'You have no tank yet. Somebody has to stand in front. N-\u2060not me.';
  if (mine.length > 2 && !has('Mage')) return 'You have no mage yet. The other team can all buy the same defense.';
  if (mine.length > 2 && !has('Marksman')) return 'You have no marksman yet. Towers will take you a long time.';
  return mine.length === 5 ? 'That is a real team. M-\u2060may I watch?' : 'Good so far. Fill in every enemy you see, it changes my list.';
};

export function DraftHelper() {
  const [d, setD] = useState(EMPTY), [at, setAt] = useState<At>({ side: 'ally', k: 0 }), [slot, setSlot] = useState(0), [open, setOpen] = useState(false);
  // a look at a build page and back must not empty the draft
  useEffect(() => { try { const s = JSON.parse(sessionStorage.getItem(KEY) ?? ''); if (s.ally.length === 5 && s.enemy.length === 5 && [...s.ally, ...s.enemy, ...s.ban].every((i: number | null) => i === null || H[i])) setD(s); } catch { /* nothing saved */ } }, []);
  const look = useLook();
  const save = (n: Draft) => { setD(n); sessionStorage.setItem(KEY, JSON.stringify(n)); };
  const go = (a: At) => { setAt(a); if (a.side === 'ally') setSlot(a.k); };
  const put = (i: number, to = at) => {
    setOpen(false);
    if (to.side === 'ban') return save({ ...d, ban: [...d.ban, i].slice(0, BANS) });
    const row = d[to.side].map((x, k) => (k === to.k ? i : x)), next = row.indexOf(null);
    save({ ...d, [to.side]: row });
    if (next >= 0) go({ side: to.side, k: next });
  };
  /** Where the hero grid isn't on the page it opens in a sheet; on the phone layout that has it, the page moves to it. */
  const choose = () => {
    const grid = document.querySelector<HTMLElement>('.dr-grid');
    if (!grid?.offsetParent) setOpen(true);
    else if (look === 'b' && matchMedia('(max-width: 760px)').matches) document.querySelector('.dr-mid')!.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' });
  };
  const drop = ({ side, k }: Seat) => { save({ ...d, [side]: d[side].map((x, j) => (j === k ? null : x)) }); go({ side, k }); };
  const held = at.side === 'ban' ? null : d[at.side][at.k];
  const lane = LANES[slot], best = suggest(d, lane.k as Lane, slot, 3), hot = clashes(d), used = taken(d), any = used.size > 0;
  const where = at.side === 'ban' ? 'Choose a hero to ban' : at.side === 'enemy' ? `Choose enemy ${at.k + 1}` : `Choose your ${lane.name} hero`;
  const Slot = (side: 'ally' | 'enemy', k: number) => {
    const i = d[side][k], on = at.side === side && at.k === k, l = LANES[k], name = side === 'ally' ? l.name : `Enemy ${k + 1}`;
    return (
      <li key={side + k} className={'dr-slot' + (on ? ' is-on' : '')}>
        <button type="button" aria-pressed={on} aria-label={i === null ? `${name}, empty` : `${name}, ${H[i].n}`} onClick={() => { go({ side, k }); choose(); }}>
          {i === null ? <span className="dr-plus">{side === 'ally' ? <LaneIco n={l.k} /> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>}</span> : <img key={i} src={splash(i)} alt="" width="460" height="460" />}
          <b>{i === null ? name : H[i].n}</b>{i !== null && side === 'ally' && <small><LaneIco n={l.k} />{l.k}</small>}
        </button>
        {i !== null && <button type="button" className="dr-x" aria-label={`Remove ${H[i].n}`} onClick={() => drop({ side, k })}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg></button>}
      </li>
    );
  };
  const Best = (
    <ol className="dr-best">{best.map(({ i, why: w }) => (
      <li key={i}><button type="button" onClick={() => put(i, { side: 'ally', k: slot }) /* always your team, whatever place is open */}><Face i={i} s={52} /><span><b>{H[i].n}</b><small>Wins {win(i, DRAFT_RANK).toFixed(1)}%{w.slice(0, 2).map(x => <i key={x.h} className={x.v < 0 ? 'is-bad' : ''}>{why(x)}</i>)}</small></span></button></li>
    ))}</ol>
  );
  return (
    <div className="mb" data-look={look}>
      <Top title="Draft helper" art="Tigreal" sub="Add the heroes both teams show. You get the best free pick for each lane, and why." say={<span key={advice(d)}>{advice(d)}</span>} />
      <section className="dr" aria-label="Draft board">
        <div className="dr-bans">
          <button type="button" className="mb-key" aria-pressed={at.side === 'ban'} disabled={d.ban.length >= BANS} onClick={() => { go({ side: 'ban' }); choose(); }}>Add a ban</button>
          <ul aria-label="Banned heroes">{d.ban.map(i => <li key={i}><button type="button" aria-label={`Remove the ban on ${H[i].n}`} title={H[i].n} onClick={() => save({ ...d, ban: d.ban.filter(x => x !== i) })}><Face i={i} s={40} /></button></li>)}{!d.ban.length && <li className="dr-hint">Banned heroes stay out of the list.</li>}</ul>
          <button type="button" className="mb-key" disabled={!any} onClick={() => { save(EMPTY); go({ side: 'ally', k: 0 }); }}>Start over</button>
        </div>
        <div className="dr-team"><h2>Your team</h2><ul>{LANES.map((_, k) => Slot('ally', k))}</ul></div>
        <div className="dr-mid">
          <div className="dr-box mb-box"><h2>Best for {lane.name}<LaneIco n={lane.k} /></h2>{Best}{!d.ally.includes(null) && <a className="mb-key mb-key--red dr-plan" href={toolLink('strategy-planner') + '?draft'}>Plan this match<Arrow /></a>}</div>
          <div className="dr-grid mb-box">{look === 'b' && held !== null && <button type="button" className="mb-key dr-out" onClick={() => drop(at as Seat)}>Remove {H[held].n}</button>}<HeroGrid key={where} hint={where} lane={at.side === 'ally' ? lane.k : 'All'} on={put} off={used} /></div>
        </div>
        <div className="dr-team dr-team--foe"><h2>Enemy team</h2><ul>{LANES.map((_, k) => Slot('enemy', k))}</ul></div>
      </section>
      {hot.length > 0 && (
        <section className="dr-hot" aria-labelledby="drH"><h2 id="drH">Matchups to watch</h2>
          <ul>{hot.map(({ a, e, v }) => { const [x, y] = v > 0 ? [a, e] : [e, a]; return <li key={a + '-' + e}><Face i={x} s={48} /><p><b>{H[x].n}</b> beats {H[y].n}<small>{v > 0 ? 'Good for you' : 'Watch out'}, {Math.abs(v).toFixed(1)} more wins in 100</small></p><Face i={y} s={48} /></li>; })}</ul>
        </section>
      )}
      <p className="tl-note tl-note--page">Picks are sorted by their Mythic win rate plus what they gain against the enemies and next to the allies you added. A pair without a number is about even. All numbers from Moonton.</p>
      <Sheet open={open} close={() => setOpen(false)} label={where} wide><h2 className="sh-t">{where}</h2>{held !== null && <button type="button" className="mb-key dr-drop" onClick={() => { drop(at as Seat); setOpen(false); }}>Remove {H[held].n}</button>}{at.side === 'ally' && <><h3 className="sh-h">Best free picks</h3>{Best}</>}<HeroGrid key={where} hint={where} lane={at.side === 'ally' ? lane.k : 'All'} on={put} off={used} /></Sheet>
    </div>
  );
}
