// The pages of the smaller tools. Words in more.ts, charms.ts and fights.ts; places from the map.
import { useEffect, useState } from 'react';
import { Challenge, Controls, ItemFor, Missable, PuzzleCard, SaveFiles, Section, Seg, Spoiler, Steps, Tips, type MapPin } from '~/sections/aaa';
import { Cards, type Card } from './Cards';
import { CHARM_BUILDS, CHARMS, TOOL_BUILDS } from './charms';
import type { Which } from './data';
import { FIGHT, MAIN } from './fights';
import { HkPage, useWhich } from './HkPage';
import { MAP_SOURCES, PINS } from './map';
import { CONTROLS, DARES, ENDINGS, ENDING_SOURCES, FIXES, FIX_SOURCES, ITEMS, ITEM_SOURCES, PAIN, PAIN_SOURCES, PAIN_TIPS, PANTHEONS, PANTHEON_SOURCES, RUN_SOURCES, SONGS, SONG_SOURCES } from './more';
import { REELBUGS } from './reelbugs';
import { SAVE_PLACES, SAVE_SOURCES, SEA_PUZZLES } from './tools';

const T = '/hollow-knight/tools/';
const of = (w: Which, kind: string) => PINS[w].filter(p => p.kind === kind);
const card = (p: MapPin, x: Partial<Card>): Card => ({ id: p.id, name: p.name, tag: p.also ?? '', where: p.how, needs: p.needs, gets: p.gets, also: p.also, ...x });
const act = (p: MapPin) => { const n = String(p.needs ?? ''), sea = p.sheet === 'ss-sea'; return sea ? 'Sea of Sorrow' : /Act 3/.test(n) || /Act 3/.test(String(p.how)) ? 'Act 3' : /Act 2/.test(n) ? 'Act 2' : 'Act 1'; };

const DREAM = new Set('boss-elder-hu boss-xero boss-gorb boss-marmu boss-no-eyes boss-galien boss-markoth'.split(' ')), AGAIN = new Set('boss-failed-champion boss-soul-tyrant boss-lost-kin boss-white-defender boss-grey-prince-zote'.split(' '));
const BOSSES: Record<Which, Card[]> = {
  hk: of('hk', 'boss').map(p => card(p, { tag: DREAM.has(p.id) ? 'Warrior Dreams' : AGAIN.has(p.id) ? 'In a dream' : 'Bosses', note: MAIN.has(p.id) ? 'Story' : undefined, text: FIGHT[p.id] })),
  ss: of('ss', 'boss').map(p => { const a = act(p); return card(p, { tag: a, hush: a === 'Act 3' || p.id === 'ss-boss-plasmidia' || p.id === 'ss-boss-silk', note: MAIN.has(p.id) ? 'Story' : undefined, text: FIGHT[p.id], href: p.id === 'ss-boss-last-judge' ? ['The whole fight', T + 'last-judge'] : undefined }); }),
};
export function Bosses() {
  const tabs = useWhich(), [which] = tabs;
  return (
    <HkPage tabs={tabs} title="Bosses" intro="Where each one is, what you need, what you get and how to win." sources={MAP_SOURCES} noButtons>
      <Section id="bosses" title={which === 'hk' ? 'All bosses on the map' : 'All 46 on the map'} sub={which === 'hk' ? 'Story means you have to beat it to finish the game, or it stands in the usual way. Tick the ones you beat.' : 'The names of later ones stay hidden until you turn spoilers on. Tick the ones you beat.'}>
        <Cards key={which} cards={BOSSES[which]} what="bosses" done="Beaten" />
      </Section>
    </HkPage>
  );
}

