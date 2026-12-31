// Hits to Kill: pick your nail or needle and what you wear, and every boss says how many hits it takes. The rules are in damage.ts,
// the health of the bosses in hits.json (scripts/hk-tools.py).
import { useState, type ReactNode } from 'react';
import { Cover, mapLink, Section, to, useSpoilers } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { ALL } from './bossList';
import { BASE, CRESTS, health, NAILS, pace, sum, swing, uses, ways, type Foe, type Part, type Setup } from './damage';
import { HK, type Which } from './data';
import { BOSS_SOURCES } from './guides';
import { FOES, ROMAN, useGear } from './gear';
import { Art, HkPage, useWhich } from './HkPage';
import { late, PINS } from './mapData';
import { Wall, type Thing } from './Wall';

/** What changes the damage. `crest` = only that crest has it. `side` = no swing gets stronger, only spells, silk or the time. */
const BOOSTS: Record<Which, readonly { id: string; name: string; about: string; art?: string; crest?: string; side?: boolean }[]> = {
  hk: [
    { id: 'charm-25', name: 'Strength', about: '50% more damage' }, { id: 'charm-6', name: 'Fury of the Fallen', about: '75% more, only at 1 mask' },
    { id: 'charm-32', name: 'Quick Slash', about: 'Faster swings', side: true }, { id: 'charm-19', name: 'Shaman Stone', about: 'Stronger spells', side: true },
    { id: 'charm-11', name: 'Flukenest', about: 'Your first spell becomes flukes', side: true }, { id: 'charm-35', name: 'Grubberfly’s Elegy', about: 'A beam at full health', side: true },
  ],
  ss: [
    { id: 'focus', name: 'Focus', about: '30% more, evolved once', art: 'crest-hunter', crest: 'hunter' }, { id: 'focus-2', name: 'Full focus', about: '50% more, evolved twice', art: 'crest-hunter', crest: 'hunter' },
    { id: 'rage', name: 'Fury', about: '25% more and faster, for a while after a Bind', art: 'crest-beast', crest: 'beast' },
    { id: 'ss-tool-flintslate', name: 'Flintslate', about: '50% more while it burns' }, { id: 'ss-tool-barbed-bracelet', name: 'Barbed Bracelet', about: '25% more, but you take double' }, { id: 'ss-tool-volt-filament', name: 'Volt Filament', about: '25% more on silk skills', side: true },
  ],
};
/** The boss the sum is shown on: one body, no armour, and every needle does its full damage to it. */
const EXAMPLE: Record<Which, string> = { hk: 'boss-gruz-mother', ss: 'ss-boss-moss-mother' };
const M = (id: string, text: string) => <a {...to(mapLink(HK, id))}>{text}</a>;
const MEANING: Record<Which, readonly (readonly [art: string, title: string, text: ReactNode])[]> = {
  hk: [
    ['boss-hornet-1', 'Compare with a boss you beat', 'Look up one you already won against. If the next boss takes about as many hits, you hit hard enough for it. If it takes twice as many, a stronger nail first will help a lot.'],
    ['nail-1', 'Get a stronger nail', <>It is the biggest change you can make. {M('shop-nailsmith', 'The Nailsmith')} in the City of Tears does it four times. The first costs only geo, the next ones 1, 2 and 3 Pale Ore.</>],
    ['boss-false-knight', 'Some bosses come in parts', 'The False Knight’s armour and the maggot inside each have their own health. Damage left over on one does not carry on to the next, so it can take a few hits more than the health says.'],
    ['spirit', 'Spells come on top', 'The number counts nail swings only. Every spell or nail art you land saves you some of them. Tap a boss to see how much each one does.'],
    ['charm-6', 'Fury is not always on', 'It works only while you have 1 mask left. With it picked, the numbers act as if it was on for the whole fight, so expect to need more hits.'],
    ['charm-32', 'The seconds are a best case', 'They count as if you swing without a break. You also have to dodge and heal, so a real fight takes longer.'],
  ],
  ss: [
    ['ss-boss-lace', 'Compare with a boss you beat', 'Look up one you already won against. If the next boss takes about as many hits, you hit hard enough for it. If it takes twice as many, a stronger needle first will help a lot.'],
    ['needle-1', 'Get a stronger needle', <>It is the biggest change you can make. {M('ss-shop-plinney', 'Pinmaster Plinney')} in Bellhart does it four times. The first needs no Pale Oil, each one after it takes 1.</>],
    ['ss-boss-last-judge', 'A needle is not equal on every boss', 'The Last Judge takes 20% more damage from your first needle and 30% less from the last one. The numbers already count that in, for every boss.'],
    ['ss-silkspear', 'Silk comes on top', 'The number counts slashes only. Every silk skill you land saves you some of them. Tap a boss to see how much each one does.'],
    ['ss-tool-flintslate', 'Some power runs out', 'Focus, Fury and Flintslate do not last. With one picked, the numbers act as if it was on for the whole fight, so expect to need more hits.'],
    ['crest-wanderer', 'The seconds are a best case', 'They count as if you slash without a break. You also have to dodge and heal, so a real fight takes longer.'],
  ],
};
const WHILE = new Set(['focus', 'focus-2', 'rage', 'charm-6', 'ss-tool-flintslate']); // not all the time
const LATE = new Set(PINS.ss.filter(late).map(p => p.id));
const hits = (n: number, one = 'hit') => `${n.toLocaleString('en-US')} ${one}${n === 1 ? '' : 's'}`;

