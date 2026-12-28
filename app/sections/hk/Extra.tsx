// The Archive's pages and the smaller tools. Words in more.ts and fights.ts; places from the map; the charm screen is Builds.tsx.
import { useEffect, useState } from 'react';
import { Challenge, Controls, Icon, Key, mapLink, matches, Missable, None, Parts, PuzzleCard, SaveFiles, Search, Section, Seg, Steps, Tips, to, useSpoilers, useTicks, type MapPin } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { HK, type Which } from './data';
import { FIGHT, MAIN } from './fights';
import { INSIDE, LOSE } from './guide-texts';
import home from './home.json';
import { Art, HkPage, useWhich } from './HkPage';
import { act, late, MAP_SOURCES, PINS } from './mapData';
import { CODE, CONTROLS, DARES, DOES, ENDINGS, ENDING_SOURCES, FIXES, FIX_SOURCES, ITEMS, ITEM_SOURCES, PLAN, RUN_SOURCES, SONGS, SONG_SOURCES, TIMES, WISH_KIND } from './more';
import { REELBUGS } from './reelbugs';
import { JUDGE, JUDGE_SOURCES, REEF_BELLS, SAVE_PLACES, SAVE_SOURCES } from './toolData';
import { Wall, type Thing } from './Wall';

const T = '/hollow-knight/tools/';
const of = (w: Which, kind: string) => PINS[w].filter(p => p.kind === kind);
const slug = (n: string) => n.toLowerCase().replace(/’/g, '').replace(/[^a-z0-9]+/g, '-');

/** An achievement's own picture and the share of Steam players who have it. */
function cup(which: Which, name: string) {
  const g = home[which === 'hk' ? 0 : 1], [w, h] = g.sheet, [, share, x, y, s] = g.cups.find(c => c[0] === name) as [string, number, number, number, number], pc = (v: number) => +(v * 100).toFixed(3) + '%';
  return { share, pic: <i className="hk-cup" aria-hidden="true" style={{ backgroundImage: `url(${withBase(`/aaa/home/${which}/cups.webp`)})`, backgroundPosition: `${pc(x / (w - s))} ${pc(y / (h - s))}`, backgroundSize: `${pc(w / s)} ${pc(h / s)}` }} /> };
}

const DREAM = new Set('boss-elder-hu boss-xero boss-gorb boss-marmu boss-no-eyes boss-galien boss-markoth'.split(' ')), AGAIN = new Set('boss-failed-champion boss-soul-tyrant boss-lost-kin boss-white-defender boss-grey-prince-zote'.split(' '));
const ACTS = ['Act 1', 'Act 2', 'Act 3', 'Sea of Sorrow'];
const boss = (p: MapPin, group: string, x: Partial<Thing> = {}): Thing => ({ id: p.id, name: p.name, group, tags: MAIN.has(p.id) ? ['Story'] : [], text: FIGHT[p.id], where: p.how, needs: p.needs, gets: p.gets, also: p.also, ...x });
const BOSSES: Record<Which, Thing[]> = {
  hk: of('hk', 'boss').map(p => boss(p, DREAM.has(p.id) ? 'Warrior Dreams' : AGAIN.has(p.id) ? 'In a dream' : 'Bosses')),
  ss: of('ss', 'boss').map(p => boss(p, act(p), { hush: late(p), href: p.id === 'ss-boss-last-judge' ? ['The whole fight', T + 'bosses#last-judge'] : undefined })).sort((a, b) => ACTS.indexOf(a.group) - ACTS.indexOf(b.group)),
};
export function Bosses() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage tabs={tabs} title="Bosses" intro={hk ? 'All 32. Tap one to see how to win, where it is and what you get.' : 'All 46. Tap one to see how to win, where it is and what you get.'} sources={hk ? MAP_SOURCES : [...MAP_SOURCES, ...JUDGE_SOURCES]} noButtons noSpoilers={hk}>
      <Section id="bosses" title="Pick your fight" sub={hk ? 'Story means it stands in the way to the end of the game. The others are up to you.' : 'Story means it stands in the way to the end of the game. Later ones stay hidden until you show them.'}>
        <Wall key={which} things={BOSSES[which]} what="bosses" done="Beaten" round />
      </Section>
      {!hk && <Section id="last-judge" title="The Last Judge, step by step" sub="The boss at the gate of the Citadel. Four in ten players on Steam stopped here.">{JUDGE.map((p, i) => <PuzzleCard key={p.id} {...p} shot={p.id} n={i + 1} />)}</Section>}
    </HkPage>
  );
}

