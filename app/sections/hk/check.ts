// What a save says is done, for both games. The names of fields and rooms are the games' own; the lists and words are ours.
// A rule is one short string: what kind of record it is, then its name.
//   f: a flag that is true          n: a number, at least         s: a thing in a room (room, thing)   v: a room you have been in
//   t: a tool   c: a crest   q: a finished wish   i: an item you carry   r: a reelbug   j / k: in the journal / beaten at least once
import type { Json, Save } from './saveReader';
import SS from './check-ss.json' with { type: 'json' };

type Rule = string | readonly string[]; // one of a list is enough
type Row = readonly [id: string, name: string, rule: Rule];
export interface Line { id: string; name: string; rule: Rule }
export interface Group { id: string; name: string; sub?: string; lines: Line[] }
const group = (id: string, name: string, sub: string, rows: readonly Row[]): Group => ({ id, name, sub, lines: rows.map(([id, name, rule]) => ({ id, name, rule })) });
const f = (id: string, name: string, key: string): Row => [id, name, 'f:' + key];

const CHARMS = ['Gathering Swarm', 'Wayward Compass', 'Grubsong', 'Stalwart Shell', 'Baldur Shell', 'Fury of the Fallen', 'Quick Focus', 'Lifeblood Heart', 'Lifeblood Core', 'Defender’s Crest',
  'Flukenest', 'Thorns of Agony', 'Mark of Pride', 'Steady Body', 'Heavy Blow', 'Sharp Shadow', 'Spore Shroom', 'Longnail', 'Shaman Stone', 'Soul Catcher',
  'Soul Eater', 'Glowing Womb', 'Fragile Heart', 'Fragile Greed', 'Fragile Strength', 'Nailmaster’s Glory', 'Joni’s Blessing', 'Shape of Unn', 'Hiveblood', 'Dream Wielder',
  'Dashmaster', 'Quick Slash', 'Spell Twister', 'Deep Focus', 'Grubberfly’s Elegy', 'Kingsoul', 'Sprintmaster', 'Dreamshield', 'Weaversong', 'Grimmchild or Carefree Melody'];
// id on the map, its room, and the name of the jar when a room has more than one
const GRUBS = `crossroads-acid Crossroads_35|crossroads-center Crossroads_05|crossroads-stag Crossroads_03|crossroads-spike Crossroads_31|crossroads-guarded Crossroads_48|greenpath-cornifer Fungus1_06|greenpath-journal Fungus1_07|greenpath-mmc Fungus1_13|greenpath-stag Fungus1_21|fog-canyon Fungus3_47|fungal-bouncy Fungus2_18|fungal-spore-shroom Fungus2_20|deepnest-mimic Deepnest_36|deepnest-nosk Deepnest_31|deepnest-spike Deepnest_03|dark-deepnest Deepnest_39|beasts-den Deepnest_Spider_Town|kingdoms-edge-oro Deepnest_East_14|kingdoms-edge-camp Deepnest_East_11|hive-external Hive_03|hive-internal Hive_04|basin-requires-wings Abyss_19|basin-requires-dive Abyss_17|waterways-main Waterways_04|ismas-grove Waterways_13|waterways-requires-tram Waterways_14|city-of-tears-left Ruins1_05|soul-sanctum Ruins1_32|watchers-spire Ruins2_03|city-of-tears-guarded Ruins_House_01|kings-station Ruins2_07|resting-grounds RestingGrounds_10|crystal-peak-below-chest Mines_04|crystallized-mound Mines_35|crystal-peak-spike Mines_03|crystal-peak-mimic Mines_16|crystal-peak-crushers Mines_19|crystal-heart Mines_31|hallownest-crown Mines_24|howling-cliffs Fungus1_28|queens-gardens-stag Fungus3_10|queens-gardens-marmu Fungus3_48|queens-gardens-top Fungus3_22|collector-1 Ruins2_11|collector-2 Ruins2_11 1|collector-3 Ruins2_11 2`;
const grubName = (id: string) => id.replace(/-requires-/, ', ').replace(/-/g, ' ').replace(/\b(kings|queens|kingdoms|watchers|beasts|ismas)\b/g, w => w.slice(0, -1) + '’s').replace(/^./, c => c.toUpperCase());

