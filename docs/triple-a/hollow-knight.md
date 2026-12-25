# hollow-knight status

Last active: 2026-12-25 01:33 UTC

## Done
- Brief saved, repo docs read, old site imported
- Save reader for both games (app/sections/hk/save.ts) with its test (tests/hk-save.test.mjs)
- Lobby, first version: /hollow-knight/ with a Hollow Knight / Silksong switch (?game=silksong). Facts, dates, scores, PC specs, stores
- Tools: the hub, Sea of Sorrow, Last Judge, Crests, Mods (three mods so far)
- Maps: Hallownest and the White Palace, Pharloom and Sea of Sorrow (438 Silksong places), with how to get there, what you need and what you get
- Save check for both games: 177 lines for Hollow Knight (all of the 112%, grubs, pale ore) and 315 for Silksong (all of the 100% and 107%, fleas, bosses, lockets, keys, 60 reelbugs). Every line opens on the map
- 18 tools: Sea of Sorrow, Last Judge, bosses, charms and builds, crests, abilities, songs and bells, wishes, reelbugs, Path of Pain, pantheons, endings, Steel Soul and speedruns, what is it for, save check, mods with four packs, fix my game, save files
- 18 guides and their hub. All of them are one route file (app/routes/hk/guide.tsx) with the texts in app/sections/hk/guide-texts.tsx
- Lobby with the shared banner, tips, where players stop, challenge picker. Banners and guide pictures are pieces of our own maps
- Picture slots: docs/triple-a/hollow-knight-shots.md

## Doing now
- Looking at every page on phone and PC, /rate, tests

## Next
- Test site (after 01:43 UTC, the last one went up at 00:43)

## What I picked
- Code in app/sections/hk/ and app/routes/hk/, class prefix `hk-`
- Our own save reader. ReznorMichael's checker is GPL-3.0, so nothing is copied from it; it only serves to check facts
- Banners cut from our own maps, because Team Cherry's pictures can't be opened from here. The gallery waits for them
- The two games share one switch (GameTabs), kept on the device and in the address (?game=silksong)
- The Path of Pain page has no video: I can't open YouTube to read the channel name or find the second
- The menu icon is our own drawing of a nail, not Team Cherry's art
- A detail goes on a page only when two guides agree. The rest waits in docs/triple-a/research/hollow-knight.md
- Our own drawn map of rooms, because Team Cherry's official map can't be opened from here. Room facts come from open randomizer data, the hints are our own words
- The save flags of Silksong come from the MIT list Silksong Completionist, by Br3zzly and Sai Kishore Komanduri

## Notes for the others
- My lines in added.json stand at the very top of the list, so our merges don't meet there
- I fixed one line in the shared aaa.css: the names in the game switch stood too close together in a page banner (.pb-kicker .aa-games). It helps every page with two games
- This session can't open game sites or Steam's pictures, only web search and GitHub. The card asking for five hosts was not answered

## Not proven
- The save reader has only read saves made by its own test, no real save yet. Silksong's packing and key are the same as in the MIT tracker
- Crest of the Architect: whether you must buy other things from her first
- The turns of the Cogwork Core pillars
- Dreadclaw's exact spot; the rewards of Plasmidia
- The exact rooms of the Seafarer Crest and the Saltpillo. Their pins stand at the way into the fort and say so
