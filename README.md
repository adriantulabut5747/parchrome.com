# parchrome.com

Parchrome rebuilt in React, as a website first and then an Android app.
Today's site (the parcore.com repo) stays untouched as the backup; this repo
grows next to it, one phase at a time, with a tester checking that every page
still looks and behaves the same.

The full plan is in the Claude Doc "Parchrome: how it works and the React plan".

## Where it stands

Phase 2 (branch `phase-2-valorant`): every page is now a tab of its section's layout, so moving
inside a section never loads a page (loading only happens when switching games).

- Valorant, Call of Duty: Mobile, Clash Royale and Minecraft are rebuilt in React (see "Phase 2" below).
- Genshin Impact is rebuilt too: the simpler pages are React components, the heavier ones keep their
  old drawing code inside the React page ("Genshin" below).
- The home page is React ("Home page" below).
- Clash of Clans, the articles and About are React tabs too, built the way the
  heavier Genshin pages are: each page's markup is a React component and its code runs as page modules
  ("Tab pages" below).

Phase 1 (done):

- The shared layout is React: top bar, desktop bar (breadcrumb, section
  links, hover menus, search box), sidebar, phone bottom bar, More sheet,
  search, footer, page loader and pull to refresh. Same markup, same rules and
  the same stylesheet as `11layout.js` / `11layout.css` today.
- One page banner: every Clash of Clans, Valorant, Minecraft and Genshin page except the lobbies (and the clan and
  player profiles) uses `app/shell/PageBanner.tsx` with `page-banner.css`. Change it there, never per game.
- Every address of today's site is built to its own HTML file (good for search engines and a fast
  first paint).
- Back now closes the search, the phone sidebar and the More sheet (agreed
  change), newest first.

## Run it

```bash
npm install
npm run import-old      # reads ../adriantulabut5747/parcore.com/site (pass another path to the script if yours differs)
npm run build           # prerenders every page into build/client
npm run preview         # serves build/client on http://127.0.0.1:4173 like the hosts do
npm run dev             # dev server with hot reload
npm run typecheck
```

`import-old` copies today's pictures, stylesheets and data files into
`public/` (390 MB, not committed) and each page's body into `.legacy/` (not
committed). The nav data (`app/data/*.json`) and the page list
(`app/legacy/pages.json`) are committed. The nav data is edited here now, so a
re-import only writes the data files that are missing. Pages that are new in
React (not on today's site) go in `app/legacy/added.json`: each borrows the
layout settings of a page in its section and gets its own address, title and
description. `app/legacy/allPages.ts` puts both lists together.

### GitHub Pages test site

The test site lives at https://adriantulabut5747.github.io/parchrome.com/, under
the repo's own folder, so it is built with that folder as its base:

```bash
BASE_PATH=/parchrome.com/ npm run build
BASE_PATH=/parchrome.com/ node scripts/serve.mjs 4174   # check it at http://127.0.0.1:4174/parchrome.com/
```

With `BASE_PATH` set, the build puts the folder in front of every root address:
our own links (`withBase`), today's markup and styles (`app/legacy/rebase.ts`,
also run on every `Raw` string), and the public stylesheets (`scripts/after-build.mjs`).
Today's page scripts still write root addresses as they run, so a small script
in `root.tsx` adds the folder to their `fetch` calls and to `src` / `href`
attributes they set. None of this runs in a normal build. `build/client` is
then pushed as is to the `gh-pages` branch.

