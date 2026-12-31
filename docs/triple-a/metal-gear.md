# metal-gear status

ALL DONE

Last active: 2026-12-25 09:38 UTC

## Done
- Lobby for both games: banner, facts, PC needs, stores, photos, series order, where players stop, tips, tool and guide cards
- Map for both games: V has 194 places on 3 boards, Delta has 255 on 7 boards. Every pin has the way there, what you get and a slot for a screenshot. Every frog and duck in Delta, and every invoice, blueprint, key item and animal in V, plays a video from its exact second
- All 16 Tools: boss rewards, clear it with no alert, S rank route, camo helper, secret radio numbers, unlocks, easter eggs, food list, gear, items, New Style or Legacy Style with Fox Hunt, trophies, save check, save files, fix my game, mods
- All 17 Guides
- Its own pictures: 281 small drawings (every camo, face paint, food, animal, weapon, plant and backpack item has one), used on the tools, the map pins, the save check and the guides. scripts/mgs-icons.mjs and scripts/mgs-swatches.mjs draw them
- tests/mgs.test.mjs (12 tests), and our part of the README
- The site search finds our places, camos, food and weapons by name
- Prompt saved in docs/triple-a/prompts/metal-gear.md

## /rate, Dec 25 (built site; 360, 390, 768, 970, 971, 1024, 1180, 1280, 1366, 1440 and 1920 wide, both games)
- **10**: Lobby, the Tools page, No Alert Run, Boss Rewards, Camo Helper, Radio Numbers, Food List, Styles & Fox Hunt, S Rank Routes, Unlocks, Gear & Buddies, Easter Eggs, What Is It For, Trophies, Mods, Fix My Game, the Guides page and all 17 guides
- **9**: Map. The boards are our own drawing, because Konami has no map picture to use, so a pin marks the place and the words and video give the exact spot
- **9**: Save Check, because it is ticked by hand. Save Files, because the 21 saves other players made (Dec 28) were read about but not played by us
- Fixed on the way there: links in sentences with no underline, saves and mod facts left alone in a last row, items with no picture (281 small drawings now), long map lists that never folded, a pin's video that opened out of sight on phones and took two taps, a link to one pin that could open the other game, two story spoilers on the map
- Not seen here: a video playing. On the test site the preview pictures load and one tap opens YouTube's own player, but YouTube then answered "Video unavailable" to my browser for every video, also on its own site. All 24 videos on our pages were looked up there and exist with the right title and channel. The seconds were read from the chapters each channel wrote under its own video, not by watching them
- **The other games:** 326 of their pages, built from main and from here and compared pixel by pixel on phone and PC (the top of each page). 638 of 652 pictures are the same. The other 14 only had a picture still loading, or the seed map's random seed. Nothing moved
- **Last pass, 09:14 UTC, on the newest build:** every button on all 37 pages tapped on a phone in both games, no error and nothing cut off

## Doing now
- Nothing. The test site has these pages since the 09:26 UTC update (Elden Ring's push, built from triple-a with our newest work in it: all 726 pages compared with our own build, same content)

## Next
- Only Adrian's own files: screenshots (docs/triple-a/metal-gear-shots.md) and one V save to read

## What I picked
- Code in app/sections/mgs/ and app/routes/mgs/, class prefix `mg-`
- One switch, Metal Gear Solid V / Snake Eater Delta, on every page, kept in the address (?game=delta) so a link opens the right game. A page for one game picks that game when you open it
- We drew the maps ourselves. Konami only printed the V maps on paper and shows the Delta map in the pause menu, so there is no official picture to use. The boards come from scripts/mgs-map/
- Save check is ticking by hand for both games. The free tool squib does open V saves, but we can't prove which number in the file is which item without a real save. The ticks are shared with the map, so a tick in one place counts in the other
- Save folders keep a "To be confirmed" tag, as asked
- Coming back is a guide, like in the other games
- Mod packs. V: Endless free roam, Better looks, Less waiting. Delta: Easier aiming, Like 2004, Quick start
- A screenshot slot for every map pin: 458 slots in docs/triple-a/metal-gear-shots.md

## Notes for the others
- **Two games on one page:** the Tekken 8 / Tekken 7 switch is a shared part, `GameTabs` with `useGameTab(game, ids)` in app/sections/aaa/GameTabs.tsx
- **YouTube:** its pages open in my browser tool, so the seconds on our pages come from each video's own chapters. Its player stopped working there on Dec 25 ("Video unavailable" for every video), so nobody has watched them start at the right spot yet
- **Small changes in the shared parts, for everybody:** a mod with four facts and a list of four saves now show two by two on a tablet. A map pin's "Watch the spot" starts the video with that one tap and brings it into view on phones (`<VideoAt auto>`)
- **Before you push to gh-pages:** a fresh `npm run import-old` misses about 2,200 pictures that are on the test site today.
  Run `node scripts/fill-public.mjs` after it, before you build
- After `import-old`, run `git checkout app/legacy/pages.json`: it rewrites that file
- Closed to us: i.imgur.com (blocked), Steam's store pages and Konami's own Fox Hunt trailer (they ask for a date of birth), Gamer Guides' Delta map (doesn't load)

## Not proven
Left off the pages, or said plainly on the page that guides disagree.
- **Delta, no alert:** PowerPyx, GamingBolt, altema.jp, game8.jp and gameranbu.jp say a clear with no alert also gives the Stealth Camo. game8.co, GamerBlurb and deltiasgaming don't list it. The page says so
- **Videos:** that each one starts on the right spot. One tap on a few pins on a real phone or PC shows it
- **Delta, frogs and ducks:** which side for frogs 15, 32, 45, 51, 52, 55, 56, 58 and 62 and duck 29. We go by the video
- **Delta, films:** the side of film 10, film 13, and films 16 to 18 (one source)
- **Delta, other:** when the cancel-alert calls work, Bolshaya Past Base 149.46, the European Extreme column for the radio, faking death on The Fear, 7 or 8 days for The End, batteries and medicine plants (one source), Pentazemin's mission, the number of Fake Death Pills, where Flecktarn and the White Tuxedo come from, Bigeye Trevally
- **V, ranks:** No Reflex 5,000 or 10,000, whether the Raiden and Cyborg Ninja suits cap the rank
- **V, story:** D-Walker after Mission 12 or 13, if Mission 46 needs 45 or 47 to 50, how many times to replay Mission 11 (6 to 10), if D-Dog can still be found later, 10 or 11 photos for Paz
- **V, map:** the exact spot of a few tapes and blueprints that guides place differently, prisoner 29, guard post 23
- **V, other:** the guards' exact view and hearing distances, Black Stork's rarity, changing the birthday later
- **Mods:** MGSDeltaFix with patch 1.2.4, and whether No More Timers and No Development Requirements clash
- **Save files:** what each number in a V save means
