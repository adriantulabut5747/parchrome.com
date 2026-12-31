// The map, both games. Our own boards: Metal Gear Solid V's two countries and Mother Base (scripts/mgs-map/v.py) and
// Snake Eater Delta area by area in story order (scripts/mgs-map/delta.py), with every place in data/map-*.json pinned.
import { useEffect } from 'react';
import { GameMap, Missable, type MapKind, type MapPin, type MapSheet, Section } from '~/sections/aaa';
import { HOME, MgPage, src, useWhich, type Which } from './core';
import { isTool } from './pages';
import { placeIcon } from './data/icons';
import { photos } from './data/photo';
import { by } from './data/shots';
import { Shots, Spot } from './show';
import { at, Ico } from './signs';
import VPINS from './data/map-v.json';
import DPINS from './data/map-delta.json';

const B = '/aaa/metal-gear/map/', CREDIT = 'Drawn by Parchrome after the game’s own map';
const sheet = (id: string, name: string, h: number, w = 2400): MapSheet => ({ id, name, src: `${B}${id}.webp`, small: `${B}${id}-s.webp`, w, h, credit: CREDIT, sea: '#0d0e11' });
const SHEETS: Record<Which, MapSheet[]> = {
  v: [sheet('afghanistan', 'Afghanistan', 3300), sheet('africa', 'Central Africa', 2540, 3000), sheet('mother-base', 'Mother Base', 2060)],
  delta: [sheet('jungle', 'Jungle', 3950), sheet('bolshaya', 'Bolshaya Past', 3950), sheet('graniny', 'Graniny Gorki', 3610), sheet('forest', 'Forest', 3950), sheet('mountain', 'Krasnogorje', 3950), sheet('fortress', 'Groznyj Grad', 2769), sheet('escape', 'Escape', 3255)],
};

