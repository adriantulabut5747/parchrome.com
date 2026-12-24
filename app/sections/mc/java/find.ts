// The resource pages' own rules, no page needed (tests/mc-java.test.mjs).

/** Every word typed is in the text, in any order. */
export const matches = (text: string, q: string) => {
  const t = text.toLowerCase();
  return q.toLowerCase().split(/\s+/).every(w => t.includes(w));
};

/** Chat takes 256 characters; a longer command only fits a command block. */
export const isLong = (cmd: string) => cmd.length > 256;

// Each list's filters: here and not in its file, so they stand from the first paint and nothing moves when the file arrives.
type Tags = Record<string, string>;
export const TAGS = {
  worlds: { parkour: 'Parkour', puzzle: 'Puzzle', adventure: 'Adventure', survival: 'Survival', pvp: 'PvP', city: 'City', castle: 'Castle', recreation: 'Recreation' } as Tags,
  seeds: { cherry: 'Cherry grove', village: 'Village', island: 'Island', lake: 'Lake & river', mountain: 'Mountain', structure: 'Mansion & outpost' } as Tags,
  modpacks: { adventure: 'Adventure', survival: 'Survival', magic: 'Magic', tech: 'Tech', horror: 'Horror', fast: 'Performance' } as Tags,
  shaders: { realistic: 'Realistic', clean: 'Clean', fantasy: 'Fantasy', moody: 'Moody', style: 'Stylized' } as Tags,
  datapacks: { terrain: 'Terrain', structures: 'Structures', mobs: 'Mobs & bosses', gameplay: 'Gameplay', qol: 'Quality of life' } as Tags,
  packs: { fullpack: 'Full packs', foliage: 'Foliage', mobs: 'Mobs', animations: 'Animations', tweaks: 'Tweaks', equipment: 'Equipment', gui: 'GUI', utility: 'Utility', pvp: 'PvP', sound: 'Sound' } as Tags,
  mods: { fast: 'Performance', look: 'Looks and sound', play: 'Handy', new: 'New things', friends: 'With friends', build: 'Building' } as Tags,
  commands: { gear: 'Gear', mobs: 'Mobs', you: 'You', rules: 'Rules and time', places: 'Places', building: 'Building' } as Tags,
};
