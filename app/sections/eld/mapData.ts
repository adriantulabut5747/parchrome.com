// The Elden Ring map: its three pictures, its kinds and its pins. The places in data/pins.json come from the game's own
// tables and were matched with a second map; the ids carry the game's own event flag, so the save check ticks the same pins.
import { createElement } from 'react';
import { Hush, type MapKind, type MapPin, type MapSheet } from '~/sections/aaa';
import BOOKS from './data/books.json';
import { CLIPS } from './clips';
import GEAR from './data/gearpins.json';
import MOVES from './data/gestures.json';
import { BEAT } from './guides/list';
import RAW from './data/pins.json';
import RARE from './data/rare.json';
import { FROM, PLATE } from './data';
import { at } from './pic';

const sheet = (id: string, name: string, file: string, w: number, h: number, sea: string, fill: MapSheet['fill']): MapSheet =>
  ({ id, name, src: `/aaa/elden-ring/map/${file}.webp`, small: `/aaa/elden-ring/map/${file}-s.webp`, w, h, credit: FROM.name, href: FROM.href, sea, fill });
export const SHEETS: MapSheet[] = [
  sheet('lands', 'Lands Between', 'lands-between', 4001, 4096, '#8b8671', { x: 0.4, y: 0.5 }),
  sheet('under', 'Underground', 'underground', 3740, 4096, '#000000', { x: 0.5, y: 0.5 }),
  sheet('shadow', 'Land of Shadow', 'land-of-shadow', 3373, 4096, '#33322c', { x: 0.5, y: 0.5 }),
];

