# Valhalla revamp: start here

Written on Dec 29, 2026 for the next session. Adrian called the Triple A pages cheap and wants them redone game by game. Assassin's Creed Valhalla is first, because they have played it. When Valhalla is done, the next game starts.

To begin, tell Claude: **"Read docs/triple-a/valhalla-revamp.md and go on."**

Then read `CLAUDE.md`, `assassins-creed.md` (the rules) and `assassins-creed-status.md` (how the pages are built, what is not proven), both in this folder.

## Where it stands

| Page | Address (after `/assassins-creed/valhalla/`) | State |
|---|---|---|
| Legendary Gear | `legendary-gear` | Done, all 17. Adrian on Mjolnir: "looks fire and efforted". The other 16 are not judged yet |
| Fix My Game | `fix` | Built from Adrian's pick, one step at a time. Not judged yet |
| Can I...? | `can-i` | Built from Adrian's pick, four topics with a big yes or no. Not judged yet |
| Save Files | `save-files` | Built Dec 29: chapters of saves, all open. Not judged yet |
| Mods | `mods` | Built Dec 29: three packs and 22 mods with their steps. Not judged yet |
| Best Settings | `best-settings` | Built Dec 29: the game’s own menu with what each line costs. Not judged yet |
| Controls | `controls` | Built Dec 29. Not judged yet |
| Get These Early | `get-these-early` | Redone Dec 29: 17 in order, maps and steps. Not judged yet |
| Resources, Tools, Archive | the groups’ own pages | Redone Dec 29: picture cards (Valhalla only). Not judged yet |
| Flyting Answers | `flyting` | Redone Dec 29: all 16 open, each with a photo and a map. Not judged yet |
| Story Choices | `choices-and-romance` | Redone Dec 29. Not judged yet |
| What Next | `what-next` | Redone Dec 29: a picture of every region. Not judged yet |
| 100% Checklist | `checklist` | Redone Dec 29: picture tiles. Not judged yet |
| The Order | `the-order` | Redone Dec 29: maps, clues, faces behind the spoiler. Not judged yet |
| Boss Fights | `animals-and-bosses` | Redone Dec 29. Not judged yet |
| Stuck Puzzles | `stuck-puzzles` | Redone Dec 29: 87 answers with real steps. Not judged yet |
| Expansions | `expansions-and-extras` | Redone Dec 29. Not judged yet |

Adrian approved this order: the four new pages, then Get These Early and the Resources page, then Tools, then Archive.

**Every Valhalla page is built.** Adrian on Dec 29: "looks good". Next: the other four Assassin's Creed games, one session each. The guide for them is `ac-four-games.md`.

Left out on purpose: cheat tables, an opal shop calendar, reading guides.

## Nothing is saved in git yet

All of this is uncommitted on the branch `december-rebuilds`, together with unfinished work from other chats (over 900 changed files). Don't commit, push or publish until Adrian says so, and never run `git checkout`, `stash`, `reset` or `clean`.

## What Adrian liked about Legendary Gear

- Real pictures of the thing itself. "Stop being depended on youtube": one video at the end, not a video in place of an explanation
- For each thing: a big picture, what it does, its numbers, where it is, how to get it step by step, what you get
- Each step has a map with the spot marked and, where there is one, a photo of the place
- Short, plain sentences that really say how. Never "the video shows the way"

My suggestion, not agreed: Boss Fights and The Order gain most from the same look, a picture of each boss or target, a map, how to beat them, what they drop.

## How we work

1. For a new kind of page, show a design first, with a few variations. Build after Adrian picks. A page that follows an approved look can be built right away.
2. Finish one page fully before the next, with `/rate` on it.
3. Update the table above and `assassins-creed-status.md` after each page.

## Parts to use again

- **A thing told in full:** `app/sections/ac/WeaponView.tsx`, with its data in `weapons.ts` and the steps in `hunts.ts`. The styles are the last block of `app/sections/ac/ac.css`
- **A list with maps, photos and steps:** `Rows` in `app/sections/ac/Rows.tsx`, with Valhalla's pictures bound in `valhalla/Rows.tsx`. Its pictures are named in `pics.json` (row id, then files) and lie in `public/aaa/ac/valhalla/g/`. `tests/ac-valhalla.test.mjs` checks that they exist
- **Save Files:** `SaveFiles` in `app/sections/aaa/SaveFiles.tsx`. Example: `app/sections/eld/SaveFilesPage.tsx`
- **Mods:** `ModList` in `app/sections/aaa/ModList.tsx`. Example: `app/sections/hz/forbidden-west/Mods.tsx`
- **Controls:** `Controller` in `app/sections/aaa/Controller.tsx`. Example: `app/sections/hz/forbidden-west/Controls.tsx`
- **Best Settings, Fix My Game, Can I...?:** `Settings`, `Fixer` and `Can` in `app/sections/ac/`
- Never rename the id of a step or tick: visitors would lose what they ticked. The Order, Boss Fights, Legendary Gear and the checklist share them

## Pictures

- They go in `public/aaa/assassins-creed/valhalla/<page>/` as `.webp`
- The Assassin's Creed Wiki on Fandom refuses picture downloads (403). `assassinscreedwiki.accesstheanimus.com` has the same files. Its `api.php` gives a file's address
- Maps: Game8 and GamesRadar were clean. PowerPyx pictures carry a big watermark: use the others, never crop it away
- Wiki pictures and guide maps, with credit under Sources: agreed on Dec 29 for all Valhalla pages. Ask again for another game
- Game8's footer refuses reuse of its pictures without permission. Adrian has to decide before anything is published. They lie in `public/aaa/ac/valhalla/g/`, together with the wiki's
- Game8's `/show` pictures are small, `/original` is the full one
- Nexus Mods and PCGamingWiki refuse automated reading. Ubisoft's help pages open in a real browser

## Facts to watch

- Update 1.8.0 raised the highest upgrade of Divine gear from 13 to 27, so the "fully upgraded" numbers on Legendary Gear may be out of date
- Update 1.8.0 (Nov 5, 2026) brought New Game Plus. Older guides don't know it, so check facts against that update
- To check in the game, if Adrian can: the fully upgraded numbers (mostly the wiki alone), the Vinland and Reaper prices (one source each), and the Reaper video, which was picked by its title and never watched
- The Hero's Sword has no map yet, only photos

## Checks before a page is done

- `npx tsc --noEmit`
- `node --test tests/ac.test.mjs tests/ac-games.test.mjs tests/ac-valhalla.test.mjs tests/aaa-home.test.mjs tests/aaa-saves.test.mjs` (all passed on Dec 29)
- Screenshots at 1920, 1366, 820 and 390 wide, with the top bar in view
- The site runs at http://localhost:5173. Check if it is already running before starting it. Don't run `npm run build` while other chats work here
