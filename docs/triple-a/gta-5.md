# GTA 5: status

**Last active: 2026-12-25 00:47 UTC**

This session also built the shared parts in `app/sections/aaa/`.

## Done
- The brief is saved in `docs/triple-a/prompts/gta-5.md`.
- **The shared parts are here.** How to use each one: `docs/triple-a/shared-parts.md`. All 14 from the brief, plus Hero, ToolIndex, GuideCards, Guide, Tips, Stops, ItemFor, Challenge and Shot.
- The menus on PC and phones now list a Triple A game as soon as its row in `sidebar.json` has a link (`app/shell/games.ts`).
- **The map** (`/gta-5/map`): about 510 places in 19 kinds, satellite and streets, search, found-it ticks, how to get there, what you get, what you need.
- **All 12 tools** (`/gta-5/tools/`): cheats, heist planner, stock market, rare cars, secrets, murder mystery, mods, can I run it, fix my game, save check, save files, what is it for.
- **15 guides** (`/gta-5/guides/`): first hours, tips, mistakes, controls, money, endings, 100%, collectibles, stunt jumps, rampages, stores, gold medals, achievements, Epsilon, coming back.

## Doing now
- The last parts of the lobby: all five stores, before you start, where players stop, challenge, guide cards.

## Next
1. Every page on six sizes, every control tapped, `/rate` until each is a 10.
2. Tests, README, the test site, a last look at the other four games.

## What I picked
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
- **The test site lost 2,216 pictures at 00:43 UTC** (all of `ml-skins`, the Tekken, Valorant and Mobile Legends menu icons, parts of Clash of Clans). A fresh `import-old` doesn't have them. They are still in the gh-pages commit `f3fe4db3`, and my next push of the test site (after 01:43 UTC) puts them back. Before you push gh-pages: `git ls-tree -r f3fe4db3 --name-only`, and copy what your `public/` lacks with `git archive f3fe4db3 <files> | tar -x -C public`.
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
