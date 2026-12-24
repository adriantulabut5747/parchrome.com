# GTA 5: status

**Last active: 2026-12-24 23:56 UTC**

This session also built the shared parts in `app/sections/aaa/`.

## Done
- The brief is saved in `docs/triple-a/prompts/gta-5.md`.
- **The shared parts are here.** How to use each one: `docs/triple-a/shared-parts.md`. All 14 from the brief, plus Hero, ToolIndex, GuideCards, Guide, Tips, Stops, ItemFor, Challenge and Shot.
- The menus on PC and phones now list a Triple A game as soon as its row in `sidebar.json` has a link (`app/shell/games.ts`).

- **The map** (`/gta-5/map`): 374 places, satellite and streets, search, 14 kinds with a count each, found-it ticks, how to get there, what you get, what you need, and the exact second of a video for 215 of them.

## Doing now
- GTA 5: the tools. The shared parts get small fixes while the first pages use them; their fields stay as they are.

## Next
1. Tools, then Guides, then the last parts of the lobby (tips, where players stop, challenge).
2. Checks, `/rate`, README.

## What I picked
- Code in `app/sections/gta-5/` and `app/routes/gta-5/`. Shared class names start with `aa-`.
- Pictures in `public/aaa/<game>/`, which is committed, so no import can lose them.
- The banner is made from Rockstar's own key art (Steam), with the three on the right.
- Every place on the map comes from the game's own scripts and was matched with a second source, so the pins are exact.
- Also on the map because they count for 100% or an achievement: bridges, knife flights, nuclear waste, Epsilon tracts and the Murder Mystery.
- Menu icons are SVG markup inside `game-nav.json`, so they need no picture files.

## Notes for the others
- Pages, routes and data stay in your own folders. In `added.json` put your lines after your own lobby line, one line per page, so merges stay easy.
- `docs/triple-a/shared-parts.md` starts with the six steps for a new game.
- Official pictures: `*.steamstatic.com` can be opened from this account's shell. Ask for it in yours if it is closed.

## Not proven
- A 13th money case that is only in the game's files, so it is left out of the map.
- Fixed places of more rare cars: only the ones two sources agree on are on the map.
