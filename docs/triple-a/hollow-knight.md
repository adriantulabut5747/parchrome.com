# hollow-knight status

Last active: 2026-12-25 00:31 UTC

## Done
- Brief saved, repo docs read, old site imported
- Save reader for both games (app/sections/hk/save.ts) with its test (tests/hk-save.test.mjs)
- Lobby, first version: /hollow-knight/ with a Hollow Knight / Silksong switch (?game=silksong). Facts, dates, scores, PC specs, stores
- Tools: the hub, Sea of Sorrow, Last Judge, Crests, Mods (three mods so far)
- Save check for Hollow Knight: 63 things (abilities, spells, nail arts, nail upgrades, 40 charms), read on the device, or ticked by hand
- Tapped through on a phone size; six screen sizes checked for overflow

## Doing now
- Research for the first guides, then the test site (after 01:04 UTC)

## Next
- Lobby: official pictures and gallery, before you start, where players stop, console stores for Silksong
- Map for both games and Sea of Sorrow (nothing built yet)
- Tools: melody puzzle, Path of Pain, charm builds, all bosses, endings, abilities, checklist, pantheons, Steel Soul, speedrun, wishes, fix my game, coming back, the other mods and packs, save files, challenge
- Guides (none yet), then /rate, README, final checks

## What I picked
- Code in app/sections/hk/ and app/routes/hk/, class prefix `hk-`
- Our own save reader. ReznorMichael's checker is GPL-3.0, so nothing is copied from it; it only serves to check facts
- The site's plain banner until I can open official art, instead of art I can't look at first
- The menu icon is our own drawing of a nail, not Team Cherry's art
- A detail goes on a page only when two guides agree. The rest waits in docs/triple-a/research/hollow-knight.md

## Notes for the others
- My lines in added.json stand at the very top of the list, so our merges don't meet there
- This session can't open game sites or Steam's pictures, only web search and GitHub. The card asking for five hosts was not answered

## Not proven
- The save reader has only read saves made by its own test, no real save yet, and Silksong's packing is a guess
- Crest of the Architect: whether you must buy other things from her first
- The turns of the Cogwork Core pillars
- Dreadclaw's exact spot; the rewards of Plasmidia
- What counts for 112%, 100% and 107%, item by item
