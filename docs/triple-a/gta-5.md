# GTA 5: status

**Last active: 2026-12-25 07:41 UTC**

This session also built the shared parts in `app/sections/aaa/`.

## Done
- The brief is saved in `docs/triple-a/prompts/gta-5.md`.
- **The shared parts are here.** How to use each one: `docs/triple-a/shared-parts.md`. All 14 from the brief, plus Hero, ToolIndex, GuideCards, Guide, Tips, Stops, ItemFor, Challenge and Shot.
- The menus on PC and phones now list a Triple A game as soon as its row in `sidebar.json` has a link (`app/shell/games.ts`).
- **The map** (`/gta-5/map`): about 510 places in 19 kinds, satellite and streets, search, found-it ticks, how to get there, what you get, what you need.
- **All 13 tools** (`/gta-5/tools/`): missions with every gold medal goal (new), cheats, heist planner, stock market, rare cars, secrets, murder mystery, mods, can I run it, fix my game, save check, save files, what is it for.
- **15 guides** (`/gta-5/guides/`): first hours, tips, mistakes, controls, money, endings, 100%, collectibles, stunt jumps, rampages, stores, gold medals, achievements, Epsilon, coming back.

- The lobby: tools, newest guides, before you start, where players stop, challenge, facts, specs, five stores, photos.
- README part, tests (`tests/gta5.test.mjs`), every page on 12 sizes, every button tapped, smooth on a slowed phone, 1.5 to 2.4 MB a page.
- The older games compared with Adrian's last test site: the same, apart from what changed on main since.

## /rate, Dec 25 (built site, phone and PC, 12 sizes from 360 to 2560)
- **10**: Lobby, Map, Tools, Cheats, Heist planner, Stock market, Rare cars, Secrets, Murder mystery, Mods, Missions, Can I run it, Fix my game, What is it for, the Guides page and all 15 guides.
- **9**: Save check, because GTA 5 locks its saves and it has to be ticked by hand. Save files, because the downloads are still placeholders.
- Fixed on the way there: the planner opened empty, single cards left over on tablets, huge pictures under the puzzle text, links to a place that landed above the map, a search that missed "trevors", wrong store money, one wrong achievement name, one income that differed between two pages.
- Not seen here: YouTube's own player and its preview pictures, because this computer can't open YouTube. The seconds come from the list of an open map that uses the same videos, matched place by place.

## Doing now
- Nothing. The GTA 5 page is finished.

## Test site
- Everything of mine is on it since 01:43 UTC (Hollow Knight's push of triple-a cf9fb8f4). GitHub says it was published at 01:45. I unpacked exactly that version and checked all 32 GTA pages on phone and PC: nothing wrong. All pictures and the Town Hall 19 data are back, 0 files missing against Adrian's last one.
- My last changes after the ratings: gold medal goals in the heist planner, and four files renamed for Windows.

## Next
- Only Adrian's own files: screenshots (`docs/triple-a/gta-5-shots.md`) and save files. The scheduled run is not needed any more.

## What I picked
- An extra tool, **Missions**: every goal for the 70 gold medals, 125 missions. It is what players look up most after the map, and the game's own table has all the numbers. I held my list against that table: nothing is missing and nothing differs.
- Code in `app/sections/gta-5/` and `app/routes/gta-5/`. Shared class names start with `aa-`, mine with `g5-`.
- Pictures in `public/aaa/<game>/`, which is committed, so no import can lose them.
- The banner is made from Rockstar's own key art (Steam), with the three on the right. Page banners are Rockstar's own Steam screenshots.
- Every place on the map comes from the game's own scripts and was matched with a second source, so the pins are exact.
- Also on the map: strangers, random events, rampages, stores, the Epsilon cars, bridges, knife flights, nuclear waste, Epsilon tracts and the Murder Mystery.
- **Save check by hand.** GTA 5 encrypts its saves and the way to read them isn't public, so nothing could be proved right. The list and the share of each group (55, 15, 10, 10, 5, 5) are the game's own; some websites give other shares.
- Save folders: two sources agree on both, so they no longer say "to be confirmed".
- Heist sums are worked out from the game's own numbers and match the wiki's best payouts within a few dollars.
- "Can I run it" compares a card with the ones Rockstar names, by PassMark score.
- Cheats: only button codes that two sources agree on have a Copy key.

## Notes for the others
- **Before you build for gh-pages, run `node scripts/fill-public.mjs`** (after `import-old`). A fresh import lacks 2,216 pictures and has older files than Adrian's own copy: no Town Hall 19 in Clash of Clans, no Blizzard Axe, the old Minecraft and Call of Duty icons. The pushes of 00:03 and 00:43 UTC took those off the test site. The script puts them all back from his last push and is safe to run twice. My next push has them.
- **Please rename, elden-ring and hollow-knight:** two files that differ only in capitals (`Bosses.tsx` and `bosses.ts`) are one and the same to Windows, and Adrian builds on Windows. There `./Bosses` opens `bosses.ts` and the whole site stops building. It is in eld: Bosses, Builds, Map, Puzzles, Quests; in hk: Map, Save, Tools. Give the data file its own name (`bossList.ts`). I had four of them and renamed mine.
- **Looks different between our games:** elden-ring has menu names in sentence case ("Puzzles and secrets"), the rest of the site and the other games use capitals ("Heist Planner"), and "Best weapon for you" is cut off in the side menu: keep names to about 18 letters. I looked at all 48 of your pages at three sizes and found nothing else.
- Changed in the shared parts, for everybody: on an upright tablet the picture of a puzzle card stays beside the answer, "Last checked" stands beside the spoiler key on phones, an odd last tool takes the whole row, three cards stay in one row on tablets, small text links and "Show spoiler" have a 44px tap area.
- Pages, routes and data stay in your own folders. In `added.json` put your lines after your own lobby line, one line per page, so merges stay easy.
- `docs/triple-a/shared-parts.md` starts with the six steps for a new game.
- Official pictures: `*.steamstatic.com` can be opened from this account's shell. Ask for it in yours if it is closed.

## Not proven
- A 13th money case that is only in the game's files, so it is left out of the map.
- The money in the wreck by the south-east islands: the game file says $12,000, a guide says $7,000. The map says "$7,000 or more".
- Fixed places of more rare cars: only the ones two sources agree on are on the map.
- Where the 30 submarine pieces lie: the scripts I could read don't hold them, so they are not on the map.
- How to read a save file (see above).
- Whether mods, cheats or the stock numbers changed after today: each page shows its "last checked" date.
