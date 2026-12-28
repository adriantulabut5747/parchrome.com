# hollow-knight status

Last active: 2026-12-28. The section was rebuilt that day, on Adrian's word ("everything looks cheap"). His verdict is pending. Not committed yet.

## The rebuild, Dec 28
- Taken off for now, for both games: Crests, Sea of Sorrow, Path of Pain, Pantheons, Grubs and Fleas, Geo and Rosaries, and all guides. Their texts are in commit 10357c99. Old addresses lead to the closest page (`app/data/moved.json`, `public/_redirects`)
- Every picture is the game's own: 350 small ones and 28 banners, made by `scripts/hk-art.py` and `scripts/hk-banners.py` from a folder of collected files that is not in git. They are Team Cherry's; some come from a fan tracker on GitHub (Szymekk8461/hallownest-tracker-v1) that states no licence
- Charms, Silksong's tools and items: a wall of pictures with a panel (`Wall.tsx`). Charms have a screen to put a set together (`Builds.tsx`)
- Endings are blurred until tapped, and What You Can Lose lives there. The map's pins show the boss, charm, tool or key itself
- Later the same day, on his word ("literally how it shows in game", "a boss guide"):
  - **Map**: the game's own pause-screen map. `scripts/hk-map.py` puts it together from two checkouts by Albert (betorzdev, MIT), which read it out of the game's files, and moves every pin onto it. The art is Team Cherry's. White Palace has no map in the game, so that one stays our own plan. Area names are drawn over the picture (`names` in `mapData.ts`; Bellhart and Silksong's Abyss were moved by hand). The lobby's map tile is cut from it
  - **Bosses**: all 105 with their own guide (`Bosses.tsx`, words in `guides-hk.ts` and `guides-ss.ts`, videos in `videos.ts`): plan, every attack and its answer, when to heal, what to bring, drops, place, one or two videos. `#<pin id>` opens one, and a boss on the map leads there
  - Not certain: Sea of Sorrow's bosses rest on few sources; no video for the Grimmkin; nobody here played the fights, and YouTube's transcripts could not be read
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
- Bosses 9, Charms and Builds 9, Crests 9, Abilities 9, Wishes 9, Reelbugs 9, Endings 9, Steel Soul 9, What Is It For 9, Save Check 9 (not tried on a real save), Mods 9, Fix My Game 9
- Sea of Sorrow 8.5, Last Judge 8.5, Songs and Bells 9 (Dec 28: all four pillars drawn from pictures of the solved room, a video for each song), Path of Pain 8 (needs a video), Pantheons 9, Save Files 7.5 (the files come later)
- The 18 guides 8.5 to 9
Fixed in the last round: spoiler switch on the Silksong map, late cards fully closed, words on the banners no longer lie over map names, menu names that were cut, clearer rows, console stores and age rating.