export const KINDS: MapKind[] = [
  { id: 'grace', icon: at('grace'), name: 'Sites of Grace', on: true, color: '#b98a2e', d: 'M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-6 1-10zM5 19h14v2H5z',
    about: 'Rest, level up and fast travel. All 414, each with the level and weapon that suit the area.' },
  { id: 'map', icon: at('map'), name: 'Map pieces', on: true, color: '#8a6b4a', d: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z',
    about: 'Each one draws a part of the map in full. Most lie at a stone pillar beside the road, and the empty map already shows that pillar.' },
  { id: 'seed', icon: at('seed'), name: 'Golden Seeds', on: true, color: '#7a8f2e', d: 'M11 21v-7C6 14 4 11 4 6c5 0 8 2 8 7 0-6 3-9 8-9 0 6-3 10-7 10v7z',
    about: '45 in all: 43 places here give 44, and the last one is a gift you can pick when you make your character. 30 of them give you all 14 flask charges.' },
  { id: 'tear', icon: at('tear'), name: 'Sacred Tears', on: true, color: '#3f8fb0', d: 'M12 2s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13z',
    about: 'All 12. Each one makes every sip of your flasks stronger.' },
  { id: 'boss', icon: at('skull'), name: 'Bosses', color: '#b23a3a', d: 'M12 3a8 8 0 0 0-8 8c0 3 1.5 5 3.5 6.2V20h9v-2.8C18.5 16 20 14 20 11a8 8 0 0 0-8-8zM9 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm6 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4z',
    about: 'All 207 bosses with a health bar, with what they drop.' },
  { id: 'rune', icon: at('tower'), name: 'Great Runes', color: '#8a4fb0', d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z',
    about: 'Beat the boss for the rune, then light it up in its Divine Tower. The pins stand at the towers.' },
  { id: 'stone', icon: at('memory'), name: 'Memory Stones', color: '#4f62b8', d: 'M12 2l7 8-7 12-7-12z', about: 'All 8. Each one gives you one more slot for spells.' },
  { id: 'key', icon: at('key'), name: 'Keys, bells and whetblades', color: '#a3752c', d: 'M8 5a5 5 0 1 1-1 9.900V17h3v3H4v-5.200A5 5 0 0 1 8 5zm0 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13 8.500h9V12h-2.500v2.500h-3V12H13z',
    about: 'What opens the big lifts and gates, what lets you change a weapon, and the bells that make the shop at Roundtable Hold sell upgrade stones. The three looks for Torrent are here too.' },
  { id: 'legend', icon: at('legend'), name: 'Legendary items', color: '#c46a1f', d: 'M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z',
    about: '9 weapons and 8 talismans. Each set gives you an achievement.' },
  { id: 'wall', icon: at('ruins'), name: 'Fake walls', color: '#5b5048', d: 'M3 5h8v4H3zM13 5h8v4h-8zM3 10.5h4v4H3zM9 10.5h6v4H9zM17 10.5h4v4h-4zM3 16h8v4H3zM13 16h8v4h-8z',
    about: 'Hit or roll into these walls and they fade away.' },
  { id: 'puzzle', icon: at('evergaol'), name: 'Puzzles', color: '#9a5a8c', d: 'M10 4a2 2 0 1 1 4 0v2h4v4h2a2 2 0 1 1 0 4h-2v6h-5v-2a1.8 1.8 0 1 0-3.6 0v2H4v-5h2a2 2 0 1 0 0-4H4V6h6z',
    about: 'Every ghost turtle, fire, seal and painting, each with its painter, and what copies a Remembrance.' },
  { id: 'merchant', icon: at('bell'), name: 'Merchants', color: '#2f8a6b', d: 'M9 3h6l-1.5 3.5C18 8.5 20 12 20 15.5 20 19 17 21 12 21s-8-2-8-5.5C4 12 6 8.5 10.5 6.5z',
    about: 'Who sells what, and where they sit.' },
  { id: 'people', icon: at('quests'), name: 'Quest characters', color: '#6a7280', d: 'M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 21c0-5 3.5-8 8-8s8 3 8 8z',
    about: 'Where you meet each one for the first time.' },
  { id: 'frag', icon: at('fragment'), name: 'Scadutree Fragments', on: true, color: '#c04f7a', d: 'M12 2l3 7-2 1 4 5-3 .5L16 22h-3l-1-5-1 5H8l2-6.5-3-.5 4-5-2-1z',
    about: 'All 50, on 46 pins because four places give two. They make you hit harder and take less damage in the Land of Shadow, and nowhere else.' },
  { id: 'ash', icon: at('revered'), name: 'Revered Spirit Ashes', on: true, color: '#4a7f93', d: 'M12 3a7 7 0 0 0-7 7v11l2.5-2 2.3 2L12 19l2.2 2 2.3-2 2.5 2V10a7 7 0 0 0-7-7z',
    about: 'All 25, on 23 pins because two places give two. They make your spirits and Torrent stronger in the Land of Shadow.' },
  { id: 'crystal', icon: at('crystal'), name: 'Crystal Tears', color: '#3c8f86', d: 'M12 2l5 5v8l-5 7-5-7V7z', about: 'What you mix in the Flask of Wondrous Physick. These 20 lie at a place of their own. Bosses drop the other 17, so look at their pins.' },
  { id: 'larval', icon: at('larval'), name: 'Larval Tears', color: '#77709c', d: 'M12 2c4 5 6 8 6 12a6 6 0 0 1-12 0c0-4 2-7 6-12zm0 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z',
    about: '27 in one journey: 18 in the main game, and 9 in the Land of Shadow that only show at night. One tear lets Rennala give you all your levels to spend again.' },
  { id: 'deathroot', icon: at('root'), name: 'Deathroot', color: '#6b7a35', d: 'M11 2h2v5l4-3 1 1.500-5 4.500v3l6 2 2 6h-2l-1.500-4.500L13 14v8h-2v-8l-4.500 2.500L5 21H3l2-6 6-2v-3L6 5.500 7 4l4 3z',
    about: 'All 9. Gurranq in the Bestial Sanctum gives you something for each one, and an Ancient Dragon Smithing Stone for the last.' },
  { id: 'stones', icon: at('last-stone'), name: 'Last smithing stones', color: '#a2583a', d: 'M8 3h8l5 7-4 11H7L3 10zM9 6l-2.500 4H11l1.500-4z',
    about: 'The Ancient Dragon Smithing Stones that take a normal weapon to +25, and the Somber ones that take a special weapon to +10. Here are 22 and 15, each one found in two places.' },
  { id: 'gesture', icon: at('gesture'), name: 'Gestures', color: '#a0587a', d: 'M6 12V6.200a1.300 1.300 0 0 1 2.600 0V11h.7V4a1.300 1.300 0 0 1 2.600 0v7h.7V4.800a1.300 1.300 0 0 1 2.600 0V11h.7V7a1.300 1.300 0 0 1 2.600 0v8.500A6.500 6.500 0 0 1 12 22c-3 0-4.700-1.500-6-4l-2.800-5a1.400 1.400 0 0 1 2.300-1.500z',
    about: 'Bows, cheers and poses. You start with 12, and the other 40 are given by people or lie on the ground. Two came with a pre-order, so they have no place here.' },
  { id: 'book', icon: at('book'), name: 'Cookbooks and scrolls', color: '#94603a', d: 'M4 4h7a2 2 0 0 1 1 1 2 2 0 0 1 1-1h7v15h-7l-1 1-1-1H4z', about: 'The ones you pick up yourself. Merchants sell the rest, so look at their pins.' },
  // The gear with a place of its own. What a boss, a merchant or a quest gives stands at that pin instead, and in the item list.
  { id: 'weapon', icon: at('weapon'), name: 'Weapons and shields', color: '#7d828c', d: 'M20 3c.6 8-4.5 14-12.5 15.5L5 21l-2-2 2.500-2.500C13 15 17 10 20 3z', about: 'The ones you pick up at a place of their own. The 9 legendary ones have their own filter, and the item list has the rest.' },
  { id: 'armor', icon: at('classes'), name: 'Armor', color: '#6b5b8c', d: PLATE, about: 'The sets you pick up at a place of their own. The item list has all 230, also the ones that enemies drop and merchants sell.' },
  { id: 'talisman', icon: at('talisman'), name: 'Talismans', color: '#a8842f', d: 'M12 2a3 3 0 0 1 2.600 4.500A8 8 0 1 1 9.400 6.500 3 3 0 0 1 12 2zm0 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', about: 'The ones you pick up at a place of their own. The 8 legendary ones have their own filter, and the item list has all 154.' },
  { id: 'warash', icon: at('war-ash'), name: 'Ashes of War', color: '#5f7d8c', d: 'M12 2c5 4 8 7 8 12a8 8 0 0 1-16 0c0-3 1.500-5 3.500-7 0 3 1 4.500 2.500 5C9.500 8 10 5 12 2z', about: 'The ones in chests and on the beetles that roll about.' },
  { id: 'spirit', icon: at('spirit'), name: 'Spirit Ashes', color: '#6f7fae', d: 'M12 3a5 5 0 0 0-5 5v3l-3 3 3 1v6h10v-6l3-1-3-3V8a5 5 0 0 0-5-5z', about: 'The ones you pick up at a place of their own. The item list has all 84.' },
  { id: 'spell', icon: at('spell'), name: 'Spells', color: '#5876b0', d: 'm12 2 2.500 7.500L22 12l-7.500 2.500L12 22l-2.500-7.500L2 12l7.500-2.500z', about: 'The sorceries and incantations with a place of their own. Merchants, teachers and bosses give the rest.' },
];

