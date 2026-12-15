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
- Clash of Clans, the articles, About, Tekken and the home page are React tabs too, built the way the
  heavier Genshin pages are: each page's markup is a React component and its code runs as page modules
  ("Tab pages" below).

Phase 1 (done):

- The shared layout is React: top bar, desktop bar (breadcrumb, section
  links, hover menus, search box), sidebar, phone bottom bar, More sheet,
  search, footer, page loader and pull to refresh. Same markup, same rules and
  the same stylesheet as `11layout.js` / `11layout.css` today.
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
  hiding, pull to refresh, hover menus and the "/" shortcut.

`CHROMIUM_PATH` picks the browser; otherwise Playwright's own
(`npx playwright install chromium`).

## Folders

```
app/
  root.tsx            the HTML page around everything
  routes.ts           which file draws which address
  routes/tabs/        Clash of Clans, articles, About, Tekken and home: one layout per section
                      (groups.ts lists the pages), pages/ has one route module per page
                      (its data: loader.server.ts, its title: page.ts)
  routes/notfound.tsx any other address
  tabs/               TabPage.tsx, pages/ (each page's markup as a component), bag.ts (what a
                      page's code starts, stopped when it goes), registry.ts and wires/ (its code)
  routes/gi/, sections/gi/  Genshin Impact (see "Genshin" below)
  routes/valorant/    phase 2: the rebuilt Valorant pages (layout + one file per kind)
  routes/codm/        phase 2: the rebuilt Call of Duty: Mobile pages (layout + one page file)
  sections/valorant/  the React pieces those pages are drawn from
  sections/codm/      the same for Call of Duty: Mobile
  routes/cr/          phase 2: the rebuilt Clash Royale pages (layout + one page file)
  sections/cr/        their pieces: core.ts (cards, deck names, copy links), parts,
                      social (likes and share), one file per page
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
    lobby/              the lobby: Lobby.tsx, data.ts, heroFx.ts (the Nether particles),
                        frames.ts (the 3D item frames)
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

Rebuilt: all of Minecraft (30 pages). The lobby (the Piglin's lines and gold
barter, live versions, the Piglin's map of every page, the item frame wall, the
top 10 worlds portal, articles, pack rows, commands, the Java release history),
the tools index and 19 tools (anvil, repair, circle, coordinates, beacon,
armor, potion, colour codes, tellraw, book, sign, MOTD, enchanted item,
fireworks, banner, skin editor, skin lookup, seed map, mob generator), and the
Java pages (index, commands, resource packs, shaders, mods, data packs, seeds,
worlds, the Hardcore world). A few engines keep today's tested code inside the
React pages rather than being rewritten: the mob generator's 3D view, the
worlds install walkthrough, the lobby's Nether particles and 3D item frames,
and the seed map's world generation (in a worker). Their tester runs are named
`mc...` (`--runs=mcLobby,mcCommands,mcSeeds,...`); they answer Mojang, the
launcher news, mc-heads, PlayerDB, the skin textures and Modrinth with the same
made-up data on both sites. The lobby run turns motion down and gives both
sites the same random numbers, so the Piglin picks the same page.
The lobby's articles come in a new order every visit, as today, so the markup
check of `/minecraft/` can list them as different.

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
  Events, Timers, Reactions, Artifacts, Farm, Characters, Nations, the hubs and others.
- Wired pages (`Wired.tsx`): the fixed markup is JSX; the old drawing code is kept nearly as it was in
  `<Name>.wire.ts` and runs when the page shows, with `makeGI` (`dom.ts`) standing in for the old
  `window.GI` and every listener, timer and observer in a bag that is emptied when the page goes.
  Reruns, Artifact scorer, Weapons, Tier list, Birthdays, Achievements, Enemies, Wish simulator,
  Player and the lobby are wired. Turning their drawing code into components is a later step.
- The 120 character pages (`routes/gi/character.tsx`): the prebuilt page text (good for search
  engines) plus the character script, ported the same way.

## Tab pages

Clash of Clans, the articles, About, Tekken and the home page are tabs of one layout per section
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