const HK: Group[] = [
  group('abilities', 'Abilities', '2% each', [f('dash', 'Mothwing Cloak', 'hasDash'), f('claw', 'Mantis Claw', 'hasWalljump'), f('heart', 'Crystal Heart', 'hasSuperDash'), f('wings', 'Monarch Wings', 'hasDoubleJump'), f('isma', 'Isma’s Tear', 'hasAcidArmour'), f('brand', 'King’s Brand', 'hasKingsBrand'), f('shade', 'Shade Cloak', 'hasShadowDash')]),
  group('spells', 'Spells', 'Three spells and the stronger form of each, 1% each', [['spirit', 'Vengeful Spirit', 'n:fireballLevel:1'], ['soul', 'Shade Soul', 'n:fireballLevel:2'], ['dive', 'Desolate Dive', 'n:quakeLevel:1'], ['dark', 'Descending Dark', 'n:quakeLevel:2'], ['wraiths', 'Howling Wraiths', 'n:screamLevel:1'], ['shriek', 'Abyss Shriek', 'n:screamLevel:2']]),
  // Two of the game's own names are misleading: hasDashSlash is the Great Slash and hasUpwardSlash the Dash Slash.
  group('arts', 'Nail arts', '1% each', [f('great-slash', 'Great Slash', 'hasDashSlash'), f('dash-slash', 'Dash Slash', 'hasUpwardSlash'), f('cyclone', 'Cyclone Slash', 'hasCyclone')]),
  group('nail', 'Nail upgrades', '1% each', [1, 2, 3, 4].map(n => ['nail-' + n, 'Upgrade ' + n, `n:nailSmithUpgrades:${n}`] as const)),
  group('dream', 'Dream Nail', '1% each', [f('dream-nail', 'Dream Nail', 'hasDreamNail'), f('dream-nail-2', 'Awoken Dream Nail', 'dreamNailUpgraded'), f('seer', 'The Seer’s last words', 'mothDeparted')]),
  group('charms', 'Charms', 'All 40, in the order of the game’s own screen. 1% each', CHARMS.map((name, i) => ['charm-' + (i + 1), name, i === 35 ? 'kingsoul' : `f:gotCharm_${i + 1}`] as const)),
  group('masks', 'Mask shards', '16 shards. Four are one mask, worth 1%', [
    ['mask-sly', 'Sly, first', 'f:slyShellFrag1'], ['mask-sly-2', 'Sly, second', 'f:slyShellFrag2'], ['mask-sly-key', 'Sly, third', 'f:slyShellFrag3'], ['mask-sly-key-2', 'Sly, fourth', 'f:slyShellFrag4'], ['mask-seer', 'The Seer', 'f:dreamReward7'],
    ['mask-crossroads-goam', 'Forgotten Crossroads', 's:Crossroads_13:Heart Piece'], ['mask-brooding-mawlek', 'Brooding Mawlek', 's:Crossroads_09:Heart Piece'], ['mask-grubfather', 'The Grubfather', 's:Crossroads_38:Heart Piece'], ['mask-bretta', 'Bretta', 's:Room_Bretta:Heart Piece'],
    ['mask-queens-station', 'Queen’s Station', 's:Fungus2_01:Heart Piece'], ['mask-waterways', 'Royal Waterways', 's:Waterways_04b:Heart Piece'], ['mask-stone-sanctuary', 'Stone Sanctuary', 's:Fungus1_36:Heart Piece'], ['mask-enraged-guardian', 'Enraged Guardian', 's:Mines_32:Heart Piece'],
    ['mask-deepnest', 'Deepnest', 's:Fungus2_25:Heart Piece'], ['mask-hive', 'The Hive', 's:Hive_04:Heart Piece'], ['mask-grey-mourner', 'The Grey Mourner', 's:Room_Mansion:Heart Piece'],
  ]),
  group('vessels', 'Vessel fragments', '9 fragments. Three are worth 1%', [
    ['vessel-sly', 'Sly, first', 'f:slyVesselFrag1'], ['vessel-sly-key', 'Sly, second', 'f:slyVesselFrag2'], ['vessel-seer', 'The Seer', 'f:dreamReward5'], ['vessel-stag-nest', 'Stag Nest', 'f:vesselFragStagNest'], ['vessel-greenpath', 'Greenpath', 's:Fungus1_13:Vessel Fragment'],
    ['vessel-crossroads', 'Forgotten Crossroads', 's:Crossroads_37:Vessel Fragment'], ['vessel-city', 'City of Tears', 's:Ruins2_09:Vessel Fragment'], ['vessel-deepnest', 'Deepnest', 's:Deepnest_38:Vessel Fragment'], ['vessel-basin', 'Ancient Basin', 's:Abyss_04:Vessel Fragment'],
  ]),
  group('bosses', 'Bosses', 'The 14 that count, 1% each', [
    ['boss-gruz-mother', 'Gruz Mother', ['f:killedBigFly', 's:Crossroads_04:Battle Scene']], f('boss-false-knight', 'False Knight', 'falseKnightDefeated'), f('boss-hornet-1', 'Hornet, first fight', 'hornet1Defeated'), f('boss-dung-defender', 'Dung Defender', 'defeatedDungDefender'),
    ['boss-brooding-mawlek', 'Brooding Mawlek', ['f:killedMawlek', 's:Crossroads_09:Battle Scene']], f('boss-soul-master', 'Soul Master', 'mageLordDefeated'), f('boss-mantis-lords', 'Mantis Lords', 'defeatedMantisLords'), f('boss-nosk', 'Nosk', 'killedMimicSpider'), f('boss-broken-vessel', 'Broken Vessel', 'killedInfectedKnight'),
    f('boss-collector', 'The Collector', 'collectorDefeated'), f('boss-uumuu', 'Uumuu', 'defeatedMegaJelly'), f('boss-hornet-2', 'Hornet, second fight', 'hornetOutskirtsDefeated'), f('boss-traitor-lord', 'Traitor Lord', 'killedTraitorLord'), f('boss-watcher-knights', 'Watcher Knights', 'killedBlackKnight'),
  ]),
  group('warriors', 'Warrior Dreams', '1% each, once you have taken the essence', ([['gorb', 'Gorb', 'aladarSlugDefeated'], ['xero', 'Xero', 'xeroDefeated'], ['marmu', 'Marmu', 'mumCaterpillarDefeated'], ['elder-hu', 'Elder Hu', 'elderHuDefeated'], ['galien', 'Galien', 'galienDefeated'], ['no-eyes', 'No Eyes', 'noEyesDefeated'], ['markoth', 'Markoth', 'markothDefeated']] as const).map(([id, n, k]) => ['boss-' + id, n, `n:${k}:2`] as const)),
  group('dreamers', 'Dreamers', '1% each', [f('dreamer-lurien', 'Lurien the Watcher', 'lurienDefeated'), f('dreamer-monomon', 'Monomon the Teacher', 'monomonDefeated'), f('dreamer-herrah', 'Herrah the Beast', 'hegemolDefeated')]),
  group('colosseum', 'Colosseum of Fools', '1% each', [f('trial-1', 'Trial of the Warrior', 'colosseumBronzeCompleted'), f('trial-2', 'Trial of the Conqueror', 'colosseumSilverCompleted'), f('trial-3', 'Trial of the Fool', 'colosseumGoldCompleted')]),
  group('packs', 'The free expansions', '1% each', [
    f('boss-grimm', 'Troupe Master Grimm', 'killedGrimm'), ['grimm-end', 'Nightmare King Grimm, or the troupe sent away', ['f:killedNightmareGrimm', 'f:defeatedNightmareGrimm', 'f:destroyedNightmareLantern']], f('boss-hive-knight', 'Hive Knight', 'killedHiveKnight'), f('godtuner', 'Godtuner', 'hasGodfinder'),
    ['pantheon-1', 'Pantheon of the Master', 'door:1'], ['pantheon-2', 'Pantheon of the Artist', 'door:2'], ['pantheon-3', 'Pantheon of the Sage', 'door:3'], ['pantheon-4', 'Pantheon of the Knight', 'door:4'],
  ]),
  group('grubs', 'Grubs', '46 in all. Not part of the 112%', GRUBS.split('|').map(g => { const [id, room, n] = g.split(' '); return [`grub-${id}`, grubName(id), `s:${room}:Grub Bottle${n ? ` (${n})` : ''}`] as const; })),
  group('ore', 'Pale ore', '6 in all, for the nail', [['ore-basin', 'Ancient Basin', 's:Abyss_17:Battle Scene Ore'], ['ore-seer', 'The Seer', 'f:dreamReward3'], ['ore-crystal-peak', 'Crystal Peak', 's:Mines_34:Shiny Item Stand'], ['ore-nosk', 'Nosk', 's:Deepnest_32:Shiny Item Stand'], ['ore-grubfather', 'The Grubfather', 's:Crossroads_38:Shiny Item Ore'], ['ore-colosseum', 'Colosseum of Fools', 's:Room_Colosseum_Silver:Shiny Item']]),
  group('items', 'Keys and light', 'Not part of the 112%', [f('lantern', 'Lumafly Lantern', 'hasLantern'), f('tram', 'Tram Pass', 'hasTramPass')]),
];
export const GROUPS: Record<'hk' | 'ss', Group[]> = { hk: HK, ss: SS.map(g => group(g.id, g.name, g.sub, g.items as unknown as Row[])) };

