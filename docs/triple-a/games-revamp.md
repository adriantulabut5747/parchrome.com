# The other Triple A games: do what we did for Valhalla

Written Dec 30, 2026. Seven sessions, one for each row of the table in section 3. Assassin's Creed has its own guide, `ac-four-games.md`.

Read in this order: `CLAUDE.md`, this file, `ac-four-games.md` **sections 1, 5, 6, 7, 8 and 9** (questions first, safety, facts, pictures, traps, checks: they count here too, with your game's names in place of Assassin's Creed's), `valhalla-revamp.md` (what Adrian liked), `shared-parts.md`, and your game's status file. **Where they disagree, this file wins.** The old prompts in `prompts/` are done: don't follow them.

Then look at the measure, on PC and phone: http://localhost:5173/assassins-creed/valhalla/resources/ , `/tools/` and `/archive/`, and the pages behind them.

## 1. What was wrong when I looked at every page (Dec 30)

- **Resources, Tools and Archive are nearly empty** in every game but Hollow Knight: a few thin rows and then black. Valhalla has a picture card for each page
- **Most lists have no picture of the thing.** Small grey text cards, or a tiny icon
- **Closed rows**: you must tap each one to see what is in it. Or a long list at the left, a small box at the right, and nothing under the box
- **YouTube thumbnails in place of pictures**, often the same style ten times on one page
- **Old reading guides** stand in the Archive as text pages with tables
- **Fix My Game** is a plain text list in every game. Valhalla's goes one step at a time over a picture
- **Good already, keep the look**: Mods (Posters), Save Files (Chapters), Controls (the real pad). Adrian picked these designs. Only fill gaps there

## 2. What to build

1. Every page of your game gets Valhalla's quality: a real picture of each thing, what it does, its numbers, where it is, how to get it step by step, what you get. Everything open. Short, plain English. One video at the end, not in place of an explanation
2. Your three group pages get picture cards
3. Fix My Game moves to the shared `Fixer`
4. **Offer** Adrian the pages Valhalla has and your game doesn't: Can I...?, Best Settings, Get These Early. Say for each one if players really need it. Horizon: no beginner tips, no rankings, no walkthroughs, Adrian's own rule
5. Reading guides: turn them into something you use, merge them into a page that fits, or offer to drop them. Drop or merge nothing without Adrian's yes. An old address must lead to the closest page (`app/data/moved.json` and `public/_redirects`)

Tools that work stay as they are inside: save readers, calculators, planners. Give them pictures and a clearer order, don't break their logic. Never rename the id of a tick, a slug or a stored key.

## 3. What is yours

| Session | Code (`app/`) | Pictures (`public/aaa/`) | Test | Status file (`docs/triple-a/`) |
|---|---|---|---|---|
| Elden Ring | `sections/eld`, `routes/eld` | `elden-ring/`, `home/eld/p/`, `eld-*` | `elden-ring` | `elden-ring.md` |
| GTA V | `sections/gta-5`, `routes/gta-5` | `gta-5/`, `home/gta/p/`, `gta-*` | `gta5` | `gta-5.md` |
| GTA IV and San Andreas | `sections/gta-4`, `sections/gta-san-andreas`, `sections/gta`, their `routes/` | `gta-4/`, `gta-san-andreas/`, `home/gta-4/p/`, `home/gta-san-andreas/p/`, `iv-*`, `sa-*` | `gta4`, `gta-sa` | `gta-4-san-andreas.md` (new) |
| Ghost of Tsushima | `sections/got`, `routes/got` | `ghost-of-tsushima/`, `home/got/p/`, `got-*` | `got` | `ghost-of-tsushima.md` |
| Metal Gear | `sections/mgs`, `routes/mgs` | `metal-gear/`, `home/mgv/p/`, `home/mgd/p/`, `mgv-*`, `mgd-*` | `mgs` | `metal-gear.md` |
| Horizon | `sections/hz`, `routes/hz` | `horizon/`, `home/zero-dawn/p/`, `home/forbidden-west/p/`, `hzd-*`, `hfw-*` | `hz` | `horizon-status.md` |
| Hollow Knight | `sections/hk`, `routes/hk` | `hollow-knight/`, `home/hk/p/`, `home/ss/p/`, `hk-*`, `ss-*` | `hk`, `hk-save` | `hollow-knight.md` |

The short names with `-*` are files in `mods/` and `saves/`; the same short name is your picture in `pads/`.

**The two GTA sessions share things.** GTA V's `gta.css` styles all three games, and `home.json` and `Lobby.tsx` in `sections/gta-5` hold all three lobbies: GTA V owns the CSS, each edits only its own game's part of the other two. `sections/gta/CheatList.tsx` is used by all three: leave how it works alone.

**Shared, only your own lines.** Read the file again right before, make one small edit, never sort, rewrite or reformat it, and check that a JSON file still parses:
- `app/data/game-nav.json`, `app/legacy/added.json`, `app/data/search.json`, `app/routes.ts`, `app/data/moved.json`, `public/_redirects`: your game's lines, for a page you add, move or rename. **GTA IV, San Andreas and Horizon don't need the first four for a new page**: an entry in their `pages.json` and a route file do it
- `STAND_IN` in `app/sections/aaa/ModList.tsx`, `SITES` in `app/sections/aaa/SaveFiles.tsx`, your count in `tests/aaa-saves.test.mjs`

**Nobody touches:** the parts below, `ac.css`, `app/sections/ac/`, everything else in `app/sections/aaa/`, other games, the Discover pages' design (Adrian approved it), `README.md`, `shared-parts.md`. Missing something in a shared part? Solve it in your own folder and write it down.

A new page goes in this order, or the whole site breaks for everyone: the page, its route file, `routes.ts` (or the entry in `pages.json`), `added.json`, the menu, the search.

## 4. The parts, ready to use

They were Valhalla's and now work for every game (tried in Elden Ring and Ghost of Tsushima on Dec 30, PC and phone). **Use them, don't change them.** Import them from `~/sections/ac/...`:

| For | Part | How Valhalla uses it |
|---|---|---|
| A list with maps, photos, steps and ticks | `Rows` from `Rows.tsx` | `valhalla/Rows.tsx`: copy that small file, with your folder, like `dir="elden-ring"`, and your own `pics.json`. Pictures go in `public/aaa/<dir>/g/` |
| One thing told in full, with numbers | `Trail` + `WeaponView` | `valhalla/Gear.tsx`, `weapons.ts`, `hunts.ts` |
| Fix My Game | `Fixer` | `valhalla/Fix.tsx`, `fixes.ts` |
| Can I...? | `Can` | `valhalla/CanI.tsx`, `can.ts`. It stands straight in the page, never inside a `Section`, or it gets too narrow |
| Best Settings | `Settings` | `valhalla/Settings.tsx`. `dir` as above, pictures in `public/aaa/<dir>/set/` |
| Picture cards on a group page | `ToolIndex` with `art="/aaa/home/<key>/p/"` | `ac/Hub.tsx`. Each card takes `<last part of the address>.webp` from that folder |
| Mods, Save Files, Controls, Map | `ModList`, `SaveFiles`, `Controller`, `GameMap` from `~/sections/aaa` | see `shared-parts.md` |

- The accent colour is gold. For your own, set `--a` on your page's class (`.eld-page { --a: ... }`), one calm colour for the whole game
- `Finder` (a list with a panel) is the old look: use `Rows` where a visitor reads through a list, and keep a panel only where a tool needs one
- `Hundred` works only for Assassin's Creed

**Pictures still missing for the cards** (630px tall or more, no logo or text in them, and a line in `art` of your `home.json`):
- Elden Ring: mods, save-files, fix, controls, co-op, map
- GTA V: mods, save-files, fix, can-i-run-it, shortcuts, map
- GTA IV and San Andreas, each: mods, fix, controls, map
- Ghost of Tsushima: mods, save-files, fix-my-game, controls, map
- Metal Gear, both games: mods, save-files, fix, controls, map
- Horizon, each game: mods, save-files, fix, controls
- Hollow Knight has its own tiles already

## 5. Pictures and sites

- Pictures of the things themselves are most of the work, so solve this first: where do they come from, and may we use them? Tell Adrian in your questions
- A map picture: cut it from our own map of the game where that is the game's real one (Elden Ring, GTA, Hollow Knight). Ghost's and Metal Gear's maps are our own drawings
- gta.wiki forbids scripts and AI crawlers: send it none. Horizon's closed sites are listed in `horizon-status.md`. A site that refuses is closed: don't get round it
- Metal Gear's 281 and Ghost's small drawings are ours. A real picture beats a drawn one

## 6. Before a page is done

`ac-four-games.md` section 9, with these tests: `node --test tests/<yours>.test.mjs tests/aaa-home.test.mjs tests/aaa-saves.test.mjs tests/sitemap.test.mjs tests/series.test.mjs`. If something fails in another game's files, it is probably being worked on: don't fix it.

At the top of your status file, a table with every page and its state. Update it after **every** page, so that a new session can go on from it.
