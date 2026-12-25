// The facts of both lobbies. Each one was read in two places on CHECKED, unless a note says it is one store's own word.
// Notes and disagreements: docs/triple-a/research/hollow-knight.md
import type { FactsProps, HeroProps, Source, SpecVersion, Store } from '~/sections/aaa';

export const HK = 'hollow-knight';
export const CHECKED = '2026-12-25';
export type Which = 'hk' | 'ss';
export const GAMES: readonly (readonly [Which, string])[] = [['hk', 'Hollow Knight'], ['ss', 'Silksong']];

interface LobbyData { title: string; /** The banner's two lines. */ name: string; red: string; keys: HeroProps['keys']; strip: HeroProps['strip']; tips: readonly (readonly [string, string])[]; /** Tools of the other game only. */ skip: readonly string[]; intro: string; about: string; facts: FactsProps; specs: SpecVersion[]; specsSay: string; stores: Store[]; sources: Source[] }
export const LOBBY: Record<Which, LobbyData> = {
  hk: {
    title: 'Hollow Knight', name: 'Hollow', red: 'Knight', intro: 'A small knight, a fallen kingdom of bugs, and a long way down.',
    keys: [['Browse tools', '/hollow-knight/tools/'], ['Open the map', '/hollow-knight/map']], strip: [['15 million+', 'copies sold'], ['87', 'on Metacritic, PC'], ['112%', 'to complete'], ['Feb 2017', 'first released']],
    tips: [['Buy the Quill', 'A map you bought doesn’t grow by itself. With the Quill, the Knight draws what you found each time you rest.'], ['Get your shade', 'You drop your geo when you die. Go back to that place and hit your shade.'], ['Listen for humming', 'Loose pages and a hum mean the map maker is close.'], ['Cast your spells', 'They hit far harder than your first nail.'], ['Bench first', 'You can only change charms while you rest.'], ['Leave a boss alone', 'Go another way for an hour. You come back stronger.']],
    skip: ['sea-of-sorrow', 'last-judge', 'crests', 'songs', 'wishes', 'reelbugs'].map(x => '/hollow-knight/tools/' + x),
    about: 'You explore Hallownest, a ruined kingdom under the town of Dirtmouth. New abilities open old paths, so the way you could not go is usually the way to come back to.',
    facts: {
      items: [['Made by', 'Team Cherry'], ['Music by', 'Christopher Larkin'], ['Built with', 'Unity'], ['Copies sold', 'More than 15 million'], ['Age rating', 'Everyone 10+ (ESRB), PEGI 7'], ['Expansions', 'Four, all free: Hidden Dreams, The Grimm Troupe, Lifeblood and Godmaster']],
      releases: [
        { date: '2017-02-24', on: 'PC' }, { date: '2018-06-12', on: 'Nintendo Switch' }, { date: '2018-09-25', on: 'PS4 and Xbox One' },
        { date: '2026-02-05', on: 'Switch 2, PS5 and Xbox Series X|S', what: 'A free upgrade if you own it on the older console' },
      ],
      scores: [{ score: 87, on: 'PC' }, { score: 90, on: 'Switch' }],
    },
    specs: [{ name: 'PC',
      min: { System: 'Windows 10 (21H1)', Processor: 'Intel Core i3-3240 or AMD FX-4300', Memory: '4 GB', 'Graphics card': 'GeForce GTX 560 Ti (1 GB) or Radeon HD 7750 (1 GB)', Storage: '9 GB' },
      rec: { System: 'Windows 10 (21H1)', Processor: 'Intel Core i5-3470', Memory: '8 GB', 'Graphics card': 'GeForce GTX 1050 (2 GB) or Radeon R9 380 (2 GB)', Storage: '9 GB' } }],
    specsSay: 'These are the newer numbers. Older sites still list Windows 7.',
    stores: [
      { name: 'Steam', href: 'https://store.steampowered.com/app/367520/Hollow_Knight/', note: 'PC' },
      { name: 'GOG', href: 'https://www.gog.com/en/game/hollow_knight', note: 'PC, no launcher needed' },
      { name: 'PlayStation', href: 'https://www.playstation.com/en-us/games/hollow-knight-voidheart-edition/', note: 'Voidheart Edition' },
      { name: 'Xbox', href: 'https://www.xbox.com/en-US/games/store/1/9MW9469V91LM', note: 'Voidheart Edition' },
      { name: 'Nintendo', href: 'https://www.nintendo.com/us/store/products/hollow-knight-switch/', note: 'Switch' },
    ],
    sources: [
      ['Game Informer: PC, PS4 and Xbox One dates', 'https://www.gameinformer.com/2018/09/11/hollow-knight-coming-to-ps4-and-xbox-one-later-this-month'], ['Game8: release dates', 'https://game8.co/articles/release-dates/hollow-knight-release-date-and-time'],
      ['Team Cherry: the 2026 upgrade', 'https://www.teamcherry.com.au/blog/hollowknightupgraded'], ['Gematsu: PS5, Xbox Series and Switch 2', 'https://www.gematsu.com/2026/02/hollow-knight-for-ps5-xbox-series-and-switch-2-now-available-alongside-latest-update'],
      ['KitGuru: 15 million sold', 'https://www.kitguru.net/tech-news/mustafa-mahmoud/hollow-knight-has-sold-over-15-million-copies/'], ['Metacritic: PC', 'https://www.metacritic.com/game/hollow-knight/critic-reviews/?platform=pc'],
      ['Steam: Hollow Knight', 'https://store.steampowered.com/app/367520/Hollow_Knight/'], ['Hone: system requirements', 'https://hone.gg/system-requirements/hollow-knight'],
      ['ESRB: Hollow Knight', 'https://www.esrb.org/ratings/36112/hollow-knight/'], ['GamesRadar: PEGI rating', 'https://www.gamesradar.com/games/action/hollow-knight-gets-pegi-rating-for-a-switch-2-edition-hours-before-nintendo-direct-and-fans-are-hoping-for-a-shadowdrop-thats-1-game-for-the-showcase'],
    ],
  },
  ss: {
    title: 'Hollow Knight: Silksong', name: 'Silksong', red: 'Sea of Sorrow', intro: 'Hornet, a haunted kingdom, and a climb to the Citadel at the top. Now with a sea to sail.',
    keys: [['Browse tools', '/hollow-knight/tools/'], ['Open the map', '/hollow-knight/map']], strip: [['7 million+', 'copies sold in 3 months'], ['90', 'on Metacritic, PC'], ['107%', 'with Sea of Sorrow'], ['Sept 2025', 'first released']],
    tips: [['Heal in the air', 'Binding heals three masks at once, and you can do it in a jump.'], ['Throw your tools', 'You get them back at every bench, for shell shards.'], ['Buy rosary strings', 'You keep them when you die. Loose rosaries stay behind.'], ['Skip Hunter’s March', 'It looks like the way to go. Come back with a dash and a cloak.'], ['Look before you sit', 'Some benches are traps.'], ['Take every wish', 'You need most of them later, for the last part of the game.']],
    skip: ['path-of-pain', 'pantheons'].map(x => '/hollow-knight/tools/' + x),
    about: 'You play Hornet, taken to the kingdom of Pharloom. It is faster than the first game, you heal with silk, and the tools you carry change how you fight.',
    facts: {
      items: [['Made by', 'Team Cherry'], ['Music by', 'Christopher Larkin'], ['Built with', 'Unity'], ['Copies sold', 'More than 7 million by December 2025'], ['Age rating', 'Everyone 10+ (ESRB), PEGI 7']],
      releases: [
        { date: '2025-09-04', on: 'PC, Switch, Switch 2, PS4, PS5, Xbox One and Xbox Series X|S' },
        { date: '2026-12-11', on: 'Sea of Sorrow', what: 'The first expansion, free if you own the game' },
      ],
      scores: [{ score: 92, on: 'PS5' }, { score: 90, on: 'PC' }],
    },
    specs: [{ name: 'PC',
      min: { System: 'Windows 10 (21H1)', Processor: 'Intel Core i3-3240 or AMD FX-4300', Memory: '4 GB', 'Graphics card': 'GeForce GTX 560 Ti (1 GB) or Radeon HD 7750 (1 GB)', Storage: '8 GB' },
      rec: { System: 'Windows 10', Processor: 'Intel Core i5-3470', Memory: '8 GB', 'Graphics card': 'GeForce GTX 1050 (2 GB) or Radeon R9 380 (2 GB)', Storage: '8 GB' } }],
    specsSay: 'Almost the same as the first game.',
    stores: [
      { name: 'Steam', href: 'https://store.steampowered.com/app/1030300/Hollow_Knight_Silksong/', note: 'PC' },
      { name: 'PlayStation', href: 'https://store.playstation.com/en-us/concept/10005908', note: 'PS4 and PS5' },
      { name: 'Xbox', href: 'https://www.xbox.com/en-US/games/store/-/9N116V0599HB', note: 'Also on Game Pass' },
      { name: 'Nintendo', href: 'https://www.nintendo.com/us/store/products/hollow-knight-silksong-switch/', note: 'Switch' },
    ],
    sources: [
      ['Gematsu: release date and platforms', 'https://www.gematsu.com/2025/08/hollow-knight-silksong-launches-september-4'], ['Tribune: platforms', 'https://tribune.com.pk/story/2562428/hollow-knight-silksong-platforms-and-pc-requirements-confirmed'],
      ['Gematsu: Sea of Sorrow', 'https://www.gematsu.com/2026/11/hollow-knight-silksong-free-expansion-sea-of-sorrow-launches-december-11'], ['Shacknews: Sea of Sorrow', 'https://www.shacknews.com/article/151497/hollow-knight-silksong-sea-of-sorrow-expansion-release-date'],
      ['PC Gamer: 7 million sold', 'https://www.pcgamer.com/games/action/silksong-has-sold-more-than-7-million-copies-in-3-months-and-no-thats-not-counting-game-pass/'], ['Metacritic: critic reviews', 'https://www.metacritic.com/game/hollow-knight-silksong/critic-reviews/'],
      ['ESRB: Silksong', 'https://www.esrb.org/ratings/41418/hollow-knight-silksong/'], ['Game8: system requirements', 'https://game8.co/games/Hollow-Knight-Silksong/archives/546129'],
      ['Game8: bell puzzle', 'https://game8.co/games/Hollow-Knight-Silksong/archives/649346'], ['Nintendo Life: bell puzzle', 'https://www.nintendolife.com/guides/hollow-knight-silksong-sea-of-sorrow-chime-puzzle-solution'],
      ['GamesRadar: Sea of Sorrow bosses', 'https://www.gamesradar.com/games/action/hollow-knight-silksong-sea-of-sorrow-bosses/'], ['KeenGamer: Sea of Sorrow bosses', 'https://www.keengamer.com/articles/guides/silksong-sea-of-sorrow-dlc-all-boss-locations-and-rewards/'],
    ],
  },
};