The feedback form (`app/shell/feedback.ts`) sends to the same Firestore as today's
site. Its settings stay out of the repo: build with `VITE_FEEDBACK_FIREBASE` set to
that config as JSON (the `FIREBASE_CONFIG` in today's `11layout.js`). Without it
the form shows but can't send. Clash Royale's likes use the same project
(`feedbackFirestore()`), so they need that setting too.

## Parity tester

```bash
# today's site, from the parcore.com repo:
python _tools/serve.py                 # http://127.0.0.1:8765
# this one:
npm run build && npm run preview       # http://127.0.0.1:4173
# then:
npm run test:parity -- all             # or look | markup | gestures, --only=valorant, --limit=10
```

- **look**: screenshots each page on both sites at 390x844 (phone, touch) and
  1440x900 (PC) and counts differing pixels, split into the shared layout and
  the page body. Pictures of any difference go to `test-results/parity/`.
- **markup**: compares the shared parts element by element (tag, classes,
  link, text).
- **gestures**: on the new build, checks the sidebar, More sheet (handle drag,
  pull to close, snap back), search, Back closing each of them, bottom bar
  hiding, pull to refresh, the side menu and the "/" shortcut.

`CHROMIUM_PATH` picks the browser; otherwise Playwright's own
(`npx playwright install chromium`).

## Folders

```
app/
  root.tsx            the HTML page around everything
  routes.ts           which file draws which address
  routes/tabs/        Clash of Clans, articles, About and home: one layout per section
                      (groups.ts lists the pages), pages/ has one route module per page
                      (its data: loader.server.ts, its title: page.ts)
  routes/notfound.tsx any other address
  tabs/               TabPage.tsx, pages/ (each page's markup as a component), bag.ts (what a
                      page's code starts, stopped when it goes), registry.ts and wires/ (its code)
  sections/home/      the home page (see "Home page" below)
  routes/gi/, sections/gi/  Genshin Impact (see "Genshin" below)
  routes/valorant/    phase 2: the rebuilt Valorant pages (layout + one file per kind)
  routes/codm/        phase 2: the rebuilt Call of Duty: Mobile pages (layout + one page file)
  sections/valorant/  the React pieces those pages are drawn from
  sections/codm/      the same for Call of Duty: Mobile
  routes/cr/          phase 2: the rebuilt Clash Royale pages (layout + one page file)
  sections/cr/        their pieces: core.ts (cards, deck names, copy links), parts,
                      social (likes and share), one file per page
  routes/ml/, sections/ml/  Mobile Legends (see "Mobile Legends" below)
  routes/tekken/, sections/tekken/  Tekken (see "Tekken" below)
  routes/mc/          phase 2: the rebuilt Minecraft pages (layout, one page file, rebuilt.ts
                      lists them)
  sections/mc/        their pieces:
    core.ts, parts.tsx  shared helpers (u() for sub-path builds, Mojang's version list,
                        copy, number boxes, copy buttons, useTabs)
    font.ts, text.ts    the game font drawn in a canvas, and & colour codes
    items.ts, firework.ts  item data and the firework maths shared by several tools
    tools/              one file per tool (anvil ... seed map), TextEditor shared by
                        book, sign and MOTD; seedmap.worker.ts draws the seed map off the page
    mob/                the mob generator; mob3d.ts keeps today's tested three.js engine
    hub/                the tools and Java indexes and what the Java pages share:
                        parts (search, chips, cards, command rows and their window,
                        reveals), Gallery (picture viewer), News (Mojang's news and
                        patch notes), versions.ts, Mcf (lines in the game font) and
                        useSwirl (the portal)
    java/               one file per Java page; Modpacks.tsx holds the lists that share
                        one JSON file, worldInstall.ts the install walkthrough engine
    lobby/              the lobby: Lobby.tsx, data.ts (its fixed lists),
                        heroFx.ts (the Nether particles)
  shell/              the shared layout, one file per part
  data/               nav data: sidebar, game nav, search, footer, articles;
                      data/valorant/ holds the agents (and later maps...) data
  legacy/             the page list and the build-time reader for old page bodies
  legacy/fixes/       our own fixes to an old page: <key>.css loads after its styles, and
                      <key>.patch.json swaps exact text in its inline files (the build stops if
                      the text is gone); the parity tester shows these as differences
  styles/shell.css    the shared stylesheet (today's 11layout.css, unchanged)
scripts/
  import-old-site.mjs reads today's site
  import-valorant.mjs turns today's Valorant data into app/data/valorant/*.json
  after-build.mjs     writes /page as page.html so addresses keep no trailing slash
  serve.mjs           local server that behaves like GitHub Pages / Netlify
tests/parity/run.mjs  the tester
```

## Phase 2: games rebuilt as React tabs

One game at a time, starting with Valorant. A rebuilt page is drawn by React
from a JSON file (made by `npm run import:valorant` from today's data), with
the same markup and class names as today, so today's CSS still styles it.

- Inside a rebuilt game, a click on a link to another rebuilt page of the same
  game switches the page in place (`app/shell/clientLinks.ts`); the bars,
  sidebar and styles stay. Any other link loads a page, as today.
- Every rebuilt game shares one layout, `app/shell/GameLayout.tsx`; a game's
  layout route only names its pages and loads their styles.
- The game's stylesheets load once, in its layout route
  (`sectionStyles()` in `app/legacy/load.server.ts`), and only the page on
  screen has its own sheets switched on (`switchSheets()` in
  `app/legacy/LegacyStyles.tsx`), so one page's styles can't leak into another.
  A page's inline styles are drawn in place, only while that page is on screen
  (React would merge them into one block that can't be switched).
- A click on a link to the page you're already on (another `?c=` code on the
  crosshair maker, say) is left to the page or the browser.
- Anything that reads the address's query string (the agents' `?role=`)
  waits until React has taken over the built HTML (`useHydrated`).

Rebuilt: all of Valorant (65 pages). The lobby, the agents (the roster and all
30 agent pages), the maps (the list and all 22 maps), the player page, and the
tools: sensitivity converter, ranks, weapons, leaderboard, instalock roulette,
crosshair maker and gallery, chat art maker and gallery. The tester checks
them against today's site like every other page, and for every page it also
compares the whole page body element by element (the look check only sees the
first screen). For the rebuilt pages it also clicks and types through each
control on both sites and compares the results (`--runs=lobby,player,...` runs
some of them; `PARITY_DUMP=1` saves what each site showed).

All nine Valorant tools were redesigned on Dec 22 2026: crosshair maker and gallery, lineup builder, chat art
maker and gallery, instalock roulette, sensitivity, economy and quiz. They share one bench (`Bench.tsx`,
`crosshairs.css`, `tools.css`), no longer match today's site, and the tester's clicks on them are gone. The walls
behind the crosshairs (`sections/valorant/walls/`) are cropped from in-game screenshots.

New in React (not on today's site, styles in `sections/valorant/newtools.css`):
Economy Calculator, Valo Quiz, Skins & Bundles, Pro Teams, Lineups and Lineup Builder, plus three
guides under `/articles/valorant/` (`app/tabs/pages/articles__valorant__*.tsx`, in
the frame `valorantGuide.tsx`). After a patch, `node scripts/valorant-skins.mjs`
refreshes the skins list; the game files hold no prices, so only Riot's three fixed
tier prices are shown. Pro Teams reads vlr.orlandomm.net, a free community API: when
it is down the page says so. Ready-made lineups are moments in creators' own YouTube videos,
played embedded and credited: `node scripts/valorant-lineups.mjs` rebuilds
`lineups.json` from its list of video ids (it leaves out videos that are gone or can't be
embedded). The builder's lineups are the visitor's own, kept on their device.
`node --test tests/valorant.test.mjs` checks the economy, quiz and lineup rules.
The menu icons (`public/icons/valorant-nav/*.svg`) are in the uncommitted `public/`:
keep a copy in parcore.com's `site/icons/valorant-nav/`, or a fresh `import-old`
won't have them.

Rebuilt: all of Call of Duty: Mobile (8 pages), plus 2 new ones. The lobby
(battle pass clock, store buttons, The Armory, meta builds, time to kill, this
season, Field Kit, World Championship, official videos), Loadouts, Attachments,
and the tools: bot checker, colour codes, gun stats and the season countdown.
New in React: Sensitivity (camera, firing and gyroscope for MP and BR, filled
from one number, shared as a short code: `sections/codm/sensCode.ts`) and HUD
Settings (two, three and four finger layouts and the fire modes). Their styles
are `sections/codm/settings.css`. The live
season comes from ggseason.com once per visit (`sections/codm/season.ts`) and
the time-to-kill maths is one file (`sections/codm/ttk.ts`) for the lobby and
Gun Stats. Their tester runs are named `codm...` (`--runs=codmLobby,...`).

Rebuilt: all of Clash Royale (5 pages). The lobby (Steal the crown, every page,
crown decks, win conditions, the card wall), Decks (the finder, likes, share,
the numbers under each deck), Cards (filters, grid and table, the win rate
chart, the card panel with its deep link), the Deck Builder and the
Leaderboard (search, filters, a drawer per player, pages, clans and the climb
once the file has 100+ players). Data comes from `cr-cards.json`,
`cr-decks.json` and `cr-top.json`, as today. Their tester runs are named
`cr...` (`--runs=crLobby,crDecks,crCards,crBuilder,crBoard`).

Rebuilt: all of Minecraft (30 pages). The lobby (redesigned Dec 21 2026, so it has no
parity run: a one-screen banner with the title, a slideshow of worlds and the
live strip with Mojang's news at its foot, ten popular tools, three rows of
packs, popular commands, the top 10 worlds and articles),
the tools index and 19 tools (anvil, repair, circle, coordinates, beacon,
armor, potion, colour codes, tellraw, book, sign, MOTD, enchanted item,
fireworks, banner, skin editor, skin lookup, seed map, mob generator), and the
Java pages (index, commands, resource packs, shaders, mods, data packs, seeds,
worlds, the Hardcore world). A few engines keep today's tested code inside the
React pages rather than being rewritten: the mob generator's 3D view, the
worlds install walkthrough, the lobby's Nether particles,
and the seed map's world generation (in a worker). Their tester runs are named
`mc...` (`--runs=mcCommands,mcSeeds,...`); they answer Mojang, the
launcher news, mc-heads, PlayerDB, the skin textures and Modrinth with the same
made-up data on both sites.

The live parts come from hosts the tester may not reach (our Worker, HenrikDev,
VLR, ggseason), so its gesture runs answer those calls with the same made-up data on both
sites, freeze the clock where a countdown or "2h ago" shows, give both sites
the same random numbers (reset each time a JSON file is read), and give a
fixed number to random draws made inside an animation frame (the roulette's
click sounds draw one per frame, and frames don't line up between two runs).

The player page reads the Riot ID from `?id=` or from `/valorant/player/<id>`.
The second form needs the host to send every `/valorant/player/*` address to
the player page (today's `_redirects` does that on Netlify); GitHub Pages
can't, so links there use `?id=`, as today.

The old player page logged each search to a Firestore project. Its config isn't
kept in this repo: build with `VITE_SEARCH_LOG='<that config as JSON>'` to turn
the log back on.

`scripts/html-to-jsx.mjs` turns an old page body into JSX, as a starting point
for rebuilding a hand-written page.

Deliberate differences from today's site:

- A map page's tray of maps centres the current map once the web fonts are in;
  today's page measured before that and stopped short of the middle.
- Each page's own styles are on only while it shows (above). Today the
  sensitivity page's sheet made the roulette page 638 px taller on a computer.
- The leaderboard always centres the row you jumped to.
- The player page's Maps tab says how many recent games the sides come from;
  today it printed the code for the number instead of the number.
- Clash Royale's card panel keeps its arrow keys after the first step; today
  the panel lost its focus when it redrew, so only the first press worked.
- Minecraft: "Clear filters" on worlds, mods and the other lists always clears.
  Today it clicked the All chip, which a search with no results had switched
  off, so with another chip on it left "0 of 40 worlds" showing.
- Minecraft: the copy handler that today's page put on every `.mch-copy` also
  caught "Clear filters"; it isn't carried over.
- Minecraft: the Sign tool's colour switch shows as pressed when on, and the
  menu key on the Seed Map and Mob pages is marked up as on every other page.
- Minecraft: the command window and the picture viewer close with Back (as the
  search and sidebar do) rather than adding an entry of their own.
- Animations (the portal's particles, the Nether particles, the Hardcore world's
  live dot) run on their own clocks, so a screenshot can catch them at another
  moment than today's page; the tester shows these as small pixel differences.

## Genshin

Every Genshin page is a tab of `routes/gi/layout.tsx`. Three kinds of page:

- React components drawn from the feed (`sections/gi/core.ts`, `parts.tsx`): Codes, Banners, Abyss,
  Events, Timers, Reactions, Artifacts, Artifact scorer (its maths in `artifactMath.ts`), Birthdays, Farm,
  Characters, Nations, the group pages and others.
- Wired pages (`Wired.tsx`): the fixed markup is JSX; the old drawing code is kept nearly as it was in
  `<Name>.wire.ts` and runs when the page shows, with `makeGI` (`dom.ts`) standing in for the old
  `window.GI` and every listener, timer and observer in a bag that is emptied when the page goes.
  Reruns, Weapons, Tier list, Achievements, Enemies, Wish simulator,
  Player and the lobby are wired. Turning their drawing code into components is a later step.
- The 120 character pages (`routes/gi/character.tsx`, `Character.tsx`): at build time
  `character.server.ts` reads the old page's text out of `.legacy/content` as data and stops the build if
  something it needs is missing; the page itself is React. Their header art is in `sections/gi/art/hero/`:
  for a new character run `python scripts/gi-heroes.py` (it makes the missing ones, `--all` redoes them).

Each page has its own css file beside it; the banner's drawn art, the sheet and the search row they share are in
`sections/gi/shared.css`. The menu, the group pages and the "More" cards read their names and lines from
`app/data/game-nav.json`. "Good on" for the artifact sets the hand-written picks leave out comes from the
character pages: `node scripts/genshin-artifact-picks.mjs`.

## Mobile Legends

The lobby `/mobile-legends/` (`routes/ml/`, `sections/ml/`): the banner and tools list (`Lobby.tsx`), the
tier list, bans and hero numbers (`Meta.tsx`), the roulette and the two calculators (`Calcs.tsx`, their
maths in `calc.ts`) and the dates (`Events.tsx`). The six Meta pages have their own addresses, listed in
`routes/ml/rebuilt.ts` and drawn by `routes/ml/tool.tsx`: Hero Stats, Tier List, Counter Picks, Draft
Helper, Hero Builds and M8 Worlds. They share `tools.tsx` (head, hero card, hero grid, sheet), `tools.css`
and `pairs.ts` (who beats whom and the draft's advice). The menu's calculators and roulette are links to
sections of the lobby; the others say Soon (`soon` in `game-nav.json`). Its pictures are in `art/`, so
they are committed.

- `node scripts/ml-stats.mjs` fetches fresh hero numbers from Moonton into
  `app/data/mobile-legends.json`. The page shows the dates they cover. Moonton counts Mythical Glory and
  Immortal as one group.
- `node scripts/ml-meta.mjs` fetches the rest: `pairs` (counters and teammates, Moonton), `builds` (Rone
  Arena API, which asks for the credit line on the page and no commercial use) and `m8` (Liquipedia, CC
  BY-SA, credited on the page). With no argument it does all three. During the M8 run
  `node scripts/ml-meta.mjs m8` after each day of play, or the results stay where they are.
- Season, patch and tournament dates are typed in `sections/ml/data.ts`: change them when a season starts.
- The menu icons are drawn into the uncommitted `public/icons/ml/`: after a fresh import run
  `node scripts/ml-icons.mjs`.
- `python scripts/ml-stage.py` draws the velvet stage behind the lobby's banner (`art/drape.webp`, `art/valance.webp`).
  Dori herself (`art/dori.webp`) is cut by hand from her full "Shepherd of Smiles" splash on Liquipedia, as Moonton's own
  cutout fades out on the left.
- `node --test tests/ml.test.mjs` checks the maths, the draft's advice, the tiers and that the data files are
  complete.

## Tekken

The lobby `/tekken/` (`routes/tekken/`, `sections/tekken/`): the banner, tools list and small
sections (`Lobby.tsx`), the videos (`Highlights.tsx`), the cast and the search over every move (`Fighters.tsx`), the
combo maker and the rank ladder (`Tools.tsx`, their logic in `moves.ts`). Tekken 8 and Tekken 7 are different games:
the switch in the banner changes the whole page and their data never mixes. There is no Tekken 7 move data yet, so
that side has the videos and the tools that need none (`both` in `game-nav.json`). Its pictures are in `art/`, so they
are committed.

- `app/data/tekken.json` (the cast) and `app/data/tekken-moves.json` (every move, loaded on the first search) are
  wavu.wiki's numbers through TekkenDocs, taken on the `date` in the first file. The page credits both.
- A fighter's page, `/tekken/fighters/<id>` (`routes/tekken/fighter.tsx`, `sections/tekken/FighterPage.tsx`), needs the guide in
  `app/data/tekken/<id>.json`, the tall picture in `art/body/<id>.webp`, and an entry in `app/legacy/added.json` and `app/data/search.json`. Combos and punishes come from wavu.wiki
  (public domain); damage 0 means the wiki doesn't list it. `art` in the guide sizes and centres the picture.
- A new video, or a new fighter in "New this year", goes in `sections/tekken/data.ts`.
- The menu icons are drawn into the uncommitted `public/icons/tekken-nav/`: after a fresh import run
  `node scripts/tekken-icons.mjs`.
- `node --test tests/tekken.test.mjs` checks the commands, the search, the ladder and that every picture exists.

## PC sidebar

`app/shell/DeskNav.tsx`, styles in `shell.css` under "DESKTOP NAV". Left, the games' icons, which open into a named
list on hover or keyboard focus (Escape closes it); right of them, the section's panel with every page of the game.
The arrow beside a game in the open list (on the home page, only on the row you hover) shows that game's pages over the panel (a "peek", `peekSubNav`; the page dims, and a click on it goes back) without leaving
the page. The button left of the page trail (`DesktopBar.tsx`) hides the panel. Coming pages fold into one row when a group has
more than one. Kept in the browser through `saved.ts`: `pc-nav-pins` (pinned addresses), `pc-nav-shut` (closed
groups), `pc-nav-hidden` (the panel), `pc-nav-aaa` (the Triple A list).

## Home page

`app/sections/home/`: `Home.tsx` (Jett and the search, the row of game cards from `sidebar.json`,
Trending topics (its Genshin card shows whoever is on the live wishes), the newest article of each game), `Day.tsx` ("Your day": the reset dial, the jobs to
tick off, the "Next up" list), `events.ts` (the dates) and `home.css`. The page's base rules (scrolling, the
column width) are `app/legacy/fixes/index.css`. The side space is `--coc-side`, as on the
game pages, and as this page has no section panel, the PC sidebar (`DeskNav.tsx`) widens to the panel's size
and names each game (1341px and wider; on every other page the same list opens over the panel while the pointer
or keyboard focus is on the icons). The pictures made for this page are in `art/`, so they are committed.

Phones show Jett as his GIF. PCs show the same moves sharp: `art/jett.webm`, a see-through video, over its own first
frame `art/jett.webp`, which stays for reduced motion and for Safari (it can't play see-through WebM).
`scripts/moving-jett/make.sh` makes both from the GIF and the full-size cut-out, which is not in the repo; its
first lines say what it needs and which steps suit another character.

On PCs Jett takes turns with Clash of Clans' Archer Queen, one a visit (`turn.ts`; a visit is a tab). She is `art/queen.webm` and
`art/queen.webp`, made in Blender by `scripts/moving-queen/make.sh` from one still of Supercell's fan kit. Behind her,
in place of the V and the marks, are a moon, a misty pine wood and slow mist, all in the banner's reds (the same script; placed in
`home.css` so that the clearing and the moon stay behind her head). Every character stands on the same red. To see the other one,
open the page in a new tab.

On PCs the title sits on a black panel (`.hh-wall`) cut at the slant of the V, with red behind Jett. Its font is the
site's `Orbitron Title`.

Behind Jett on PCs, `scene.ts` draws the red glitch marks of the GIF and the dust of her wind on one canvas and warms the V a little
with the wind, all of it barely visible, faintest behind the words. Nothing follows the mouse. The marks keep clear of the words, which it measures,
so new text needs no change there. `art/wall.webp`, the brushwork of the panel, comes from `scripts/moving-jett/backdrop.py`. Her
entrance (the V slides in, then she does) plays once a visit (`pc-home-in` in the session storage). With reduced motion
all of it stands still; phones get none of it. If the wind in the video moves, change `BLOWS` in `scene.ts`.

Clash of Clans and Clash Royale dates repeat, so they are worked out; Genshin's come from
`genshin-feed.json` and the CODM season from ggseason.com (no data, no row). Riot publishes no act
calendar: change `VALORANT` in `events.ts` when an act starts, or its row leaves when the date
passes. Ticks are saved in the browser (`pc-home-day`) and clear at that job's reset; the codes one
clears when a new code comes out. `node --test tests/home.test.mjs` checks the dates, the ticks and the marks.

## Tab pages

Clash of Clans, the articles and About are tabs of one layout per section
(`routes/tabs`), each page with its own route module (`routes/tabs/pages/<page>.tsx`, so each page's
markup is its own download). A page draws its markup, `app/tabs/pages/<page>.tsx` (a `Body` component,
and `Extras` for what it puts after the page, like dialogs), once and never again, then runs its code in
today's order, each from `app/tabs/wires/<script>.wire.ts`. React and that code never touch the same
nodes after the first draw, as with the Genshin pages. `scripts/tabs-to-react.mjs` wrote the page and
route files from today's bodies once; they are the source now, edited by hand. The wires are today's
scripts with four changes:
listeners, timers, animation frames, observers and things added to `<body>` go through the page's bag
(`app/tabs/bag.ts`), so all of them stop when the page goes; top-level functions go on `window` as a
classic script's did; DOMContentLoaded and load listeners run at once; and a few hand edits, each with a
comment (the loading screen is the layout's own, the hover menus, help button and breadcrumb are taken
down for the next tab, Firestore likes use `feedbackFirestore()`, the 3D model loads three.js from the
same CDN as today). Regenerate a file after a change in parcore.com by porting the change by hand: the
wires are code now, not a copy.

Scripts from other sites (Google's tag and counter.dev on the CoC lobby) load once and stay.
Like other player pages, `/coc/player/<TAG>` and `/coc/clan/<TAG>` need the host to send those
addresses to the player and clan pages, as today's `_redirects` does on Netlify.