const SPELLS = new Set('spirit soul dive dark wraiths shriek'.split(' ')), ARTS = new Set('cyclone dash-slash great-slash'.split(' ')), SILK = new Set('silkspear thread-storm cross-stitch sharpdart rune-rage pale-nails'.split(' ').map(x => 'ss-' + x));
const ABILITIES: Record<Which, Card[]> = {
  hk: of('hk', 'ability').map(p => card(p, { tag: SPELLS.has(p.id) ? 'Spells' : ARTS.has(p.id) ? 'Nail arts' : 'Abilities' })),
  ss: of('ss', 'ability').map(p => card(p, { tag: SILK.has(p.id) ? 'Silk skills' : 'Abilities', hush: act(p) === 'Act 3' })),
};
export function Abilities() {
  const tabs = useWhich(), [which] = tabs;
  return (
    <HkPage tabs={tabs} title="Abilities" intro="Every power, in the order most people find it, and how to get there." sources={MAP_SOURCES}>
      <Section id="abilities" title="All abilities" sub="The way starts at the closest bench. Tick the ones you have."><Cards key={which} cards={ABILITIES[which]} what="abilities" done="Have it" /></Section>
      <Section id="buttons" title="Your buttons" sub="As the game sets them. You can change all of them in its options."><div className="aa-box hk-pad"><Controls key={which} rows={CONTROLS[which]} /></div></Section>
    </HkPage>
  );
}

const CHARM_CARDS: Card[] = CHARMS.map(([n, does, kind], i) => {
  const id = i === 35 ? 'white-king' : `charm-${i + 1}`, p = PINS.hk.find(x => x.id === id)!;
  return card(p, { id: `charm-${i + 1}`, pin: id, name: i === 35 ? 'Kingsoul' : p.name, tag: kind, note: `${n} ${n === 1 ? 'notch' : 'notches'}`, text: does, gets: undefined, where: i === 35 ? 'Two halves: one from the White Lady in Queen’s Gardens, one at the end of the White Palace.' : p.how, href: i === 35 ? ['The other half', '/hollow-knight/map?pin=white-queen'] : undefined });
});
const TOOL_CARDS: Card[] = of('ss', 'tool').map(p => card(p, { tag: act(p), hush: act(p) === 'Act 3', gets: undefined, text: String(p.gets ?? '').startsWith('The tool ') ? undefined : p.gets }));
const cost = (list: readonly number[]) => list.reduce((s, n) => s + CHARMS[n - 1][0], 0);
export function Builds() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage tabs={tabs} title={hk ? 'Charms and builds' : 'Tools and builds'} intro={hk ? 'What all 40 do, what they cost to wear, where they are, and sets that work together.' : 'Every tool and where it is, and sets that fit a crest.'} sources={[...MAP_SOURCES, ...BUILD_SOURCES[which]]} noButtons noSpoilers={hk}>
      <Section id="builds" title="Sets that work" sub={hk ? 'You start with 3 notches and end with 11. Swap a charm you don’t have yet for one you do.' : 'A crest decides how many tools of each color fit. Leave out what has no slot yet.'}>
        <ul className="hk-row">{hk ? CHARM_BUILDS.map(([name, say, list]) => <li key={name} className="aa-box"><h3>{name}</h3><small>{cost(list)} notches</small><p>{say}</p><ul>{list.map(n => <li key={n}>{CHARM_CARDS[n - 1].name}</li>)}</ul></li>)
          : TOOL_BUILDS.map(([name, crest, say, list]) => <li key={name} className="aa-box"><h3>{name}</h3><small>{crest}</small><p>{say}</p><ul>{list.map(n => <li key={n}>{n}</li>)}</ul></li>)}</ul>
      </Section>
      <Section id="all" title={hk ? 'All 40 charms' : 'All tools'} sub="Tick the ones you have. It is the same tick as on the map and in Save Check."><Cards key={which} cards={hk ? CHARM_CARDS : TOOL_CARDS} what={hk ? 'charms' : 'tools'} done="Have it" /></Section>
    </HkPage>
  );
}
const BUILD_SOURCES = {
  hk: [['Pindrop: charm costs', 'https://pindrop.gg/hollow-knight/charms'], ['Indie Game Culture: charms', 'https://indiegameculture.com/guides/hollow-knight-charms-guide'], ['Game Rant: charm sets', 'https://gamerant.com/hollow-knight-best-charm-combo-builds/']],
  ss: [['The Escapist: best crests', 'https://www.escapistmagazine.com/best-crests-hollow-knight-silksong/'], ['Game8: crests', 'https://game8.co/games/Hollow-Knight-Silksong/archives/549953'], ['PCGamesN: tools', 'https://www.pcgamesn.com/hollow-knight-silksong/tools']],
} as const;