const Rows = ({ title, rows }: { title: string; rows: readonly { id: string; art?: string; name: string; about?: string; n: ReactNode }[] }) => rows.length > 0 && (
  <section className="hk-ways"><h4>{title}</h4><ul>{rows.map(r => <li key={r.id}>{r.art && <Art id={r.art} />}<span>{r.name}{r.about && <small>{r.about}</small>}</span><b>{r.n}</b></li>)}</ul></section>
);

/** One boss: the number, its parts, and what else would do. */
function Count({ foe, w, s, free }: { foe: Foe; w: Which; s: Setup; /** Late names may be shown. */ free: boolean }) {
  const mod = foe.mods?.[s.level] ?? 1, one = sum(swing(w, s, mod)), n = (parts: readonly Part[], d = one) => uses(parts, s.level, d), all = n(foe.hp);
  const each = foe.hp.map(p => n([p]) / p[2]), more = foe.hp.length > 1 || foe.hp[0][2] > 1;
  const parts = foe.hp.reduce<Part[]>((list, p) => { const i = list.findIndex(x => x[0] === p[0] && x[1] === p[1]); return i < 0 ? [...list, p] : list.map((x, j) => (j === i ? [x[0], x[1], x[2] + p[2]] : x)); }, []); // the same armour three times is one line
  const faster = [
    ...(s.level < 4 ? [{ id: 'nail', art: `${w === 'hk' ? 'nail' : 'needle'}-${s.level + 1}`, name: NAILS[w][s.level + 1], s: { ...s, level: s.level + 1 } }] : []),
    ...BOOSTS[w].filter(b => !s.on.includes(b.id) && (!b.crest || b.crest === s.crest) && !(b.id === 'focus' && s.on.includes('focus-2'))).map(b => ({ id: b.id, art: b.art ?? b.id, name: b.name, s: { ...s, on: [...s.on.filter(x => !x.startsWith('focus')), b.id] } })),
  ].map(x => ({ ...x, n: uses(foe.hp, x.s.level, sum(swing(w, x.s, foe.mods?.[x.s.level] ?? 1))) })).filter(x => x.n < all).sort((a, b) => a.n - b.n);
  return (
    <>
      <p className="hk-count"><b>{foe.each ? `${Math.min(...each)} to ${Math.max(...each)}` : all.toLocaleString('en-US')}</b> hits{!foe.each && <small>About {Math.max(1, Math.round((all - 1) * pace(w, s)))} s if you never stop, with your {NAILS[w][s.level]}</small>}</p>
      {more && <Rows title={foe.each ? 'Each one is a fight of its own' : 'Part by part'} rows={parts.map((p, i) => ({ id: String(i), name: (p[0] || 'The fight') + (p[2] > 1 ? `, ${p[2]} times` : ''), about: `${health(p, s.level)} health${p[2] > 1 ? ' each' : ''}`, n: hits(n([p]) / p[2]) + (p[2] > 1 ? ' each' : '') }))} />}
      <Rows title="What would make it fewer" rows={faster.map(x => ({ ...x, about: `Saves you ${hits(all - x.n)}`, n: hits(x.n) }))} />
      <Rows title={w === 'hk' ? 'If you used only this nail art or spell' : 'If you used only this silk attack'} rows={ways(w, s, mod).filter(x => free || !LATE.has(x.id)).map(x => ({ id: x.id, art: x.id, name: x.name, about: x.about, n: hits(n(foe.hp, sum(x.hits)), 'time') }))} />
      <Rows title={w === 'hk' ? 'The same boss in Godhome' : 'Black-threaded, in Act 3'} rows={[...(foe.at ? [{ id: 'at', name: 'Attuned', n: hits(n(foe.at)) }] : []), ...(foe.asra ? [{ id: 'asra', name: 'Ascended and Radiant', n: hits(n(foe.asra)) }] : []), ...(foe.late ? [{ id: 'late', name: 'Twice the health', n: hits(n(foe.late)) }] : [])]} />
    </>
  );
}

