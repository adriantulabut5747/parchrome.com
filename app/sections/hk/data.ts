// The facts of both lobbies. Each one was read in two places on CHECKED, unless a note says it is one store's own word.
// Notes and disagreements: docs/triple-a/research/hollow-knight.md
import type { FactsProps, Source, SpecVersion, Store } from '~/sections/aaa';

export const HK = 'hollow-knight';
export const CHECKED = '2026-12-25';
export type Which = 'hk' | 'ss';
export const GAMES: readonly (readonly [Which, string])[] = [['hk', 'Hollow Knight'], ['ss', 'Silksong']];

interface LobbyData { title: string; intro: string; about: string; facts: FactsProps; specs: SpecVersion[]; specsSay: string; stores: Store[]; sources: Source[] }
export const LOBBY: Record<Which, LobbyData> = {
  hk: {
    title: 'Hollow Knight', intro: 'A small knight, a fallen kingdom of bugs, and a long way down.',
    about: 'You explore Hallownest, a ruined kingdom under the town of Dirtmouth. New abilities open old paths, so the way you could not go is usually the way to come back to.',
    facts: {
      items: [['Made by', 'Team Cherry'], ['Music by', 'Christopher Larkin'], ['Built with', 'Unity'], ['Copies sold', 'More than 15 million'], ['Expansions', 'Four, all free: Hidden Dreams, The Grimm Troupe, Lifeblood and Godmaster']],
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
    ],
    sources: [
      ['Game Informer: PC, PS4 and Xbox One dates', 'https://www.gameinformer.com/2018/09/11/hollow-knight-coming-to-ps4-and-xbox-one-later-this-month'], ['Game8: release dates', 'https://game8.co/articles/release-dates/hollow-knight-release-date-and-time'],
      ['Team Cherry: the 2026 upgrade', 'https://www.teamcherry.com.au/blog/hollowknightupgraded'], ['Gematsu: PS5, Xbox Series and Switch 2', 'https://www.gematsu.com/2026/02/hollow-knight-for-ps5-xbox-series-and-switch-2-now-available-alongside-latest-update'],
      ['KitGuru: 15 million sold', 'https://www.kitguru.net/tech-news/mustafa-mahmoud/hollow-knight-has-sold-over-15-million-copies/'], ['Metacritic: PC', 'https://www.metacritic.com/game/hollow-knight/critic-reviews/?platform=pc'],
      ['Steam: Hollow Knight', 'https://store.steampowered.com/app/367520/Hollow_Knight/'], ['Hone: system requirements', 'https://hone.gg/system-requirements/hollow-knight'],
    ],
  },
  ss: {
    title: 'Silksong', intro: 'Hornet, a haunted kingdom, and a climb to the Citadel at the top.',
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
    stores: [{ name: 'Steam', href: 'https://store.steampowered.com/app/1030300/Hollow_Knight_Silksong/', note: 'PC' }],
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