const POWERS: Record<Which, readonly (readonly [name: string, sub: string, ids: readonly string[]])[]> = {
  hk: [['Abilities', 'They open the ways you could not take before. This is the order most people find them in.', 'dash claw heart wings isma shade dream-nail'.split(' ')], ['Spells', 'Three spells, and a stronger one of each.', 'spirit soul dive dark wraiths shriek'.split(' ')], ['Nail arts', 'Hold the attack button, then let go. Each nailmaster teaches you one.', 'cyclone dash-slash great-slash'.split(' ')]],
  ss: [['Abilities', 'They open the ways you could not take before. This is the order most people find them in.', 'dash drift cling needolin strike clawline fay soar sylphsong everbloom'.split(' ').map(x => 'ss-' + x)], ['Silk skills', 'Strong attacks that cost silk. You carry one at a time.', 'silkspear thread-storm cross-stitch sharpdart rune-rage pale-nails'.split(' ').map(x => 'ss-' + x)]],
};
const UPGRADE = new Set(['soul', 'dark', 'shriek', 'shade']);
function Powers({ which }: { which: Which }) {
  const t = useTicks(), [all] = useSpoilers(), [shown, show] = useState<readonly string[]>([]);
  return POWERS[which].map(([name, sub, ids]) => (
    <Section key={name} id={slug(name)} title={name} sub={sub}><ul className="hk-powers">{ids.map(id => {
      const p = PINS[which].find(x => x.id === id)!, shut = late(p) && !all && !shown.includes(id), has = t.has(id);
      return shut ? <li key={id} className="aa-box is-shut"><span className="hk-face"><b>?</b></span><div><h3>Only in Act 3</h3><p>Its name gives away part of the story.</p><Key small icon="eye" onClick={() => show(s => [...s, id])}>Show it</Key></div></li>
        : <li key={id} id={id} className={'aa-box' + (has ? ' is-done' : '')}><span className="hk-face"><Art id={id} /></span><div>
          <header><h3>{p.name}</h3>{UPGRADE.has(id) && <span className="aa-tag">Stronger</span>}<button type="button" className="aa-tick" aria-pressed={has} aria-label={`Have it: ${p.name}`} onClick={() => t.toggle(id)}><Icon n="check" /></button></header>
          <p>{p.gets ?? DOES[id]}</p>
          <p className="hk-way">{p.how}{p.needs && <> <b>You need:</b> {p.needs}</>}</p>
          <a className="aa-link" {...to(mapLink(HK, id))}><Icon n="pin" />On the map</a>
        </div></li>;
    })}</ul></Section>
  ));
}
export function Abilities() {
  const tabs = useWhich(), [which] = tabs;
  return (
    <HkPage tabs={tabs} title="Abilities" intro="Every power, what it does and how to get there from the closest bench." sources={MAP_SOURCES} noSpoilers={which === 'hk'}>
      <Powers key={which} which={which} />
      <Section id="buttons" title="Your buttons" sub="As the game sets them. You can change all of them in its options."><div className="aa-box hk-pad"><Controls key={which} rows={CONTROLS[which]} /></div></Section>
    </HkPage>
  );
}

