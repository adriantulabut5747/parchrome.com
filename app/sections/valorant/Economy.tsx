// /valorant/economy: what you can buy this round and what each result leaves you for the next one.
// The rules are in economyRules.ts; gun prices come from /valorant-weapons.json, as on the Weapons page.
// Styles: crosshairs.css (the bench), tools.css.
import { useEffect, useState } from 'react';
import { Banner } from './Banner';
import { Icon, Seg } from './Bench';
import { advice, CAP, FULL, KILL, LIVED, LOSS, nextCredits, PLANT, WIN } from './economyRules';
import { u, vars } from './format';
import { Section } from './Section';

interface Gun { id: string; name: string; type: string; cost: number; icon: string }
const SHIELDS = [['None', 0], ['Light', 400], ['Regen', 650], ['Heavy', 1000]] as const;
const c = (n: number) => n.toLocaleString('en-US');
const CALL = { full: 'Full buy', save: 'Save', force: 'Force or save' };
const START = { credits: 3900, losses: 0, side: 'attack' as 'attack' | 'defend', gun: '', shield: 0, abilities: 0, kills: 0, plant: false };

export function Economy() {
  const [guns, setGuns] = useState<Gun[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [s, setS] = useState(START);
  const set = (p: Partial<typeof START>) => setS(o => ({ ...o, ...p }));

  useEffect(() => {
    let on = true;
    fetch(u('/valorant-weapons.json')).then(r => (r.ok ? r.json() : Promise.reject()))
      .then((d: { guns: Gun[] }) => { if (on) setGuns(d.guns); })
      .catch(() => { if (on) setFailed(true); });
    return () => { on = false; };
  }, []);

  const spend = (guns?.find(g => g.id === s.gun)?.cost || 0) + s.shield + s.abilities;
  const left = s.credits - spend;
  const plant = s.plant && s.side === 'attack';
  const tip = advice(s.credits, s.losses);
  const next = (o: { won: boolean; lived?: boolean }) => nextCredits({ left, losses: s.losses, kills: s.kills, plant: plant && !o.lived, ...o });
  const outcomes = [
    { name: 'If you win', n: next({ won: true }) },
    { name: 'If you lose', n: next({ won: false }) },
    // attackers who never planted, defenders after the spike went off
    { name: 'Lose, but live', n: next({ won: false, lived: true }), off: plant },
  ];
  const say = left < 0 ? `You're ${c(-left)} short. Drop something, or ask a teammate.`
    : tip.call === 'full' ? `Rifle and heavy shield, ${tip.spare ? `with ${c(tip.spare)} over for abilities` : 'with nothing over for abilities'}.`
      : tip.call === 'save' ? `Spend ${c(tip.spare)} at most and you can still full buy next round.`
        : "You can't full buy next round after a loss, even if you save. Go with your team.";

  const Slide = ({ id, label, sub, max, step, k }: { id: string; label: string; sub?: string; max: number; step: number; k: 'credits' | 'abilities' }) => (
    <div className="xm-row xe-slide">
      <label htmlFor={id}>{label}{sub && <small>{sub}</small>}</label>
      <input id={id} type="range" min="0" max={max} step={step} value={s[k]} style={vars({ '--fill': (s[k] / max) * 100 + '%' })} onChange={e => set({ [k]: Number(e.target.value) })} />
      <output htmlFor={id}>{c(s[k])}</output>
    </div>
  );

  return (
    <>
      <Banner agent="killjoy" color="#6b5a1c" title="Economy Calculator">Buy or save? See what you can afford now and next round.</Banner>

      <div className="xm">
        <div className="xm-bench xe-bench">
          <section className="xm-view xe-out" aria-label="What to do" aria-live="polite">
            <div className="xe-call">
              <b data-call={left < 0 ? 'short' : tip.call}>{left < 0 ? 'Too expensive' : CALL[tip.call]}</b>
              <p>{say}</p>
            </div>
            <dl className="xe-bill">
              <div><dt>Your buy</dt><dd>{c(spend)}</dd></div>
              <div><dt>Left</dt><dd>{c(Math.max(0, left))}</dd></div>
            </dl>
            <ul className="xe-next" aria-label="Your credits next round">
              {outcomes.map(o => {
                const n = left < 0 || o.off ? null : o.n;
                return (
                  <li key={o.name}>
                    <small>{o.name}</small>
                    <strong>{n === null ? '–' : c(n)}</strong>
                    <em data-ok={(n !== null && n >= FULL) || undefined}>{o.off ? 'Not after a plant' : n === null ? 'Next round' : n >= FULL ? 'Full buy' : `${c(FULL - n)} short`}</em>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="xm-walls xe-shop" aria-label="Your buy">
            <div className="xm-bar"><h2>What do you want to buy?</h2></div>
            <div className="xe-guns" role="group" aria-label="Gun" aria-busy={!guns && !failed}>
              {guns?.map(g => (
                <button key={g.id} type="button" aria-pressed={s.gun === g.id} data-short={g.cost > s.credits || undefined} onClick={() => set({ gun: s.gun === g.id ? '' : g.id })}>
                  <img src={g.icon} alt="" width="120" height="40" decoding="async" /><b>{g.name}</b><small>{g.cost ? c(g.cost) : 'Free'}</small>
                </button>
              )) ?? (failed ? <p className="xm-none">The gun list did not load. Refresh the page to try again; everything else here still works.</p>
                : Array.from({ length: 20 }, (_, i) => <span key={i} />))}
            </div>
            <Seg cls="xt-seg xe-shield" label="Shield" value={s.shield} pick={shield => set({ shield })} items={SHIELDS.map(([n, p]) => [p as number, <>{n === 'None' ? 'No shield' : n}<small>{p ? c(p) : '0'}</small></>] as const)} />
          </section>

          <section className="xm-panel" aria-label="Your round">
            {Slide({ id: 'xeCredits', label: 'Credits', max: CAP, step: 50, k: 'credits' })}
            <h2 className="xt-h">Rounds you just lost in a row</h2>
            <Seg cls="xt-seg" label="Rounds you just lost in a row" items={[[0, 'None'], [1, '1'], [2, '2 or more']]} value={s.losses} pick={losses => set({ losses })} />
            <h2 className="xt-h">Your side</h2>
            <Seg cls="xt-seg" label="Your side" items={[['attack', 'Attack'], ['defend', 'Defend']]} value={s.side} pick={side => set({ side })} />
            <h2 className="xt-h">Kills you expect<small>{KILL} each</small></h2>
            <Seg cls="xt-seg" label="Kills you expect" items={[0, 1, 2, 3, 4, 5].map(n => [n, String(n)] as const)} value={s.kills} pick={kills => set({ kills })} />
            <div className="xe-more">
              {Slide({ id: 'xeAb', label: 'Abilities', sub: 'Credits spent', max: 1200, step: 50, k: 'abilities' })}
              <label className="xm-row xm-row--sw" data-off={s.side === 'defend' || undefined}>
                <span>Spike planted<small>{s.side === 'defend' ? 'Attackers only' : `+${PLANT} for every attacker`}</small></span>
                <input type="checkbox" role="switch" checked={plant} disabled={s.side === 'defend'} onChange={() => set({ plant: !s.plant })} />
              </label>
            </div>
            <div className="xm-keys xt-keys1"><button type="button" onClick={() => setS(START)}><Icon name="reset" />Start over</button></div>
          </section>
        </div>
      </div>

      <Section id="veRules" title="Where credits come from" last jett="Every way to earn, in one list. Kills pay 200 each. I'm basically rich.">
        <ul className="xt-list xe-rules">
          <li><span>Win the round<small>Everyone on the team</small></span><b>{c(WIN)}</b></li>
          <li><span>First loss<small>A win takes you back to this</small></span><b>{c(LOSS[0])}</b></li>
          <li><span>Second loss in a row</span><b>{c(LOSS[1])}</b></li>
          <li><span>Third loss in a row, and after<small>It stops growing here</small></span><b>{c(LOSS[2])}</b></li>
          <li><span>Kill<small>Each one</small></span><b>{c(KILL)}</b></li>
          <li><span>Plant the spike<small>Every attacker, even if you lose</small></span><b>{c(PLANT)}</b></li>
          <li><span>Lose, but stay alive<small>Attackers who never planted, defenders after the spike went off</small></span><b>{c(LIVED)}</b></li>
          <li><span>Pistol round<small>The start of each half</small></span><b>800</b></li>
        </ul>
      </Section>
    </>
  );
}
