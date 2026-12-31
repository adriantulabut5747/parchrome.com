// The Archive's pages and the smaller tools. Words in more.ts; places from the map; the charm screen is Builds.tsx, the boss guide Bosses.tsx, the songs Songs.tsx, the abilities PowersPage.tsx.
import { useState } from 'react';
import { Fold, Icon, Key, matches, None, Paste, SaveFiles, SAVES_CHECKED, Search, Section, Seg, useTicks } from '~/sections/aaa';
import type { Which } from './data';
import { Art, HkPage, useWhich } from './HkPage';
import { ITEMS, ITEM_SOURCES } from './more';
import { REELBUGS, WATERS } from './reelbugs';
import { Spot } from './Spot';
import { SAVE_FILES, SAVE_PLACES, SAVE_SOURCES } from './toolData';

const slug = (n: string) => n.toLowerCase().replace(/’/g, '').replace(/[^a-z0-9]+/g, '-');

const LURE = { line: '', lava: 'Lava Lure', life: 'Lifeblood Lure' } as const;
const BUGS = (['line', 'lava', 'life'] as const).flatMap(k => REELBUGS[k].map(([name, where]) => ({ id: 'ss-reelbug-' + slug(name), name, where, lure: LURE[k] }))), BUG_IDS = BUGS.map(b => b.id);
const MARKS = [[12, 'A Memory Locket'], [22, 'The Lava Lure, for eight more in lava'], [36, 'The Bedchamber Key. The Lifeblood Lure lies upstairs, for the last five'], [60, 'Reeler’s Memento']] as const;
function CatchBook() {
  const t = useTicks(), n = t.count(BUG_IDS), [left, setLeft] = useState(false), [q, setQ] = useState('');
  const spots = WATERS.map(([side, list]) => [side, list.map(([name, at, x, tip]) => ({ name, at, tip, bugs: BUGS.filter(b => x.test(b.where) && (!left || !t.has(b.id)) && matches(b.name + ' ' + name, q)) })).filter(s => s.bugs.length)] as const).filter(x => x[1].length);
  return (
    <>
      <Section id="how" title="Your catch" sub="Talk to Saltservant Scratch in Saltbreak Manor to get the Linecaster. Bring back every new kind. You change the lure at a bench.">
        <ol className="aa-box hk-marks">{MARKS.map(([at, what], i) => { const from = i ? MARKS[i - 1][0] : 0, part = Math.min(1, Math.max(0, (n - from) / (at - from))); return <li key={at} className={n >= at ? 'is-in' : ''}><i><u style={{ transform: `scaleX(${part})` }} /></i><b>{Math.min(n, at)} of {at}</b><p>{what}</p></li>; })}</ol>
      </Section>
      <Section id="places" title="Place by place" sub="Many live in more than one place, so you see them twice. One tick counts everywhere. Save Check can tick them from your save.">
        <div className="hk-wishes"><div className="aa-tools"><Search what="60 reelbugs" value={q} set={setQ} /><Key pressed={left} onClick={() => setLeft(!left)}>Only what is left<b className="hk-n">{n}/60</b></Key></div>
          {spots.length ? spots.map(([side, list]) => <section key={side} className="hk-board"><h3>{side}</h3><ul className="hk-waters">{list.map(s => <li key={s.name} className="aa-box"><Spot id={s.at} name={s.name} art="ss-tool-linecaster" solo />{s.tip && <p className="hk-way">{s.tip}</p>}
            <ul>{s.bugs.map(b => { const has = t.has(b.id); return <li key={b.id}><button type="button" aria-pressed={has} aria-label={`Caught: ${b.name}. ${b.where}`} onClick={() => t.toggle(b.id)}><Art id={b.id} /><span><b>{b.name}{b.lure && <em>{b.lure}</em>}</b><small>{b.where}</small></span><i><Icon n="check" /></i></button></li>; })}</ul></li>)}</ul></section>) : <None clear={() => { setQ(''); setLeft(false); }}>{left && !q ? 'You caught them all.' : 'Nothing fits that.'}</None>}
        </div>
      </Section>
    </>
  );
}
export const Reelbugs = () => (
  <HkPage only="ss" checked="2026-12-30" title="Reelbugs" intro="All 60 catches of Sea of Sorrow, by the place where you cast your line." sources={[['Silksong Completionist (MIT)', 'https://github.com/br3zzly/silksong-completionist'], ['Open randomizer data (MIT)', 'https://github.com/BatatVideoGames/silksong-archipelago-randomizer']]} noButtons noSpoilers>
    <CatchBook />
  </HkPage>
);