export function Endings() {
  const tabs = useWhich(), [which] = tabs;
  return (
    <HkPage tabs={tabs} title="Endings" intro="Every ending and how to see it. All of it is a spoiler, so tap to open." sources={ENDING_SOURCES} noButtons>
      <Section id="order" title="Do them in this order"><Tips tips={which === 'hk' ? [['The plain one first', 'One ending is gone for good once you carry a certain charm. Finish the game once before you look for it.'], ['One fight, three endings', 'You can go back in and choose again. The game puts you at the bench before the last fight.'], ['The big one last', 'One ending needs the hardest challenge in the game. You see everything else without it.']] : [['Two are only in Act 2', 'Look at the third card before you start the last part of the story.'], ['The game goes on', 'After the first endings you load your save and stand before the last fight again.'], ['Act 3 is worth it', 'It has new bosses, a new ability and the real ending.']]} /></Section>
      <Section id="all" title={which === 'hk' ? 'All six' : 'All five'} sub="Tap one to see its name and how to get it."><ul className="hk-row" key={which}>{ENDINGS[which].map((e, i) => <li key={e.name} className="aa-box"><h3>Ending {i + 1}</h3><Spoiler what="Its name and how to get it"><h3>{e.name}</h3><p>{e.how}</p>{e.needs && <p><b>You need:</b> {e.needs}.</p>}{e.lose && <div className="hk-gap"><Missable title="Watch out">{e.lose}</Missable></div>}</Spoiler></li>)}</ul></Section>
    </HkPage>
  );
}

export const Songs = () => (
  <HkPage only="ss" title="Songs and bells" intro="The three parts of the Citadel’s song, the pillar puzzle and every bell, answer first." sources={SONG_SOURCES} noButtons noSpoilers>
    <Section id="songs" title="The song of the Citadel" sub="Most people do them in this order.">{SONGS.map((p, i) => <PuzzleCard key={p.id} {...p} shot={p.id} n={i + 1} tick />)}</Section>
    <Section id="reef" title="The bells of the reef" sub="From Sea of Sorrow."><PuzzleCard {...SEA_PUZZLES[1]} shot={SEA_PUZZLES[1].id} tick /></Section>
  </HkPage>
);

export const Pain = () => (
  <HkPage only="hk" title="Path of Pain" intro="Four rooms of saws and thorns behind a wall in the White Palace. This is room by room." sources={PAIN_SOURCES} noButtons noSpoilers>
    <Section id="before" title="Before you go in" sub="It gives you nothing you need. Do it because it is there."><Tips tips={PAIN_TIPS} /></Section>
    <Section id="rooms" title="Room by room">{PAIN.map(p => <PuzzleCard key={p.id} {...p} shot={p.id} tick />)}</Section>
  </HkPage>
);