/** Filled icons in a 24 box. */
const D = {
  box: 'M2 7l10-4 10 4v11l-10 4-10-4zM11 11v8.5l-7-2.8V8.3z', plan: 'M4 2h11l5 5v15H4zM7 9h10v2H7zM7 13h10v2H7zM7 17h6v2H7z', key: 'M8 3a5 5 0 0 1 4.8 6.4L21 17.6V21h-4v-2h-2v-2h-2l-2.2-2.2A5 5 0 1 1 8 3zM7 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3z',
  tape: 'M2 5h20v14H2zM5 8.5v5h14v-5zM7 9.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 1 1 0-3zM17 9.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 1 1 0-3z',
  man: 'M8 6a4 4 0 1 0 8 0 4 4 0 1 0-8 0zM4 21c0-5.5 3.2-9 8-9s8 3.5 8 9z', star: 'M12 2l3 6.5 7 .9-5.2 4.8 1.4 7L12 17.7l-6.2 3.5 1.4-7L2 9.4l7-.9z',
  paw: 'M7 16a5 4 0 1 0 10 0 5 4 0 1 0-10 0zM4 10a2 2.6 0 1 0 4 0 2 2.6 0 1 0-4 0zM16 10a2 2.6 0 1 0 4 0 2 2.6 0 1 0-4 0zM9.5 6a2.5 2.8 0 1 0 5 0 2.5 2.8 0 1 0-5 0z',
  leaf: 'M20 3C9 3 4 8 4 15c0 1.5.3 2.8.8 4L3 21l1.5 1.5L7 20c9 1 13-6 13-17zM7 17.5C8.5 13 11.5 10 16 8c-3.5 3-6 6-7.5 9.7z', photo: 'M3 6h4l2-3h6l2 3h4v14H3zM12 9a4 4 0 1 0 0 8 4 4 0 1 0 0-8z', base: 'M12 2l9 5v10l-9 5-9-5V7zM12 7l-4.5 2.5v5L12 17l4.5-2.5v-5z',
  frog: 'M5 4a3 3 0 0 1 5.6 1.5h2.8A3 3 0 1 1 18.5 8.3C20 9.7 21 11.7 21 14c0 4-4 7-9 7s-9-3-9-7c0-2.3 1-4.3 2.5-5.7A3 3 0 0 1 5 4zM7 14h10v2H7z', duck: 'M9 3a4.5 4.5 0 0 1 4.5 4.5c0 1-.3 1.8-.7 2.5H17c1.8 0 3.5-1 4.5-2.5.6 7-2.8 12.5-9 12.5-5.5 0-9-3-9-7 0-1.9.8-3.3 2.2-4.5L1.5 7.5l3.3-1.3A4.5 4.5 0 0 1 9 3z',
  film: 'M3 4h18v16H3zM5 6v2h2V6zM5 11v2h2v-2zM5 16v2h2v-2zM17 6v2h2V6zM17 11v2h2v-2zM17 16v2h2v-2z', shirt: 'M8 3l4 2.5L16 3l6 4-2.5 4.5L17 10.5V21H7V10.5l-2.5 1L2 7z', face: 'M12 2c5 0 8 3.5 8 8.5S17 22 12 22s-8-6.5-8-11.5S7 2 12 2zM7 9.5 10.5 11 7 12.5zM17 9.5 13.5 11l3.5 1.5zM9 16h6v1.8H9z',
  gun: 'M2 6h20v5h-9l-1.5 3H8.5L7 20H2.5L4.5 11H2z', gear: 'M3 9a5 5 0 0 1 9-2.5A5 5 0 0 1 21 9v5a4 4 0 0 1-8 0v-2h-2v2a4 4 0 0 1-8 0z', food: 'M6 2h2v7h1.5V2h2v8.5L9.5 12v10h-3V12L4 10.5V2h1.5v7H6zM15 2c3 0 5 3 5 7s-1.5 5-2.5 5.5V22H15z', stop: 'M12 2 23 21H1zM11 9v6h2V9zM11 17v2h2v-2z',
};
const KINDS: Record<Which, MapKind[]> = {
  v: [
    { id: 'invoice', icon: at('invoice'), name: 'Invoices', on: true, color: '#c8742a', d: D.box, about: 'Pick these up first. Each opens one stop for fast travel by cardboard box: 12 in Afghanistan and 9 in Africa.' },
    { id: 'blueprint', icon: at('blueprint'), name: 'Blueprints', on: true, color: '#3f86c8', d: D.plan, about: 'New weapons and gear to develop. There are 27: these lie in outposts, and the rest come from missions, side ops and dispatch.' },
    { id: 'key', icon: at('key'), name: 'Key items', on: true, color: '#c9a43a', d: D.key, about: 'The ones you get at a place. The other key items come from what you do: the Unlocks page has all 20.' },
    { id: 'soldier', icon: at('soldier'), name: 'Skilled soldiers', color: '#9b7cc4', d: D.star, about: 'Interpreters and specialists. Fulton them alive: they open gear you can’t build without them.' },
    { id: 'prisoner', icon: at('prisoner'), name: 'Prisoners', color: '#6f8fc9', d: D.man, about: 'Many are better than the guards around them, and most missions want them out.' },
    { id: 'tape', icon: at('tape'), name: 'Music tapes', color: '#b45c82', d: D.tape, about: 'Songs that play from a cassette player. Follow the music.' },
    { id: 'animal', icon: at('bear-sign'), name: 'Animals', color: '#8fae57', d: D.paw, about: 'All 47 kinds, with the way to catch each one.' },
    { id: 'plant', icon: at('plant-sign'), name: 'Rare plants', color: '#5e9a45', d: D.leaf, about: 'Where the plants you always run out of grow.' },
    { id: 'photo', icon: at('photo'), name: 'Photos for Paz', color: '#a8844a', d: D.photo, about: 'Ten memories to bring to the Medical Platform.' },
    { id: 'base', icon: at('helipad'), name: 'Mother Base', on: true, color: '#3fa197', d: D.base, about: 'Things to do and see on your own base.' },
  ],
  delta: [
    { id: 'kerotan', icon: at('frog-sign'), name: 'Kerotans', on: true, color: '#4d9444', d: D.frog, about: 'Shoot the green frog and it shakes. All 64 give you the Stealth Camo. The numbers are ours, in story order.' },
    { id: 'gako', icon: at('duck-sign'), name: 'GA-KOs', on: true, color: '#c29a2c', d: D.duck, about: 'The yellow ducks, new in Delta. All 64 give you the Ghillie Suit camo.' },
    { id: 'last', icon: at('door'), name: 'No way back', on: true, color: '#c23b3b', d: D.stop, about: 'Where the story shuts a door behind you. Save in a new slot before each one.' },
    { id: 'film', icon: at('film'), name: 'Secret films', color: '#8d97a3', d: D.film, about: 'Fifteen guards carry a film can. Aim at them from behind and never hit them: a hurt guard ruins his film.' },
    { id: 'camo', icon: at('camo'), name: 'Camos', color: '#7a8f4a', d: D.shirt, about: 'Uniforms you pick up or win. The others are yours from the menu or after the story.' },
    { id: 'face', icon: at('paint'), name: 'Face paints', color: '#9b7cc4', d: D.face, about: 'Seven to find. The rest you start with or unlock.' },
    { id: 'weapon', icon: at('revolver'), name: 'Weapons', color: '#b4632f', d: D.gun, about: 'Where each gun lies, and the second chance for the ones you missed.' },
    { id: 'gear', icon: at('goggles'), name: 'Gear', color: '#3f86c8', d: D.gear, about: 'Goggles, boxes, batteries and the crocodile cap.' },
    { id: 'food', icon: at('food-sign'), name: 'Food', color: '#b45c82', d: D.food, about: 'All the animals, fruits and mushrooms on the game’s list. Eat each one once. A pin marks where it lives.' },
  ],
};

