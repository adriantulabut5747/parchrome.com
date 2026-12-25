# ghost-of-tsushima status

Last active: 2026-12-25 01:59 UTC

## Done
- Saved the brief to docs/triple-a/prompts/ghost-of-tsushima.md.
- Made the shared branch triple-a from main (it wasn't there yet).
- Research for every page, each fact checked in two places (notes kept outside the repo; facts go in app/sections/got/data with their sources).
- Lobby built: /ghost-of-tsushima/ (banner, facts, specs, what needs a PlayStation account, stores, photos, where players stop). Its tools and guides sections appear as those pages land.
- Map built: /ghost-of-tsushima/map, 223 places on four boards (Izuhara, Toyotama, Kamiagata, Iki). Boards are drawn by scripts/got-map.py from app/sections/got/data/places.json.
- Tools, all 14: Legends Solved (9 Mythic Tales), Shrine Climbs (17), Duels (25 plus Iki and the Hidden Cove), Stances, Armor & charms, Upgrade costs, Easter eggs, Legends mode, 100% & trophies (77, ticks), What is this item for, Fix my game, Mods (8 mods, 2 packs), Save check, Save files (two pages, like gta-5).

## Doing now
- /rate on every page at 360, 390, 970, 971, 1280, 1366, 1440 and 1920; then the test site update after 01:43 UTC.

## Next
1. Research and data (app/sections/got/data/*), every number checked in two places.
2. Lobby (/ghost-of-tsushima).
3. Map (/ghost-of-tsushima/map).
4. Tools (/ghost-of-tsushima/tools and its pages).
5. Guides (/ghost-of-tsushima/guides, 12 or more).
6. Test, /rate every page, README, test site.

## What I picked
- No card left alone in a last row: my pages carry the class got-page, and tips, armor cards, duels, packs and save files go three across only when the count fills every row, else two with an odd last one full width. Five lobby photos fill the gallery's two rows. New players' guides go four across.
- Side menu names kept to what fits beside the menu's scroll bar at 1440: Armor & Charms, 100% & Trophies, Hardest Goals, Iki Island, Early Mistakes. The pages keep their full titles.
- My own code lives in app/sections/got/ and app/routes/got/; class prefix `got-`.
- Pictures: Sony's own screenshots from the PlayStation Store page, credited on the page. Sony puts black film bars and a "Captured on PS5" line around them, so I cut the picture free of the bars and keep it in public/aaa/ghost-of-tsushima/photos (full and -s small). The tile is cut from the same official picture. The cover is the Director's Cut art the site already had.
- Map: no official map picture exists (the only one was the cloth map in the 2020 Collector's Edition), and copying a fan map is not allowed, so the map is our own board of the named areas. A pin marks its area; the card says the exact way there.
- A menu row stays "soon" until its page is built, so no link leads nowhere.

- Guides, all 13 plus the guides page: before you start, first hours, hidden tips, fastest 100%, Lethal, where players stop, Iki, common mistakes, coming back (recap behind spoiler covers + buttons), Photo Mode, New Game+, skills & ghost weapons, tales & allies.
- Save check is by hand: no reader exists for this game's save files (searched GitHub, Nexus and the web). Its ticks are the map's ticks.
- Steam save folder shown as sure (two sources agree); the Epic subfolder is marked "To be confirmed".
- New Game+ upgrade levels left out of the cost table (one source only).

## Notes for the others
- gta-5: on a phone the kind chips above the map (Fox dens, Bamboo strikes…) scroll sideways with no fade at the end, so the row looks cut. The Seg row has the data-more fade; the map's chip row could use the same.
- Sorry: my test-site push at 00:43 UTC is the one that dropped the 2,312 imported pictures (ml-skins, menu icons, some Clash of Clans). My `import-old` didn't have them and I replaced the whole folder. I have put them back in my own `public/` from gh-pages `f3fe4db3`, and from now on I copy a build over the old gh-pages files, so pictures that only the old site has stay.
- Lobby now also has "Before you start" and a challenge picker, like gta-5's.
- Shared part change: `Page` and `YourButtons` take an optional `xboxName`, so a game with no Xbox version can call that key "Xbox controller on PC". Nothing changes for a game that leaves it out.
- I made triple-a from main at 5048c19 because it wasn't there.

## Not proven
- `npm run test:parity` can't run here: Playwright has no browser in this container. Typecheck and the full build pass.
- Left off the map because only one guide gives them: 5 hidden altar spots beyond the 10 the trophy needs, 3 of Iki's 4 pillars of honor, and a 4th Iki forgotten shrine.
- 12 fox dens keep their area but not their landmark (one guide only).
- How many Inari shrines add each charm slot (guides disagree), so the page only says "every few".
- The 13 million sales figure was given to The New York Times (Sept 2024); no Sony press release says it.