export const Pantheons = () => (
  <HkPage only="hk" title="Pantheons" intro="Godhome’s five rows of bosses, in order, and what each one opens." sources={PANTHEON_SOURCES} noButtons>
    <Section id="in" title="How to get in"><PuzzleCard id="godhome" title="Open Godhome" answer="Take a Simple Key to the coffin in the Junk Pit, west of the Royal Waterways. Take the Godtuner, then use the Dream Nail on the Godseeker who comes out." needs="A Simple Key and the Dream Nail" map="/hollow-knight/map?pin=godtuner" gets="1% for the Godtuner, and 1% for each of the first four pantheons" /></Section>
    <Section id="four" title="The first four" sub="Ten bosses each, with benches on the way. You only meet bosses you have beaten before.">
      <ul className="hk-row">{PANTHEONS.map(([name, say, list]) => <li key={name} className="aa-box"><h3>{name}</h3><small>{say}</small><ol>{list.map(b => <li key={b}>{b}</li>)}</ol></li>)}</ul>
    </Section>
    <Section id="five" title="Pantheon of Hallownest" sub="All of the above in one go. It counts for an ending, not for the 112%.">
      <Spoiler what="What changes and who waits at the end"><p>You need Void Heart and the first four pantheons. Hornet’s second fight comes right after Sly, and Galien comes after Broken Vessel. The Mantis Lords come back as the Sisters of Battle and Nosk has wings. The last fight is Absolute Radiance.</p></Spoiler>
      <div className="hk-gap"><Tips tips={[['Practice in the Hall of Gods', 'Fight one boss at a time, as often as you like.'], ['Bindings help you too', 'Win the first four pantheons with bindings and blue masks wait for you at the resting places of the fifth.'], ['Set your charms for the hard ones', 'You can change them at every bench on the way.']]} /></div>
    </Section>
  </HkPage>
);

export function Runs() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage tabs={tabs} title="Steel Soul and speedruns" intro="One life, or against the clock: the rules, what you get and a plan." sources={RUN_SOURCES} noButtons noSpoilers>
      <Section id="steel" title="Steel Soul">
        <PuzzleCard id="steel-soul" title="One life" answer="When you die, the save is gone. No shade, no second try." when={hk ? 'After you finish the game once' : 'After you finish the game once, or right away with a code'} gets={hk ? 'Two achievements: one for finishing, one for 100%' : 'Two achievements: one for finishing, one for 100%. Shell Satchel, a tool that only exists in this mode, lies in Wormways'}
          steps={hk ? undefined : ['Open Extras in the main menu.', 'Press up, down, up, down, left, right, left, right.', 'The screen flashes white. Start a new game and choose Steel Soul.']} />
        <div className="hk-gap"><Tips tips={hk ? [['Take the safe order', 'Mask shards, nail upgrades and charms first, bosses after that.'], ['Leave what you don’t need', 'You can finish without the Colosseum and without dreams of bosses.'], ['Dreams don’t kill', 'If you lose inside a dream you just wake up. Warrior Dreams and the fights in Godhome are safe.'], ['Spikes and acid cost one mask', 'Heal before every jump over them.']] : [['Learn the traps first', 'Some benches bite. Look at our map before you sit down.'], ['Get tools early', 'Fractured Mask saves you once between two rests.'], ['Masks before the Citadel', 'Pick up the easy shards of Act 1 before you climb.'], ['Two doors', 'You can enter the Citadel past the Last Judge or past Phantom. Take the one you know better.']]} /></div>
      </Section>
      <Section id="fast" title="Against the clock" sub="Time only runs while you play. Quit to the menu when you need a break."><ul className="hk-row">{(hk ? [['Under 10 hours', 'Finish the game with any ending.'], ['Under 5 hours', 'The same. If you make it, you get the first one too.'], ['100% in 20 hours', 'All of the 100%. You don’t need the last 12%.']] : [['Under 5 hours', 'Finish the game with any ending. Grand Mother Silk is enough.'], ['100% in 30 hours', 'All of the 100%. Sea of Sorrow is not needed.']]).map(([a, b]) => <li key={a} className="aa-box"><h3>{a}</h3><p>{b}</p></li>)}</ul></Section>
      <Section id="plan" title="A simple plan"><div className="aa-box hk-pad"><Steps key={which} steps={hk ? [['Straight to the False Knight', 'Then Greenpath for the Mothwing Cloak.'], ['Mantis Claw', 'Through the Fungal Wastes. Skip the Mantis Lords for now.'], ['City of Tears', 'Soul Master gives you Desolate Dive.'], ['Crystal Heart and the Dream Nail', 'They are close to each other.'], ['Three Dreamers', 'Herrah in Deepnest, Lurien in the City, Monomon behind Isma’s Tear.'], ['The Black Egg Temple', 'One fight and you are done.']] : [['Bell Beast', 'Now you can travel by bellway.'], ['Swift Step, Drifter’s Cloak, Cling Grip', 'Deep Docks, Far Fields, Shellwood.'], ['Widow', 'She guards the Needolin. Ring every bellshrine you pass.'], ['The Citadel', 'Past the Last Judge, then Clawline in the Underworks.'], ['Three melodies', 'Vaultkeeper, Architect, Conductor.'], ['The Cradle', 'Lace, then Grand Mother Silk.']]} /></div></Section>
    </HkPage>
  );
}