/** One ending: shut, only its blurred picture; open, how to get it. */
function Ending({ which, n, e }: { which: Which; n: number; e: (typeof ENDINGS)[Which][number] }) {
  const [all] = useSpoilers(), [one, show] = useState(false), c = cup(which, e.cup ?? e.name);
  return all || one ? <li className="aa-box hk-end">{c.pic}<div><h3>{e.name}</h3>{!e.cup && <small>Seen by {c.share}% on Steam</small>}<p>{e.how}</p>{e.needs && <p><b>You need:</b> {e.needs}.</p>}{e.lose && <Missable title="Watch out">{e.lose}</Missable>}</div></li>
    : <li><button type="button" className="aa-box hk-end is-shut" onClick={() => show(true)}>{c.pic}<span><b>Ending {n}</b><small>Tap to see its name and how to get it</small></span><Icon n="eye" /></button></li>;
}
export function Endings() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage tabs={tabs} title="Endings" intro="Every ending, how to see it, and the few things you can lose on the way. All of it stays shut until you tap." sources={ENDING_SOURCES} noButtons>
      <Section id="all" title={hk ? 'All six' : 'All five'} sub={hk ? 'Do the first one first: it is gone for good once you carry a certain charm. After the last fight you can go back in and choose again.' : 'Look at the third one before you start the last part of the story. After the first endings your save goes on, just before the last fight.'}><ul className="hk-ends" key={which}>{ENDINGS[which].map((e, i) => <Ending key={e.name} which={which} n={i + 1} e={e} />)}</ul></Section>
      <Section id="lose" title="What you can lose" sub="Very little is ever gone. This is all of it. Charms, tools, crests, masks, grubs and fleas wait for you."><div className="hk-lose">{LOSE[which].map(([title, text, before]) => <Missable key={title} title={title} before={before}>{text}</Missable>)}</div></Section>
    </HkPage>
  );
}

const [GATE, VAULT, CORE, HALL, THREE] = SONGS;
export const Songs = () => (
  <HkPage only="ss" title="Songs and bells" intro="The three parts of the Citadel’s song, the pillar puzzle and every bell, answer first." sources={SONG_SOURCES} noButtons noSpoilers>
    <Section id="songs" title="The song of the Citadel" sub="First the gate, then the three parts in any order, then the lift. Most people take them like this.">
      <div className="hk-songs">{[GATE, VAULT, CORE, HALL, THREE].map((p, i) => <PuzzleCard key={p.id} {...p} n={i + 1} tick pic={<span className="hk-glyph">{(p === THREE ? [VAULT, CORE, HALL] : p === GATE ? [] : [p]).map(x => <Art key={x.id} id={x.id} />)}{p === GATE && [1, 2, 3, 4, 5].map(k => <Art key={k} id="item-ss-silver-bell" />)}</span>} />)}</div>
    </Section>
    <Section id="reef" title="The bells of the reef" sub="From Sea of Sorrow. Read the riddle first, then hit each bell this often. They show you the way to Scourer’s Fort.">
      <ol className="hk-bells" aria-label="How often to hit each bell">{REEF_BELLS.map(([name, n, note]) => <li key={name} className="aa-box"><Art id="item-ss-silver-bell" /><b>{n}×</b><strong>{name}</strong>{note && <span>{note}</span>}</li>)}</ol>
    </Section>
  </HkPage>
);

const ARROW = { up: 'M12 19V5M6 11l6-6 6 6', down: 'M12 5v14M6 13l6 6 6-6', left: 'M19 12H5M11 6l-6 6 6 6', right: 'M5 12h14M13 6l6 6-6 6' } as const;
export function Runs() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage tabs={tabs} title="Steel Soul and speedruns" intro="One life, or against the clock: how to start, what you get and a plan." sources={RUN_SOURCES} noButtons noSpoilers>
      <Section id="steel" title="One life" sub={hk ? 'When you die, the save is gone. The mode opens after you finish the game once.' : 'When you die, the save is gone. The mode opens after you finish the game once, or right away with a code.'}>
        {!hk && <div className="aa-box hk-code"><h3>The code</h3><p>Open Extras in the main menu and press these. The screen flashes white. Then start a new game and choose Steel Soul.</p><ol aria-label={CODE.join(', ')}>{CODE.map((k, i) => <li key={i} title={k}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={ARROW[k]} /></svg></li>)}</ol></div>}
        <Tips tips={hk ? [['Take the safe order', 'Mask shards, nail upgrades and charms first, bosses after that.'], ['Leave what you don’t need', 'You can finish without the Colosseum and without dreams of bosses.'], ['Dreams don’t kill', 'If you lose inside a dream you just wake up. Warrior Dreams and the fights in Godhome are safe.'], ['Spikes and acid cost one mask', 'Heal before every jump over them.']] : [['Learn the traps first', 'Some benches bite. Look at our map before you sit down.'], ['Get tools early', 'Fractured Mask saves you once between two rests.'], ['Masks before the Citadel', 'Pick up the easy shards of Act 1 before you climb.'], ['Two doors', 'You can enter the Citadel past the Last Judge or past Phantom. Take the one you know better.']]} />
      </Section>
      <Section id="fast" title="What you can earn" sub="The clock only runs while you play. Quit to the menu when you need a break."><ul className="hk-times">{TIMES[which].map(([name, title, text]) => { const c = cup(which, name); return <li key={name} className="aa-box">{c.pic}<div><h3>{title}</h3><p>{text}</p><small>{c.share}% of Steam players</small></div></li>; })}</ul></Section>
      <Section id="plan" title="A simple plan" sub="The shortest way most first runs take."><ol className="aa-box hk-plan" key={which}>{PLAN[which].map(([pics, title, text]) => <li key={title}><span>{pics.map(x => <Art key={x} id={x} />)}</span><div><b>{title}</b><p>{text}</p></div></li>)}</ol></Section>
    </HkPage>
  );
}

