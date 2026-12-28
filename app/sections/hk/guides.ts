// The boss guide's shared parts: its shape, which bosses come first, the ones with no place on the map, and where it all comes from.
import type { Source } from '~/sections/aaa';

export interface Guide {
  hp?: string; /** How to win, in a few sentences. */ plan: string;
  /** Every attack: its name, how it looks, what you do. */ moves: readonly (readonly [name: string, looks: string, answer: string])[];
  /** The safest moment. */ heal?: string; bring?: string; /** One thing people miss. */ mind?: string;
}

/** The ones you can't go round, in the order you meet them. They come first and large. */
export const MAIN = ('boss-false-knight boss-hornet-1 boss-soul-master boss-dung-defender boss-watcher-knights boss-uumuu boss-hollow-knight boss-radiance '
  + 'ss-boss-moss-mother ss-boss-bell-beast ss-boss-widow ss-boss-last-judge ss-boss-cogwork-dancers ss-boss-lace-2 ss-boss-silk ss-boss-clover-dancers ss-boss-nyleth ss-boss-karmelita ss-boss-khann ss-boss-lost-lace').split(' ');

/** Bosses with no place on the map. */
export const FREE = [
  { id: 'oro-mato', name: 'Brothers Oro and Mato', group: 'Godhome', area: 'Godhome', how: 'The last fight of the Pantheon of the Master.', gets: 'The first pantheon is won.' },
  { id: 'sheo', name: 'Paintmaster Sheo', group: 'Godhome', area: 'Godhome', how: 'The last fight of the Pantheon of the Artist.', gets: 'The second pantheon is won.' },
  { id: 'sly', name: 'Great Nailsage Sly', group: 'Godhome', area: 'Godhome', how: 'The last fight of the Pantheon of the Sage.', gets: 'The third pantheon is won.' },
  { id: 'pure-vessel', name: 'Pure Vessel', group: 'Godhome', area: 'Godhome', how: 'The last fight of the Pantheon of the Knight, and fight 52 of the Pantheon of Hallownest.', needs: 'The first three pantheons.', gets: 'The way to the Pantheon of Hallownest.' },
  { id: 'sisters-of-battle', name: 'Sisters of Battle', group: 'Godhome', area: 'Godhome', how: 'Room 17 of the Pantheon of Hallownest.', needs: 'The first four pantheons.' },
  { id: 'winged-nosk', name: 'Winged Nosk', group: 'Godhome', area: 'Godhome', how: 'Room 34 of the Pantheon of Hallownest.', needs: 'The first four pantheons.' },
  { id: 'absolute-radiance', name: 'Absolute Radiance', group: 'Godhome', area: 'Godhome', how: 'The very end of the Pantheon of Hallownest.', needs: 'The first four pantheons.', gets: 'The endings Embrace the Void and Delicate Flower.' },
  { id: 'grimmkin', name: 'Grimmkin', group: 'Small ones', area: 'All over Hallownest', how: 'They come out of the red torches once you wear Grimmchild. Your map shows where.', needs: 'The charm Grimmchild.', gets: 'Their flame. Grimm wants three of each kind.' },
  { id: 'ss-boss-huge-flea', name: 'Huge Flea', group: 'Act 2', area: 'Memorium', how: 'In the Memorium, in a cage far too small for it. Break the cage.', needs: 'Act 2.', gets: 'It joins the flea caravan.' },
];

export const BOSS_SOURCES: readonly Source[] = [
  ['Hollow Knight Wiki: bosses of Hollow Knight', 'https://hollowknight.wiki/w/Bosses_(Hollow_Knight)'], ['Hollow Knight Wiki: bosses of Silksong', 'https://hollowknight.wiki/w/Bosses_(Silksong)'],
  ['Hallownest Calculator, by Albert: health and attacks', 'https://github.com/betorzdev/hallownest-calculator'], ['Pharloom Calculator, by Albert: health and drops', 'https://github.com/betorzdev/pharloom-calculator'],
  ['Fextralife: Troupe Master Grimm', 'https://hollowknight.wiki.fextralife.com/Troupe+Master+Grimm'], ['Fextralife: Nightmare King Grimm', 'https://hollowknight.wiki.fextralife.com/Nightmare+King+Grimm'], ['Player Assist: Grimm', 'https://playerassist.com/hollow-knight-beat-grimm/'],
  ['XboxPlay: Dreadclaw', 'https://xboxplay.games/silksong-sea-of-sorrow/silksong-sea-of-sorrow-how-to-beat-dreadclaw-boss-guide-77948'], ['XboxPlay: Captain Blueblood', 'https://xboxplay.games/silksong-sea-of-sorrow/silksong-sea-of-sorrow-captain-blueblood-boss-guide-78003'],
  ['Final Boss: Dreadclaw', 'https://finalboss.io/hollow-knight-silksong-how-to-beat-dreadclaw-and-get-the-lodestone'], ['Grind n Strat: Abersham', 'https://grindnstrat.com/hollow-knight-silksong-abersham-insatiable/'], ['Games Horizon: Abersham', 'https://gameshorizon.com/guides/hollow-knight-silksong-sea-of-sorrow-how-to-defeat-abersham/'],
];