const WHAT = { keep: 'Keep it', sell: 'Safe to sell', use: 'Use it' };
function Bag({ which }: { which: Which }) {
  const [q, setQ] = useState(''), [what, setWhat] = useState(''), list = ITEMS[which].filter(x => (!what || x.keep === what) && matches([x.name, x.use, x.from, x.also, x.kind].join(' '), q)), kinds = [...new Set(ITEMS[which].map(x => x.kind!))];
  return (
    <div className="hk-wishes">
      <div className="aa-tools"><Search what={`${ITEMS[which].length} items`} value={q} set={setQ} /><Seg label="What to do with it" items={[['', 'All'], ...Object.entries(WHAT)]} value={what} pick={setWhat} /></div>
      {list.length ? kinds.map(k => { const mine = list.filter(x => x.kind === k); return mine.length > 0 && <section key={k} className="hk-board"><h3>{k}</h3><ul className="hk-bag">{mine.map(x => (
        <li key={x.name} id={slug(x.name)} className="aa-box"><span className="hk-face"><Art id={`item-${which === 'ss' ? 'ss-' : ''}${slug(x.name)}`} /></span><div><h4>{x.name}<i data-k={x.keep}>{WHAT[x.keep!]}</i></h4><p>{x.use}</p>{x.from && <p className="hk-way"><b>From:</b> {x.from}.</p>}{x.href && <Key small href={x.href} end="go">{x.link}</Key>}</div></li>
      ))}</ul></section>; }) : <None clear={() => { setQ(''); setWhat(''); }}>Nothing fits that.</None>}
    </div>
  );
}
export function Items() {
  const tabs = useWhich(), [which] = tabs;
  return (
    <HkPage tabs={tabs} checked="2026-12-30" title="What is it for" intro="Every item you wonder about: what it does, and whether you keep it, use it or sell it." sources={ITEM_SOURCES} noButtons noSpoilers>
      <Section id="items" title="Your bag" sub={which === 'hk' ? 'Relics are the only things you can sell without a second thought.' : 'Relics are the only things you can sell without a second thought. Most of the rest is waiting for one person.'}><Bag key={which} which={which} /></Section>
    </HkPage>
  );
}

/** Where Silksong keeps its saves on the other two, from Team Cherry's help page. */
const OTHERS = [['Mac', '~/Library/Application Support/unity.Team-Cherry.Silksong'], ['Linux', '~/.config/unity3d/Team Cherry/Hollow Knight Silksong']] as const;
export function Saves() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk', [, ...others] = SAVE_PLACES.hk;
  return (
    <HkPage checked={SAVES_CHECKED} tabs={tabs} title="Save files" intro="Start where you want, with a save another player made. PC only." sources={SAVE_SOURCES} noButtons noSpoilers>
      <SaveFiles key={which} kinds={SAVE_FILES[which]} places={[{ path: SAVE_PLACES[which][0][1] }]} risk="A new file takes the place of the slot it is named after."
        steps={[
          ['Close the game', 'Copy that whole folder to a safe place first. That copy is the only way back.'],
          ['Switch off cloud saves', 'If they stay on, your old file comes back.'],
          ['Name the file after a slot', hk ? 'user1.dat is the first slot, user4.dat the last. Then put it in the folder.' : 'Open the folder with your Steam number. user1.dat is the first slot, user4.dat the last.'],
          ['Start the game', 'Pick that slot.'],
        ]}>
        <Fold title="Your old save comes back">The cloud put it there. Switch off cloud saves for this game, then put the new file in again.</Fold>
        <Fold title="You play on a Mac or on Linux">Your saves are in another folder there.{hk ? others.map(([name, path]) => <Paste key={name} tag={name} text={path} />) : OTHERS.map(([name, path]) => <Paste key={name} tag={name} text={path} />)}</Fold>
      </SaveFiles>
    </HkPage>
  );
}