const PLACES = [['Bone Bottom', /Bone Bottom wish/], ['Bellhart', /Bellhart/], ['Songclave', /Songclave/], ['Pharloom Bay', /Pharloom Bay|Scratch|Peep/]] as const, BOARD = /^Take it from (?:the [\w ]+ wishwall|the couriers in Bellhart)\.\s*/;
const WISHES = of('ss', 'wish').map(p => {
  const by = `${p.how} ${p.gets ?? ''}`, place = p.sheet === 'ss-sea' ? 'Pharloom Bay' : PLACES.find(([, x]) => x.test(by))?.[0] ?? 'From people', area = `${p.also}. `, how = String(p.how).slice(area.length), rest = how.replace(BOARD, ''); // the heading says which board already
  const needs = String(p.needs ?? '').replace(/^Act \d(?:, | and )?/, '').replace(/\.$/, '');
  return { p, place, act: act(p), text: (rest === how ? p.also + '. ' : '') + rest, needs, kind: WISH_KIND[p.id.slice(8)] ?? 'wayfarer' };
});
function WishBoard() {
  const t = useTicks(), [all] = useSpoilers(), [shown, show] = useState<readonly string[]>([]), [q, setQ] = useState(''), [place, setPlace] = useState(''), [left, setLeft] = useState(false), places = [...PLACES.map(x => x[0]), 'From people'];
  const shut = (p: MapPin) => late(p) && !all && !shown.includes(p.id), n = WISHES.filter(w => t.has(w.p.id)).length;
  const list = WISHES.filter(w => (!place || w.place === place) && (!left || !t.has(w.p.id)) && matches(shut(w.p) ? w.act : [w.p.name, w.text, w.p.gets, w.place, w.act].join(' '), q));
  return (
    <div className="hk-wishes">
      <div className="aa-tools"><Search what={`${WISHES.length} wishes`} value={q} set={setQ} /><Seg label="Which board" items={[['', 'All'], ...places.map(x => [x, x] as const)]} value={place} pick={setPlace} /><Key pressed={left} onClick={() => setLeft(!left)}>{left ? 'Show all' : 'Only what is left'}<b className="hk-n">{n}/{WISHES.length}</b></Key></div>
      {list.length ? places.map(g => { const mine = list.filter(w => w.place === g && !shut(w.p)), hidden = list.filter(w => w.place === g && shut(w.p)); return mine.length + hidden.length > 0 && <section key={g} className="hk-board"><h3>{g}</h3><ul className="aa-box">{mine.map(({ p, text, needs, act: a, kind }) => { const has = t.has(p.id); return (
        <li key={p.id} id={p.id} className={has ? 'is-done' : ''}><Art id={'quest-' + kind} /><div><h4>{p.name}{a !== 'Act 1' && a !== 'Sea of Sorrow' && <span className="aa-tag">{a}</span>}</h4><p><i>{kind.replace('-', ' ')}.</i> {text} {needs && <>You need {needs}.</>}</p>{p.gets && <p className="hk-get">You get: {p.gets}</p>}</div>
          <a className="hk-pin" {...to(mapLink(HK, p.id))} aria-label={`${p.name} on the map`} title="On the map"><Icon n="pin" /></a><button type="button" className="aa-tick" aria-pressed={has} aria-label={`Done: ${p.name}`} onClick={() => t.toggle(p.id)}><Icon n="check" /></button></li>
      ); })}{hidden.length > 0 && <li className="is-shut"><Icon n="hide" /><div><h4>{hidden.length} more in Act 3</h4><p>Their names give away part of the story.</p></div><Key small icon="eye" onClick={() => show(s => [...s, ...hidden.map(w => w.p.id)])}>Show</Key></li>}</ul></section>; }) : <None clear={() => { setQ(''); setPlace(''); setLeft(false); }}>{left && !q && !place ? 'Nothing left. You finished them all.' : 'Nothing fits that.'}</None>}
    </div>
  );
}
export const Wishes = () => (
  <HkPage only="ss" title="Wishes" intro="Every wish, by the board it hangs on, and what you get for it." sources={[...MAP_SOURCES, ...INSIDE['act-3'].sources]} noButtons>
    <Section id="all" title="The wish boards" sub="The sign says what kind of wish it is, as in the game: a hunt, something to gather, something to give."><WishBoard /></Section>
    <Section id="act-3" title="How to get to Act 3" sub="The wish Silk and Soul opens the last third of the game."><Parts lead={INSIDE['act-3'].lead} parts={INSIDE['act-3'].parts} /></Section>
  </HkPage>
);

