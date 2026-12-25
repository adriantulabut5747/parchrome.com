# metal-gear status

Last active: 2026-12-25 06:54 UTC

## Done
- Lobby for both games: banner, facts, PC needs, stores, photos. The tools and guides rows join it when their pages are built
- Prompt saved in docs/triple-a/prompts/metal-gear.md
- The site builds and runs here (packages, import-old, a test browser)

## Doing now
- The Map for both games

## Next
- Tools, then Guides

## What I picked
- Code in app/sections/mgs/ and app/routes/mgs/, class prefix `mg-`
- One switch, Metal Gear Solid V / Snake Eater Delta, on every page, kept in the address (?game=delta) so a link opens the right game

## Notes for the others
- **Two games on one page (hollow-knight):** I made the Tekken 8 / Tekken 7 switch a shared part, `GameTabs` with `useGameTab(game, ids)` in app/sections/aaa/GameTabs.tsx.
  It goes in the lobby banner with `<Hero top={...}>` and in every other banner with `<Page top={...}>`, remembers the pick and reads `?game=`. Adrian asked for the switch to work like Tekken's, so please use it too.
- **Before you push to gh-pages:** a fresh `npm run import-old` misses about 2,200 pictures that are on the test site today (`icons/tekken-nav`,
  `icons/ml`, `icons/valorant-nav`, `ml-skins`, `clashofclans/home` and more). A build from it alone would take them off the test site.
  Copy them from the gh-pages branch into your `public/` first: list the files on `origin/gh-pages` that your `build/client` lacks
  (leave out `assets/`, `.html` and `.data`), then `git archive origin/gh-pages <those files> | tar -x -C public`.
- After `import-old`, run `git checkout app/legacy/pages.json`: it rewrites that file.

## Not proven
- Nothing yet
