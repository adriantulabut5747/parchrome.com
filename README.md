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
  links, hover menus, search box), sidebar, phone menus,
  search, footer, page loader and pull to refresh. The PC side follows `11layout.js` / `11layout.css`;
  the phone side is our own since Dec 24 2026 ("Phone menus" below).
- One page banner: every Clash of Clans, Valorant, Minecraft and Genshin page except the lobbies (and the clan and
  player profiles) uses `app/shell/PageBanner.tsx` with `page-banner.css`. Change it there, never per game.
- Loading (Dec 24 2026, Clash of Clans first): the cube screen (`PageLoader.tsx`) shows when a visit starts or the game
  changes, a skeleton (`PageSkeleton.tsx`) between two pages of one game. The skeleton is drawn from the page's real layout
  (`skeleton.ts`), so there is nothing to redraw when a page changes. Both wait for the page's code, its `*.json` files
  (counted for any code that calls `fetch`, `busy.ts`), fonts and the pictures on screen; live services show their own wait.
  The first page of a visit opens at its own `load` at the latest. Every game's first page opens this way; the skeleton between pages
  is turned on per game with `skeleton` on its `GameLayout`, plus its
  layout's route in the trimming step of `after-build.mjs`.
- Every address of today's site is built to its own HTML file (good for search engines and a fast
  first paint).