const PLACES = [['Bone Bottom', /Bone Bottom wish/], ['Bellhart', /Bellhart/], ['Songclave', /Songclave/], ['Pharloom Bay', /Pharloom Bay|Scratch|Peep/]] as const;
const WISHES: Card[] = of('ss', 'wish').map(p => { const by = `${p.how} ${p.gets ?? ''}`; return card(p, { tag: p.sheet === 'ss-sea' ? 'Pharloom Bay' : PLACES.find(([, x]) => x.test(by))?.[0] ?? 'From people', hush: act(p) === 'Act 3' }); });
export const Wishes = () => (
  <HkPage only="ss" title="Wishes" intro="All the wishes, who gives them, when they show up and what you get." sources={MAP_SOURCES} noButtons>
    <Section id="soon" title="Do these in time"><Missable title="Some wishes move or end in Act 3">In Act 3, Pebb’s and Mort’s goods are at Grindle’s. The fight with Garmond and Zaza is only in Act 2. And before you start Silk and Soul, look at the ending that needs the curse.</Missable></Section>
    <Section id="all" title="All wishes" sub="Names from Act 3 stay hidden until you turn spoilers on. Tick the ones you finished."><Cards cards={WISHES} what="wishes" /></Section>
  </HkPage>
);

const slug = (n: string) => n.toLowerCase().replace(/’/g, '').replace(/[^a-z0-9]+/g, '-');
const BUGS: Card[] = ([['line', 'Linecaster'], ['lava', 'Lava Lure'], ['life', 'Lifeblood Lure']] as const).flatMap(([k, tag]) => REELBUGS[k].map(([name, where]) => ({ id: 'ss-reelbug-' + slug(name), name, tag, where: where + '.' })));
export const Reelbugs = () => (
  <HkPage only="ss" title="Reelbugs" intro="All 60 catches of Sea of Sorrow and where to cast your line." sources={[['Silksong Completionist (MIT)', 'https://github.com/br3zzly/silksong-completionist'], ['Open randomizer data (MIT)', 'https://github.com/BatatVideoGames/silksong-archipelago-randomizer']]} noButtons noSpoilers>
    <Section id="how" title="Four steps" sub="Bring every new kind to Saltservant Scratch in Saltbreak Manor.">
      <ul className="hk-row">{[['Start', 'Talk to Scratch. You get the Linecaster, and 47 kinds are open to you. The first 12 earn a Memory Locket.'], ['22 kinds', 'You get the Lava Lure. Eight more live in lava.'], ['36 kinds', 'You get the Bedchamber Key. Upstairs lies the Lifeblood Lure, for the last five.'], ['All 60', 'You get Reeler’s Memento.']].map(([a, b]) => <li key={a} className="aa-box"><h3>{a}</h3><p>{b}</p></li>)}</ul>
    </Section>
    <Section id="all" title="All 60" sub="Tick what you caught. Save Check can do it for you from your save."><Cards cards={BUGS} what="reelbugs" done="Caught" plain /></Section>
  </HkPage>
);

export function Items() {
  const tabs = useWhich(), [which] = tabs;
  return (
    <HkPage tabs={tabs} title="What is it for" intro="Tap an item and see who wants it, what it does and whether you can sell it." sources={ITEM_SOURCES} noButtons noSpoilers>
      <Section id="items" title="Items"><ItemFor key={which} items={ITEMS[which]} /></Section>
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
