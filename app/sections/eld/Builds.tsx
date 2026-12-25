// Tools: six builds, each at three points of the game: the stats, what to carry, why, and where to pick it up.
import { useEffect, useState } from 'react';
import { Icon, Key, Page, Seg, Tips, to, useSpoilers, useTicks } from '~/sections/aaa';
import { at, Pic, PinGo, Row, Sec, Tick } from './bits';
import { BUILDS, CAPS, CLASSES, levelFor, type Build, type Pick } from './buildList';
import { byName, Eight } from './Classes';
import { CHECKED, ELD } from './data';
import { cover, needs } from './gear';
import { useMine } from './Mine';

const SOURCES = [
  ['Mobalytics: strength', 'https://mobalytics.gg/gamebase/guides/elden-ring-strength-build'], ['Mobalytics: dexterity', 'https://mobalytics.gg/gamebase/guides/elden-ring-dexterity-build'], ['Mobalytics: bleed', 'https://mobalytics.gg/gamebase/guides/elden-ring-bleed-build'],
  ['Mobalytics: mage', 'https://mobalytics.gg/gamebase/guides/elden-ring-mage-build'], ['Mobalytics: faith', 'https://mobalytics.gg/gamebase/guides/elden-ring-faith-build'], ['Mobalytics: dragon', 'https://mobalytics.gg/blog/elden-ring/dragon-build/'],
  ['PC Gamer: strength builds', 'https://www.pcgamer.com/best-elden-ring-strength-builds/'], ['PC Gamer: bleed builds', 'https://www.pcgamer.com/best-elden-ring-bleed-builds'], ['PC Gamer: faith builds', 'https://www.pcgamer.com/best-elden-ring-faith-builds'], ['PC Gamer: mage builds', 'https://www.pcgamer.com/best-elden-ring-mage-builds'],
  ['Dot Esports: dragon communion', 'https://dotesports.com/elden-ring/guides/best-dragon-communion-build-in-elden-ring'], ['Maxroll: where each stat stops paying', 'https://maxroll.gg/elden-ring/guides/elden-ring-attributes-guide'], ['Pro Game Guides: soft caps', 'https://progameguides.com/elden-ring/all-soft-caps-for-each-stat-in-elden-ring/'],
] as const;
const STAGES = [['early', 'Early'], ['middle', 'Middle'], ['late', 'Late']] as const;
type At = (typeof STAGES)[number][0];
const KINDS = [['weapon', 'Weapons'], ['spell', 'Spells'], ['ash', 'Ashes of War'], ['talisman', 'Talismans']] as const, UP = { early: 6, middle: 15, late: 25 };

function PickRow({ p }: { p: Pick }) {
  const t = useTicks(), [open] = useSpoilers(), g = byName.get(p.kind + ':' + p.n)!;
  return (
    <li className={t.has(g.id) ? 'is-done' : ''}>
      <Tick id={g.id} name={g.n} say="I have it" />
      <details>
        <summary><Pic i={g.i} size={44} /><span className="eld-it"><b>{g.n}</b><small>{p.why}</small></span><Icon n="chev" className="aa-chev" /></summary>
        <div className="aa-pin-more">
          <dl>
            <Row k="Where" v={<>{cover(g.w, open)}.{g.to && <> <a className="aa-link" {...to('/elden-ring/tools/quests#' + g.to)}>The quest<Icon n="go" /></a></>}</>} />
            <Row k="Does" v={g.d} /><Row k="Needs" v={needs(g.q)} /><Row k="Skill" v={g.s} />
          </dl>
        </div>
      </details>
      {g.g ? <PinGo id={g.g} name={g.n} /> : <i className="aa-go is-off" />}
    </li>
  );
}

