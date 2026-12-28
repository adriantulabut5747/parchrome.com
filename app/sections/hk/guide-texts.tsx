// The three guides inside a tool, and what can be lost. A guide: the answer in short, then its parts. Places link to the map.
import type { ReactNode } from 'react';
import { Missable, Spoiler, Tips, to, type GuidePart, type Source } from '~/sections/aaa';
import type { Which } from './data';

const L = ({ at, children }: { at: string; children: ReactNode }) => <a {...to('/hollow-knight/' + at)}>{children}</a>;
const pin = (id: string) => 'map?pin=' + id;
interface GuideData { lead: ReactNode; parts: GuidePart[]; sources: Source[] }
const S = {
  wiki: ['Hollow Knight Wiki', 'https://hollowknight.wiki/w/Hollow_Knight_Wiki'], ach: ['Hollow Knight Wiki: achievements', 'https://hollowknight.wiki/w/Achievements_%28Hollow_Knight%29'], tracker: ['Silksong Completionist (MIT)', 'https://github.com/br3zzly/silksong-completionist'],
  ap: ['Silksong Archipelago randomizer (MIT): what each place needs', 'https://github.com/BatatVideoGames/silksong-archipelago-randomizer'], route: ['Nintendo Life: Silksong route', 'https://www.nintendolife.com/guides/hollow-knight-silksong-progression-guide-recommended-route'], tips: ['GamesRadar: Silksong tips', 'https://www.gamesradar.com/games/silksong-tips-beginner'],
  pc112: ['ReznorMichael: completion check', 'https://github.com/ReznorMichael/hollow-knight-completion-check'], steam: ['Steam: Silksong achievements', 'https://steamcommunity.com/stats/1030300/achievements/'], steamhk: ['Steam: Hollow Knight achievements', 'https://steamcommunity.com/stats/367520/achievements/'],
  act3: ['Hollow Knight Wiki: Act 3', 'https://hollowknight.wiki/w/Act_3'], bench: ['PC Gamer: the bench in Hunter’s March', 'https://www.pcgamer.com/games/action/silksong-hunters-march-bench'],
} satisfies Record<string, Source>;

