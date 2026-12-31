// Odyssey's regions with the lowest level of their enemies (IGN's list, the same as on the game's map) and what each one is worth going for.
export interface Region { id: string; name: string; level: number; what: string }
export const REGIONS: readonly Region[] = ([
  ['kephallonia', 'Kephallonia', 1, 'Where it starts. Three stone riddles and Odessa on Ithaka.'],
  ['megaris', 'Megaris', 6, 'Hedgehog, Odessa’s Bow, your first tomb and the first conquest battle.'],
  ['phokis', 'Phokis', 9, 'Daphnae and her animals, two of the first cultists, and the oracle.'],
  ['malis', 'Malis', 12, 'Hephaistos’s Workshop, which makes your engravings stronger, and the Pilgrim’s Belt.'],
  ['lokris', 'Lokris', 12, 'The Copycat Sword, and Kosta the blacksmith.'],
  ['euboea', 'Euboea and Skyros', 12, 'The Hind of Keryneia, a tomb and two cultists.'],
  ['andros', 'Andros', 13, 'The forge for your spear. Come back every few cultists.'],
  ['makedonia', 'Makedonia', 14, 'Achilles’s Spear, and later the last battle of the war.'],
  ['attika', 'Attika', 15, 'Athens: Heitor’s Harpe, Sword of Axon, Sokrates, and a lot of quests in one place.'],
  ['keos', 'Keos, Seriphos and Lestris', 17, 'Xenia and her treasure hunts, and a cultist in a sea cave.'],
  ['argolis', 'Argolis', 18, 'The Nemean Lion, Hammer of Jason, two tombs, and Hippokrates.'],
  ['obsidian', 'Hydrea and Melos', 18, 'Roxana, and a battle at sea with a cultist in it.'],
  ['korinthia', 'Korinthia', 19, 'The Monger, Diokles’s Armor, and Alkibiades again.'],
  ['naxos', 'Naxos and Paros', 22, 'Fanged Bow in the Cave of Mt. Zas, and two tombs.'],
  ['silver', 'Delos and Mykonos', 25, 'Kyra or Thaletas, a tomb, and Podarkes.'],
  ['pephka', 'Samos, Kos and Pephka', 26, 'The Arena, Poseidon’s Trident, and the fake Minotaur.'],
  ['thera', 'Thera, Anaphi and Nisyros', 27, 'The door to Atlantis, and Falx of Olympos under water.'],
  ['messara', 'Messara', 28, 'The Minotaur, the Kretan Bull and the Pilgrim’s Boots.'],
  ['lakonia', 'Lakonia', 32, 'Sparta, Zopheras, the Lykaon Wolf and the Pilgrim’s Garment.'],
  ['arkadia', 'Arkadia', 33, 'Herakles’s Mace, Kallisto the Bear and two tombs.'],
  ['elis', 'Elis', 34, 'The Olympic games, Phidias’s workshop, the Erymanthian Boar and two tombs.'],
  ['boeotia', 'Boeotia', 34, 'The Sphinx, a tomb, and the fort that gives the most in one visit.'],
  ['messenia', 'Messenia', 35, 'Eros’s Bow and Hades’s Bident.'],
  ['kythera', 'Kythera', 35, 'Diona, the hyena, and the way to the Cyclops.'],
  ['achaia', 'Achaia', 42, 'Four cultists in one region, and a tomb.'],
  ['thasos', 'Thasos', 42, 'Herakles’s Bow and a tomb.'],
  ['lemnos', 'Lemnos', 42, 'Journey’s End with the Atlantean Blade, Mikkos, and a tomb.'],
  ['petrified', 'Lesbos and Chios', 46, 'Medusa, Daphnae’s last choice, and two tombs.'],
] as const).map(([id, name, level, what]) => ({ id: 'reg-' + id, name, level, what }));
/** How far above you a region may be before it hurts: enemies three levels up already hit much harder. */
export const REACH = 2;
export function plan(level: number, done: (id: string) => boolean) {
  const left = REGIONS.filter(r => !done(r.id));
  return { now: left.filter(r => r.level <= level + REACH).reverse(), later: left.filter(r => r.level > level + REACH), over: REGIONS.filter(r => done(r.id)) };
}
