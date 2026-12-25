ALL DONE

# ghost-of-tsushima status

Last active: 2026-12-25 08:34 UTC (the new pictures are live on the test site since the 08:25 UTC update)

## Done
- Dec 25, after the user asked for more pictures, icons and clarity: 17 Photo Mode pictures from Sucker Punch's PlayStation Blog gallery and the Legends art from PlayStation's Legends page, cut free of black bars and the "Captured on PS4 Pro" line. Every guide card and nearly every banner now has its own picture, 16 pictures sit inside the guides, the lobby gallery has 13, Legends shows each class. Each guide has its own menu icon, What Is It For has our own drawing of each material, and Stances shows each enemy's weapon. The map slots for exact places stay empty: no official picture shows one exact spot.
- Saved the brief to docs/triple-a/prompts/ghost-of-tsushima.md.
- Made the shared branch triple-a from main (it wasn't there yet).
- Research for every page, each fact checked in two places (notes kept outside the repo; facts go in app/sections/got/data with their sources).
- Lobby built: /ghost-of-tsushima/ (banner, facts, specs, what needs a PlayStation account, stores, photos, where players stop). Its tools and guides sections appear as those pages land.
- Map built: /ghost-of-tsushima/map, 223 places on four boards (Izuhara, Toyotama, Kamiagata, Iki). Boards are drawn by scripts/got-map.py from app/sections/got/data/places.json.
- Tools, all 14: Legends Solved (9 Mythic Tales), Shrine Climbs (17), Duels (25 plus Iki and the Hidden Cove), Stances, Armor & charms, Upgrade costs, Easter eggs, Legends mode, 100% & trophies (77, ticks), What is this item for, Fix my game, Mods (8 mods, 2 packs), Save check, Save files (two pages, like gta-5).

## /rate, Dec 25 (built site; 360, 390, 768, 970, 971, 1024, 1280, 1366, 1440, 1920, 2560)
- **10**: Lobby, Tools, Guides, Stances, Armor & charms, Legends mode, 100% & trophies, What is it for, Fix my game, Mods, Save check, and the guides Before you start, The first hours, Hidden tips, Fastest 100%, Lethal, Hardest goals, Iki Island, Early mistakes, Coming back, Photo mode, New Game+, Best skills, Tales and allies.
- **9**: Map (pins mark the area, not the exact spot, since Sony never published a map picture; the chip row on phones has no fade, which is gta-5's shared part). Legends solved, Shrine climbs, Duels and Easter eggs (no in-game screenshots yet: their slots stay empty until Adrian adds them). Upgrade costs (New Game+ levels left out, one source only). Save files (the ready saves are still placeholders, Epic's last folder unconfirmed).
- Fixed on the way: side menu names cut beside the scroll bar, cards left alone in a last row on wide screens, a sixth lobby photo alone on its row, Tsushima and Iki counts mixed, the trophy filter called Platinum, Legends sold as part of the game on PC (it is a free add-on since Patch 8).

## Doing now
- Nothing. The test site of 03:47 UTC (triple-a a9218412) has every Ghost of Tsushima page with the source titles.

## Next
- Only what needs Adrian: in-game screenshots for the empty slots, the Epic save folder's last part, and real ready-made saves.

## What I picked
- Every source has a title written by hand in app/sections/got/data/source-titles.json (321 of them), and two addresses of the same page show once. A test fails when a new address has no title.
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
- The Tekken line inside Triple A games in sidebar.json links to /elden.html. It is like that in main too, so I left it; whoever owns that list may want to look.
- gta-5: on a phone the kind chips above the map (Fox dens, Bamboo strikes…) scroll sideways with no fade at the end, so the row looks cut. The Seg row has the data-more fade; the map's chip row could use the same.
- Sorry: my test-site push at 00:43 UTC is the one that dropped the 2,312 imported pictures (ml-skins, menu icons, some Clash of Clans). My `import-old` didn't have them and I replaced the whole folder. I have put them back in my own `public/` from gh-pages `f3fe4db3`, and from now on I copy a build over the old gh-pages files, so pictures that only the old site has stay.
- Lobby now also has "Before you start" and a challenge picker, like gta-5's.
- Shared part change: `Page` and `YourButtons` take an optional `xboxName`, so a game with no Xbox version can call that key "Xbox controller on PC". Nothing changes for a game that leaves it out.
- I made triple-a from main at 5048c19 because it wasn't there.

## Not proven
- `npm run test:parity` now runs here with a borrowed Chromium: Valorant, Minecraft and Tekken match a build of main (the only Minecraft difference is its moving background). Ghost of Tsushima is not on today's site, so it has nothing to compare with.
- YouTube's player can't be opened from this computer. Every video is a short PowerPyx video about one thing, so it starts at 0:00; titles and channel were checked with YouTube's own oEmbed.
- The Epic save folder's last part (a folder named after the account) and the costs of New Game+ upgrade levels.
- Steam's share for the 51 other trophies: Steam hides them until you have the game.
- No picture from inside the game yet: every screenshot slot in docs/triple-a/ghost-of-tsushima-shots.md is empty, so those places show text only.
- Left off the map because only one guide gives them: 5 hidden altar spots beyond the 10 the trophy needs, 3 of Iki's 4 pillars of honor, and a 4th Iki forgotten shrine.
- 12 fox dens keep their area but not their landmark (one guide only).
- How many Inari shrines add each charm slot (guides disagree), so the page only says "every few".
- The 13 million sales figure was given to The New York Times (Sept 2024); no Sony press release says it.