const LURES = [['line', 'With the Linecaster', 'ss-tool-linecaster'], ['lava', 'With the Lava Lure', 'item-ss-lava-and-lifeblood-lure'], ['life', 'With the Lifeblood Lure', 'item-ss-lava-and-lifeblood-lure']] as const;
const BUG_IDS = LURES.flatMap(([k]) => REELBUGS[k].map(([name]) => 'ss-reelbug-' + slug(name)));
const MARKS = [[12, 'A Memory Locket'], [22, 'The Lava Lure, for eight more in lava'], [36, 'The Bedchamber Key. The Lifeblood Lure lies upstairs, for the last five'], [60, 'Reeler’s Memento']] as const;
function CatchBook() {
  const t = useTicks(), n = t.count(BUG_IDS);
  return (
    <>
      <Section id="how" title="Your catch" sub="Talk to Saltservant Scratch in Saltbreak Manor to get the Linecaster. Bring back every new kind.">
        <ol className="aa-box hk-marks">{MARKS.map(([at, what], i) => { const from = i ? MARKS[i - 1][0] : 0, part = Math.min(1, Math.max(0, (n - from) / (at - from))); return <li key={at} className={n >= at ? 'is-in' : ''}><i><u style={{ transform: `scaleX(${part})` }} /></i><b>{Math.min(n, at)} of {at}</b><p>{what}</p></li>; })}</ol>
      </Section>
      {LURES.map(([k, title]) => <Section key={k} id={k} title={title} sub={k === 'line' ? 'Tap a reelbug when you have caught it. Save Check can do it for you from your save.' : k === 'lava' ? 'They live in lava. Fit the lure at a bench.' : 'Fit the lure at a bench.'}>
        <ul className="hk-bugs">{REELBUGS[k].map(([name, where]) => { const id = 'ss-reelbug-' + slug(name), has = t.has(id); return <li key={id}><button type="button" className="aa-box" aria-pressed={has} aria-label={`Caught: ${name}. ${where}`} onClick={() => t.toggle(id)}><Art id={id} /><span><b>{name}</b><small>{where}</small></span><i><Icon n="check" /></i></button></li>; })}</ul>
      </Section>)}
    </>
  );
}
export const Reelbugs = () => (
  <HkPage only="ss" title="Reelbugs" intro="All 60 catches of Sea of Sorrow and where to cast your line." sources={[['Silksong Completionist (MIT)', 'https://github.com/br3zzly/silksong-completionist'], ['Open randomizer data (MIT)', 'https://github.com/BatatVideoGames/silksong-archipelago-randomizer']]} noButtons noSpoilers>
    <CatchBook />
  </HkPage>
);

