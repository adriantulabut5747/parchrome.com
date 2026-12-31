# The shared parts (app/sections/aaa)

One import for all of them: `import { Page, Section, GameMap, Btn } from '~/sections/aaa';`
Look at `app/sections/gta-5/` and `app/routes/gta-5/` for pages that use them. The types in each file say what every field means.
Please don't change a shared part for one game. If something is missing, add an optional field, or write what you need in your status file.

## A new game in six steps

1. **Pictures** go in `public/aaa/<game>/` (committed; the rest of `public/` isn't). Address: `/aaa/<game>/hero.webp`. A list icon is 192x192, a tile 900x312, a cover 480x720.
2. **Route files** in `app/routes/<your folder>/`: a `layout.tsx` like `app/routes/gta-5/layout.tsx` (change the address in two places), and one small file per page:
   ```tsx
   export { loader } from '../aaa/page.server';
   export { meta, shouldRevalidate } from '../aaa/page';
   export { Lobby as default } from '~/sections/<your folder>/Lobby';
   ```
   Then your own `layout(...)` block in `app/routes.ts`.
3. **`app/legacy/added.json`**: one line per page. The lobby comes first with `"from": "/tekken/"`, `"gameNav": "<game>"` and its own `secondary` (copy GTA 5's line); every other page has `"from": "/<game>/"`. A path that has pages under it ends in a slash (`/gta-5/tools/`).
4. **`app/data/game-nav.json`**: your menu, Lobby, Map, Tools, Guides. An `icon` is one of the shared silver set, `/aaa/nav/<name>.svg`, the same one for the same kind of page in every game. Missing one? Draw it in `scripts/aaa-icons.mjs`. No line icons and no coloured ones (Adrian, Dec 28 2026).
5. **`app/data/sidebar.json`**: give your row in `tripleA` its `"link": "/<game>/"`. The menus on PC and phone pick it up by themselves (`app/shell/games.ts`).
6. **`app/data/search.json`**: a group with your pages.

## Every page

`<Page game="gta-5" checked="2026-12-24" title="Cheats" intro="One line." art="/aaa/gta-5/x.webp" sources={[['Name', 'https://...']]}>` draws the header
(“Soft end”, picked Dec 31: a big title, one line and the buttons at the left; the picture runs over the whole width, dims softly behind the words and melts into the page below, with nothing in front of the title), then your content, the sources and **Last checked**. It scrolls away like the rest. Which picture to pick: “Background pictures in page headers” in `CLAUDE.md`. The box is about 3.4 to 1 on a PC, so `art-at.json` says which part of each picture has the face: add a line for a new picture (`"x% y%"`; it wins over a position set on the page).
Which game of a series is on is picked in the side menus, never in the header.
`noButtons` or `noSpoilers` leaves one out. A lobby is not a `<Page>`: it is `<GameHome>`, see below. `art` can also be `<img className="pb-art" .../>`.

`<Section id title sub all={['All guides', '/x']}>` is a titled part (it adds the full stop). Small pieces: `Key` (a button or link, `red` for the one main thing), `CopyKey`, `Paste` (a path with Copy), `Seg` (tabs; a row too long for its box fades on each side that goes on, and `useEdges(ref, count)` does the same for a row of your own),
`Search` with `matches(text, q)`, `Fold` (opens under its title), `Steps`, `Sheet` (a panel; Back closes it), `None` (nothing found), `Icon`, class `aa-box` (a raised box), `aa-tag`, `aa-list`, `aa-note`.

## The parts

| Part | Use |
|---|---|
| **Facts** | `<Facts items={[['Made by', 'Rockstar North']]} releases={[{ date: '2013-09-17', on: 'PS3' }]} scores={[{ score: 97, on: 'PS4' }]} />` |
| **Specs** | `<Specs versions={[{ name: 'PC', min: { Memory: '8 GB' }, rec: { Memory: '16 GB' }, note }]} />`. Two versions get a switch. |
| **Stores** | `<Stores stores={[{ name: 'Steam', href, note: 'PC' }]} />` |
| **Gallery** | `<Gallery pics={[{ src, small, alt }]} credit={{ name, href }} />`. Nine or five pictures fill the rows. |
| **GameMap** | `<GameMap sheets kinds pins />`. A sheet is a picture (`src` up to 4096 wide, `small` about 1024). A kind has a filled icon path `d` and a `color`; `on: true` shows it at first. A pin has `x`, `y` from 0 to 1, `kind`, `name`, `how`, `gets`, `needs`, and optionally `video`, `shot`, `lose`, `more`. Link to one with `mapLink('gta-5', 'pin-id')`, or `?kind=id`. A second look of the same map (streets beside satellite) is a sheet with `as: 'first sheet id'`: it keeps the pins and the place you were at. A sheet can carry `fill: { x, y }`: the map then opens filling its box around that point, with no empty bars on a phone. A sheet with no words on its picture can carry `names: [name, x, y, small?][]`, written over it at every zoom (small ones only up close). A pin can carry `area`: a list of 20 or more pins under the map then folds into one row for each area. In full screen, Escape closes the open place first and leaves full screen next. `page={{ title, bar, foot, about }}` makes the map the whole page (Hollow Knight only): use it without `<Page>`, straight in `.coc-content > .aa`. A box of your own that reads its text from the address should call `forgetScroll()` (from ui), or a PC goes back to where the page was left. |
| **PuzzleCard** | `<PuzzleCard id title answer landmark when needs gets steps video shot pic map lose n tick />`. The answer comes first. `pic` takes any other picture of the spot, like a cut of your map. |
| **VideoAt** | `<VideoAt id="YouTube id" at={125} by="Channel" title="What it shows" />` |
| **YourButtons** | In the bar already. In text: `<Btn ps="L1+R1" pc="Q" />` (the Xbox names follow by themselves), `<Controls rows={[['Sprint', 'cross', 'Shift']]} />` for a table. `usePad()` gives `'ps' \| 'xbox' \| 'pc'`. |
| **Spoiler** | The switch is in the bar. `<Spoiler what="How it ends">...</Spoiler>` for a block, `<Hush>name</Hush>` inside a sentence. |
| **Checked** | At the foot already (`checked` on Page). |
| **Missable** | `<Missable title="You can lose this for good" before="you finish X">What to do.</Missable>` |
| **ModList** | `<ModList game="eld" mods packs rules how="first" />`, right under the header, not inside a `Section`: it makes three of its own (`#picks`, `#sets`, `#mods`). `rules` is the one line for newcomers, and `how` the id of the section that shows how to start. The five picks, their tags and the line under each kind are in `modPicks.ts`; “Most popular” is counted from `rated`, so type the real number there, and `node --test tests/mod-picks.test.mjs` says when the most used mod is no pick. Cards show the month in `version` (“2.0, November 2026”). Packs name mods by id, in install order, with `clashes` (shown under “Watch out”, so write whole sentences). A player’s ticks are kept in this browser. Pictures, all 16:9 in `public/aaa/mods/`: `<game>-<mod id>.webp` 1280 wide and `-s.webp` 640 wide for each mod, `<game>-pack-<pack id>` for each pack, never the same one twice. No picture on the mod’s own page: use a photo of the game and add the mod to `STAND_IN` in `ModList.tsx`, then the page says so. |
| **Controller** | `<Controller game="eld" groups={[['Move', [['Sprint', 'cross', 'Shift']]]]} />`: the real pad or a keyboard with a line to each button. Background: `public/aaa/pads/<game>.webp`. The two pad photos are CC BY-SA 4.0, so the credit line stays. |
| **SaveCheck** | `<SaveCheck groups={[{ id, name, items: [{ id, name, how, href }] }]} read={async file => ({ title, facts, done: [ids] })} accept=".sl2" where={...} />`. No `read` = by hand only, with `why`. The ids are the map pins' ids, so a tick on the map is a tick here. Optional: `lazy` for very long lists, and `who` / `at` in what `read` returns when one file holds several characters. |
| **SaveFiles** | `<SaveFiles kinds={[{ title, line, pic, at: 45, files: [{ name, pic, x: 66, spot, short, progress, by, href, when, downloads, pick, note }] }]} places={[{ name, path, sure: false }]} own risk steps>folds</SaveFiles>`. Saves other players made: one box per kind with a picture header, its saves as picture cards under it, everything open on one page (Adrian's pick, Dec 29: no tabs, no keys to jump). A tap opens the save with the file to take, the red key and the steps. `href` is the maker’s own page (we keep no files), `pick` the file to take when the page has several, `note` what it can cost, `risk` the one line under the paths, the children are Folds under “If it doesn’t work”. Pictures in `public/aaa/saves/`: `<pic>.webp` 1280 wide and `<pic>-s.webp` 640 wide, never one twice on a page and never the banner’s own. `x` is how far from the left the subject stands, for the narrow phone card; `at` the height of a header picture to keep. Crop the game’s health bar out. A new site needs its name in `SITES`. `sure: false` shows "To be confirmed". Checked: `tests/aaa-saves.test.mjs`. |
| **Shot** | Adrian's own screenshots: `app/sections/aaa/shots/<game>/<name>.webp`. `shot="name"` on a pin or puzzle shows it once the file is there, and nothing until then. List yours in `docs/triple-a/<game>-shots.md`. |
| **GameHome** | The whole lobby (`~/sections/aaa/GameHome`, not in the one import): `<GameHome games={HOME} home="/gta-5" checked sources={() => SOURCES} />`. `HOME` is your `home.json`; the type `HomeGame` says what every field means. With two games or more, `at` and `pick` drive the switch in the banner. Copy `sections/gta-5/Lobby.tsx`. Its pictures go in `public/aaa/home/<key>/`. A new page in the menu shows up there by itself; give it a poster as `p/<page>.webp` (630px tall) and a line in `art`. |
| **Hero, ToolIndex, GuideCards** | The lobby before Dec 26, 2026: the big banner, your tools from `game-nav.json`, cards for guides. No page uses `Hero` now. |
| **Guide** | A guide page: `<Guide {...page} lead={...} parts={[{ id, title, body }]} />` |
| **Tips** | Before you start: `<Tips tips={[['Title', 'Text']]} />` |
| **Stops** | Where players stop: `<Stops stops={[{ name, pct: 20.8, what, href }]} />` with Steam's percentages. |
| **ItemFor** | What is this item for: `<ItemFor items={[{ name, kind, use, from, keep }]} />`. `?q=Name` in the address opens the page on that thing. The answer stays in view on a PC and opens right under the tapped name on a phone. |
| **Challenge** | `<Challenge dares={[{ name, rules }]} />` |

Kept on the device: `pc-aaa-buttons`, `pc-aaa-spoilers`, and the ticks per game in `pc-aaa-<game>-found` (`useTicks()`).

## Pictures and icons (all optional)
Every one takes an address like `/aaa/your-game/icons/x.svg`. Leave it out and the part looks as before.

| Part | How |
|---|---|
| Tips, Facts | a third value: `['Title', 'Text', '/aaa/…/x.svg']` |
| Stops, Challenge | `img` on each row |
| Specs | `icons={{ Memory: '/aaa/…/ram.svg' }}` by the name of the row |
| SaveCheck groups | `icon` on each one |
| SaveFiles | `pic` on each kind and each save, always (see above) |
| Guide | `icon` and `pic` on each part; the icon also stands in "On this page" |
| ItemFor | `show` = a video or a large picture over the answer |
| GameMap | `icon` and `look` (a video) on a kind, `most={12}` for a short list with "Show all" |
| PuzzleCard | `big` = the picture first and large, `signs={{ look, when, need, get }}`, `keys` = more keys |
| Peek | `<Peek clip={clip} />` a small picture that opens the video over the page |
| Watch | `<Watch clip={clip}>Watch the spot</Watch>` the same behind a key |
