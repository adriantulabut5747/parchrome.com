# hollow-knight status

## Dec 31, later: Where to Go Next, Endings, Bosses, Songs and Bells

Rebuilt on Adrian's word ("i dont understand any of it until now, it should all be explained well"). Verdict pending, not committed. Newer than anything below about these four pages.

- **Where to Go Next** (`Next.tsx`, words in `story.ts`): the story as a numbered list, one big card for the step you are on (what, why, way, needs, clip), "I have all of it up to here" with Undo, then what makes you stronger, the side doors, and the map of all that is open. The act is worked out from the marks. The cards are the ones of Abilities (`Card` in `PowersPage.tsx`)
- **Endings** (`EndPage.tsx`, `endings.ts`): how endings work, then all of them in the order to do them. A hidden one says when to do it, how many steps and how many players on Steam have it, never its name. "Mark as seen"
- **Bosses** (`Bosses.tsx`, `tricks.ts`, `gear.ts`): your next fight, a wall with difficulty marks, tips for every boss; in a fight the hits to win with your nail, "It got me" counters per attack, tricks. Difficulty: one writer's ranking (Game Voyagers) for the first game, 4,800 votes on Unduel for Silksong; a boss neither ranks has no mark
- **Songs and Bells** (`Songs.tsx`): what the songs are for, 1 to 5, each bell and each pillar can be marked, the reef bells in plain words
- **Hidden things look the same in every Triple A game**: a dark plate with a struck-through eye (`Cover`, `Spoiler`, `Hush` in `app/sections/aaa/Spoiler.tsx`), no blur
- The way from a bench is said in words on every page (`Way` in `Spot.tsx`), no more arrow boxes
- Nothing was tried in the game.

Last active: 2026-12-31 (the map, Charms and Builds). 2026-12-30: The finishing pass (docs/triple-a/games-revamp.md) is built on Adrian's word "just do what you must, stop asking, get the best out of it, go all in". Their verdict is pending. Not committed, not pushed, not published.

