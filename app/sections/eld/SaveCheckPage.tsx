// Tools: the save check. A PC player picks ER0000.sl2, it is read on their own device, and every list, the map and the quests are ticked from it.
import { useMemo } from 'react';
import { Page, Paste, SaveCheck, to, useSpoilers, useTicks, type SaveRead, Section } from '~/sections/aaa';
import { bestLevel, doneIn, journey, UNREAD, type SaveIds } from './check';
import { LIST_SOURCES, useOpenList, useSame } from './Checklist';
import { CHECKED, ELD } from './data';
import IDS from './data/saveids.json';
import { cups, groups } from './hundred';
import { useLevel, useMine } from './Mine';
import { TOP } from './level';
import { Item } from './pinRows';
import { QUESTS, stepId } from './questList';
import { readSave, type Character } from './save';
import './eld.css';

const ids = IDS as unknown as SaveIds, n = (v: number) => v.toLocaleString('en-US');
const STEPS = QUESTS.flatMap(q => q.s.map((_, i) => stepId(q, i)));
const time = (h: number) => `${Math.floor(h)} h ${Math.floor((h % 1) * 60)} min`;

export function SaveCheckPage() {
  const t = useTicks(), [, setMine] = useMine(), [, setLevel] = useLevel(), [open] = useSpoilers();
  const list = useMemo(() => [cups(open), ...groups(open)], [open]);
  useSame(); useOpenList();

  const show = (all: Character[], at: number): SaveRead => {
    const c = all[at], done = doneIn(c, ids), lap = journey(c, ids);
    // What the save can't say stays as you ticked it, and an achievement from an earlier journey is still yours.
    for (const id of UNREAD) if (t.has(id)) done.add(id);
    if (lap > 1) for (const x of cups(true).items) if (t.has(x.id)) done.add(x.id);
    const known = new Set(list.flatMap(g => g.items.map(x => x.id)));
    t.remove(STEPS.filter(id => !known.has(id) && !done.has(id)));
    t.add([...done].filter(id => !known.has(id))); // the pins and steps this page has no line for
    setMine(m => ({ ...m, v: c.stats.slice(3) as typeof m.v, up: bestLevel(c, ids) }));
    setLevel(o => ({ end: c.stats[2] || o.end, now: c.level, want: Math.min(TOP, Math.max(o.want, c.level + 10)) }));
    return {
      title: `${c.name}, level ${c.level}`,
      facts: [...(c.hours ? [['Played', time(c.hours)] as const] : []), ['Deaths', n(c.deaths)], ['Runes in hand', n(c.runes)], ['Journey', String(lap)]],
      done: [...done],
      note: lap > 1 ? `This is journey ${lap}. Bosses, graces, quests and Great Runes start over with every journey, so those lists show this one. What you own counts from all of them.` : 'The map, the quests and the item list are ticked from this save too, and the weapon list knows your stats.',
      who: all.map((x, i) => ({ name: x.name || `Slot ${x.slot + 1}`, read: () => show(all, i) })), at,
    };
  };
  const read = async (file: File) => {
    let all: Character[];
    try { all = readSave(await file.arrayBuffer()); } catch { throw new Error('This is not an Elden Ring save. Pick the file called ER0000.sl2.'); }
    if (!all.length) throw new Error('There is no character in this save.');
    // The one played the longest is the one they came for.
    return show(all, all.reduce((a, c, i) => (c.hours > all[a].hours ? i : a), 0));
  };

  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} title="Save check" art="/aaa/elden-ring/photos/feast-hall.webp" intro="Pick your save and see what you still miss: bosses, graces, quests, items and achievements. Free, all of it, and your save never leaves this device."
      sources={[...LIST_SOURCES, ['The save’s layout: er-save-parser, an open package', 'https://www.npmjs.com/package/@zebbedaja/er-save-parser'], ['TechRadar: where the save is', 'https://www.techradar.com/how-to/where-to-find-your-elden-ring-save-file-location-on-pc']]} noButtons>
      <Section id="check" title="What you miss" sub="A pin opens the place on the map.">
        <SaveCheck lazy groups={list} read={read} accept=".sl2,.co2,.bak" where={<>
          <p>The file is called ER0000.sl2. With Seamless Co-op it is ER0000.co2, in the same folder.</p>
          <Paste tag="Windows" text="%APPDATA%\EldenRing" />
          <p>Press the Windows key and R together, paste that, and open the folder with the long number.</p>
        </>} />
      </Section>
      <Section id="ask" title="Good to know"><ul className="eld-cards is-two">
        <li className="aa-box"><Item i="save-check" name="What does it read?">Every boss, grace, quest step, map piece, Golden Seed, cookbook, key and gesture, straight from the game’s own notes in the save. For weapons, talismans, spells and ashes it looks through your bags, your chest and the list of all you ever picked up, so something you sold still counts.</Item></li>
        <li className="aa-box"><Item i="hidden-rules" name="It misses something I have">The game saves when you quit to the menu. If you copied the file while playing, it can be a few minutes old. Pick the right character too: one file holds up to ten. If a line is still wrong, tick it yourself.</Item></li>
        <li className="aa-box"><Item i="checklist" name="I play on a console">Tick the list by hand, here or on the <a className="aa-link" {...to('/elden-ring/map')}>map</a>. It is one list, and it stays on this device.</Item></li>
        <li className="aa-box"><Item i="flag" name="What is the long number?">Each save belongs to one Steam account, and the folder is named after it. That is why a save from someone else won’t load until its number is changed. For this page it doesn’t matter.</Item></li>
        <li className="aa-box"><Item i="grace" name="How we tested it">We read 170 characters from 17 saves that players share in the open and compared 245,140 marks with the open package named below. All were the same. Those saves are from before the expansion, so the Land of Shadow part follows the game’s own tables but has not met a real save yet.</Item></li>
      </ul></Section>
    </Page>
  );
}
