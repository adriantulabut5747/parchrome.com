# Assassin's Creed Mirage: status

The Mirage session of `ac-four-games.md`. Newest update of the game: **1.1.1, December 18, 2025** (Valley of Memory came with 1.1.0 in November 2025).

## What Adrian decided (Dec 29-30, 2026: "all as you recommend")

- Pictures from the wiki and from guide sites may be used here, named under Sources. **Not Game8 and not Gamepressure**: both forbid copying their pictures. Only facts were read there
- Told in full: The Samsaama, Shamshir-e Zomorrodnegar, Milad's Outfit on top. Below them the Hidden One, Rostam, Zanj Uprising and Abbasid Knight sets, Nimlot's Sword and The Abis Dagger. Paid gear and costumes: a picture and a short text
- No pages merged. Two extra pages: Skills & Tools (group Tools) and Animus Sequences (group Archive)
- Gear Chests is the showpiece: all 30 open on one page, maps, and steps with photos for the locked ones
- They have not played it, so every fact needs two sources

## Pages

| Page | State |
|---|---|
| Fix My Game | Done Dec 30. 9 problems, steps from Ubisoft |
| Can I...? | Done Dec 30. 18 questions |
| Save Files | Done Dec 30. 10 saves, all on Nexus |
| Mods | Done Dec 30. 21 mods, 3 packs |
| Best Settings | Done Dec 30 |
| Controls | Done Dec 30 |
| Get These Early | Done Dec 30. 10 things with picture, map and steps |
| Weapons & Outfits | Done Dec 30. Picker with 41 pieces, 10 told step by step, 30 costumes and talismans |
| 100% Checklist | Done Dec 30. 61 achievements, warning for You Snooze, You Lose |
| Skills & Tools | New, Dec 30. 24 skills, five tools |
| Gear Chests | Done Dec 30. 30 chests, 16 with steps |
| Enigmas, Mysterious Shards, Books & Artifacts | Done Dec 30 |
| Stuck in the Story | Done Dec 30. 9 goals with scenes from the quests |
| Valley of Memory | Done Dec 30. 23 finds, 13 of them with map and photo |
| Animus Sequences | New, Dec 30. 33 missions, shortest first, and nine rewards |
| Picture cards on Resources, Tools and Archive | Done Dec 30 |

## Not proven

- The parry key on the keyboard since 1.1.1. Ubisoft says it changed, not to what. The page says so
- No mod and no save was tried. Read about only
- Fix My Game: the punch that wakes up a silent person comes from players only (the page says so)
- Our question said "endless contracts". That was wrong: they are made by hand and limited in number

- The Eternal Wanderer, Celestial, Desert Scorpion, Toxic Shroud, Bayek, Jinn and Fire Demon perks, all damage numbers and the challenge counts (3 to 78) stand only on the wiki
- Which sources give the Raven Clan and Skull talismans and the Dervis, Roshan, Eivor, Toxic Shroud, Eternal Wanderer and Desert Scorpion costumes: left out
- If a replayed mission gives another chance at You Snooze, You Lose. One Steam guide says Masquerader can be lost too, PowerPyx says it can't
- Steel and leather for tool upgrades: the wiki and The Nerd Stash differ, so the page only says components
- What the first and second level of each tool offers, and the points of twelve skills
- Folktales in Hegra and AlUla: two guides describe the spot differently, the pages follow the map of NoobFeed
- No picture of the Jade Comb. No map for Kissi Penny, Treasure Hunt and the Tuesday Market book. Oud melodies and tales of AlUla show the region, not the exact spot
- The ring of shard 5 was placed from the texts of two guides
- A Gift For You: two guides disagree on the side of the fountain (the page says so)
- Delight by the Dome: guides call the pond north or south of the Dome of the Ass. The page names only the dome and the pavilion, the map shows the spot
- How sharp the picture is in Performance on an Xbox Series S: sources differ, so the page gives no number

## Pictures

- `app/sections/ac/mirage/pics.json` holds every picture of the lists (id, file, what it shows), files in `public/aaa/ac/mirage/g/`
- Maps of Baghdad: Sportskeeda's maps joined to one, our own ring on it. Photos: Assassin's Creed Wiki. Stolen goods: janix07's Steam guide. Folktales: NoobFeed
- `gear/`, `looks/`, `skills/`: the game's own pictures from the wiki

## Made in the own folder because a shared part lacks it

- `Rows.tsx`: binds the shared list to Mirage's pictures
- `mirage.css` (`ac-mi-`): pictures in the picker, costume tiles, the skill trees, the mission list
- `mirage.css`, last part: on a wide page a tall row has its map above its photo. Side by side they were thin strips that cut the pins off
- A map whose pin is near its edge is saved narrower with the pin in the middle (`q-ahmad-m`, `artifact-8-a`, `tale-5-a`, `shard-9-a`, `folk-4-a`): a phone shows only the middle of a picture