- Back closes the search and the phone menus (agreed change), newest first.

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
`public/` (390 MB, only its stylesheets are committed) and each page's body into `.legacy/` (not
committed). The nav data (`app/data/*.json`) and the page list
(`app/legacy/pages.json`) are committed. The nav data is edited here now, so a
re-import only writes the data files that are missing, and never writes over a stylesheet in `public/`. Pages that are new in
React (not on today's site) go in `app/legacy/added.json`: each borrows the
layout settings of a page in its section and gets its own address, title and
description. `app/legacy/allPages.ts` puts both lists together.

On a computer that never had the site, run `node scripts/fill-public.mjs` after `import-old`: it adds the 2,200 pictures and
the newer files (Town Hall 19, two game icons) that only Adrian's own `public/` had, from his last push of the test site.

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

### Netlify

Netlify can't build this repo by itself: `.legacy/` and most of `public/` are not in git. Give it the finished site: run
`npm run build` without `BASE_PATH` and with `VITE_FEEDBACK_FIREBASE` set (see above), then drop the folder `build/client` (not the project folder, not a zip). `public/_redirects`
holds the old addresses and the player pages. The CoC and Valorant trackers only answer the Netlify names listed in
`cloudflare/*/worker.js` of the parcore.com repo.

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
- **gestures**: on the new build, checks the phone menus (menu, lists, profile: drag,
  pull to close, snap back), search, Back closing each of them, bottom bar
  hiding, pull to refresh, the PC side menu and the "/" shortcut.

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
  sections/aaa/       what the Triple A games share (see "Triple A games" below)
  routes/gta-5/, sections/gta-5/  Grand Theft Auto V (see below)
  routes/eld/, sections/eld/  Elden Ring (see below)
  routes/mc/          phase 2: the rebuilt Minecraft pages (layout, one page file, rebuilt.ts
                      lists them)
  sections/mc/        their pieces:
    core.ts, parts.tsx  shared helpers (u() for sub-path builds, Mojang's version list,
                        copy, number boxes, copy buttons, useTabs)
    font.ts, text.ts    the game font drawn in a canvas, and & colour codes
    items.ts, firework.ts  item data and the firework maths shared by several tools
    RichText.tsx, styled.ts  the text box with styles and colours of tellraw, book and MOTD
    player3d.ts         the 3D player of armor, skin editor and skin lookup
    tools/              one file per tool (anvil ... seed map); seedmap.worker.ts draws the
                        seed map off the page
    mob/                the mob generator; mob3d.ts keeps today's tested three.js engine
    hub/                the tools index, parts (command rows and their window, reveals,
                        Modrinth), Gallery (picture viewer), News (Mojang's news and
                        patch notes), versions.ts and Mcf (lines in the game font)
    java/               the Resources pages: their index (Hub), one file per page,
                        parts.tsx (search, cards, steps) and java.css they share,
                        find.ts their rules, saves.ts where worlds are kept
    lobby/              the lobby: Lobby.tsx, data.ts (its fixed lists),
                        heroFx.ts (the Nether particles)
  shell/              the shared layout, one file per part
  data/               nav data: sidebar, game nav, search, footer, articles;
                      data/valorant/ holds the agents (and later maps...) data
  legacy/             the page list and the build-time reader for old page bodies
  legacy/fixes/       our own fixes to an old page: <key>.css loads after its styles, and
                      <key>.patch.json swaps exact text in its inline files (the build stops if
                      the text is gone); the parity tester shows these as differences
  styles/shell.css    the shared stylesheet (from 11layout.css)
scripts/
  import-old-site.mjs reads today's site
  import-valorant.mjs turns today's Valorant data into app/data/valorant/*.json
  after-build.mjs     writes /page as page.html so addresses keep no trailing slash, and trims what a click
                      downloads (trim-data.mjs)
  sitemap.mjs         /sitemap.xml, the list of pages for Google: after-build.mjs writes it from the built pages, so a
                      new page is on it by itself; pages with robots noindex or another canonical stay out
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
control on both sites and compares the results (`--runs=player,leaderboard,...` runs
some of them; `PARITY_DUMP=1` saves what each site showed).

All nine Valorant tools were redesigned on Dec 22 2026: crosshair maker and gallery, lineup builder, chat art
maker and gallery, instalock roulette, sensitivity, economy and quiz. They share one bench (`Bench.tsx`,
`crosshairs.css`, `tools.css`), no longer match today's site, and the tester's clicks on them are gone. The walls
behind the crosshairs (`sections/valorant/walls/`) are cropped from in-game screenshots.

The lobby was rebuilt on Dec 26 2026 (`Lobby.tsx`, `lobby.css`) and no longer matches today's site. Its banner is the game's
agent select: the picked agent stands in a real map and moves. One WebGL canvas (`scene.ts`, placed by `Stage.tsx`) bends a
still picture of each agent, so there are no videos; without WebGL the still picture stays. `idle.ts` says for each agent
where the head is, what hangs loose, what glows and which map lies behind. A new agent: run
`python scripts/valorant-stage.py <name>`, which cuts the picture from Riot's portrait, then give them a line in `idle.ts`
(the test asks for it). `live.ts` reads what is live: the ranked maps and the leaderboard from our Worker, the matches from
vlr.orlandomm.net. The Worker answers only `localhost:4173`, `localhost:5173` and the real sites, so on any other port those
parts say they aren't answering.

The search for a player left the banner on Dec 29 2026 for its own section under it (`Tracker` in `Lobby.tsx`): Cypher's tripwire
runs from his hand into the search. He is placed by his hand on the wire (`--wy` and `--m` in `lobby.css`), so change those two and
not his picture's position.

The aim lab (`/valorant/aim-lab`: `AimLab.tsx` is the page, `Aim.tsx` and `aim.css` the lab) is a small Aimlabs: six tasks of one
minute, named after the ones there (`aimTasks.ts`). Only that page loads the lab; Discover shows a picture of the room
(`aim-lab.webp`) and the tasks as links (`?task=microshot`). `aimRules.ts` holds what each task puts up, the points (our own, Aimlabs doesn't publish its formula) and what a round says about someone's
aim; it needs no browser, so the test plays it. `aimRoom.ts` draws the room in one WebGL shader, `aimRun.ts` has the mouse, the
clock and the sounds. The view turns 0.07 degrees per mouse count at sensitivity 1 and is 103 degrees wide, as in Valorant. On a
touch screen you tap the orbs. Best scores, sensitivity and crosshair are kept in the browser (`vl-aim`).

The agent pages were redone on Dec 24 2026 (`AgentPage.tsx`, `AgentGuide.tsx`, `agent.css`) and no longer match today's
site. An agent with a guide in `sections/valorant/guides/` shows how to play, the lineups, the abilities, the round and good
teammates; the others show their abilities. The lineups and the abilities share one `Bench`: rows beside the picked one on a
wide page, and the picked one opening under its own row on a narrow one. The rows are grouped by site, which `siteOf()` in
`guides/types.ts` reads from where the lineup lands.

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
`node --test tests/valorant.test.mjs` checks the economy, quiz, lineup and aim lab
rules, and that no agent in the lobby's banner ever folds.
The menu icons (the game's own signs, in its red with one off-white part) are drawn into the uncommitted
`public/icons/valorant/`: after a fresh import run `node scripts/valorant-icons.mjs`.

Rebuilt: all of Call of Duty: Mobile (8 pages), plus 2 new ones. The lobby
(popular builds, every page, the fastest guns, this season, three small tools,
official videos; `node --test tests/codm.test.mjs`; its banner breathes and smokes in
`sections/codm/scene.ts`, WebGL over the still picture, mask from
`scripts/codm-banner-mask.py`), Loadouts (Multiplayer and Battle Royale: real builds, each
with its creator's video, in `sections/codm/loadoutData.ts`), Attachments
(builds in `sections/codm/builds.ts`, swapped by hand; `codm-guns.json` is no longer read),
and the tools: bot checker, colour codes, gun stats and the season countdown.
All tools (`sections/codm/Tools.tsx`) shows a small real piece of each one: a new
tool = a card there and a row in `game-nav.json`; the outside links are `SITES`.
New in React: Sensitivity (camera, firing and gyroscope for MP and BR, filled
from one number, shared as a short code: `sections/codm/sensCode.ts`) and HUD
Settings (two, three and four finger layouts and the fire modes). Their styles
are `sections/codm/settings.css`. The live
season comes from ggseason.com once per visit (`sections/codm/season.ts`) and
the time-to-kill maths is one file (`sections/codm/ttk.ts`) for the lobby and
Gun Stats.
Swap by hand each season: the dates and events in
`sections/codm/timeline.ts`, their pictures `sections/codm/art/s11-*.webp`, the guns in
`sections/codm/loadoutData.ts`, and `public/codm-season.json` for the season page. The game's logo is the
Garena app icon: `public/icons/codm.png` is not committed, so after a fresh
import copy `sections/codm/art/logo.png` over it (the same for Minecraft's App Store
icon: `sections/mc/logo.png` over `public/icons/minecraft.png`, and Genshin's: `sections/gi/logo.jpg` over `public/icons/genshin.jpg`). The pages' tester runs are named
`codm...` (`--runs=codmGunStats,...`).

Rebuilt: all of Clash Royale (8 pages), redesigned in December 2026 (picks of Dec 23 and 26), so none has a parity
run: `node tests/cr-pages.mjs [address]` clicks through them in a browser, `tests/cr.test.mjs` checks the sums. In
`sections/cr/`: `lobby.css` holds the pieces they share, `decks.css` the rows and the search bar, `cards.css` the tiles and
the card picker (`Pool.tsx`), `builder.css` the deck box, `tools.css` the three tools. Data comes from `cr-cards.json`,
`cr-decks.json` and `cr-top.json`; the ratings and clans on the Leaderboard show from 100 players up. `scripts/cr-meta.mjs` counts them from the
top 1,000's battle logs: `.github/workflows/cr-meta.yml` runs it every three hours once it is on `main` and the secret `CR_API_KEY` is set, and
puts them on the branch `cr-meta`, which every page reads first (`json` in `core.ts`). The copies in `public/` only fill in for it. By hand: the
season, its events and the balance changes (`season.ts`), and which cards do what in Deck Check (`check.ts`: a new card
goes in its lists).

Rebuilt: all of Minecraft (35 pages). None has a tester run any more: every page is
redesigned. The lobby (a one-screen banner with the title, a slideshow of worlds and the
live strip with Mojang's news at its foot; under it, picked by Adrian on Dec 26 2026, on the site's
own dark ground: the 24 tools as an inventory, a crafting table to try, three pack posters, five commands as loot, a ranking of
worlds and the covers of the articles you can read; every world and pack names who made it and the site it is on. Its
fixed lists are in `lobby/data.ts` and its own pictures in `lobby/art/`: a pack's screenshot at 16:9, and for a new article a
cover without words named after it, plus a line in `COVERS`),
the tools index and 24 tools (anvil, repair, circle, coordinates, beacon,
armor, potion, colour codes, tellraw, book, sign, MOTD, enchanted item,
fireworks, banner, skin editor, skin lookup, seed map, mob generator, and new on Dec 24:
crafting recipes, villager trades, ore finder, target selector, XP calculator), and the
Java pages (index, commands, resource packs, shaders, mods, data packs, seeds,
worlds, the Hardcore world). A few engines keep today's tested code inside the
React pages rather than being rewritten: the mob generator's 3D view, the
lobby's Nether particles,
and the seed map's world generation (in a worker).
All of them are redesigned (Dec 23 and 24 2026) on one bench (`sections/mc/Bench.tsx`, `bench.css`: the picture and
Copy on the left, the controls on the right, one column on phones), and the tools index (`hub/Hubs.tsx`) lists them under
what they are for. A choice lies sunken and the picked one is a raised grey key, never white (Adrian's rule). `node tests/mc-bench.mjs
[address]` uses the anvil, armor, banner, beacon and book tools and the nine from repair to seed map in a browser; what
the nine must make is in `tests/mc-bench.json` (taken from their old pages for the same steps). Colour codes,
coordinates, enchanted item, firework and the mob generator share `tools/makers.tsx` and `makers.css`; the mob page's own
look is in `mob/mob.css` (its engine still drives the page by ids, so keep those).
`node tests/mc-tools.mjs [address]` uses all five in a browser and compares 132 commands with the ones the pages gave
before the redesign (`tests/mc-tools.expected.json`).
Under a tool stand its extras (Dec 24 2026, `sections/mc/Ready.tsx`): `Ready` = designs one click opens in the tool, `Notes` =
short tips with a picture, `Pixels` = a small picture in whole game pixels. Their words and numbers are in `tools/designs.ts`
and `mob/ready.ts`. They switch on their own width (`@container more`), not the window's. `node tests/mc-ready.mjs [address]
[tool,tool]` clicks every design and tile and fails on a warning, a missing picture or an "undefined".
Every tool has its own banner picture, `sections/mc/scenes/<last part of its address>.webp` (Hero.tsx finds it; the villagers'
are in `tools/villagers/`). They are our own renders of the game's blocks and mobs, 1600x560. A new tool needs one, plus an
icon: `node --test tests/mc.test.mjs` says which is missing. Icons the import has wrong or not at all are in `sections/mc/icons/`.
The Resources pages (`/minecraft/java/...`, `sections/mc/java/`) are redesigned too (Dec 23 2026), on the same look: the
banner, one search with one row of filters, clean cards, every one shown (Adrian wants no "Show all" to click), then how to install one. What they
share is in `parts.tsx` and `java.css`. Cards draw other sites' pictures through wsrv.nl at a card's size (15 KB instead of
up to 5 MB) and fall back to the original. The lists are ours, in `app/data/mc/` (worlds, packs, shaders, modpacks, datapacks, seeds, commands;
the tools' recipes, trades and ores too, taken from the 26.4.1 game files). The filters' names are in `find.ts` so nothing moves while a list loads: change
them together with the file. A command written the old way says up to which Java version it works. Tests:
`node --test tests/mc-java.test.mjs` (rules and files) and `node tests/mc-java-pages.mjs` (in a browser). No tester runs.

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
- Minecraft: no tab row under the banner, no FAQs, and the Clash of Clans layouts pages' ground instead of the
  stone, slate and dirt pictures (`app/sections/mc/page.css`).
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
maths in `calc.ts`) and What's new (`Events.tsx`: the patch, official videos, news, M8's dates and the leagues, from
`app/data/ml-feed.json`; the credit to Rone Arena under it is a condition of using their data). The five Meta pages have their own addresses, listed in
`routes/ml/rebuilt.ts` and drawn by `routes/ml/tool.tsx`: Hero Stats, Tier List, Counter Picks, Draft
Helper and M8 Worlds. The tier list is one table everywhere (`Tiers.tsx`, `tiers.css`): the lobby, its own page and the home page, by picks first.
The tier list makers have the same look: Clash of Clans and Genshin share `sections/tierboard.css` and `sections/tierColours.ts`, this game's is
`maker.css`; each one's saved picture draws the same board. The Meta pages share `tools.tsx` (head, hero card, hero grid, sheet), `tools.css`
and `pairs.ts` (who beats whom and the draft's advice). Heroes (`Heroes.tsx`, `hero.css`) lists all 134;
each has its own page (`routes/ml/hero.tsx`, `Hero.tsx`) with builds, a video, skills, combos and matchups, put together at build time by
`hero.server.ts`. A new hero also needs its line in `added.json`, `search.json` and `ml-videos.json`: the test names the one that is missing. The list's own path ends in a slash in `added.json`, as every page with pages under it must, or the built site answers 404 for it.
Items (`routes/ml/items.tsx`, `ItemsPage.tsx`, `items.ts`) has three views: every item, what to buy against a team, and a set of six with its sums and a link. The plain words (`SAY`)
and the answers to a team (`ANSWER`) are ours: read both again after a patch that changes items. The rest is `app/data/ml-items.json`, which only that page loads.
Emblems (`routes/ml/emblems.tsx`, `EmblemsPage.tsx`) shows the sets Mythic players take on a hero, read from the builds at build time by `emblems.server.ts`, and who plays the set in the shrine (`players`). What the 7 emblems and 26 talents
do is typed in `emblems.ts`, for the heroes' pages too, as Moonton's own list is behind the patches: check it with every big patch. The stone shrine is our own 3D scene (`scripts/ml-shrine/`, made with the steps of
`scripts/ml-room/README.md` and its `kit.py`, then `python pictures.py <work>`); the emblem's and the talents' light are pictures of their own, coloured by the page.
Battle Spells (`routes/ml/spells.tsx`, `SpellsPage.tsx`) has its words and numbers in `spells.ts`, typed by hand: check them, and `changed`, with every big patch. The videos are one YouTube video (`VIDEO`) cut into a part per spell by its seconds (`clip`), with stills in `art/spells`: when a newer one replaces it, change the id, all twelve parts and the stills. Who takes which spell comes from the builds (`spells.server.ts`).
Ranks (`RanksPage.tsx`) has its rules and the season reset in `ladder.ts`. Moonton gives no list for the reset, so it holds what players' charts say: check it when a season turns.
Its stairs are our own 3D scene (`scripts/ml-stairs/`, see `scripts/ml-room/README.md`), lit live by `room.ts` like the war room.
Skins (`routes/ml/skins.tsx`, `SkinsPage.tsx`, `skins.ts`) lists every skin by year from `app/data/ml-skins.json`, which only that page loads.
Each hero's guide carries its own skins, read at build time (`SkinLook.tsx` is the panel both pages use).
The Rank Tracker (`RankTracker.tsx`, `rank.ts`)
signs a player in with a code from their game mail through Rone Arena, straight from the browser; the pass and the graph stay in
`localStorage` (`ml-rank`), or lets them type their rank instead. There is no win rate or match history to show: Moonton closed that service on June 30, 2026. The Strategy Planner (`Planner.tsx`, `Board.tsx`,
`plan.ts` for the plan itself, `view.ts` for the tilted map, `planPicture.ts` for the picture to share) keeps plans in `localStorage`
(`ml-plans`) and puts the whole plan in the link, so nothing is stored by us. It has eight tools (Move, Heroes, Draw, Mark, Text, Turrets,
Point, Erase; phones held upright leave out Point), named Undo and Redo keys, and a full screen with every tool and a zoom; an iPhone has no full
screen for a page, so there it lies over everything as a popover. Marks and colours are kept by number: only ever add at the end of
`MARKS` and `INKS`. Its ready plans are in `plans.ts` and its map is the
game's own picture, see `scripts/ml-map/README.md`. Map and Timers (`LiveMap.tsx`, `map.css`) runs one match clock over the same map: every camp, turret,
Turtle and Lord comes and goes at the times in `things.ts`, which need a check with every big patch. The Win Rate Calculator (`WinRatePage.tsx`), the Star Calculator (`StarPage.tsx`), the Hero Roulette (`RoulettePage.tsx`) and the Rank Tracker
stand in one war room (`WarRoom.tsx`, `warroom.css`) with ten lamps: your next ten matches, the heroes that landed, or your last ten rank changes.
The lobby's Quick tools (`QuickTools.tsx`) are the first three in that same room, with fewer settings, and use the pages' own boards and sums.
`room.ts` mixes their light live and `scripts/ml-room/README.md` says how the room is made. Both calculators list every answer
under the room, from the sums in `calc.ts`; the list follows once a slider rests, so a drag stays smooth. The Tier List Maker (`MakerPage.tsx`, `maker.ts`, `makerPicture.ts`) keeps
lists in `localStorage` (`ml-tier-lists`) and puts the whole list in the link; colours go by number, so only ever add at the end of `COLOURS`, and each must be readable as text on the dark board (tested). The
Name Maker (`NamePage.tsx`) has its letters, frames, signs and name ideas in `names.ts`; the twists on a typed name (PARKOUR as PARCORE, P4RC0RE, PA CORE) are rules in `twist.ts`, no AI and no server; the game's loading screen, match, result and profile under it are `InGame.tsx`, on pieces cut from real screenshots (`art/ingame/`), and the squad's short name is never part of the copied name; Moonton publishes no length or list of letters, so the page says
what players report. Redeem Codes (`CodesPage.tsx`, `codes.ts`) reads `app/data/ml-codes.json`. Menu entries without a page say Soon (`soon` in `game-nav.json`). Its pictures are in `art/`, so
they are committed.

- `node scripts/ml-stats.mjs` fetches fresh hero numbers from Moonton into
  `app/data/mobile-legends.json`. The page shows the dates they cover. Moonton counts Mythical Glory and
  Immortal as one group.
- `node scripts/ml-feed.mjs` fetches what's new: the latest patch and the four leagues (Rone Arena), the game's version (App Store), the official YouTube
  channel and Moonton's news. A part that fails keeps what it had. `.github/workflows/ml-feed.yml` runs it every three hours once it is on `main` and puts the
  file on the branch `ml-feed`, which the live page reads. A new team's logo needs a run here and a new build.
- `node scripts/ml-meta.mjs` fetches the rest: `pairs` (counters and teammates, Moonton), `builds` (Rone
  Arena API, which asks for the credit line on the page and no commercial use), `heroes` (skills, their pictures
  and combos, Moonton) and `m8` (Liquipedia, CC BY-SA, credited on the page). With no argument it does all of them. During the M8 run
  `node scripts/ml-meta.mjs m8` after each day of play, or the results stay where they are. `node scripts/ml-meta.mjs items`, after `builds`, makes
  `ml-items.json` and the item pictures. Moonton lists no prices or recipes and is behind the last patches, so both are typed in the script (`SHOP`, and `LATE` for the
  words and stats it still has wrong): check them with every patch that changes items. It says so when a line of `LATE` is no longer needed.
- `python scripts/ml-skins.py` (needs Pillow) adds new skins to `app/data/ml-skins.json` and their pictures to the uncommitted `public/ml-skins/`
  (54 MB): run it after a fresh import, and when a month brings new skins. What the open lists get wrong is put right in its `FIX`.
- `app/data/ml-videos.json` is picked by hand: up to four videos per hero. The first is the main one and covers the passive, every skill,
  combos, items, the emblem, the battle spell and how to play; the rest sit under it to switch to (`lacks` names what one leaves out, and
  the page says so). After a hero is reworked, its videos are old: swap them.
- `app/data/ml-codes.json` is swapped by hand, best every week or two: read the lists it names again, move codes that are over to `dead`, set `checked` and
  the lists' dates, and swap the free event rewards (one past its `to` date leaves the page by itself). After 14 days the page says how old the check is.
- Season, patch and tournament dates are typed in `sections/ml/data.ts`: change them when a season starts.
- The menu icons are drawn into the uncommitted `public/icons/ml/`: after a fresh import run
  `node scripts/ml-icons.mjs`.
- The lobby's banner is Fanny in her Skylark skin: `art/fanny.webm` (see-through left of the forest), `art/fanny.mp4` (phones, cut to
  what they show) and `art/fanny.webp` (the first frame, also what Safari and people who turn motion off keep). They are made from
  Liquipedia's `Fanny_Skylark_Skin_V2.jpg`, which is not in the repo: `python scripts/moving-fanny/1-parts.py <that picture>` cuts her out
  and paints the forest behind her, then `python scripts/moving-fanny/2-move.py` draws the 16 second loop (`2-move.py 0,120` draws
  only those frames, to look at). The slanted edge is part of the picture; `lobby.css` places it.
  Beside her, the five slots show the hero that wins most in each lane (`best` in `data.ts`). A new hero whose face is not near the
  middle of its picture needs a line in `FACE` in `Lobby.tsx`, or its slot cuts the face off.
- `node --test tests/ml.test.mjs` checks the maths, the draft's advice, the tiers and that the data files are
  complete.

## Tekken

`/tekken/` (`routes/tekken/`, `sections/tekken/`): Discover, 17 tool pages, and a page per fighter (`/tekken/fighters/<id>` for
Tekken 8, `/tekken/7/<id>` for Tekken 7). They are two different games: one switch (`kept.ts`, remembered in the browser, `?game=7`
in a link) changes the page, and their data never mixes. Pages that only exist for Tekken 8 say so and link to what Tekken 7 has.

- A tool page: its name in `TEKKEN_PAGES` (`routes/tekken/rebuilt.ts`), its component in `routes/tekken/tool.tsx`, its row in
  `game-nav.json` (`"only": "8"` when Tekken 7 doesn't have it), its line in `legacy/added.json` and its banner picture
  `art/ban/<page>.webp`. `Page.tsx` draws the banner, the game switch and the controller switch. The test checks all of these.
- Moves: `tekken-moves.json` is wavu.wiki through TekkenDocs, `tekken7-moves.json` is RBNorway through TekkenDocs and
  `tekken7-combos.json` is tekken7combo.kagewebsite.com, both made by `scripts/tekken7-data.mjs`. The big files load on the first need.
- `facts.ts` answers questions from those tables: what is unsafe, what punishes it, what to learn first. Tekken 8's punishes and
  combos were written down by wavu.wiki (`app/data/tekken/<id>.json`, one per fighter); Tekken 7's are worked out from the numbers.
  Damage 0 means nobody wrote it down, and the page leaves it out.
- Win rates, matchups, ranks and leaderboards: `tekken-live.json`, counted from a week of games on Wavu Wank by
  `scripts/tekken-live.mjs` (a few minutes: they ask for slow requests). `.github/workflows/tekken-live.yml` counts again every day
  and puts the file on the branch `tekken-live`, where the pages look for newer numbers. It runs only from main. Tekken 7 has none.
- Player Tracker reads one player's page there (`wank.ts`) through `/api/tekken/`: a line in `public/_redirects` on Netlify, the proxy
  in `vite.config.ts` on your computer. On github.io there is no such address, so the page shows the leaderboards and a link instead.
- The tier maker shares its drag, undo and picture with Mobile Legends (`sections/ml/makerHooks.ts`, `makerPicture.ts`). A link keeps
  a fighter by the place in `ORDER` (`TierMaker.tsx`): a new fighter goes at the end.
- Stages (`stages.data.ts`): sizes and breaks from wavu.wiki, one scale for every plan. 19 of Tekken 7's have no picture we may use, so
  their plan is the picture.
- A new fighter needs `tekken.json`, moves, the guide, `art/face`, `art/body`, `added.json`, `search.json`, `ORDER` and its number in
  `scripts/tekken-live.mjs`. New videos and "New this year" are in `data.ts`.
- The menu icons are drawn into the uncommitted `public/icons/tekken-nav/` (Tekken 8's, blue) and its folder `7` (Tekken 7's, red): after a fresh import run `node scripts/tekken-icons.mjs`.
- `node --test tests/tekken.test.mjs` checks all of the above that needs no browser.

## Triple A games

Big single-player games. They all look and work the same, so what they share lives in one place, `app/sections/aaa/`: the page
with its banner, the lobby, the map, the guide, puzzle cards, spoiler boxes, warnings, mods, the save check, save files, the
button switch and the pop-up sheets. `docs/triple-a/shared-parts.md` lists every part with an example, and how to add a page.

- Classes start with `aa-` (`aaa.css`), sized by the page's own width (`@container aa`). A game adds its own prefix for what only it has.
- Kept in the browser for every game at once: `pc-aaa-buttons` (PlayStation, Xbox or keyboard) and `pc-aaa-spoilers`. Ticks are kept
  per game (`pc-aaa-<game>-found`) and are the same list on the map, in the guides and in the save check.
- Every page has a "Last checked" date and its sources at the bottom. Change the date when you check a page again.
- Pictures are the makers' own, with a credit, in `public/aaa/<game>/` (committed, unlike the rest of `public/`).
- **The lobbies** are one component, `GameHome.tsx` with `home.css` (classes `tga-`); a section only hands it its games. Every word and number is in
  `sections/<game>/home.json`, the pictures, clip and map in `public/aaa/home/<key>/`. On a PC the bar with what a PC needs always ends at the
  bottom of the screen (`100vh` less the top bar). On a square or upright window the banner ends with its words.
- **All pages** come from `game-nav.json` by themselves: the map and the tools on top, the archive as posters, the resources as low tiles. A page's
  poster is `public/aaa/home/<key>/p/<last word of its address>.webp` (630px tall), and `art` in `home.json` says how far across to look, in %, where a narrow card crops it.
  A page with no `art` gets one of the game's photos. `slide.ts` works out rows that always end full.
- **The gallery** (`HomeGallery.tsx`) is one big box and every trailer and photo in two columns beside it, so their number has to be even. Each picture has
  three sizes: `1.webp` (1920 wide), `1-m.webp` (1120) and `1-s.webp` (360); `t1` and `t2` are the trailers, which play from YouTube.
- **The achievements** stand in five groups by how many players have them (`TIERS` in `GameHome.tsx`), the picked one named on top.
- `node --test tests/aaa-home.test.mjs` checks that every row of posters is full, and that every picture a lobby names and a poster for every page in the menu is there.

## Grand Theft Auto V

`/gta-5/` (`routes/gta-5/`, `sections/gta-5/`, classes `g5-`): the lobby, the map, 13 tools and 15 guides, about the story only.
Nothing here is for GTA Online, and there is nothing about GTA 6.

**GTA IV and San Andreas** share its menu row and the switch in the banner, each at an address of its own: `/gta-4/` and `/gta-san-andreas/`, with a section
of its own in `game-nav.json`. The three lobbies are one page (`routes/gta-5/lobbies.tsx`, words and
numbers in `sections/gta-5/home.json`), so the banner turns instead of loading: `data-turns` in `GameHome.tsx` keeps the skeleton off it.
Their other pages (11 for GTA IV, 12 for San Andreas) each need an entry in `app/sections/<game>/pages.json` and a file `app/routes/<game>/<slug>.tsx`; the
menu, the search and the addresses read that list. `sections/gta/` has what both share (`GtaGame.tsx`, `gta.css`).
- **The maps** draw `places.json` (pins as shares of the picture, 0 to 1) with `GameMap`. `places.ts` names each kind of pin. Where the data and the pictures
  came from is in the Sources of each page. A tick is one id for the whole game: a car ticked on the map is ticked on the Cars page and in the tracker.
- **Cheats** of all three games are one list, `sections/gta/CheatList.tsx`; each game has its own `cheatList.ts`. The switch "Simple list" (kept for all three
  under `pc-gta-simple`) shows only the code and the cheat's `name`, two in a row, so a name has to say what the cheat does in 33 letters or fewer (tested).
- The trackers are ticked by hand. Reading a save was not built, because there was no real save to prove it with.
- `node --test tests/gta4.test.mjs tests/gta-sa.test.mjs` checks the counts, the pictures and every San Andreas PC code against the game's own check.

To add another GTA: an object in `home.json`, its sources in `Lobby.tsx`, its address in `routes.ts`, `layout.tsx`, `added.json`, `game-nav.json`,
`search.json` and the row's `activePrefix` in `sidebar.json`, and a line with `own: true` in `shell/series.ts`.

- **Map**: `places.json` holds every pin (more than 500 in 19 kinds, listed in `places.ts`). `x` and `y` run from 0 to 1 over the
  map picture. From the game's own coordinates: `x = (gx + 4500) / 9400` and `y = (8250 - gy) / 12320`. `at` is the second in the
  kind's video. `/gta-5/map?pin=<id>` and `?kind=<kind>` open the map on one pin or one kind. The two pictures are Rockstar's own map.
- **Little cuts of the map** on puzzle cards are `public/aaa/gta-5/spots/<pin>.webp`, drawn by `Spot.tsx`.
- **Heist planner**: `heistMath.ts` holds the crews and the sums, and counts a crew member's experience from one heist to the next.
- **Missions**: `missionGoals.ts` holds every gold medal goal. The numbers are the game's own (`func_1988` of `main.c` in the open scripts).
- **Save check**: `hundred.ts` is the game's own 100% list with its shares. PC saves are packed and there is no safe reader, so it is by hand.
- **Can I run it**: `pc.ts` compares graphics cards and processors with Rockstar's two lists (Legacy and Enhanced).
- **A new guide**: a file in `guides/`, a line in `guides/list.ts`, a route, two pictures in `public/aaa/gta-5/art/`, and the usual
  entries in `added.json`, `search.json` and `game-nav.json`.
- `node --test tests/gta5.test.mjs` checks pins, links between pages, pictures, the heist sums, the codes and the PC lines.
- Screenshots that are still missing are listed in `docs/triple-a/gta-5-shots.md`. An empty place never shows on the page.
## Ghost of Tsushima

`/ghost-of-tsushima/` with Iki Island, built on the shared Triple A parts (`sections/aaa/`): the lobby, the map, 14 tools
and 13 guides. Code in `routes/got/` and `sections/got/`, class prefix `got-`, status in `docs/triple-a/ghost-of-tsushima.md`.

- Pictures are Sony's own PlayStation Store and PlayStation Blog screenshots, cut free of their black film bars and kept in
  `public/aaa/ghost-of-tsushima/photos/` (full size and `-s` for cards; `pic()`, `Fig` and the list `KEYS` in `sections/got/core.tsx`), credited on the page: Store pictures, Sucker Punch's Photo Mode gallery and the Legends art. Our own drawings of each material are in `public/aaa/ghost-of-tsushima/icons/`. No official map picture exists, so the four map boards in `public/aaa/ghost-of-tsushima/map/`
  are our own, drawn by `python3 scripts/got-map.py` from `sections/got/data/places.json`, which also writes `pins.json`.
- Every fact sits in `sections/got/data/` with its sources (`sources.json`); each page lists them at the bottom.
- Your own screenshots: drop `app/sections/aaa/shots/ghost-of-tsushima/<name>.webp`; the names are in
  `docs/triple-a/ghost-of-tsushima-shots.md`. The same name shows on the map card and the tool card.
- The ticks on the map, the tool cards, the 100% page and the save check are one list on the device
  (`pc-aaa-ghost-of-tsushima-found`); the trophies have their own (`-trophies`). There is no save reader: nobody has
  worked out this game's save format.
- A link inside the game goes through `to()` or `<Go>` so it keeps the base path on the test site.
- Every page carries the class `got-page`; its rules in `got.css` keep cards from standing alone in a last row.
- `node --test tests/got.test.mjs` checks the counts, the pins, the links and that every picture exists.

## Elden Ring

`/elden-ring/` with Shadow of the Erdtree, built on the shared Triple A parts (`sections/aaa/`): the lobby, the map, 15 tools
and 29 guides. Code in `routes/eld/` and `sections/eld/`, class prefix `eld-`, status in `docs/triple-a/elden-ring.md`.

- **The data** is in `sections/eld/data/`, worked out from the game's own tables and checked against guides: `pins.json` (graces, bosses,
  seeds, fake walls and more), `gear.json` (every weapon, armor set, talisman, Ash of War, spirit and spell, with where to find it), `gearpins.json`,
  `books.json`, `rare.json` (Larval Tears, Deathroot, the last smithing stones), `gestures.json`, `bosses.json`, `quests.json`, `whatfor.json`, `saveids.json` (the mark each thing leaves in a save), `spots.json` (the
  little maps on puzzle cards), `ar.json` (the numbers behind weapon damage). Change a line there and every page that shows it follows.
- **Pins** have fixed names, used in links (`/elden-ring/map?pin=<name>`), in ticks and in the save check: `g` + number is a grace, `b` a boss,
  `s` a seed, `z…` a puzzle, `iw-` `iar-` `it-` `ia-` `is-` `im-` an item, `ol-` a Larval Tear, `od-` Deathroot, `oa-` `oz-` a last smithing stone, `e-` a gesture. Never rename one, or people lose that tick.
- **Spoilers**: only three bosses are hidden until asked for (`veil` in `bosses.json`). `{{…}}` in a text covers those words.
- **Save check** (`save.ts`, `check.ts`) reads the file on the device and never sends it. It takes a PC save (`.sl2`, or Seamless
  Co-op's `.co2`). Its ticks are the map's ticks (`pc-aaa-elden-ring-found`).
- **Best weapon for you** (`power.ts`) does the game's own damage sum; the test holds it to published numbers.
- **A new guide**: a file in `sections/eld/guides/`, its line in `guides/list.ts` (title, line and picture live only there), a route file in
  `routes/eld/guides/`, and the usual entries in `routes.ts`, `added.json`, `search.json` and `game-nav.json`.
- **Pictures** are FromSoftware and Bandai Namco's own, from PlayStation Blog and Xbox Wire (`public/aaa/elden-ring/photos/`, full size and
  `-s` for cards). The map and the icons are the game's.
- **Icons**: `at(name)` in `pic.ts` gives a picture's address, a number for an item (`items/`), a word for a sign (`nav/`). `LEAD` in `guides/list.ts` holds each guide's first picture, `SIGNS` each boss fight's icon and picture. The menu's icons are the shared silver set.
- Your own screenshots: drop `app/sections/aaa/shots/elden-ring/<name>.webp`; names in `docs/triple-a/elden-ring-shots.md`. Any pin's name works.
- `node --test tests/elden-ring.test.mjs` checks the weapon sums, the classes, what a level costs, what you can carry, who you can meet online, that every thing has a place and a picture, and the save check.

## Hollow Knight and Silksong

`/hollow-knight/` holds both games: the lobby, the maps and the tools, built on the shared Triple A parts
(`sections/aaa/`). Code in `routes/hk/` and `sections/hk/`, class prefix `hk-`, status in `docs/triple-a/hollow-knight.md`.

- One switch picks the game (`useWhich()` in `HkPage.tsx`). It is kept on the device, `?game=silksong` in a link wins, and ids of
  Silksong start with `ss-`.
- The maps are the games' own (the pause screen's), put together by `scripts/hk-map.py`, which also places the pins and prints
  the names for `mapData.ts`; only the White Palace is our own plan, the game has no map of it. `map-hk.json` and `map-ss.json` hold the pins; bosses, abilities, charms,
  tools and wishes read their places from there, so a fix in one spot shows everywhere. Boss guides: `guides-hk.ts`,
  `guides-ss.ts` and `videos.ts`, shown by `Bosses.tsx`.
- The pictures are the game's own. `public/aaa/hollow-knight/art/<pin id>.webp` comes from `scripts/hk-art.py`, the banners from
  `scripts/hk-banners.py`. In the lobby no two posters may share a picture. `Wall.tsx` is the wall of pictures with its panel (bosses, charms, tools, items); `is-hk` and `is-ss`
  on a page set its colours.
- A new page needs its line in `routes.ts`, `added.json`, `game-nav.json` and `search.json`, and its picture in `banners/`.
- The save check (`save.ts`, `check.ts`) reads the file on the device and never sends it. Its ticks are the map's ticks
  (`pc-aaa-hollow-knight-found`).
- Your own screenshots: drop `app/sections/aaa/shots/hollow-knight/<name>.webp`; names in `docs/triple-a/hollow-knight-shots.md`.
- Two tools work with the game's own numbers, written by `scripts/hk-tools.py`: Hits to Kill (`HitsPage.tsx`, sums in `damage.ts`,
  health in `hits.json`) and Where to Go Next (`Next.tsx`, rules in `open.ts`, what each place asks in `open.json`). Both read the ticks
  of the map and Save Check, so one tick counts everywhere.
- `node --test tests/hk-save.test.mjs tests/hk.test.mjs` checks the save reader, the counts, the links and that every picture exists.

## Assassin's Creed

`/assassins-creed/` holds five games, newest first: Black Flag Resynced, Shadows, Mirage, Valhalla and Odyssey. Discover is built on
the shared `GameHome.tsx`. Each game has its own pages at `/assassins-creed/<game>/<page>` and its own menu; Discover shows the menu of the game picked there.
Code in `routes/ac/` and `sections/ac/`, class prefix `ac-`. The rules are in `docs/triple-a/assassins-creed.md`, the research in `docs/triple-a/research/assassins-creed.md`, and what is done, shared and not proven in `docs/triple-a/assassins-creed-status.md`.
All fifty pages were built on Dec 28, 2026. A page is a file in `sections/ac/<game>/`, a three-line route file and an entry in that game's `pages.json`: the menu, the group pages, the search and the build read it from there.
Shared parts: `Finder.tsx` (search, tick, answer beside the list), `Trail.tsx` (steps to one thing), `Hundred.tsx` (checklists). Tests: `node --test tests/ac.test.mjs tests/ac-games.test.mjs`.

- **Add a page**: `sections/ac/<game>/<Name>.tsx`, then `routes/ac/<game>/<slug>.tsx`, then one entry in `sections/ac/<game>/pages.json`. `pages.ts` turns that entry into
  the route, the menu row, the group's page, the lobby's card and the search. The build scripts read the same files.
- **Ending Finder** (Odyssey): the six choices and the nine dinners are in `sections/ac/odyssey/rules.ts`; `tests/ac.test.mjs` tries all 64 ways.

- A game's key in `home.json` is also its picture folder (`public/aaa/home/<key>/`) and its address (`?game=shadows`).
- The scores, copies or players and hours have their sources in `sections/ac/Lobby.tsx`; the rest is from Steam. Change the date there when you check them again.

## Horizon

`/horizon/` holds Forbidden West and Zero Dawn, newest first: one Discover page with a switch, on the shared `GameHome.tsx`.
Nine tools: Upgrade Planner, Machine Hunter, Stuck at 99% and Door Codes for Forbidden West; Shield-Weaver, Machine Hunter, Before the End,
Hunting Trials and Grazer Dummies for Zero Dawn. Both also have Mods, Save Files, Fix My Game and Controls. Status, sources and what is not proven: `docs/triple-a/horizon-status.md`.
Code in `routes/hz/` and `sections/hz/`, class prefix `hz-`. Words and numbers are in `sections/hz/home.json`; a game's key there is also its
picture folder (`public/aaa/home/<key>/`) and its address (`?game=zero-dawn`). The scores, copies and hours have their sources in `sections/hz/Lobby.tsx`.
Zero Dawn's facts are those of the 2024 Remaster; the GOG key leads to the 2020 version.

## Metal Gear

`/metal-gear/` holds Metal Gear Solid V and Metal Gear Solid Delta: Snake Eater: the lobby, the maps, 17 tools and 3 guides, built on the
shared Triple A parts (`sections/aaa/`). Code in `routes/mgs/` and `sections/mgs/`, class prefix `mg-`, status in `docs/triple-a/metal-gear.md`.

- One switch picks the game (`useWhich()` in `core.tsx`, drawn by the shared `GameTabs`). `?game=delta` in a link wins. A page about one game
  sets that game when it opens. In data and pin names `v` is Metal Gear Solid V and `delta` or `d-` is Snake Eater.
- **Maps**: Konami has no map picture to use, so the ten boards in `public/aaa/metal-gear/map/` are our own, drawn by
  `cd scripts/mgs-map && python3 draw.py v` (or `delta`), which also writes `data/map-v.json` and `data/map-delta.json`. The other tools read
  names, places and videos from those files, so a fix in one spot shows everywhere.
- **Pins** have fixed names, used in links (`/metal-gear/map?game=delta&pin=<name>`), in ticks and in the save check. Never rename one, or people lose that tick.
- **Save check** is ticked by hand for both games: the V saves can be opened, but nobody has proven what each number in them means.
  Its ticks are the map's ticks (`pc-aaa-metal-gear-found`); the trophies have their own.
- **A new guide**: a file in `guides/`, its line in `guides/list.ts` (title, line and picture live only there), a route file in `routes/mgs/guides/`,
  and the usual entries in `routes.ts`, `added.json`, `search.json` and `game-nav.json`.
- Pictures are Konami's own, credited on the page. The painted icons in `public/aaa/metal-gear/icons/` are ours: draw or change one in
  `scripts/mgs-icons.mjs` and run it. They are silver, except the camos, face paints, animals, plants and foods; where one of those
  is only a sign (a tip, a trophy) use its silver twin, `horse-sign`. The 59 camos and 25 face paints are in
  `scripts/mgs-swatches.mjs` (`c-…` and `f-…`), and `swatch()` in `data/icons.ts` finds one by its name. `signs.tsx` shows them (`Ico`, `Face`, `Tips`), `looks.ts` gives each part of a guide its icon and
  picture, `data/icons.ts` gives each item, trophy and build its icon.
- Your own screenshots: drop `app/sections/aaa/shots/metal-gear/<name>.webp`; names in `docs/triple-a/metal-gear-shots.md`.
- What guides disagree about is said on the page, or left out and listed under "Not proven" in the status file.
- `node --test tests/mgs.test.mjs` checks the counts, the pins, the links and that every picture exists.

## Phone menus

970px and under, all in `app/shell/PhoneNav.tsx` with `phone-nav.css`. The pages come from `app/data/game-nav.json`, as in the PC sidebar.

Adrian picked the parts on Dec 26 2026.

- Top bar: menu, logo, search. `--topbar-height` is 52px and it always stays.
- Breadcrumb bar under it (`--pn-second`, 44px): the page's trail on the left, then the page's own help key, the pin, What's new and the profile.
  It is part of the page and scrolls away, so things that stick to the top of a page stick to `--topbar-height`. When it is tight
  the game's name goes first, then the group. There are no accounts yet, so the profile says so; account settings go there.
- Bottom bar: the game's four groups around the round More button, which the bar's top edge rises over (one 132px picture in the CSS;
  the middle column always holds the circle). The plate and the red mark (`.pn-mark`) slide to the group you are in or have open. A group opens the sheet with
  only its own pages (its overview page is the first of them); one without a list (Lobby, Map) goes to its page. More opens everything, the
  articles first. It hides while you scroll down. Its room is `--bn-bar-h` (88px, the round
  button included); anything fixed to the bottom adds `env(safe-area-inset-bottom)` to that itself.
- Menu (`Games`): the PC side menu for a thumb, a panel of 346px at most with the page dimmed beside it. First every game with its icon and name;
  a name opens the game, its arrow slides that game's pages (`.pn-panel`) over the names, and what stays in view of the list is the row of game
  boxes. The icons never move. In a game it opens on that game's pages. Each group is a box that opens (`Fold`). A new game needs
  `app/shell/strips/<its folder>.webp` (720 x 250, the subject on the right) for the top of its pages.
- One thing is open at a time (`layer` in `ShellContext.tsx`) and Back closes it.
- Keep it quick: a CSS rule that ends in a plain tag or `*` after `:has()` (`.box > :has(> .x)`, `.box:has(> .x) *`) makes the browser restyle the
  whole page each time a menu opens. Name a class instead.

## PC sidebar

`app/shell/DeskNav.tsx`, styles in `shell.css` under "DESKTOP NAV". Left, the games' icons, which open into a named
list on hover or keyboard focus (Escape closes it); right of them, the section's panel with every page of the game.
The arrow beside a game in the open list (on the home page, only on the row you hover) shows that game's pages over the panel (a "peek", `peekSubNav`; the page dims, and a click on it goes back) without leaving
the page. The button left of the page trail (`DesktopBar.tsx`) hides the panel. Coming pages fold into one row when a group has
more than one. Kept in the browser through `saved.ts`: `pc-nav-pins` (pinned addresses), `pc-nav-shut` (closed
groups), `pc-nav-hidden` (the panel), `pc-nav-aaa` (the Triple A list).

Some menus hold several games behind one switch: Tekken 8 and 7, the Metal Gears, the Hollow Knights, the Assassin's Creeds, the Horizons, the GTAs.
`app/shell/series.ts` lists them, and says which one is on: the one in the address, else the only one the page is about (`"only"` in
`game-nav.json`), else the one picked last. The menus on PC and phones then take its name, art and pages.

Every Triple A game has the same silver menu icons, one per kind of page: `public/aaa/nav/<name>.svg` (committed), drawn by
`scripts/aaa-icons.mjs`. A new page takes the one that fits, or gets a new one there. The icons inside the GTA 5 and Metal Gear
pages go through `scripts/silver.mjs`, which gives them the same tones; only camos, face paints, animals, plants and foods keep their colour.
A new game in a series needs its line there, a square `public/aaa/series/<section>-<id>.webp` (112 x 112) and a wide
`app/shell/strips/<section>-<id>.webp`. `tests/series.test.mjs` checks all of it.
The game icons in the menus are the games' real ones (`icon.webp` in each game's folder, the squares in `series`, and `soon` for games without pages):
take a new one from the game's Steam or app store icon, never a drawn one.

## Home page

`app/sections/home/`: `Home.tsx` (Jett and the search, the row of game cards from `sidebar.json`,
Trending topics (its Genshin card shows whoever is on the live wishes), the newest article of each game), `Day.tsx` ("Your day": the reset dial, the jobs to
tick off, the "Next up" list), `events.ts` (the dates) and `home.css`. The page's base rules (scrolling, the
column width) are `app/legacy/fixes/index.css`. The side space is `--coc-side`, as on the
game pages, and as this page has no section panel, the PC sidebar (`DeskNav.tsx`) widens to the panel's size
and names each game (1341px and wider; on every other page the same list opens over the panel while the pointer
or keyboard focus is on the icons). The pictures made for this page are in `art/`, so they are committed.

Phones (640px and under) show Jett as one square picture as wide as the screen, sunk into the ground under the title: `art/jett-phone.mp4` over its
first frame `art/jett-phone.webp`, both made by `scripts/moving-jett/phone.sh`. Upright tablets (641 to 970px) use the PC banner. Up to 970px "Your day" is
one list in time order instead of the dial (`Timeline` in `Day.tsx`; `weekAndLater` in `events.ts` splits it), Trending is one big card over a list, and all
eight games stand right under the search.

PCs show the same moves sharp: `art/jett.webm`, a see-through video, over its own first
frame `art/jett.webp`, which stays for reduced motion and for Safari (it can't play see-through WebM).
`scripts/moving-jett/make.sh` makes both from the GIF and the full-size cut-out, which is not in the repo; its
first lines say what it needs and which steps suit another character.

On PCs Jett, Clash of Clans' Archer Queen and Genshin's Arlecchino take turns in that order, one a visit (`turn.ts`; a visit is a tab;
only the character whose turn it is gets loaded: `CAST` in `Home.tsx`). The Queen is `art/queen.webm` and `art/queen.webp`, made in Blender by `scripts/moving-queen/make.sh` from one still of Supercell's fan kit. Behind her,
in place of the V and the marks, are a moon, a misty pine wood and slow mist, all in the banner's reds (the same script; placed in
`home.css` so that the clearing and the moon stay behind her head).

Arlecchino is `art/arlecchino.webm` and `art/arlecchino.webp`, made the same way by `scripts/moving-arlecchino/make.sh` from her official picture on
HoYoverse's site, whose terms don't allow changing it without their permission. Her loop is 16 seconds, with one flame in her hand. Behind her is
`art/city.webp`, the Court of Fontaine in the mist, modelled in Blender by the same script. She reaches towards the search, so `home.css` places her
from the search's right edge; look at 971, 1240, 1440 and 1920 wide after any change there.

Every character stands on the same red. To see the next one, open the page in a new tab; to see a certain one, set `pc-home-hero` in the
session storage to its name in `turn.ts` and reload. A new character needs a name there, a line in `CAST`, what stands behind it, and its place in `home.css`.

On PCs the title sits on a black panel (`.hh-wall`) cut at the slant of the V, with red behind Jett. Its font is the
site's `Orbitron Title`.

Behind Jett on PCs, `scene.ts` draws the red glitch marks of the GIF and the dust of her wind on one canvas and warms the V a little
with the wind, all of it barely visible, faintest behind the words. Nothing follows the mouse. The marks keep clear of the words, which it measures,
so new text needs no change there. `art/wall.webp`, the brushwork of the panel, comes from `scripts/moving-jett/backdrop.py`. Her
entrance (the V slides in, then she does) plays once a visit (`pc-home-in` in the session storage). With reduced motion
all of it stands still; phones get none of it. If the wind in the video moves, change `BLOWS` in `scene.ts`.

Under the banner come nine sections to play with or look things up in, each on the site's own data: Mobile Legends meta (picks, bans, win rates, risers and the
top tiers by picks), Winning right now (Town Hall 19 armies, the maps in Valorant's ranked queue), A base and an army, Try a crosshair, Your next world (Minecraft seeds),
Count their elixir, Who keeps beating you? (the Tekken guides), Test your luck (Genshin wishes) and Did you know?. Each is one file in `play/`,
loaded by `Play.tsx` when the reader is about 1000px away, so the first screen stays light. The styles are `play.css`; the odds and sums are `play/rules.ts`
and `sections/gi/odds.ts` (shared with the Wish Simulator), tested in `tests/home.test.mjs`. Best scores stay in the browser
(`pc-home-range`, `pc-home-elixir`), as does the Town Hall (`pc-home-th`). To add one: a file in `play/`, a `<Play>` line in `Home.tsx`, and its height
in `play.css` (`--h` on PCs, `--hm` on phones). That height is held until the data is in (`is-wait` on the body), so nothing below it jumps.
By hand: when a new Town Hall comes, change the armies in `play/Now.tsx` and the list in `play/TownHall.tsx`.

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

The player tracker on `/coc/` is `sections/coc/TrackerSection.tsx`: one search for players and clans, and a 3D phone that
swings round with the answer. The phone is two pictures of our own render (`art/phone-turn.webp`, `art/phone-front.webp`)
with a live screen laid on the glass; `phone.ts` holds the screen's corners in each, so a new render needs new corners.
Before a search it shows the last player or clan opened on the device, else the example in that file. It shares its lookup
(`find` in `tracker/core.ts`) with the tracker page. The Worker only answers our real addresses and the dev server, so a
finished build opened on localhost says the tracker server can't be reached.
From the Clash tools down to Top players, no section on `/coc/` has a ground or a line of its own: the tracker's night camp
(`art/camp.webp`, its edges melted away) comes up out of the page's dark and fades out behind Clash guides
(`sections/coc/Guides.tsx`, every live Clash article from `data/articles.json`). They all
sit in one box, `.layouts-box`, which paints the only ground. Keep it that way when adding a section there.

Scripts from other sites (Google's tag and counter.dev on the CoC lobby) load once and stay.
Like other player pages, `/coc/player/<TAG>` and `/coc/clan/<TAG>` need the host to send those
addresses to the player and clan pages, as today's `_redirects` does on Netlify.
