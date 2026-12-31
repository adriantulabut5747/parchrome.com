import { AcPage } from '../core';
import { Hundred, type Help } from '../Hundred';
import cups from './achievements.json';
import { CASTLES, EVENTS, GEAR, KATA, KOFUN, KUJI } from './finds';
import { BOARDS, PEOPLE } from './Lists';
import { src } from './Rows';

const ids = (l: readonly { id: string }[]) => l.map(x => x.id), at = '/assassins-creed/shadows/', v = (id: string, title: string, by = 'PowerPyx', s = 0) => ({ id, at: s, title, by });
const HELP: Record<string, Help> = {
  'A Rare Occurrence': { text: 'Five animals, four of them in one season only. The Season Planner tells you when.', clip: v('vT3Ii_kYyqs', 'All legendary animals') },
  'Master Builder': { text: 'Every building and every decoration counts. With the empty rooms built you are close.' },
  'Suture Self': { text: 'Build the Zashiki and the Tea Room, then buy the upgrades from food vendors.' },
  'Would You Kindly?': { text: 'One contract in each of the nine provinces. Unlock a kakurega in each.' },
  'In Case of Trouble': { text: 'All upgrades for tools, arrows and bullets, in the Tools, Teppo and Bow trees. The last ones need knowledge rank 6.' },
  'Made You Look!': { text: 'Your hideout, in the east. Follow the stream to the pond and try the waterfalls until you walk through one. There is only a shrine inside.' },
  'Zen Master': { text: 'All 22 spots for Naoe.', clip: v('032PL9AjNGk', 'All Kuji-kiri') },
  'Final Hearing': { text: 'Use a weapon that makes enemies bleed. Hit once or twice, run away a few steps and put the weapon away as they fall.' },
  'Happy Place': { text: 'The viewpoint on Mount Hakkyo, in the south-east of Yamato near Kii. You can ride almost to the top.' },
  'Limitless': { text: 'It comes by itself while you clear castles. The Legendary Gear page shows which kinds you miss.' },
  'Hook, Line, and Swinger': { text: 'Old Kofun has two hooks in a row, at the end.', clip: v('FhwmNKdmRJc', 'Old Kofun') },
  'Scouting Mission': { text: 'Turn Guided Exploration off, or you never need a scout.' },
  'End of Order': { text: 'The Templar board opens for Yasuke after Act 3.' },
  'Build Your League': { text: 'Yaya is the first. Our Allies page has the answers.' },
  'The Eager Assassin': { text: 'Finish Wolves and Foxes and Secrets of the Blade, then go to Engyoji in Harima.' },
  'Leap of Fail': { text: 'Any viewpoint with Yasuke. He falls through the hay.' },
};
export const Checklist = () => (
  <AcPage game="shadows" checked="2026-12-30" title="Shadows 100% checklist" art="checklist" at="50% 33%" noButtons noSpoilers intro={`How much you have left, and all ${cups.list.length} achievements with help for the tricky ones. The ones marked Claws of Awaji need that expansion.`}
    sources={[['Steam, achievements and their shares', 'https://steamcommunity.com/stats/3159330/achievements'], ['PowerPyx, trophy guide', 'https://www.powerpyx.com/assassins-creed-shadows-trophy-guide-roadmap/']]}>
    <Hundred game="shadows" cups={cups} help={HELP} lists={[
      { name: 'Castles', href: at + 'castles-and-activities?q=castle', ids: ids(CASTLES), pic: src('p-azuchi-castle') }, { name: 'Kofun', href: at + 'kofun-and-puzzles', ids: ids(KOFUN), pic: src('p-ishibutai-kofun-1') }, { name: 'Legendary gear', href: at + 'legendary-gear', ids: ids(GEAR), pic: src('i-samurai-daimyo-armor-of-legend') },
      { name: 'Kuji-kiri', href: at + 'castles-and-activities#' + KUJI[0].id, ids: ids(KUJI), pic: src('x-kuji') }, { name: 'Kata', href: at + 'castles-and-activities#' + KATA[0].id, ids: ids(KATA), pic: src('s-kata-11') },
      { name: 'Animals, yokai and raiders', href: at + 'season-planner', ids: ids(EVENTS), pic: src('p-sumi-e-legendary-silver-fox') }, { name: 'Target boards', href: at + 'target-boards', ids: ids(BOARDS), pic: src('p-the-shinbafuku') }, { name: 'Allies', href: at + 'allies-and-romance', ids: PEOPLE.filter(p => p.group === 'Allies').map(p => p.id), pic: src('big-ally-yaya') },
    ]} />
  </AcPage>
);