// Words between two ¦ marks tell part of the story, so the Spoiler switch covers them.
const hush = (s: string) => s.split('¦').map((w, i) => (i % 2 ? createElement(Hush, { key: i, children: w }) : w));
const item = (name: string): MapPin['more'] => ['See it in the item list', '/elden-ring/tools/items?q=' + encodeURIComponent(name)];
const gear = (GEAR as [id: string, kind: string, sheet: string, x: number, y: number, name: string, how: string, gets: string][])
  .map(([id, kind, sheet, x, y, name, how, gets]): MapPin => ({ id, kind: kind === 'ash' ? 'warash' : kind, sheet, x, y, name, how: how + '.', gets, more: item(name) }));
const books = (BOOKS.pins as [id: string, kind: string, sheet: string, x: number, y: number, name: string, how: string, gets: string][]).map(([id, kind, sheet, x, y, name, how, gets]): MapPin => ({ id, kind, sheet, x, y, name, how: how + '.', gets }));
// Larval Tears, Deathroot and the last smithing stones. A row adds its own reward or link only where it differs from its kind's.
const RARE_GIVES: Record<string, [gets: string, more: MapPin['more']]> = {
  larval: ['A Larval Tear. Give it to Rennala to spend all your levels again', ['Builds to change to', '/elden-ring/tools/builds']],
  deathroot: ['A Deathroot for Gurranq', ['What Gurranq gives you for it', '/elden-ring/tools/quests#gurranq']],
  stones: ['The last step for one weapon', ['How high each stone goes', '/elden-ring/tools/areas#stones']],
};
const rare = (RARE as unknown as [id: string, kind: string, sheet: string, x: number, y: number, name: string, how: string, gets?: string | null, more?: [string, string]][])
  .map(([id, kind, sheet, x, y, name, how, gets, more]): MapPin => ({ id, kind, sheet, x, y, name, how: how + '.', gets: gets ?? RARE_GIVES[kind][0], more: more ?? RARE_GIVES[kind][1] }));
