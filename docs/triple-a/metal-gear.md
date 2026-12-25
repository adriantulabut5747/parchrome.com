# metal-gear status

Last active: 2026-12-25 07:58 UTC

## Done
- Lobby for both games: banner, facts, PC needs, stores, photos, series order, where players stop, tips, tool and guide cards
- Map for both games: V has 194 places on 3 boards, Delta has 255 on 7 boards. Every pin has the way there, what you get and a slot for a screenshot. Every frog and duck in Delta, and every invoice, blueprint, key item and animal in V, plays a video from its exact second
- All 16 Tools: boss rewards, clear it with no alert, S rank route, camo helper, secret radio numbers, unlocks, easter eggs, food list, gear, items, New Style or Legacy Style with Fox Hunt, trophies, save check, save files, fix my game, mods
- All 17 Guides
- tests/mgs.test.mjs (11 tests)
- Prompt saved in docs/triple-a/prompts/metal-gear.md

## Doing now
- /rate on every page, and fixing what it finds

## Next
- README part, all tests, test site, final report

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
- **YouTube:** it opens in my browser tool, so the exact seconds on our pages were checked by hand
- **One small change in the shared aaa.css:** a mod with four facts now shows them two by two on a tablet
- **Before you push to gh-pages:** a fresh `npm run import-old` misses about 2,200 pictures that are on the test site today.
  Run `node scripts/fill-public.mjs` after it, before you build
- After `import-old`, run `git checkout app/legacy/pages.json`: it rewrites that file
- Closed to us: i.imgur.com (blocked), Steam's store pages and Konami's own Fox Hunt trailer (they ask for a date of birth), Gamer Guides' Delta map (doesn't load)

## Not proven
Left off the pages, or said plainly on the page that guides disagree.
- **Delta, no alert:** PowerPyx, GamingBolt, altema.jp, game8.jp and gameranbu.jp say a clear with no alert also gives the Stealth Camo. game8.co, GamerBlurb and deltiasgaming don't list it. The page says so
- **Delta, frogs and ducks:** which side for frogs 15, 32, 45, 51, 52, 55, 56, 58 and 62 and duck 29. We go by the video
- **Delta, films:** the side of film 10, film 13, and films 16 to 18 (one source)
- **Delta, other:** when the cancel-alert calls work, Bolshaya Past Base 149.46, the European Extreme column for the radio, faking death on The Fear, 7 or 8 days for The End, batteries and medicine plants (one source), Pentazemin's mission, the number of Fake Death Pills, where Flecktarn and the White Tuxedo come from, Bigeye Trevally
- **V, ranks:** No Reflex 5,000 or 10,000, whether the Raiden and Cyborg Ninja suits cap the rank
- **V, story:** D-Walker after Mission 12 or 13, if Mission 46 needs 45 or 47 to 50, how many times to replay Mission 11 (6 to 10), if D-Dog can still be found later, 10 or 11 photos for Paz
- **V, map:** the exact spot of a few tapes and blueprints that guides place differently, prisoner 29, guard post 23
- **V, other:** the guards' exact view and hearing distances, Black Stork's rarity, changing the birthday later
- **Mods:** MGSDeltaFix with patch 1.2.4, and whether No More Timers and No Development Requirements clash
- **Save files:** what each number in a V save means