type Raw = Omit<MapPin, 'more'> & { area?: string; more?: string[] };
/** `area` is the board a pin is on, so a long list folds into one group for each. A link to a tool that isn't built yet stays off the card. */
const BOARD = Object.fromEntries([...SHEETS.v, ...SHEETS.delta].map(b => [b.id, b.name]));
/** A camouflage, an animal, a food or a weapon shows its own picture beside what you get. */
const worn = (p: Raw) => { const n = placeIcon(p.id, p.name); return n && p.gets ? <span className="mg-worn"><Ico n={n} />{p.gets}</span> : p.gets; };
const pins = (list: Raw[]): MapPin[] => list.map(({ area, more, also, how, ...p }) => { const pics = photos(p.id); return { ...p, how: pics.length ? <>{how}<Spot pics={pics} /></> : how, gets: worn(p as Raw), area: BOARD[p.sheet ?? ''], also: [also, area, how].filter(Boolean).join(' '), more: more && isTool(more[1]) ? [more[0], more[1]] as const : undefined }; });
const PINS: Record<Which, MapPin[]> = { v: pins(VPINS as unknown as Raw[]), delta: pins(DPINS as unknown as Raw[]) };

const COPY = {
  v: {
    intro: 'Every invoice, blueprint, key item, prisoner, animal and tape in Afghanistan, Africa and Mother Base, with the way there and what you get.',
    title: 'Both countries and Mother Base', sub: 'Invoices, blueprints and key items are on first: they pay back the most.',
    note: 'Konami only printed these maps on paper, so the boards are our own: roads, bases and guard posts sit where they do in the game. The Mother Base board shows which platform is which. Yours has its own shape.',
    count: 'These have no spot on the map. They come from what you do.',
    counted: [['9', 'Blueprints from dispatch missions', 'Send a combat team from the iDroid. Each one comes with a “key” dispatch mission.'], ['2', 'Blueprints we can’t place', 'The Stun Arm and the infrared sensor. Guides name no exact spot, so we left them off the map.'], ['11', 'Key items for feats', 'Finish all missions, get S ranks, or extract enough people. No place to visit.'], ['4', 'Tapes from the story', 'Heavens Divide, Quiet’s Theme, Sins of the Father and The Man Who Sold the World come with missions.']],
    lose: ['Quiet can leave', 'Take her alive in Mission 11 and let her join. Much later, once your bond is full, Side Op 150 leads into Mission 45 and she is gone. Build her best gear before it. She comes back if you finish Mission 11 again six to eight times.'],
  },
  delta: {
    intro: 'Area by area in story order: all 64 frogs, all 64 ducks, the secret films, camos, face paints, weapons, gear and food.',
    title: 'Every area, in story order', sub: 'Frogs, ducks and the places you can’t come back to are on first.',
    note: 'Konami publishes no picture of these maps, so the boards are our own, drawn after the map in the pause menu, north at the top. A board that says “not measured” shows the order of the rooms, not their size.',
    count: 'You don’t pick these up in an area.',
    counted: [['38', 'Camos from the menus', 'You start with some, a finished story opens 26, and the Deluxe Edition has 7. The camo helper lists all 59.'], ['18', 'Face paints from the menus', 'Four from the start, the flags, and the ones for a finished story. The camo helper has all 25.'], ['3', 'Sensors you may start with', 'Active sonar and motion detector below Hard, the personnel sensor below Extreme.'], ['1', 'Patriot', 'The Boss’s gun is yours after you finish the game once.']],
    lose: ['There is no chapter select', 'Frogs, ducks, films and boss camos can all be missed. Save in a new slot in every area. The pause screen shows whether the frog and duck of an area are done, and what you found stays found when you start again.'],
  },
} as const;