function Board({ which: w }: { which: Which }) {
  const [s, keep] = useGear(w), [all] = useSpoilers(), [shown, show] = useState(false), hk = w === 'hk';
  const boosts = BOOSTS[w].filter(b => !b.crest || b.crest === s.crest), one = sum(swing(w, s)), every = pace(w, s);
  const turn = (id: string) => keep({ on: s.on.includes(id) ? s.on.filter(x => x !== id) : [...s.on.filter(x => !(id.startsWith('focus') && x.startsWith('focus'))), id] });
  const things: Thing[] = ALL[w].map(b => {
    const foe = FOES[b.id], mod = foe.mods?.[s.level] ?? 1, d = sum(swing(w, s, mod)), each = foe.hp.map(p => Math.ceil(health(p, s.level) / d));
    return { id: b.id, name: b.name, group: b.group, hush: b.hush, also: b.area, note: foe.each ? `${Math.min(...each)} to ${hits(Math.max(...each))}` : hits(uses(foe.hp, s.level, d)),
      tags: [foe.each ? 'Separate fights' : `${foe.hp.reduce((n, p) => n + p[2] * health(p, s.level), 0).toLocaleString('en-US')} health`, ...(mod < 1 ? [`Takes ${Math.round((1 - mod) * 100)}% less from your needle`] : mod > 1 ? [`Takes ${Math.round((mod - 1) * 100)}% more from your needle`] : [])],
      text: <Count foe={foe} w={w} s={s} free={all || !!b.hush} />, href: ['How to beat it', `/hollow-knight/tools/bosses?game=${hk ? 'hollow-knight' : 'silksong'}#${b.id}`] };
  });
  const foe = FOES[EXAMPLE[w]], total = uses(foe.hp, s.level, one), worn = boosts.filter(b => s.on.includes(b.id));
  const Boosts = ({ title, sub, side }: { title: string; sub?: string; side: boolean }) => <><h3>{title}{sub && <small>{sub}</small>}</h3><ul className="hk-picks is-two">{boosts.filter(b => !!b.side === side).map(b => <li key={b.id}><button type="button" aria-pressed={s.on.includes(b.id)} onClick={() => turn(b.id)}><Art id={b.art ?? b.id} /><span><b>{b.name}</b><small>{b.about}</small></span></button></li>)}</ul></>;
  return (
    <>
      <div className="hk-duel">
      <Section id="you" title={`1. Pick your ${hk ? 'nail' : 'needle'}`} sub={`Tap what you have now${hk ? ' and the charms you wear' : ''}. Every number changes with it, and your picks stay saved on this device.`}>
        <div className="aa-box hk-gear">
          <div className="hk-arm"><h3>{hk ? 'Your nail' : 'Your needle'}: <b>{NAILS[w][s.level]}</b></h3><ul className="hk-rack">{NAILS[w].map((name, i) => <li key={name}><button type="button" aria-pressed={i === s.level} title={name} aria-label={`Level ${i + 1}, ${name}, ${BASE[i]} damage`} onClick={() => keep({ level: i })}><i>{ROMAN[i]}</i><img src={withBase(`/aaa/hollow-knight/art/${hk ? 'nail' : 'needle'}-${i}.webp`)} alt="" decoding="async" /><span>{name}</span><b>{BASE[i]}</b><small>damage</small></button></li>)}</ul></div>
          <div className="hk-wear">
            {!hk && <><h3>Your crest<small>The seconds are the time between two slashes.</small></h3><ul className="hk-picks is-four">{Object.entries(CRESTS).map(([id, [name, sec]]) => { const shut = id === 'shaman' && !all && !shown; return (
              <li key={id}><button type="button" aria-pressed={id === s.crest && !shut} onClick={() => (shut ? show(true) : keep({ crest: id }))}>{shut ? <><i><Cover /></i><span><b>Hidden</b><small>Act 3</small></span></> : <><Art id={'crest-' + id} /><span><b>{name}</b><small>{sec} s</small></span></>}</button></li>); })}</ul></>}
            {Boosts({ title: 'Makes each hit stronger', side: false })}
            {Boosts({ title: hk ? 'Only speed and spells' : 'Only silk skills', sub: 'The hits stay the same. Tap a boss to see what these do.', side: true })}
          </div>
          <div className="hk-sum" aria-live="polite">
            <h3>What that means for {ALL[w].find(b => b.id === EXAMPLE[w])!.name}</h3>
            <p><Art id={EXAMPLE[w]} /><span><b>{health(foe.hp[0], s.level)}</b> its health</span><i>÷</i><span><b>{one}</b> your damage</span><i>=</i><span className="is-end"><b>{total}</b> {total === 1 ? 'hit' : 'hits'}</span></p>
            <small>Rounded up to whole hits. About {Math.max(1, Math.round((total - 1) * every))} s, with a {hk ? 'swing' : 'slash'} every {every} s.</small>
          </div>
        </div>
      </Section>
      <Section id="bosses" title="2. Find your boss" sub={<>The number is how many times you have to hit a boss to win, from full health. Tap a boss to see what would make it fewer.</>}>
        <div className="hk-list">
        <p className="hk-with">Counted with <b>{NAILS[w][s.level]}</b>{!hk && <>, <b>{CRESTS[s.crest][0]} crest</b></>}{worn.map(b => <span key={b.id}>, <b>{b.name}</b></span>)}{worn.some(b => WHILE.has(b.id)) && '. Not all of that is on for the whole fight, so expect a few more hits'}. <a href="#you">Change it</a></p>
        <Wall key={w} things={things} what="bosses" round noMap />
        </div>
      </Section>
      </div>
      <Section id="meaning" title="What the numbers tell you" sub="How to use them, and what they leave out.">
        <ul className="hk-cards">{MEANING[w].map(([art, name, text]) => <li key={name} className="aa-box"><span className="hk-face"><Art id={art} /></span><div><h3>{name}</h3><p className="aa-read">{text}</p></div></li>)}</ul>
      </Section>
    </>
  );
}

export function Hits() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage checked="2026-12-30" tabs={tabs} title="Hits to kill" intro={`Find out if you are strong enough for a boss. Pick your ${hk ? 'nail and charms' : 'needle, crest and tools'}, and see how many hits each of the ${ALL[which].length} bosses takes.`} sources={BOSS_SOURCES.filter(x => /Calculator/.test(x[0]))} noButtons noSpoilers={hk}>
      <Board key={which} which={which} />
    </HkPage>
  );
}