// The gestures. The two that came with a pre-order have no place, and O Mother is learned at the pin of its own puzzle.
export type Move = [id: string, kind: string, sheet: string | null, x: number, y: number, name: string, how: string, good?: string | null, more?: [string, string] | null];
const moves = (MOVES as unknown as Move[]).filter(m => m[2]).map(([id, kind, sheet, x, y, name, how, good, more]): MapPin => ({ id, kind, sheet: sheet!, x, y, name, how: how + '.', gets: 'The gesture ' + name + (good ? (/[!?]$/.test(name) ? ' ' : '. ') + good : ''), more: more ?? undefined }));
const beat = (p: MapPin): MapPin => (p.kind === 'legend' ? { ...p, more: item(p.name) } : BEAT[p.id] ? { ...p, more: ['The whole fight, move by move', '/elden-ring/tools/bosses#' + BEAT[p.id]] } : p);
const ALL = [...(RAW as MapPin[]).map(p => beat(typeof p.gets === 'string' && p.gets.includes('¦') ? { ...p, gets: hush(p.gets) } : p)), ...gear, ...books, ...rare, ...moves];

// The part of the game a pin is in: what its own row says, or the part of the grace its words name, or else of the nearest
// grace. A few bosses stand closer to a grace of the next part, so they have their own line. The parts stand in the
// order you reach them, which is the order of the graces. Small parts go with the big one around them.
const GRACES = ALL.filter(p => p.kind === 'grace');
const WITH: Record<string, string> = {
  'Stranded Graveyard': 'Limgrave', 'Bellum Highway': 'Liurnia of the Lakes', 'Ruin-Strewn Precipice': 'Liurnia of the Lakes', 'Swamp of Aeonia': 'Caelid', 'Ainsel River Main': 'Nokstella and the Lake of Rot', 'Lake of Rot': 'Nokstella and the Lake of Rot',
  'Forbidden Lands': 'Mountaintops of the Giants', 'Flame Peak': 'Mountaintops of the Giants', 'Elphael, Brace of the Haligtree': 'Miquella’s Haligtree', 'Shadow Keep, Church District': 'Shadow Keep', 'Specimen Storehouse': 'Shadow Keep',
  'Stone Coffin Fissure': 'Cerulean Coast', 'Foot of the Jagged Peak': 'Jagged Peak', 'Rauh Base': 'Ancient Ruins of Rauh', 'Midra’s Manse': 'Abyssal Woods',
};
const OWN: Record<string, string> = {
  b1044350800: 'Limgrave', b31040800: 'Liurnia of the Lakes', b10010800: 'Liurnia of the Lakes', b31060800: 'Liurnia of the Lakes', b1036500800: 'Liurnia of the Lakes', b1035420800: 'Liurnia of the Lakes', b1034420800: 'Moonlight Altar', b1033420800: 'Moonlight Altar',
  b31200800: 'Greyoll’s Dragonbarrow', b1049390850: 'Greyoll’s Dragonbarrow', b32040800: 'Altus Plateau', b30120800: 'Altus Plateau', b30070800: 'Altus Plateau', b1038520800: 'Altus Plateau', b30090800: 'Mt. Gelmir', b1035530800: 'Mt. Gelmir',
  b19000800: 'Leyndell, Ashen Capital', b34140850: 'Leyndell, Royal Capital', b30200800: 'Consecrated Snowfield', b1050570800: 'Mountaintops of the Giants', b2046400800: 'Charo’s Hidden Grave', b43010800: 'Jagged Peak', b41000800: 'Gravesite Plain',
  b43000800: 'Gravesite Plain', b2050470800: 'Scaduview', b2050480860: 'Scaduview', b1039500800: 'Altus Plateau', b2052430800: 'Abyssal Woods', b1050560800: 'Consecrated Snowfield', b40000800: 'Scadu Altus', b31110800: 'Caelid',
  n1035450700: 'Liurnia of the Lakes', 'iw-crystal-staff': 'Liurnia of the Lakes', 'im-terra-magica': 'Liurnia of the Lakes', 'iw-bolt-of-gransax': 'Leyndell, Royal Capital', 'it-erdtrees-favor-2': 'Leyndell, Ashen Capital', 'iw-golden-epitaph': 'Capital Outskirts', 'it-crucible-feather-talisman': 'Capital Outskirts',
  w30200560: 'Consecrated Snowfield', 'it-silver-scarab': 'Consecrated Snowfield', 'it-spelldrake-talisman-2': 'Consecrated Snowfield', g73020: 'Consecrated Snowfield', 'ob-greater-potentates-cookbook-11': 'Gravesite Plain', 'od-wyndham': 'Altus Plateau', 'oz-ghostflame-coast': 'Cerulean Coast', 'oa-taylew-2': 'Ancient Ruins of Rauh', 'e-hoslows-oath': 'Mountaintops of the Giants',
};
// What has to happen before you can stand there. The map card shows it as "You need".
const MEDAL = 'Both halves of the Dectus Medallion for the Grand Lift. Or climb the Ruin-Strewn Precipice, at the north end of Liurnia.';
const PIT = 'To get through the Dragon’s Pit first, in the south of Gravesite Plain.';
const ROLD = 'To beat Morgott in Leyndell. For the Grand Lift of Rold you also need the medallion that Melina gives you after it.';
const GATE: Record<string, string> = {
  'Academy of Raya Lucaria': 'The Academy Glintstone Key. It lies behind the sleeping dragon west of the academy.',
  'Altus Plateau': MEDAL, 'Capital Outskirts': MEDAL,
  'Nokron, Eternal City': 'To beat Radahn. The star that falls after it opens a hole in the south of the Mistwood, near Fort Haight.',
  'Nokstella and the Lake of Rot': 'To be on Ranni’s quest. Bring her the blade from Nokron, then take the portal in Renna’s Rise.',
  'Moonlight Altar': 'To beat Astel, on Ranni’s quest. The way up starts behind that fight, past the Lake of Rot.',
  'Deeproot Depths': 'To beat the Valiant Gargoyles in Nokron and lie down in the coffin behind them. Or find the hidden wall deep under Leyndell.',
  'Leyndell, Royal Capital': 'Two Great Runes, to get past the capital’s gate.', 'Subterranean Shunning-Grounds': 'Two Great Runes for the capital. Then climb down the well in its streets.',
  'Mountaintops of the Giants': ROLD, 'Consecrated Snowfield': 'Both halves of the Haligtree Secret Medallion. Show them at the Grand Lift of Rold.',
  'Mohgwyn Palace': 'The medal from Varré’s quest. Or take the portal in the west of the Consecrated Snowfield.',
  'Miquella’s Haligtree': 'To solve the four figures in Ordina, in the Consecrated Snowfield.', 'Crumbling Farum Azula': 'To beat the Fire Giant. Then talk to Melina at the great forge.',
  'Leyndell, Ashen Capital': 'To win the last fight in Crumbling Farum Azula.', 'Gravesite Plain': 'The expansion, and both Radahn and Mohg beaten in the main game.',
  'Jagged Peak': PIT, 'Cerulean Coast': PIT, 'Charo’s Hidden Grave': PIT, 'Enir-Ilim': 'To burn the Sealing Tree in the Ancient Ruins of Rauh.',
};
const NEEDS: Record<string, string | undefined> = { 'it-pearldrake-talisman': 'An Imbued Sword Key for the gate at The Four Belfries.', b34140850: ROLD };
const part = (g?: MapPin) => { const a = g?.also ?? 'Leyndell, Ashen Capital'; return WITH[a] ?? a; };
const PARTS = [...new Set(GRACES.map(part))], KNOWN = new Set(GRACES.map(g => g.also));
const near = (p: MapPin) => { let best: MapPin | undefined, d = 9; for (const g of GRACES) if (g.sheet === p.sheet) { const e = Math.hypot(g.x - p.x, g.y - p.y); if (e < d) { d = e; best = g; } } return best; };
const bare = (s?: string) => s?.replace(/^The /, '') ?? '', NAMED = new Map(GRACES.map(g => [bare(g.name), g]));
const named = (p: MapPin) => NAMED.get(bare(p.also)) ?? NAMED.get(bare(p.name.split(':')[0])) ?? NAMED.get(bare(typeof p.how === 'string' ? p.how.match(/.*\bthe ([A-Z][^.]*?) grace/)?.[1] : ''));
const said = (p: MapPin) => { const m = typeof p.how === 'string' && p.how.match(/, in (?:the )?(Mt\. Gelmir|[^.,]+)/); return m && PARTS.includes(m[1]) ? m[1] : undefined; };
// Each place also takes a picture of our own, by its pin's name (docs/triple-a/elden-ring-shots.md).
export const PINS: MapPin[] = ALL.map((p): MapPin => { const area = OWN[p.id] ?? (p.kind === 'grace' ? part(p) : said(p) ?? part(p.also && KNOWN.has(p.also) ? p : named(p) ?? near(p))); return { ...p, shot: p.id, video: CLIPS[p.id], area, needs: p.needs ?? NEEDS[p.id] ?? GATE[area] }; }).sort((a, b) => PARTS.indexOf(a.area!) - PARTS.indexOf(b.area!));