const SOURCES = {
  v: src(
    ['Photos of the animals and where they live: Steam guide', 'https://steamcommunity.com/sharedfiles/filedetails/?id=513717736'], ['Photos: Gamer Guides', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide'], ...by('birthday-5', 'shower-7'),
    ['PowerPyx: every collectible of The Phantom Pain', 'https://www.powerpyx.com/guide/metal-gear-solid-v-the-phantom-pain-collector-trophy-achievement-guide.html'],
    ['PowerPyx on video: blueprints', 'https://www.youtube.com/watch?v=rY0XNSqRgjU'], ['PowerPyx on video: key items', 'https://www.youtube.com/watch?v=BxcoIXMCs4s'], ['PowerPyx on video: animals', 'https://www.youtube.com/watch?v=dEzPe4lioso'],
    ['PowerPyx on video: invoices, Afghanistan', 'https://www.youtube.com/watch?v=Ub3E0GlVY0E'], ['PowerPyx on video: invoices, Africa', 'https://www.youtube.com/watch?v=p6YQsTkjZY4'],
    ['Gamepressure: delivery point invoices', 'https://www.gamepressure.com/mgs5thephantompain/delivery-point-invoices/z19a5b'],
    ['Gamepressure: blueprints', 'https://gamepressure.com/mgs5thephantompain/blueprints/zd7d02'], ['Gamer Guides: blueprints', 'https://gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/collectibles-16/blueprints-5'],
    ['Shacknews: all blueprint locations', 'https://shacknews.com/article/91102/metal-gear-solid-5-the-phantom-pain-all-the-blueprint-locations'], ['Gamepressure: key items', 'https://www.gamepressure.com/mgs5thephantompain/key-items/ze7d03'],
    ['Gamer Guides: cassette tapes', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/collectibles-16/cassette-tapes'], ['SegmentNext: cassette tapes', 'https://segmentnext.com/metal-gear-solid-5/items/cassette-tapes'], ['GameZone: all key items', 'https://gamezone.com/?p=112981'],
  ),
  delta: src(
    ['Photos and the game’s own maps: Gameranx', 'https://gameranx.com/'],
    ['PowerPyx: all collectibles, area by area', 'https://www.powerpyx.com/metal-gear-solid-3-delta-all-collectible-locations-guide/'], ['PC Gamer: all Kerotans', 'https://www.pcgamer.com/games/action/metal-gear-solid-delta-snake-eater-kerotan-locations'], ['PC Gamer: all GA-KOs', 'https://www.pcgamer.com/games/action/metal-gear-solid-delta-snake-eater-gako-locations/'],
    ['PowerPyx: camos and face paints', 'https://www.powerpyx.com/metal-gear-solid-3-delta-all-camo-face-paint-locations/'], ['Push Square: uniforms', 'https://www.pushsquare.com/guides/metal-gear-solid-delta-all-uniforms-and-how-to-get-them'], ['Gameranx: camos and face paints', 'https://gameranx.com/features/id/546916/article/metal-gear-solid-delta-snake-eater-all-camo-and-face-paint-locations/'],
    ['Gameranx: secret films', 'https://gameranx.com/features/id/550416/article/metal-gear-solid-delta-snake-eater-all-secret-theater-8mm-film-locations/'], ['Game8: secret films', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/546217'], ['Gameranx: weapons', 'https://gameranx.com/features/id/546820/article/metal-gear-solid-delta-snake-eater-all-weapon-locations/'],
    ['GamingBolt: weapons', 'https://gamingbolt.com/?p=626926'], ['Gamepressure: where the pins lie', 'https://www.gamepressure.com/metal-gear-solid-delta/interactive-map/zd11a64'],
  ),
};

const LOOK = [
  ['An invoice', 'A plate on the pole beside a loading platform. Take it, and you can travel there in a cardboard box.', 'mgv-inv-2'],
  ['A blueprint', 'A folder on a table or a shelf, inside a tent or a house. Guards tell you where, if you question them.', 'mgv-bp-1'],
  ['A tape', 'In a radio that plays. Follow the music, then take the cassette out.', 'mgv-tapes-1'],
  ['An animal in a cage', 'Put the cage down, leave the area and come back later. Large animals you put to sleep and lift out with the Fulton.', 'mgv-an-2'],
] as const;

export function MapPage() {
  const [which, pick] = useWhich(), c = COPY[which];
  // a shared link to one pin opens that pin's game, and a pin never follows you to the other game
  useEffect(() => { const q = new URLSearchParams(location.search), pin = q.get('pin'); if (pin && !q.has('game')) pick(pin.startsWith('d-') ? 'delta' : 'v'); }, []);
  return (
    <MgPage title="The map" art={which === 'v' ? 'v7' : 'd4'} intro={c.intro} checked="2026-12-30" sources={SOURCES[which]}>
      <Section id="map" title={c.title} sub={c.sub}>
        <GameMap key={which} sheets={SHEETS[which]} kinds={KINDS[which]} pins={PINS[which]} />
        <p className="aa-note mg-mapnote">{c.note}</p>
      </Section>
      {which === 'v' && <Section id="look" title="What to look for" sub="What the things on this map look like in the game."><Shots small items={LOOK} /></Section>}
      <Section id="lose" title="What you can lose for good"><Missable title={c.lose[0]}>{c.lose[1]}</Missable></Section>
      <Section id="counted" title="Not on the map" sub={c.count}>
        <ul className="mg-count">{c.counted.map(([n, what, say]) => <li key={what} className="aa-box"><b>{n}</b><span><strong>{what}</strong>{say}</span></li>)}</ul>
      </Section>
    </MgPage>
  );
}
