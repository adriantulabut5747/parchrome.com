# Assassin's Creed Black Flag Resynced: status

The Black Flag session of `ac-four-games.md`. All pages redone Dec 30, 2026 in Valhalla's way. Not committed, not published.

## What Adrian decided (Dec 29-30, 2026)

- Pictures from the web, named under Sources: Ubisoft and PC Gamer first, then Vandal (its small corner logo stays in, never cut away). No Game8, nothing from PowerPyx, never a picture of the 2013 game
- Things without a clean picture are small text cards at the end of their list
- On top of Weapons & Outfits: Persian Scimitars, Golden Flintlock Pistols, Templar Armor. Below them: Mayan Outfit, Le Bourgeoys Blades, Order of Gold, Captain Drake's gear
- Legendary Ships is the showpiece: every fight with a big picture, its map, the plan part by part with photos, and the prize
- A Mods page, yes. A Save Files page: "no, no need"
- They have not played it. "All as you recommend" for the rest, so no design previews

## Pages

| Page | State |
|---|---|
| Get These Early | Done. 12 things, each with a map or photo |
| Can I...?, Fix My Game, Best Settings, Controls | Done |
| Mods | Done. 21 mods, 3 packs, all on the makers' own pages |
| Jackdaw Planner | Done. The list of parts was laid out wrong since Valhalla's styles came (same class name), repaired; the 12 plans have maps |
| Board Games | Done. Three steps on top, "Your turn / Their turn", rules under the board. The engine is unchanged |
| 100% Checklist | Done. Picture cards |
| Legendary Ships | Done, the showpiece |
| Treasure Maps | Done. 30, all but one with map, spot and drawing |
| Weapons & Outfits | Done. Seven told in full, 77 in the list |
| Art & Fleet, Officers & Quests, Mayan Stones | Done. Every stone has the picture of its lines |
| Picture cards on Resources, Tools, Archive | On (`DONE` in Hub.tsx) |

## Corrected on the way

- Le Bourgeoys Blades and the Found Coin come at 15 pieces, the Master Assassin Outfit at 30 (it was missing here, and so was the Explorer Outfit)
- Three dig spots of the treasure maps: Petite Caverne 863, 235; Ambergris Key 30, 157; Pinos Isle 304, 455
- Yax Tun Pendant: gunshots don't hurt you. The fifth Templar key comes with the story
- Controls had no PlayStation, Xbox and keyboard switch although its text points to one (`noButtons`), back since Dec 30. Valhalla, Mirage and Odyssey have the same line in their `Controls.tsx`; not touched, tell those sessions

- Banner and Discover card of Legendary Ships showed the paid "Sea Serpent Naval Pack", not a legendary ship; the Checklist's was an 800 px picture nobody could prove to be from Resynced. Both are now from Ubisoft's Resynced fan kit (ubisoft.com, July 1, 2026), which has 4K screenshots, concept art and key art: the first place to look for more
- Checklist: eight tiles stand four or two across (the eighth filled a whole row at 2560)

- Officers & Quests on laptops: the maps stood as two tall strips beside the steps, now whole on top
- `/rate` on Dec 30: about 8.5. In the way: frames never measured (the computer was full), the finished build never looked at, map pictures have Spanish menus

## Not proven

- What the Restored Yellowed Map gives: guides don't agree, the page says so
- Which legendary ship is the easiest: PC Gamer says HMS Prince, PowerPyx says La Dama Negra. The page calls HMS Prince "a good one to start with"
- PowerPyx lists a Master Assassin Outfit as paid only. PC Gamer, Vandal and two more say the butler gives one for 30 pieces, so it is in
- The direction of the blowpipe and the smoke bomb on the controller, and how many autosaves the game keeps (5 or 10)
- Whether the picture fault of the Balanced and Performance upscaler settings is repaired
- Best Settings: what each setting costs comes from one test and guides
- No mod was tried. ACBlackFlagFix 2.8.4 was made for version 1.0.8

## Where things are

- Lists: `finds.ts`; quests and early things: `Lists.tsx`; the seven big ones: `hunts.ts` (steps) and `Gear.tsx`; pictures per row: `pics.json`, files in `public/aaa/ac/black-flag/g/`
- Own styles: `black-flag.css` (`ac-bf-`). Test: `tests/ac-black-flag.test.mjs`
- Storage: `pc-aaa-ac-bf-ship`, `-harbor`, `-hunt`. Never rename a tick id