function Panel({ b, at, setAt }: { b: Build; at: At; setAt: (a: At) => void }) {
  const [, set] = useMine(), s = b.stages.find(x => x.id === at)!, k = CLASSES.find(c => c.id === b.start)!;
  const use = () => set(o => ({ ...o, v: [...s.v.slice(3)], two: b.id === 'strength', up: UP[at] }));
  return (
    <div className="eld-build" id={b.id}>
      <div className="aa-box eld-pad">
        <h3>{b.line}</h3><p>{b.how}</p>
        <p className="eld-cap"><Icon n="info" /><span>{b.cap}</span></p>
      </div>
      <Seg label="How far you are" items={STAGES} value={at} pick={setAt} />
      <p className="eld-plan">{s.plan}</p>
      <div className="aa-box eld-pad eld-stats">
        <header><h3>Level {levelFor(k, s.v)}<small>If you began as {/^[AEIOU]/.test(k.name) ? 'an' : 'a'} <a className="aa-link" {...to('/elden-ring/tools/classes#' + k.id)}>{k.name}</a>. Raise what is lit.</small></h3>
          <Key small end="go" href="/elden-ring/tools/weapons" onClick={use}>What hits hardest with these stats</Key></header>
        <Eight v={s.v} max={80} base={k.v} />
      </div>
      {KINDS.map(([id, name]) => { const l = s.picks.filter(p => p.kind === id); return l.length > 0 && <section key={id} className="eld-qs"><h3>{name}</h3><ul className="aa-box aa-list eld-its eld-why">{l.map(p => <PickRow key={p.n} p={p} />)}</ul></section>; })}
    </div>
  );
}

function List() {
  const [id, setId] = useState(BUILDS[0].id), [at, setAt] = useState<At>('early');
  useEffect(() => { const go = () => { const h = location.hash.slice(1); if (BUILDS.some(b => b.id === h)) setId(h); }; go(); addEventListener('hashchange', go); return () => removeEventListener('hashchange', go); }, []);
  const pick = (x: string) => { setId(x); history.replaceState(history.state, '', '#' + x); };
  return (
    <>
      <div className="eld-six" role="group" aria-label="Build">{BUILDS.map(b => <button key={b.id} type="button" aria-pressed={b.id === id} onClick={() => pick(b.id)}><Pic i={byName.get('weapon:' + b.pic)!.i} size={64} /><b>{b.name}</b></button>)}</div>
      <Panel b={BUILDS.find(b => b.id === id)!} at={at} setAt={setAt} />
    </>
  );
}

export function Builds() {
  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} title="Best builds" art="/aaa/elden-ring/photos/nights-cavalry.webp" intro="Six ways to play, each one early, in the middle and late. What to raise, what to carry, and where it lies." sources={SOURCES} noButtons>
      <Sec id="list" ico="builds" title="Pick how you want to fight" sub="Six ways to play, each with what to level and what to hold."><List /></Sec>
      <Sec id="stats" ico="checklist" title="What each stat does" sub="Every stat has a point where one more level gives you much less. Stop there and raise something else.">
        <div className="aa-box eld-caps"><dl>{CAPS.map(([n, what, cap]) => <div key={n}><dt>{n}<small>{what}</small></dt><dd>{cap}</dd></div>)}</dl></div>
      </Sec>
      <Sec id="tips" ico="hidden-rules" title="For every build" sub="These matter more than the weapon you pick.">
        <Tips tips={[
          ['Vigor first', 'Have 25 at Margit, 40 by the capital and 60 at the end. Nothing else you can buy with runes helps as much.', at(18000)],
          ['One weapon, all your stones', 'A weapon a few levels higher beats a better one you never upgraded. Pick one and stay with it until the next one is ready to catch up.', at('stone')],
          ['Change it all for one tear', 'Rennala lets you place your points again. Try a build for an evening, and go back if you don’t like it.', at('larval')],
          ['Under 70% weight', 'Look at the weight on your equip screen. At 70% or more you roll slowly, and no armor is worth that.', at('classes')],
        ]} />
      </Sec>
    </Page>
  );
}