| Page | State, Dec 30 |
| --- | --- |
| Fix My Game, Controls, Can I...? | new or rebuilt (`answers.ts`, `HelpPages.tsx`): problems and answers in the open, a picture of the pad for each game |
| Abilities | Dec 31, on their word ("unclear what we are trying to do here"), in the way of Hits to Kill and Grubs: the box on top says what abilities are for and shows the order as numbered pictures that jump to their cards. A bar that stays says how many are done and which is next. Two parts: "1. Get these in order" (9 per game) and "2. Extras" (7 per game). Each card: what it does, why you want it, the way there in numbered steps, what you need with pictures, a clip that plays in the card, "Mark as done". The arrow boxes and "It opens: 13 bosses" are gone from this page. Code in PowersPage.tsx, words and clip seconds in powerData.ts, stills in public/aaa/hollow-knight/powers |
| Steel Soul | rebuilt: the whole road in steps with maps and what comes within reach (`road.ts`, `Runs.tsx`) |
| Wishes | rebuilt: all 56 with what to do, when they show up and what they give; the way to Act 3 in six steps (`wishes.ts`, `WishPage.tsx`) |
| Endings | rebuilt: steps with maps behind a tap, the seven places of Herald and his Silksong counterpart (`endings.ts`, `EndPage.tsx`) |
| What Is It For | rebuilt as open cards: 15 more items, filter by keep, use, sell |
| Reelbugs | rebuilt place by place, a map for each of the 27 places |
| Save Check | lists open, a picture on each line, what each nail upgrade costs, "Only what I miss"; same reader and ticks |
| Mods | Silksong went from 3 mods to 21 with four packs, real makers, versions, dates and downloads (`mods-ss.ts`); Hollow Knight's list as it was |
| Where to Go Next | "Not yet" is now cards with pictures of what is missing, each need said once; the tick no longer covers text |
| Songs and Bells | a cut of the map in the steps |
| Charms and Builds | Dec 31, on their word ("so confusing and hard to understand") and their own idea: a tier list S A B C on top, then partners ("Good when ..."), then the ten whole sets, then "Make your own set" (Hollow Knight only), last every charm and tool explained with how to get it. A tap on any charm opens a card with what it does, why it has that tier, partners, place, map and "Mark as found". The set video plays in place with its length on it. The checkboxes are gone. Tiers, partners and sources in `ranks.ts`, sets in `sets.ts`, page in `Builds.tsx`. `#set-<id>`, `#charm-<n>` and saved sets work as before. Verdict pending |
| Hits to Kill | the bosses use the full width, a tap opens the numbers. Later on Dec 30 Adrian: "i love this page but its unclear what we are trying to do here": now two numbered steps, a live sum on one easy boss (health ÷ damage = hits), names on the nails, charms that change no hit kept apart, "What the numbers tell you" below. Then I to V on the nails, and on PC the picks at the left with the bosses beside them in their own scrolling list ("i cant see the bottom changing hits"); phones stay as they were, ideas for phones go to him first. Verdict pending |
| Challenge Roulette | new tool (`dares.ts`, `Roulette.tsx`): a boss, a set and a rule for one fight, and 16 rules for a whole run |
| Grubs and Fleas | Dec 31, on his word: numbered like the two videos ("GRUB 1/46", "3/30"; checked against the numbers on screen) and in that order, and a clip plays in the card, with its length, only its own part, then the picture is back ("ill go to another website and it would take long time"). Then: keys keep their size when Play turns into Stop, "Mark as done" instead of saved, and the box on top says it is the rewards (names on phones too). The credit moved from the foot to a slim card above the clips, with the channel and a word to subscribe (his idea). Verdict pending. New on Dec 30, under Archive (`/hollow-knight/tools/grubs`, `findData.ts`, `FindsPage.tsx`): all 46 grubs and all 30 fleas as cards with a still, the way there, what you need, how you get it (easy, parkour, fight, boss, hidden, fake, puzzle) and the video from that second; rewards on top. The first look was "annoying and confusing and just bad" to Adrian (two filter rows, a search box, tags and arrow codes), so it was redone the same night: one row of keys that stays on screen, one row per grub, abilities as pictures, three keys that say what they do. Ticks shared with the map. The 46 grubs left Save Check, so a save no longer ticks them; the 30 fleas are still there. Verdict pending |
| Map | In the menu it is the first page of Tools since Dec 31, in every game (it was in Archive). Dec 31, on his word ("the map is what players came for, but it's so small"): the map is the whole page for both games, with no banner and no footer. Pins in a row under the top bar (fades and, on PC, arrows show there is more), every key over the map, the switch between the games beside the search, "Mark as done". The list, "Read it like this" and the sources open in a drawer; Back closes a drawer or an open place. The h1 is the small caption at the foot of the map. A phone opens the map as high as the page. `HkMap` turns it on with GameMap's `page`; styles under `.is-page` in aaa.css. Later on Dec 31 the phone keys were "too big": now 28 to 32px on phones and tablets, one row over the map, and the search is one key that opens over that row. On PC a Legend key opens every kind at once, with Show all and Hide done in it. Finished later on Dec 31, not committed, verdict pending: on PC a Legend panel at the left (All / To find / Done, foldable), pins with pictures that join with a number when they overlap, the info box beside its pin, 122 new Hollow Knight places, "What can I reach now?" (`Reach.tsx`), and a switch **Drawn map / Real rooms** for Hallownest and the White Palace. See "The real rooms" below. The picture on scripterswar.com is Nook’s, for that site only: never copy it |
| Bosses, Save Files, the hubs | kept as they were |

## The real rooms (Map, Dec 31)

- 364 rooms (345 of Hallownest, 19 of the White Palace) drawn from the game’s own files at 64 px a unit, at one scale, door to door. A dotted line leads from a door to the room behind it. The page: `REAL` in `mapData.ts`, `app/sections/aaa/tiles.ts` (tiles), `rooms-hk.json` and `rooms-wp.json` (where rooms, pins and names stand).
- The pictures are in `public/aaa/hollow-knight/rooms/` (11,423 AVIF files, 331 MB) and **not in git** (`.gitignore`). Only this PC has them. The masters are in `C:\Users\adrian\AppData\Local\Temp\hk-rooms\out`: keep that folder.
- **Open, for Adrian:** where the sharp room pictures are hosted. With them the test site is 1,379 MB and GitHub Pages allows 1 GB, so it went up on Dec 31 without the `32-` and `64-` tiles: there Real rooms works but is blurry up close. On this PC it is sharp.
- Left out on purpose: what stands right in front of the camera, the black covers the game lifts when you walk in, the Grimm Troupe and other late-story things, and sky far outside the palace walls (`cuts.py`).
- To make them again (in the working folder, Python `v312`): `batch4.py` (draws, uses `room4.py`; the palace with `GAIN=1.0 LIFTS=1.0`), `layout.py [wp]`, `web.py`, `pack.py hk|wp` (prints w, h and from for `mapData.ts`; the palace has no `from`, its drawn map is only a plan). Checks: `act.mjs`, `all.mjs`, `real.mjs`, `pal.mjs`. All in `scripts/hk-rooms/`.
- Known: four small overlaps in Hallownest (Hive with Kingdom’s Edge, two in Fog Canyon, one in the City of Tears), and a few insides stand far from their door. Silksong has no real rooms and no new places: the game is not on this PC. The short words about people (`WHO` in `newpins.py`) are ours, not checked.