/** What a player can lose for good, on the Endings page. The game's name, its warnings. */
export const LOSE: Record<Which, readonly (readonly [title: string, text: string, before?: string])[]> = {
  hk: [['Zote', 'Save him from the Vengefly King in Greenpath. If he dies there, you never meet him again, and one boss is gone.'], ['The first ending', 'After that you can’t see it on this save.', 'you have Void Heart'], ['The Nailsmith', 'After the last upgrade you strike him or you let him live. Each choice has its own achievement.'], ['Grimm’s troupe', 'You fight to the end or send them away. It is one or the other.']],
  ss: [['The cursed ending', 'You can only see it in Act 2.', 'Act 3'], ['Garmond and Zaza', 'Their friendly fight is only there in Act 2.', 'Act 3'], ['Shops', 'Pebb and Mort are gone in Act 3, but Grindle has what they sold.']],
};
/** Inside Wishes (Act 3) and Save Check (the two percent lists). */
export const INSIDE = {
  'act-3': {
    sources: [S.act3, S.tracker],
    lead: <p>Finish the wish Silk and Soul before you beat the last boss of Act 2. Then the game goes on.</p>,
    parts: [
      { id: 'need', title: 'When the wish shows up', body: <><p>It hangs on the board in Songclave once you have done all of this:</p><ul><li>You beat <L at={pin('ss-boss-lace-2')}>Lace</L> in the Cradle.</li><li>You saved 25 of the <L at="map?game=silksong&kind=flea">30 fleas</L> and the caravan is in Fleatopia.</li><li>You own your Bellhome in Bellhart.</li><li>The big wishes of Bone Bottom, Bellhart and Songclave are done.</li></ul></> },
      { id: 'often', title: 'What people miss', body: <Tips tips={[['Fleas', 'You need 25, not a few. Pick only fleas on our map and tick them.'], ['The building wishes', 'Bone Bottom, Bellhart and Songclave each ask for shards or rosaries. They look optional.'], ['The courier wishes', 'Take them from the board in Bellhart early. They cost time, not skill.']]} /> },
      { id: 'after', title: 'After you take it', body: <p>Talk to the Caretaker in Songclave and bring what the wish asks for. Then go up to the last boss as before. The end of that fight is different, and Act 3 starts.</p> },
      { id: 'gone', title: 'What changes for good', body: <Missable title="Look at this before you start Act 3">The cursed ending is only in Act 2, and so is the fight with Garmond and Zaza. The goods of Pebb and Mort move to Grindle.</Missable> },
    ] },
  '112-percent': {
    sources: [S.pc112, S.ach, S.wiki],
    lead: <p>100% is the game as it came out. The other 12% come from the free expansions. <L at="tools/save-check">Save Check</L> reads your save and shows only what you miss.</p>,
    parts: [
      { id: 'sum', title: 'The sum', body: <table><thead><tr><th>What</th><th>Percent</th></tr></thead><tbody>{[['40 charms', 40], ['14 bosses', 14], ['7 abilities', 14], ['7 Warrior Dreams', 7], ['6 spells', 6], ['4 nail upgrades', 4], ['16 mask shards', 4], ['3 nail arts', 3], ['9 vessel fragments', 3], ['3 Dreamers', 3], ['Dream Nail, its upgrade, and the Seer’s last words', 3], ['3 trials of the Colosseum', 3], ['Grimm, and the end of his troupe', 2], ['Hive Knight', 1], ['Godtuner', 1], ['4 pantheons', 4]].map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}%</td></tr>)}<tr><td><b>All of it</b></td><td><b>112%</b></td></tr></tbody></table> },
      { id: 'not', title: 'What doesn’t count', body: <p>Grubs, relics, maps, the Hunter’s Journal and the fifth pantheon. But you need all 46 grubs for one charm, so in the end you save them all anyway.</p> },
      { id: 'last', title: 'The slow ones', body: <ul><li><b>2,400 essence</b> for the Seer’s last words. All roots, all Warrior Dreams, then the bosses in dreams.</li><li><b>The Delicate Flower</b>, for the last mask shard. Clear the way first, then walk it.</li><li><b>Trial of the Fool.</b> Wear a spell set and stay off the floor.</li><li><b>Pantheon of the Knight.</b> Practice Pure Vessel in the Hall of Gods.</li></ul> },
      { id: 'lose', title: 'What you can lose', body: <Missable title="Grimm’s two endings">You fight Nightmare King Grimm or you send the troupe away. Both count the same, but you see only one of them on a save.</Missable> },
    ] },
  '107-percent': {
    sources: [S.tracker, S.steam],
    lead: <p>The game as it came out gives you 100%. Sea of Sorrow adds 7%. You don’t need the 7% for the achievement.</p>,
    parts: [
      { id: 'sum', title: 'The sum', body: <table><thead><tr><th>What</th><th>Percent</th></tr></thead><tbody>{[['51 tools', 51], ['18 spool fragments', 9], ['8 abilities', 8], ['6 silk skills', 6], ['6 crests', 6], ['20 mask shards', 5], ['4 needle upgrades', 4], ['4 Tool Pouches', 4], ['4 Crafting Kits', 4], ['3 Silk Hearts', 3]].map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}%</td></tr>)}<tr><td><b>The game</b></td><td><b>100%</b></td></tr><tr><td>Sea of Sorrow: its crest in two steps, and 5 tools</td><td>7%</td></tr></tbody></table> },
      { id: 'not', title: 'What doesn’t count', body: <p>Bosses, wishes, keys, relics, maps, the journal and reelbugs give no percent. Many of them give you a thing that does: all 30 fleas, for example, give you a tool.</p> },
      { id: 'act', title: 'You need Act 3', body: <p>Some shards, one crest and the last abilities only exist in Act 3. <L at="tools/wishes#act-3">How to get there</L></p> },
      { id: 'order', title: 'The quickest order', body: <ol><li>Play Act 1 and pick up what is close.</li><li>In Act 2, wait until you have the Clawline and the Faydown Cloak. Then clean up area by area.</li><li>Buy Shakra’s maps. When you have all of them, a wish gives you a tool.</li><li>In Act 3, Silk Soar opens the last corners. Check your save, then go only where something is missing.</li></ol> },
    ] },
} satisfies Record<string, GuideData>;
