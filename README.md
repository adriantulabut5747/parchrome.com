# parchrome.com

Parchrome rebuilt in React, as a website first and then an Android app.
Today's site (the parcore.com repo) stays untouched as the backup; this repo
grows next to it, one phase at a time, with a tester checking that every page
still looks and behaves the same.

The full plan is in the Claude Doc "Parchrome: how it works and the React plan".

## Where it stands (phase 1)

- The shared layout is React: top bar, desktop bar (breadcrumb, section
  links, hover menus, search box), sidebar, phone bottom bar, More sheet,
  search, footer, page loader and pull to refresh. Same markup, same rules and
  the same stylesheet as `11layout.js` / `11layout.css` today.
- Every address of today's site (314 pages) is built to its own HTML file,
  with the page body still taken from the old page (without its scripts).
  Pages whose content comes from scripts (live data, calculators, trackers)
  show only their static part until their section is rebuilt.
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
(`app/legacy/pages.json`) are committed.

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
  routes/page.tsx     phase 1: every old page inside the new layout
  routes/valorant/    phase 2: the rebuilt Valorant pages (layout + one file per kind)
  sections/valorant/  the React pieces those pages are drawn from
  shell/              the shared layout, one file per part
  data/               nav data: sidebar, game nav, search, footer, articles;
                      data/valorant/ holds the agents (and later maps...) data
  legacy/             the page list and the build-time reader for old page bodies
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
- The game's stylesheets load once, in its layout route
  (`sectionStyles()` in `app/legacy/load.server.ts`).
- Anything that reads the address's query string (the agents' `?role=`)
  waits until React has taken over the built HTML (`useHydrated`).

Rebuilt so far: Valorant agents (the roster and all 30 agent pages), maps (the
list and all 22 maps), the sensitivity converter and the ranks page. The
tester checks them against today's site like every other page, and for every
page it now also compares the whole page body element by element (the look
check only sees the first screen). For the rebuilt pages it also clicks and
types through each control on both sites and compares the results.

`scripts/html-to-jsx.mjs` turns an old page body into JSX, as a starting point
for rebuilding a hand-written page.

One deliberate difference: a map page's tray of maps now centres the current
map once the web fonts are in; today's page measured before that and stopped
short of the middle.
