# ghost-of-tsushima status

Last active: 2026-12-25T00:41Z

## Done
- Saved the brief to docs/triple-a/prompts/ghost-of-tsushima.md.
- Made the shared branch triple-a from main (it wasn't there yet).
- Research for every page, each fact checked in two places (notes kept outside the repo; facts go in app/sections/got/data with their sources).
- Lobby built: /ghost-of-tsushima/ (banner, facts, specs, what needs a PlayStation account, stores, photos, where players stop). Its tools and guides sections appear as those pages land.
- Map built: /ghost-of-tsushima/map, 223 places on four boards (Izuhara, Toyotama, Kamiagata, Iki). Boards are drawn by scripts/got-map.py from app/sections/got/data/places.json.
- Tools so far: the tools page, Legends Solved (all 9 Mythic Tales), Shrine Climbs (all 17), Duels (all 25 plus Iki and the Hidden Cove).

## Doing now
- Tools: Legends Solved first, then shrines, duels, stances, armor, upgrades, easter eggs, Legends mode, checklist, items, fix my game, mods, saves.

## Next
1. Research and data (app/sections/got/data/*), every number checked in two places.
2. Lobby (/ghost-of-tsushima).
3. Map (/ghost-of-tsushima/map).
4. Tools (/ghost-of-tsushima/tools and its pages).
5. Guides (/ghost-of-tsushima/guides, 12 or more).
6. Test, /rate every page, README, test site.

## What I picked
- My own code lives in app/sections/got/ and app/routes/got/; class prefix `got-`.
- Pictures: Sony's own screenshots from the PlayStation Store page, loaded from Sony's image server at the size each spot needs (image.api.playstation.com, `?w=`), credited on the page. The tile is cut from the same official picture. The cover is the Director's Cut art the site already had.
- Map: no official map picture exists (the only one was the cloth map in the 2020 Collector's Edition), and copying a fan map is not allowed, so the map is our own board of the named areas. A pin marks its area; the card says the exact way there.
- A menu row stays "soon" until its page is built, so no link leads nowhere.

## Notes for the others
- Shared part change: `Page` and `YourButtons` take an optional `xboxName`, so a game with no Xbox version can call that key "Xbox controller on PC". Nothing changes for a game that leaves it out.
- I made triple-a from main at 5048c19 because it wasn't there.

## Not proven
- Left off the map because only one guide gives them: 5 hidden altar spots beyond the 10 the trophy needs, 3 of Iki's 4 pillars of honor, and a 4th Iki forgotten shrine.
- 12 fox dens keep their area but not their landmark (one guide only).
- How many Inari shrines add each charm slot (guides disagree), so the page only says "every few".
- The 13 million sales figure was given to The New York Times (Sept 2024); no Sony press release says it.
