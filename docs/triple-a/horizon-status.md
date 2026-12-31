# Horizon status

Last active: 2026-12-30. 21 pages: 15 redone or new in Valhalla's way, 6 kept (Mods, Save Files, Controls). Adrian's verdict is pending. Not committed, not published.
Only Forbidden West (with Burning Shores) and Zero Dawn (with The Frozen Wilds). Adrian said no to the other Horizon games. Adrian decided on Dec 30: no Archive, and all proposals stand.

| Page | Forbidden West | Zero Dawn |
|---|---|---|
| Resources and Tools | picture cards | picture cards |
| Machine Hunter | redone, a picture of every machine | redone, a picture of every machine |
| Upgrade Planner | redone: pictures of gear and machines | - |
| Stuck at 99% | redone: rows with pictures | - |
| Door Codes | redone: a photo or map per door, four without | - |
| Shield-Weaver | - | redone: eight steps with map and photo |
| Hunting Trials | - | redone: rows with pictures |
| Before the End (`last-mission`) | - | redone: rows with pictures |
| Grazer Dummies | - | redone: one map with ten numbers, a map per place |
| Fix My Game | redone: one step at a time | redone: one step at a time |
| Can I...? | new | new |
| Best Settings | new | new, for the Remastered |
| Mods, Save Files, Controls | as they were | as they were |

## Adrian decides
- **Pictures of other sites, before publishing.** GamesRadar (Zero Dawn machines and maps, some Forbidden West machines, legendary gear, doors), Android Central (Forbidden West machines, 36 outfits), PC Gamer (power cells, Nora map), The Nerd Stash, Epic Dope, Spiel Times and Gamepur (doors). Each is named under Sources. The rings and numbers on the maps are ours. Sony's own pictures: the gallery, Fix My Game, Can I...?, Best Settings
- Gamepressure and GoSuNoob forbid copying, PowerPyx prints a mark on its pictures: none of those are used

## No picture found
- About 100 weapons that are not legendary, and 13 outfits
- Doors: Cradle of Echoes, both of Forbidden Legacy, The Base. Only a map or the outside: Nights of Lights, The Daunt, Restless Weald, Isle of Spires (9th and 7th floor), Murmuring Hollow
- The dummies themselves: the page has maps, the video shows them
- Quests of Elida, Uthid and Inatut. Maps of the hunting grounds Greatrun, Spurflints, Sun Furrows and Snowchants: guides disagree on the place

## Not proven
- **Zero Dawn, what a machine drops**: only the Horizon Wiki
- **Valleymeet** on the map: one guide and the map's own icon
- **Grave-Hoard**, the order of the rings: sources disagree, so the page says the Focus shows it
- **Shield-Weaver**: how much the shield takes (500) has one source and is not printed
- **Can I...?** Zero Dawn: no respec comes from players and from Forbidden West guides, against two weak pages that claim one. PlayStation save to PC: no official way, says a Steam thread; Sony's help names none
- **Best Settings**: the values follow three or four guides, the costs one or two tests on strong cards. Where guides differ we took the middle. Not measured by us
- **Best Settings, consoles**: the names of the modes in the Zero Dawn menu were not found, so the page gives the frame rates
- **Stuck at 99%**: what one scan (14% / 102) and one errand (0.35%) are worth comes from the numbers of three players. The page calls it a hint
- **Specter**: only the Horizon Wiki names the dead one near the Ninmah Research Lab. The page says so
- **Broken Locks** is lost without the lockbox: PowerPyx says "believed"
- **Upgrade Planner**: six levels where two lists disagree carry `ask` and say so. Left out: Specter Gauntlet and Boomer's Shredder Gauntlet
- **Machine Hunter** (Forbidden West): machine kinds with one source show a `*`. Stingspawn is missing
- **Sleight of Crate**: 1:05 (wiki, PC Gamer), 0:50 (Gamepressure, GoSuNoob). The page gives both
- **Mods and Save Files**: read about on Nexus Mods, never installed or loaded. Likes and downloads are from Dec 29, 2026
- **Controls** (Zero Dawn): the keyboard is the Complete Edition's. No proof that the Remastered has the same keys; the page says so
- **Save folder on Epic**: the name of the inner folder is not confirmed
- Nothing was tried in the games themselves

## How it is put together (`app/sections/hz/`)
- `core.tsx`: `HzPage`, one page with the game's picture. The shared parts are Assassin's Creed's: `Rows`, `WeaponView`, `Fixer`, `Can`, `Settings`
- `hunter.ts` and `MachineHunter.tsx`: both Machine Hunters. Each game's machines are in its own `machines.ts`, Zero Dawn's drops in `loot.ts`
- `Rows.tsx`: the shared rows with this game's pictures. Which picture belongs to what is in each game's `pics.json`
- `FixPage.tsx`, `CanPage.tsx`, `BestSettings.tsx`: one page for both games, with the data in `FixMyGame.tsx`, `can.ts` and `Settings.tsx`
- `forbidden-west/upgrades.json`: 160 pieces of gear and 137 parts. `upgrade.ts` adds them up. `gearPics.ts` lists the gear with a picture
- Pictures: `public/aaa/horizon/<game>/` with `m` (machines), `g` (places), `gear`, `set`
- Every page has its data in a `.ts` file that only imports types, so `tests/hz.test.mjs` can read it
- Windows takes `mods.ts` for `Mods.tsx`, so the data is in `modList.ts`
- Solved here and not in the shared parts: the darker picture of Fix My Game on phones, the name on a machine's picture kept whole, no "fully upgraded" over the Shield-Weaver's numbers, the Steam Deck list, where each picture of Can I...? is cut (all in `hz.css`)
- A new page: its file, its route in `routes/hz/<game>/`, a line under `art` in `home.json`, and last its entry in `pages.json`

## Sites
- Used: PowerPyx, Gamepressure, GamesRadar, PC Gamer, Android Central, GoSuNoob, Gamepur, Samurai Gamers, Nerdburglars, Horizon Wiki (its text; the picture server refuses), Steam's forums, Nixxes, PlayStation, OC3D, PC Optimized Settings, Tom's Hardware, Twisted Voxel, Deltia's Gaming
- Closed to us, don't get round it: Game8, Gamer Guides, Neoseeker, IGN, Shacknews, Exputer, Sportskeeda, TheGamer, GameSpot, Push Square, Pro Game Guides, Dot Esports, Vulkk
- Links to a second in a video were checked on the video's own preview frames

## Left out on purpose
Best skills, beginner tips, weapon rankings, walkthroughs, Machine Strike and gauntlet runs: every site has them.
