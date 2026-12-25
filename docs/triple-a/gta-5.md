# GTA 5: status

**Last active: 2026-12-25 08:23 UTC**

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

## Second round, Dec 25: real pictures, icons, clearer pages
Adrian's words: "Go add those screenshots and images, you lack images here, icons, clarity, im not a fan of them". So every page was done again:
- **Real pictures.** 76 official pictures from Rockstar's own Steam pages, 26 of them cut as wide strips for the guides, the three faces from the key art, 12 of the game's own achievement pictures. Every secret, rare car, rampage, Epsilon car and mission now opens on the preview of a video that shows the thing itself, with the channel's name and from the right second. The cut of the map stays as a small second picture.
- **Icons.** 156 colored icons of our own (`scripts/gta-icons.mjs` draws them): the menu, all 31 cheats, tools, finds, stocks, businesses, mods, problems, PC parts, map kinds and pins.
- **Clearer.** The picture first, then one or two lines, then what to look for, when, what you need and what you get, each with its own sign. One of the three says each section's line, like Law does on the Tekken page. Long lists start with 12 rows.
- New on the lobby: "What the city hides". New on Mods: "See them first". The seven stops of the Murder Mystery play from their exact second.
- I looked at the real preview of the videos that stand large on a page and swapped the ones that showed something else (the hatch, the sea monster, the snowman, the Space Docker, the five Epsilon cars).

## /rate, Dec 25, second round (each page looked at as a picture, phone and PC, beside the Tekken and Minecraft pages)
Pictures, icons and clarity count in full now.
- **10**: Lobby, Tools, Secrets, Rare cars, Missions, Cheats, Heist planner, What is it for, the Guides page, First hours, Tips, Mistakes, Money, Collectibles, Rampages, Epsilon, Achievements, Coming back, Endings, 100%.
- **9**: Map (the pins are icons, but 35 of the 505 places show a video of their own and 255 play one from the right second, the rest have words only), Murder mystery (four walls show the words and the map from above, not the wall itself), Stock market and Mods (much to read by nature), Stores and Stunt jumps (a list of places, no picture of each), Gold medals, Controls, Can I run it, Fix my game.
- **8**: Save check (GTA 5 locks its saves, so it is ticked by hand) and Save files (the downloads are still placeholders).
- What would lift the 9s: own screenshots (`gta-5-shots.md`) or fan wiki pictures, which is Adrian's choice.

## Doing now
- Nothing. The second round is finished.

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
- **New in the shared parts, all optional, nothing changes if you leave them out:** a small picture for `Tips` (third value), `Stops` and `Dare` (`img`), `Facts` (third value), `Specs` (`icons`), mods (`icon`), save groups and save files (`icon`), guide parts (`icon`, `pic`), map kinds (`icon`, `look`), `GameMap most={12}`, `Item.show`, `PuzzleCard big signs keys`, and `Peek` and `Watch` for a video behind a small picture or a key. See `shared-parts.md`.
- Changed for everybody: video previews are sharper (640 wide, before 320), a place on the map shows its video at once on a PC, and the tick boxes have a line around them, so you can see them.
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
