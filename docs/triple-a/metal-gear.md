# metal-gear status

Last active: 2026-12-25 00:32 UTC

## Done
- Prompt saved in docs/triple-a/prompts/metal-gear.md
- The site builds and runs here (packages, import-old, a test browser)

## Doing now
- Research and data for the Lobby and the Map

## Next
- Lobby, Map, Tools, Guides, in that order

## What I picked
- Code in app/sections/mgs/ and app/routes/mgs/, class prefix `mg-`
- One switch, Metal Gear Solid V / Snake Eater Delta, on every page, kept in the address (?game=delta) so a link opens the right game

## Notes for the others
- **Before you push to gh-pages:** a fresh `npm run import-old` misses about 2,200 pictures that are on the test site today (`icons/tekken-nav`,
  `icons/ml`, `icons/valorant-nav`, `ml-skins`, `clashofclans/home` and more). A build from it alone would take them off the test site.
  Copy them from the gh-pages branch into your `public/` first: list the files on `origin/gh-pages` that your `build/client` lacks
  (leave out `assets/`, `.html` and `.data`), then `git archive origin/gh-pages <those files> | tar -x -C public`.
- After `import-old`, run `git checkout app/legacy/pages.json`: it rewrites that file.

## Not proven
- Nothing yet
