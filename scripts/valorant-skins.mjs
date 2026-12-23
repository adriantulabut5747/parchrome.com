// Writes app/data/valorant/skins.json: every skin line in Valorant with its guns, tiers and store bundle,
// from valorant-api.com (the game files; it holds no prices). Run after a patch: node scripts/valorant-skins.mjs
import fs from 'node:fs';

const API = 'https://valorant-api.com/v1/';
const get = async p => {
  const r = await fetch(API + p);
  if (!r.ok) throw new Error(`${p}: ${r.status}`);
  return (await r.json()).data;
};
const [weapons, bundles, themes, tiers] = await Promise.all(['weapons', 'bundles', 'themes', 'contenttiers'].map(get));

const norm = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const rank = new Map(tiers.map(t => [t.uuid, t.rank]));
const themeName = new Map(themes.map(t => [t.uuid, t.displayName]));
const bundleBy = new Map(); // a rerun has its own id: the last one with a picture wins
for (const b of bundles) if (b.displayIcon) bundleBy.set(norm(b.displayName), b.uuid);

const guns = weapons.map(w => w.displayName);
const sets = new Map();
weapons.forEach((w, gun) => {
  for (const s of w.skins) {
    const name = themeName.get(s.themeUuid);
    if (!name || !rank.has(s.contentTierUuid) || /^(Standard|Random)\b/.test(name)) continue;
    const key = norm(name);
    if (!sets.has(key)) sets.set(key, { n: name.trim(), b: bundleBy.get(key) ?? null, s: [] });
    // [gun, skin id, tier, colours, levels, name when it isn't "<set> <gun>", picture when the skin has none of its own]
    const row = [gun, s.uuid, rank.get(s.contentTierUuid), s.chromas.length, s.levels.length,
      s.displayName === `${name} ${w.displayName}` ? 0 : s.displayName, s.displayIcon ? 0 : s.chromas[0].uuid];
    while (row.at(-1) === 0) row.pop();
    sets.get(key).s.push(row);
  }
});
const list = [...sets.values()].sort((a, b) => a.n.localeCompare(b.n));
const used = new Set(list.map(s => s.b));
if (list.length < 300) throw new Error(`only ${list.length} skin lines: valorant-api.com changed?`);
fs.writeFileSync('app/data/valorant/skins.json', JSON.stringify({ updated: new Date().toISOString().slice(0, 10), guns, sets: list }));
console.log(`${list.length} skin lines, ${list.filter(s => s.b).length} with a store bundle, ${list.reduce((n, s) => n + s.s.length, 0)} skins`);
console.log('Bundles with no skin line of the same name (reruns, capsules):', [...bundleBy].filter(([, id]) => !used.has(id)).map(([n]) => n).join(', '));
