# Assassin's Creed Shadows: status

The Shadows session of `ac-four-games.md`. All pages redone Dec 29-30, 2026 in Valhalla's way. Not committed, not published.

## What Adrian decided (Dec 29-30, 2026)

- "All as you recommend", then "stop asking, get the best out of it, go all in"
- Pictures from the wiki and maps from guide sites, named under Sources. No Game8 pictures
- All six new Resources pages. Save Files short, the converter tool only linked
- No separate page for Domains, no gear of Claws of Awaji for now
- No build is dropped. Nothing says "tested" any more
- Code names, places and clues are open. Real names, faces and how it ends are covered

## Pages

| Page | State |
|---|---|
| Get These Early | Done. 11 things, each with a map or photo |
| Can I...?, Fix My Game, Save Files, Mods, Best Settings, Controls | New. 9 saves, 13 mods, 3 packs |
| Builds | Done. Every piece with its picture and place, five of six with a video |
| Season Planner | Done. All 14 things with pictures |
| Hideout Planner | Done. Real prices, room pictures, a list of the levels that came later |
| 100% Checklist | Done. Picture tiles |
| Legendary Gear | Done. 12 told in full, 128 in the list, the seven gold weapons |
| Castles & Activities, Kofun & Puzzles, Target Boards | Done. Every row with map or photo |
| Allies & Romance | Done. Rufino added, the seventh ally |
| Picture cards on Resources, Tools, Archive | On (`DONE` in Hub.tsx) |

## Corrected on the way

- Four legendary pieces were missing: Snakebite, Soaring Tatsu, Master Assassin Hood, Fujin's Tempest (the amulet). 128 now, the number in `tests/ac-games.test.mjs` follows
- Rewards of several target boards. Corrupt Daikan gives Dragonfly's Cunning
- Behind the hideout's waterfall is only a shrine. The highest point is the viewpoint on Mount Hakkyo
- Kunai headshots wears Tatsu's Triumph: update 1.1.8 made Oni's Fury weaker for it
- Armor breaker, Long katana and kanabo: on a boss, moves that break armor do half since 1.1.11
- Omi Trail warns that the Pond Yamabushi attacks while you meditate

## Not proven

- Prices of hideout levels above III: nobody lists them, so they stand without a price and outside the sums
- Death Whisperer and Whisper of Muramasa: 200% on our page, the wiki has another number
- The kata at two spots: Gamepressure's words and its own map disagree, we used the map
- The makers of the six builds made them in 2025. Nobody here played them after the updates. No Yasuke build for Domains: none could be proven without paid items
- Loyal Traveler: one save maker warns that its chest can break that save
- Video moments come from the makers' own chapters. 24 of them were looked at and all were right, the first seconds can still show the piece before
- No mod and no save was tried. Their numbers of downloads are of Dec 30, 2026
- Iga's Flame has no map, only a photo of the viewpoint beside it

## For other sessions

- `useTicks` outside `AcPage` saves under a key without a game's name. Call it in a part inside the page (see `GoldList` in `GearPage.tsx`)
- Windows takes `H-x.webp` and `h-x.webp` for one file. Use another first word
- The shared `Rows` shows narrow slices in tall rows under 1150px. Shadows stacks the two pictures in `shadows.css`; the other games could use the same
- `WeaponView` always prints "Fully upgraded", so Shadows has its own `Piece.tsx`

## Where things are

- Lists: `finds.ts` (gear, castles, kofun, events), `Lists.tsx` (the rest), `trail.ts` (the 12 in full and the gold ones), `sets.ts`, `rooms.ts`; pictures per row: `pics.json`, files in `public/aaa/ac/shadows/g/`: `i-` gear, `p-` place, `m-` map, `big-` and `h-` people
- Own styles: `shadows.css` (`ac-sh-`). Test: `tests/ac-shadows.test.mjs`
- Storage: `pc-aaa-ac-sh-build`, `-season`, `-hero`, `-hideout`, `-hunt`. Never rename a tick id
