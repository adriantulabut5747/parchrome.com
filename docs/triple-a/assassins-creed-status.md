# Assassin's Creed status

Last active: 2026-12-28. All fifty pages of the five games are built, in one session instead of the five planned. Adrian's verdict is pending. Not published.
Committed so far: the first four games as they stood in 9f38a9f5. Odyssey's pages and every fix after that are not committed.

## Done
- **Black Flag Resynced** (10): Get These Early; Jackdaw Planner, Board Games, 100% Checklist; Legendary Ships, Treasure Maps, Weapons & Outfits, Art & Fleet, Officers & Quests, Mayan Stones
- **Shadows** (10): Get These Early; Builds, Season Planner, Hideout Planner, 100% Checklist; Legendary Gear, Castles & Activities, Kofun & Puzzles, Allies & Romance, Target Boards
- **Mirage** (9): Get These Early; Weapons & Outfits, 100% Checklist; Gear Chests, Enigma Solutions, Mysterious Shards, Books & Artifacts, Stuck in the Story, Valley of Memory
- **Valhalla** (16): Get These Early, Can I...?, Fix My Game, Save Files, Mods, Best Settings, Controls; Legendary Gear, Flyting Answers, Story Choices, What Next, 100% Checklist; The Order, Boss Fights, Stuck Puzzles, Expansions
- **Odyssey** (11): Get These Early; Cult Hunter, Builds, Level and Money, Choices, Ending Finder, 100% Checklist; Weapons & Armor, Monsters, Riddles & Tombs, Stuck Quests
- Tests: `tests/ac.test.mjs` (pages, endings) and `tests/ac-games.test.mjs` (totals, counts, board game rules, builds, regions)

## The parts all five share (`app/sections/ac/`)
- `Finder.tsx`: a list with search, groups and ticks, and the answer beside it (a sheet on phones). `#its-id` opens a page on that row, `?q=` on the first match
- `Trail.tsx`: pick what you want, get the steps in order. Valhalla's Legendary Gear and Odyssey's Weapons & Armor. `?want=` opens one
- Valhalla's Legendary Gear (Dec 29): three big weapons on top, the rest with pictures below. All 17 are told in full by `ac/WeaponView.tsx` from `valhalla/weapons.ts`; armor sets are made by `set()` there. The steps stay in `hunts.ts`. Pictures: `public/aaa/assassins-creed/valhalla/gear/`
- `Reg.tsx`: one region with the level it needs. `Hundred.tsx`: the checklist pages
- `black-flag/games.ts`: rules of the three tavern games and the search for the best move. It runs in a worker
- Ticks are shared inside a game: a cultist ticked in the Cult Hunter is ticked in his armor set too. Never rename an id
- A video whose owner blocks other sites gets `out: true` and opens on YouTube (`aaa/VideoAt.tsx`)
- Banner: `art="<slug>"` is the page's own picture, the one on its Discover card (`p/<slug>.webp`, 960px wide or more), `art={5}` one of the gallery's eight. No two pages of a game share one, a test checks it

## What I picked
- No reading guides, no maps yet: the video of the exact second shows the spot
- Names that give the story away stay hidden until tapped (the Order, the Sages, the traitors in Valhalla)
- Odyssey's Builds follow your level: one first build, then three at 22 and three at 50
- The Orlog helper was dropped: hardly anybody searches for it

## Not proven
Left out of the pages, or said carefully on them.

**Shadows**
- Where Snakebite, Soaring Tatsu, the Master Assassin Hood and the Awaji amulets come from. The Swift Shinobi Hood's place was found by elimination
- How many legendary chests there are in all. The builds were tested by their makers in 2025, before patches 1.1.7 and 1.1.8

**Valhalla**
- Mjolnir's numbers before upgrades: only Game8. Fully upgraded: Game8 and the wiki. Fextralife lists others without saying at what power. The other weapons and all armor sets: fully upgraded numbers only, mostly from the wiki alone. The Vinland prices: only Game8. The Reaper prices: one source. The Reaper video was picked by its title, not watched
- Jotunheim's power. The other region powers rest on one list (gamepressure)
- Bonus of the Thegn's set: only JorRaptor. Treasure maps: PowerPyx counts 20, two others 21
- Settlement level 4 for the Isle of Skye (Hold to Reset, naming Ubisoft); when exactly the Siege of Paris opens (sources differ)
- Fix My Game: PC and console steps are Ubisoft’s own, in its order. The cache folder is only what players say. Can I...?: selling gear, taking skill points back (Kotaku) and Odin (Hold to Reset) rest on one guide each, Soma on the wiki alone
- The Cave of Gold puzzle is left out; Orlog players are given by region only

**Odyssey**
- Melanthos may also need the leader of Messara dead (only IGN says so). Steropes's exact place; Arges at level 50 or 53
- The Big Horn Bow giving its damage to your sword is seen in several videos and in no wiki
- How much the Achilles set heals (2% or 5%): the page says "part of the damage"
- The halfway builds for assassin and hunter are put together from the bonuses of their sets, not taken from one tested video
- Left out: the chests of the Dunce Conundrum and the Swift Winged Bow, the Knife of Dolon, the Helm of Darkness

**Black Flag and Mirage**: what could not be proven was left out while building, but no list of it was kept. Two of Black Flag's restored maps only say "See it in the video".

Nobody here has played these games while building: everything rests on guides and videos, listed at the foot of each page.

## Next
- Adrian's verdict, then his own check of the builds and the answers he knows
- Maps, if he wants them
- All Valhalla pages were redone on Dec 29 and wait for Adrian’s verdict: `valhalla-revamp.md`