const obj = (v: unknown): Json => (v && typeof v === 'object' ? (v as Json) : {});
const arr = (v: unknown): Json[] => (Array.isArray(v) ? v.map(obj) : []);
const num = (v: unknown) => (typeof v === 'number' ? v : 0);

/** Answers one rule at a time for one save. */
export function reader({ game, player, scene }: Save) {
  const things = new Set((game === 'hk' ? arr(scene.persistentBoolItems).filter(x => x.activated === true).map(x => `${x.sceneName}:${x.id}`) : arr(obj(scene.persistentBools).serializedList).filter(x => !!x.Value).map(x => `${x.SceneName}:${x.ID}`)));
  // One jar of grubs in the City has "(1)" after its name in some saves, so the room alone decides where a room has one jar.
  const jars = new Set([...things].filter(t => /:Grub Bottle/.test(t)).map(t => t.split(':')[0])), saved = new Set(Array.isArray(player.scenesGrubRescued) ? (player.scenesGrubRescued as string[]) : []);
  const box = new Map<string, Map<string, Json>>();
  const data = (name: string, id: string) => { let m = box.get(name); if (!m) box.set(name, (m = new Map(arr(obj(player[name]).savedData).map(x => [String(x.Name), obj(x.Data)])))); return obj(m.get(id)); };
  const journal = new Map(arr(obj(player.EnemyJournalKillData).list).map(x => [String(x.Name), num(obj(x.Record).Kills)]));
  const rooms = new Set(Array.isArray(player.scenesVisited) ? (player.scenesVisited as string[]) : []);
  const one = (rule: string): boolean => {
    if (rule === 'kingsoul') return player.gotCharm_36 === true && (num(player.royalCharmState) >= 3 || (player.gotQueenFragment === true && player.gotKingFragment === true)); // one white half is not Kingsoul yet
    const at = rule.indexOf(':'), kind = rule.slice(0, at), name = rule.slice(at + 1);
    switch (kind) {
      case 'f': return !!player[name];
      case 'n': { const [k, least] = name.split(':'); return num(player[k]) >= Number(least); }
      case 's': { const [room, thing] = name.split(':'); return things.has(name) || (thing === 'Grub Bottle' && room !== 'Ruins2_11' && (jars.has(room) || saved.has(room))); }
      case 'v': return rooms.has(name);
      case 'door': return obj(player['bossDoorStateTier' + name]).completed === true;
      case 't': return data('Tools', name).IsUnlocked === true;
      case 'c': return data('ToolEquips', name).IsUnlocked === true;
      case 'q': return data('QuestCompletionData', name).IsCompleted === true;
      case 'i': return num(data('Collectables', name).Amount) > 0;
      case 'r': return num(data('Collectables', name).Amount) > 0 || data('ReelbugsDeposited', name).IsDeposited === true; // Scratch takes it out of the net
      case 'j': return journal.has(name);
      case 'k': return (journal.get(name) ?? 0) > 0;
      default: return false;
    }
  };
  return (rule: Rule) => (typeof rule === 'string' ? one(rule) : rule.some(one));
}

export function check(save: Save) {
  const { game, player } = save, has = reader(save);
  const done = GROUPS[game].flatMap(g => g.lines.filter(l => has(l.rule)).map(l => l.id));
  const facts: [string, string][] = [];
  if (game === 'hk' && typeof player.grubsCollected === 'number') facts.push(['Grubs saved', `${player.grubsCollected} of 46`]);
  if (game === 'ss') facts.push(['Lost fleas saved', `${done.filter(id => id.startsWith('ss-flea-')).length} of 30`], ['Reelbugs caught', `${done.filter(id => id.startsWith('ss-reelbug-')).length} of 60`]);
  if (typeof player.playTime === 'number') facts.push(['Time played', `${Math.floor(player.playTime / 3600)} h ${Math.floor(player.playTime / 60) % 60} min`]);
  const pct = player.completionPercentage;
  return { title: typeof pct === 'number' && pct > 0 ? `${Math.floor(pct)}% complete` : 'Your save, read', facts, done };
}