### Picks and why
- Map of Hallownest on Discover (Dec 31, Adrian's wish; `atlas` in `home.json`, Hollow Knight only): Team Cherry's drawing, a digital reward for the Kickstarter backers. Artist: Fangamer's Collector's Edition page says "Art Cards, Map, Comic, and Cover design by Ari Gibson" (read through search results, the page itself refused to open). Nobody asked Team Cherry. Our file is Adrian's own 1315 px copy; the full 4183 x 2955 one is on hollowknight.fandom.com, File:Map_Artwork.jpg, and has to be saved by hand. A new file goes to `public/aaa/home/hk/atlas.webp`, with its size in `home.json`.
- Charms and Builds (Dec 31): the tiers mix a few lists (Choost, Steamah, Rogue Ranker, Fextralife's community) for charms, and a vote of 604 players (Unduel) plus Game Rant for Silksong's tools. They disagree in places: Barbed Bracelet is C by vote, though our sets use it. The five Sea of Sorrow tools are shown as new, without a tier. The reasons are our own words. Several guide sites could not be opened. Nothing was tried in the game; Adrian checks the ranking.
- Eight sets got plainer names (Strong nail, Stuck on a boss ...). The boss guides and the Challenge Roulette show the new names; the ids are the same.
- "Make your own set" was not in Adrian's idea. It stays because players may have a set saved.
- Abilities (Dec 31): all Hollow Knight clips are by Pargoat, the maker of the grub video. Silksong uses Pargoat, ConCon (Drifter’s Cloak, Silk Soar), Gamerpillar (the six silk skills) and Gaming Infection (Sylphsong), all credited on the page; nobody asked them. The Everbloom has no clip: none we found was clean, so its card shows the map. Every clip’s start and end was looked at on Dec 31; they end on the ability’s name card, except Descending Dark, whose video cuts there. Directions come from the map’s own routes and the guides in `POWER_SOURCES`, not played.
- Abilities, open: the map pin of Sylphsong says silk comes back faster "when you sing"; GamesRadar and Nerds Chalk say it refills at benches, which is what the page says. The pin is unchanged.
- Spot.tsx (Dec 31): the map cut-out now has a width and height. Without them a lazy picture far off its frame never loaded.
- Grubs and Fleas: Adrian picked stills from YouTube (1B), knowing they are the makers' footage: Pargoat for the grubs, HarryNinetyFour for the fleas. Both are credited on the page; nobody asked them. Directions are our own words, checked against the guides in `FIND_SOURCES` and the videos, not played.
- The wiki gives the caravan's steps as 12 and 22 fleas, Game8 and Nerds Chalk as 15 and 25: the page follows those two.
- Best Settings and "Get these early": not made, Adrian's plan said no. A boss practice list: no.
- Everything stands open (their rule), so some pages are long on a phone (Wishes about 31,000 px, Charms 16,000 px); search and filters are on top of each.
- No wish, item or place is said to be exact where only the closest bench is known.
- The roulette's rules and how hard a run is are our own ideas and guesses; the page says so. Rules that make no sense with a set are never dealt with it (`not` in `dares.ts`).
- Silksong mods: Thunderstore's public list and each mod's own text, read Dec 30. Mods older than Sea of Sorrow (Dec 11, 2026) say so. Most cards show a picture of the game, not of the mod; the page says that (`STAND_IN`).
- Bug fixed on the way: `act()` in `mapData.ts` hid Pebb's and Mort's goods, Tacks and Broodfeast as Act 3 secrets.

### Checked, Dec 31, Charms and Builds
- Both games on PC (1440) and phone (390), Hollow Knight also at 320, 768, 1024 and 1920: no sideways scroll, no console errors, keys keep their size, links land right. Hits to Kill, which shares `Wall.tsx`, looks as before. Tests pass (hk 26). No finished build was made

### Checked, Dec 30
- Clicked through in a browser: ticks after a reload, a save read and a wrong file turned down, the roulette's spin and keep, the boss sheet. Looked at on PC (1366, 1440, 1920), 820 and phone (390), no sideways scroll
- Tests: hk 22, hk-save 13, aaa-home 4, aaa-saves 11, sitemap 2, series 9, all pass. No finished build was made

### Not proven, Dec 30
- Nothing was tried in the game. The new Save Check was not tried with a real save, only with files made for the test
- The nail's costs come from search results of several guides that agree; the pages were not opened
- Fine Pins: sources say 10 or 12. Silk and Soul: 20 to 25 fleas, and Wailing Mother and Final Audience may not be needed
- What Scrounge pays for each relic (sources disagree, left out). Beast Shard gives 140 in one source only; Shard Bundle 80 in two, 100 in one
- The seven places show the closest bench, not the spot. Three wishes (courier, brother, merchant) have no exact place
- None of the mod packs was tried together
- The small pictures from the fan tracker on GitHub state no licence: Adrian decides before publishing

## The rebuild, Dec 28
- Taken off for now, for both games: Crests, Sea of Sorrow, Path of Pain, Pantheons, Grubs and Fleas, Geo and Rosaries, and all guides. Their texts are in commit 10357c99. Old addresses lead to the closest page (`app/data/moved.json`, `public/_redirects`)
- Every picture is the game's own: 350 small ones and 28 banners, made by `scripts/hk-art.py` and `scripts/hk-banners.py` from a folder of collected files that is not in git. They are Team Cherry's; some come from a fan tracker on GitHub (Szymekk8461/hallownest-tracker-v1) that states no licence
- Charms, Silksong's tools and items: a wall of pictures with a panel (`Wall.tsx`). Charms have a screen to put a set together (`Builds.tsx`)
- Endings are blurred until tapped, and What You Can Lose lives there. The map's pins show the boss, charm, tool or key itself
- Later the same day, on his word ("literally how it shows in game", "a boss guide"):
  - **Map**: the game's own pause-screen map. `scripts/hk-map.py` puts it together from two checkouts by Albert (betorzdev, MIT), which read it out of the game's files, and moves every pin onto it. The art is Team Cherry's. White Palace has no map in the game, so that one stays our own plan. Area names are drawn over the picture (`names` in `mapData.ts`; Bellhart and Silksong's Abyss were moved by hand). The lobby's map tile is cut from it
  - **Bosses**: all 105 with their own guide (`Bosses.tsx`, words in `guides-hk.ts` and `guides-ss.ts`, videos in `videos.ts`): plan, every attack and its answer, when to heal, what to bring, drops, place, one or two videos. `#<pin id>` opens one, and a boss on the map leads there
  - Not certain: Sea of Sorrow's bosses rest on few sources; no video for the Grimmkin; nobody here played the fights, and YouTube's transcripts could not be read
  - **Charms and Builds**: ten sets for each game, laid out like a boss guide (`Builds.tsx`, sets in `sets.ts`): what each part brings, a video that starts at the right second, the bosses it suits, another way. Hollow Knight's set can be changed, on the real notches, with a tray of all 40 charms. `#set-<id>` opens one, and each boss guide links to the sets that fit it. A test holds that a set is only sent to a boss whose own guide names a part of it
  - Not certain: the Seafarer set is our own pick (the page says so); the Silksong video parts follow the makers' own chapter names, their pictures were not looked at; no set was tried in the game
- Dec 29, two new tools for both games, his verdict pending:
  - **Hits to Kill** (`/hollow-knight/tools/hits`): pick your nail or needle, crest and charms or tools; every one of the 105 bosses shows how many hits it takes. A boss opens with the seconds, what would make it fewer, nail arts and spells, and the Godhome or Act 3 version. Each boss guide links to it
  - **Where to Go Next** (`/hollow-knight/tools/next`): tick what you have; it names the next three things to get and shows only the places you can reach on the map. Hollow Knight ranks by how many places ask for a thing, Silksong follows the story, because there a count would send a new player to something far away
  - Not certain: the numbers are Albert's (his two calculators), none were tried in the game. In Silksong early areas can show as open when only some of their entrances are blocked
- The parts below are from the first version, Dec 25


## Done
- Brief saved, repo docs read, old site imported
- Save reader for both games (app/sections/hk/saveReader.ts) with its test (tests/hk-save.test.mjs)
- Lobby, first version: /hollow-knight/ with a Hollow Knight / Silksong switch (?game=silksong). Facts, dates, scores, PC specs, stores
- Tools: the hub, Sea of Sorrow, Last Judge, Crests, Mods (three mods so far)
- Maps: Hallownest and the White Palace, Pharloom and Sea of Sorrow (438 Silksong places), with how to get there, what you need and what you get
- Save check for both games: 177 lines for Hollow Knight (all of the 112%, grubs, pale ore) and 315 for Silksong (all of the 100% and 107%, fleas, bosses, lockets, keys, 60 reelbugs). Every line opens on the map
- 18 tools: Sea of Sorrow, Last Judge, bosses, charms and builds, crests, abilities, songs and bells, wishes, reelbugs, Path of Pain, pantheons, endings, Steel Soul and speedruns, what is it for, save check, mods with four packs, fix my game, save files
- 18 guides and their hub. All of them are one route file (app/routes/hk/guide.tsx) with the texts in app/sections/hk/guide-texts.tsx
- Lobby with the shared banner, tips, where players stop, challenge picker. Banners and guide pictures are pieces of our own maps
- Picture slots: docs/triple-a/hollow-knight-shots.md
- Songs and Bells (Dec 28): app/sections/hk/Songs.tsx, words in more.ts, the four solved pillars in pillars.ts. The test checks that every line of a piece goes on in the one below

## Next
- Test site: last pushed 02:47 UTC, with everything here in it

## What I picked
- Code in app/sections/hk/ and app/routes/hk/, class prefix `hk-`
- Our own save reader. ReznorMichael's checker is GPL-3.0, so nothing is copied from it; it only serves to check facts
- Banners cut from our own maps, because Team Cherry's pictures can't be opened from here. The gallery waits for them
- The two games share one switch (GameTabs), kept on the device and in the address (?game=silksong)
- The Path of Pain page has no video: I can't open YouTube to read the channel name or find the second
- The menu icon is our own drawing of a nail, not Team Cherry's art
- A detail goes on a page only when two guides agree. The rest waits in docs/triple-a/research/hollow-knight.md
- Room facts come from open randomizer data, the hints are our own words
- The save flags of Silksong come from the MIT list Silksong Completionist, by Br3zzly and Sai Kishore Komanduri

## Notes for the others
- My lines in added.json stand at the very top of the list, so our merges don't meet there
- I fixed one line in the shared aaa.css: the names in the game switch stood too close together in a page banner (.pb-kicker .aa-games). It helps every page with two games
- This session can't open game sites or Steam's pictures, only web search and GitHub. The card asking for five hosts was not answered

## Not proven
- The save reader has only read saves made by its own test, no real save yet. Silksong's packing and key are the same as in the MIT tracker
- Crest of the Architect: whether you must buy other things from her first
- The lowest note on the left of the last Cogwork Core pillar: it stands behind a fence in every picture
- Dreadclaw's exact spot; the rewards of Plasmidia
- The exact rooms of the Seafarer Crest and the Saltpillo. Their pins stand at the way into the fort and say so

## /rate, Dec 25 (built site, phone and PC, 13 widths from 360 to 2560)
Scores are not rounded up. What keeps a page under 10 is always the same: the maker's sites are blocked from here, so there is no official art and no video yet.
- Lobby 8.5, Map 9.5, Tools page 9, Guides page 8.5
- Bosses 9, Charms and Builds 9 (Dec 28: rebuilt, 12 widths, all 20 sets), Crests 9, Abilities 9, Wishes 9, Reelbugs 9, Endings 9, Steel Soul 9, What Is It For 9, Save Check 9 (not tried on a real save), Mods 9, Fix My Game 9
- Sea of Sorrow 8.5, Last Judge 8.5, Songs and Bells 9 (Dec 28: all four pillars drawn from pictures of the solved room, a video for each song), Path of Pain 8 (needs a video), Pantheons 9, Save Files 9 (30 saves other players made since Dec 28, not played by us)
- The 18 guides 8.5 to 9
Fixed in the last round: spoiler switch on the Silksong map, late cards fully closed, words on the banners no longer lie over map names, menu names that were cut, clearer rows, console stores and age rating.