const WHAT = { keep: 'Keep it', sell: 'Safe to sell', use: 'Use it' };
const THINGS = (w: Which): Thing[] => ITEMS[w].map(x => ({ id: slug(x.name), art: `item-${w === 'ss' ? 'ss-' : ''}${slug(x.name)}`, name: x.name, group: x.kind!, tags: x.keep && [WHAT[x.keep]], text: x.use, where: x.from, also: x.also, href: x.href ? [x.link ?? 'Read more', x.href] : undefined }));
const ALL = { hk: THINGS('hk'), ss: THINGS('ss') };
export function Items() {
  const tabs = useWhich(), [which] = tabs;
  return (
    <HkPage tabs={tabs} title="What is it for" intro="Tap an item and see what it does, and whether you keep it, use it or sell it." sources={ITEM_SOURCES} noButtons noSpoilers>
      <Section id="items" title="Your bag" sub={which === 'hk' ? 'Relics are the only things you can sell without a second thought.' : 'Nothing here is worth selling. Most of it is waiting for one person.'}><Wall key={which} things={ALL[which]} what="items" noMap /></Section>
    </HkPage>
  );
}

export function Fix() {
  const [on, pick] = useState(FIXES[0].id), f = FIXES.find(x => x.id === on)!;
  useEffect(() => { const h = location.hash.slice(1); if (FIXES.some(x => x.id === h)) pick(h); }, []);
  return (
    <HkPage title="Fix my game" intro="Pick what is wrong, then go down the steps. Try the game after each one and stop when it works." sources={FIX_SOURCES} noButtons noSpoilers>
      <Section id="problem" title="What is wrong" sub="Both games on PC. Most of these are fixes players found, not the maker’s own.">
        <div className="aa-item-row hk-fix">
          <ul className="aa-item-l">{FIXES.map(x => <li key={x.id}><button type="button" aria-pressed={x.id === on} onClick={() => { pick(x.id); history.replaceState(history.state, '', '#' + x.id); }}>{x.name}</button></li>)}</ul>
          <article className="aa-box hk-pad" aria-live="polite"><h3>{f.name}</h3><p>{f.short}</p><Steps key={f.id} steps={f.steps} /></article>
        </div>
      </Section>
      <Section id="console" title="On a console" sub="Four things, in this order."><div className="aa-box hk-pad"><Steps steps={['Restart the console, not only the game.', 'Install the newest update of the game.', 'Free up some space.', 'Delete the game and install it again. On most consoles your save stays, but copy it to the cloud first.']} /></div></Section>
    </HkPage>
  );
}

export function Saves() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage tabs={tabs} title="Save files" intro="Start from someone else’s save, and where your own is kept." sources={SAVE_SOURCES} noButtons noSpoilers>
      <Section id="files" title="Save files" sub="The files come later. Where your own ones are, you can see now.">
        <SaveFiles key={which} files={hk ? [{ name: 'Just before the last fight', progress: 'Three Dreamers done, no Void Heart', version: 'PC' }, { name: '112%', progress: 'Everything done, all five pantheons open', version: 'PC' }, { name: 'Path of Pain', progress: 'At the balcony bench, with every ability', version: 'PC' }] : [{ name: 'Citadel gate', progress: 'Act 1 done, before the Last Judge', version: 'PC' }, { name: 'Before the last fight', progress: 'Act 2 done, every ending still open', version: 'PC' }, { name: 'Sea of Sorrow', progress: 'Beside the way in, Act 2', version: 'PC' }]}
          places={[...SAVE_PLACES[which].map(([name, path]) => ({ name, path })), ...(hk ? [] : [{ name: 'Mac', path: '~/Library/Application Support/unity.Team-Cherry.Silksong', sure: false }, { name: 'Linux', path: '~/.config/unity3d/Team Cherry/Hollow Knight Silksong', sure: false }])]}
          steps={['Close the game.', 'Turn off cloud saves for the game, or the old file comes back.', hk ? 'Name the new file user1.dat to user4.dat, for the slot you want.' : 'Open the folder with your Steam number. Name the new file user1.dat to user4.dat, for the slot you want.', 'Start the game and pick that slot.']} warn="A file that gets the name of one of your slots takes that slot’s place." />
      </Section>
    </HkPage>
  );
}
export const Dares = ({ which }: { which: Which }) => <Challenge key={which} dares={DARES[which]} />;
