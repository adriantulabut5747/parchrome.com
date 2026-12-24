// Refreshes what the Mobile Legends Meta pages read, next to ml-stats.mjs:
//   app/data/ml-pairs.json   who beats whom and who plays well together (Moonton, last 30 days), and Moonton's written tips
//   app/data/ml-builds.json  the most used builds per hero and lane at Mythic (Rone Arena API, credited on the page)
//   app/sections/ml/art/b/   a picture for every item, talent, spell and emblem in those builds
//   app/data/ml-items.json   every item in the shop: price, recipe, stats, effects, who buys it, and what each hero makes you buy
//   app/data/ml-heroes.json  every hero's skills, the order to level them and its combos (Moonton), for the hero pages
//   app/sections/ml/art/s/   a picture for every skill
//   app/data/ml-m8.json      M8 teams, rosters, matches, picks and bans (Liquipedia, CC BY-SA, credited on the page)
// Usage: node scripts/ml-meta.mjs [pairs] [builds] [items] [heroes] [m8]   (all when none is named). Builds take about 3 minutes, one
// request at a time; M8 takes 2, as Liquipedia allows one page every 30 seconds. Run m8 again after each day of play.
import fs from 'node:fs';

const at = p => new URL('../app/' + p, import.meta.url);
const H = JSON.parse(fs.readFileSync(at('data/mobile-legends.json'), 'utf8')).heroes, ix = new Map(H.map((h, i) => [h.id, i]));
const only = process.argv.slice(2), wants = k => !only.length || only.includes(k);
const cache = process.env.ML_RAW; // a folder of answers from an earlier run, to work without asking again
const kept = file => (cache && fs.existsSync(cache + '/' + file) ? JSON.parse(fs.readFileSync(cache + '/' + file, 'utf8')) : null);
const wait = ms => new Promise(r => setTimeout(r, ms));
const apart = s => s.replace(/(?<=[a-z][.,])(?=[A-Za-z])/g, ' '); // their text runs some sentences together
const plain = s => apart(s.replace(/<[^>]*>/g, '')).replace(/\s*—\s*/g, ', ').replace(/\s+/g, ' ').trim();
// one hero to a line, so a refresh reads as a short diff
const save = (file, o) => fs.writeFileSync(at('data/' + file), '{\n' + Object.entries(o).map(([k, v]) => ` ${JSON.stringify(k)}: ${Array.isArray(v) ? '[\n' + v.map(x => '  ' + JSON.stringify(x)).join(',\n') + '\n ]' : JSON.stringify(v)}`).join(',\n') + '\n}\n');

async function moonton(source, body) {
  const r = await fetch(`https://api.gms.moontontech.com/api/gms/source/2669606/${source}`, { method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(45000), body: JSON.stringify({ pageSize: 300, pageIndex: 1, sorts: [], filters: [], ...body }) });
  const rows = r.ok && (await r.json()).data?.records?.map(x => x.data);
  if (!rows || rows.length < H.length) throw new Error(`Moonton sent ${rows ? rows.length + ' heroes' : r.status}`);
  return rows;
}

// Moonton lists each hero's five best and five worst, so reading every list from both sides finds many more pairs.
// "All ranks" has the most matches and decides; Epic, Legend and Mythic only add pairs it doesn't list.
async function pairs(type) {
  const by = await Promise.all(['101', '5', '6', '7'].map(rank => moonton(2756570, {
    filters: [{ field: 'bigrank', operator: 'eq', value: rank }, { field: 'match_type', operator: 'eq', value: type }],
    fields: ['main_heroid', 'sub_hero.heroid', 'sub_hero.increase_win_rate', 'sub_hero_last.heroid', 'sub_hero_last.increase_win_rate'],
  })));
  const [all, ...rest] = by.map(rows => {
    const m = new Map();
    for (const d of rows) for (const x of [...d.sub_hero, ...d.sub_hero_last]) {
      const a = ix.get(d.main_heroid), b = ix.get(x.heroid), v = x.increase_win_rate * 100;
      if (a == null || b == null) continue;
      m.set(a + ' ' + b, v); m.set(b + ' ' + a, type ? v : -v); // two enemies mirror each other, two allies share it
    }
    return m;
  });
  const out = H.map(() => []);
  for (const k of new Set([all, ...rest].flatMap(m => [...m.keys()]))) {
    const seen = rest.map(m => m.get(k)).filter(v => v != null), v = all.get(k) ?? seen.reduce((n, x) => n + x, 0) / seen.length;
    if (v > 12) continue; // that high is a handful of games, not a strong pair
    const [a, b] = k.split(' ').map(Number);
    out[a].push([b, +v.toFixed(1)]);
  }
  return out.map(l => l.sort((a, b) => b[1] - a[1]));
}
if (wants('pairs')) {
  const [vs, mates, tips] = await Promise.all([pairs(0), pairs(1), moonton(2756564, { fields: ['hero_id', 'relation'] })]);
  const tip = new Map(tips.map(t => [t.hero_id, t.relation]));
  save('ml-pairs.json', {
    vs, mates, // [hero, wins in every 100 above or below what both usually get], best first
    tips: H.map(h => ['weak', 'strong', 'assist'].map(k => plain(tip.get(h.id)?.[k]?.desc ?? '').replace(/^(?:But|However),? (.)/, (_, c) => c.toUpperCase()))),
  });
  console.log('pairs', vs.flat().length, 'mates', mates.flat().length);
}

if (wants('builds')) {
  const API = 'https://arena.rone.dev/api/', dir = at('sections/ml/art/b/');
  const get = async (path, tries = 4) => {
    const r = await fetch(API + path, { headers: { 'user-agent': 'fan-page-build/1.0' }, signal: AbortSignal.timeout(30000) }).catch(() => null);
    if (r?.ok) return (await r.json()).data.records.map(x => x.data);
    if (!tries) throw new Error(`${path} answered ${r?.status}`);
    await wait(r?.status === 429 ? 20000 : 4000); return get(path, tries - 1);
  };
  const names = { item: {}, spell: {} }, pics = new Map(), list = [];
  const read = async (path, file) => kept(file)?.data.records.map(x => x.data) ?? (await wait(700), get(path));
  const items = new Map((await read('academy/equipment?size=300', 'equipment.json')).map(x => [x.equipid, x])), gifts = new Map((await read('academy/emblems?size=100', 'emblems.json')).map(x => [x.giftid, x]));
  for (const h of H) {
    const lanes = {};
    for (const l of h.l) {
      const d = (await read(`academy/heroes/${h.id}/builds?lane=${l.toLowerCase()}&rank=mythic`, `b-${h.id}-${l}.json`))[0];
      lanes[l] = (d?.build ?? []).map(b => {
        const e = b.emblem.data, s = b.battleskill.data.__data;
        pics.set('e' + e.emblemid, e.attriicon); // what emblems and talents do is in emblems.ts: here it is out of date
        names.spell[s.skillid] = [s.skillname, plain(b.battleskill.data.skillshortdesc ?? '')]; pics.set('s' + s.skillid, s.skillicon);
        for (const i of b.equipid) { const x = items.get(i); if (!x) throw new Error(`Item ${i} has no name`); names.item[i] = x.equipname; pics.set('i' + i, x.equipicon); }
        for (const t of b.new_rune_skill) { const x = gifts.get(t)?.emblemskill; if (!x) throw new Error(`Talent ${t} has no picture`); pics.set('t' + t, x.skillicon); }
        // rates come as shares of 1
        return [b.equipid, e.emblemid, b.new_rune_skill, s.skillid, +(b.build_win_rate * 100).toFixed(1), +(b.build_pick_rate * 100).toFixed(1)];
      }).sort((a, b) => b[5] - a[5]);
    }
    list.push(lanes);
  }
  fs.mkdirSync(dir, { recursive: true });
  for (const [id, url] of pics) {
    const f = new URL(id + '.webp', dir); if (fs.existsSync(f)) continue;
    const r = await fetch(url + '&w=96&output=webp', { signal: AbortSignal.timeout(30000) }); // the API's own picture proxy, small and as webp
    if (!r.ok) throw new Error(`Picture ${id} answered ${r.status}`);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  save('ml-builds.json', { taken: new Date().toISOString().slice(0, 10), names, heroes: list }); // [items, emblem, talents, spell, wins %, picks %], most used first
  console.log('builds', list.flatMap(l => Object.values(l)).flat().length, 'pictures', pics.size);
}

if (wants('items')) {
  // Moonton gives the stats and the words. It has no prices or recipes: item: [gold, made from ...], from Liquipedia's item pages
  // and patch notes, checked by hand for 2.2.38. Those pages are old: where MLBB Hub had a newer recipe, it is that one (19 items). A new item stops the run until it has a line here.
  const SHOP = {
    1001: [250], 1002: [280], 1003: [320], 1004: [400], 1005: [450], 1006: [600, 1002, 1001], 1007: [1000, 1002, 1002], 1008: [500], 1010: [1500], 1101: [300], 1102: [220], 1103: [120], 1104: [450], 1105:
    [500, 1101], 1110: [1500], 1201: [300], 1202: [220], 1203: [220], 1204: [140], 1205: [450], 1210: [1500], 1301: [250], 2001: [910, 1001, 1001], 2002: [650, 1201, 1001], 2003: [900, 1003, 1002], 2004:
    [830, 1001], 2005: [1050, 1004, 1001], 2006: [2180, 1006, 1004, 1002], 2008: [2050, 1007, 1006], 2009: [2000, 1006, 1001, 1001], 2011: [1910, 1006, 1004], 2013: [2100, 2002, 1005, 1205], 2014: [1500,
    1008, 1008], 2101: [820, 1101], 2102: [950, 1104, 1103], 2103: [600, 1103, 1103], 2104: [600, 1101], 2105: [700, 1201, 1102], 2106: [2070, 2101, 2102, 1103], 2107: [1910, 1008, 1205, 1201], 2108:
    [2030, 1007, 1104], 2112: [2250, 2101, 1104, 1102], 2201: [700, 1201], 2202: [800, 1201], 2203: [1020, 1201, 1203], 2204: [780, 1202, 1203], 2205: [730, 1202, 1202], 2206: [630, 1202], 2207: [1910,
    2206, 1202, 1202], 2208: [2250, 2201, 1008, 1205], 2212: [1820, 2201, 1202, 1203], 2301: [720, 1301, 1202], 2302: [720, 1301, 1203], 2303: [720, 1301, 1205], 2304: [720, 1301, 1101], 2305: [720, 1301,
    1002], 2306: [720, 1301, 1204, 1204], 2308: [720, 1103, 1301, 1103], 3001: [2060, 2001], 3002: [2020, 1004, 2003, 1001], 3003: [2390, 2001, 1003, 1003], 3004: [2330, 2103, 2002, 1005], 3005: [1880,
    2003, 1002], 3007: [1950, 2002, 2004], 3008: [3010, 2001, 2001], 3009: [2010, 2004, 1005, 1001], 3012: [2030, 2005, 1002], 3013: [2050, 1006, 2001], 3014: [2140, 2001, 1005, 1003], 3015: [2120, 2004,
    1002, 1002], 3101: [1970, 2101], 3102: [3000, 2101, 2101, 2101], 3103: [2020, 1105, 2101, 1201], 3104: [2040, 2104, 1105, 1101], 3105: [2050, 2104, 1101, 1201], 3106: [2120, 2101, 2103, 1104], 3108:
    [2100, 2101, 2101], 3109: [2050, 1008, 1205, 1205], 3110: [2250, 2101, 1104, 1102], 3111: [2000, 2104, 2101], 3112: [1850, 1104, 2101, 1201], 3113: [2030, 2105, 1104, 1104], 3201: [1910, 2202, 2201,
    1203], 3202: [2500, 2201, 2201, 2201], 3203: [2170, 2205, 2201], 3204: [1860, 1205, 1205, 1201], 3205: [2150, 2203, 1201], 3206: [2010, 2204, 1202, 1203], 3207: [2120, 2201, 1201, 1202], 3208: [2070,
    1205, 2201, 1202], 3210: [1880, 2203, 1203, 1204], 3212: [2100, 2206, 2201]
  };
  // Moonton's words are behind these patches, or leave out how long and how often. Each goes by itself once their text has changed.
  const LATE = [
    [3003, '+65 Extra Physical Attack', '+60 Extra Physical Attack'], [3003, '+40% Crit Damage', '+30% Crit Damage'], [3003, 'Critical strikes grant 5% extra Physical Attack for 2s.', 'When Basic Attacks crit, they deal extra True Damage equal to 12% of the damage before reduction.'],
    [2306, '+65 Movement Speed', '+55 Movement Speed'], [2306, 'Side Effect: Loses 20 Movement Speed for 5s upon dealing or taking damage.', ''], // 2.1.88
    [3212, 'to 75% of normal', 'to 80% of normal'], [3203, 'by 6% for 2s', 'by 8% for 2s'], // 2.2.23
    [2212, 'for Marksmen and Mages', 'for Marksmen, Mages, and Assassins'], // 2.1.95a
    [2107, 'Upon use, becomes frozen but immune to all damage and effects.', 'Freeze yourself for 2s: nothing can target or hurt you, and you can’t move or cast. Skills you already cast go on. Cooldown: 100s.'],
    [2011, 'Immune to all Physical Damage', 'No Physical Damage for 2s, or 1s if your hero isn’t a Marksman. Cooldown: 90s.'],
    [3202, 'recover 30<font color="26e407"> (+0.003 Total HP)</font>% HP from the excess damage beyond that amount', 'recover 30% (+0.003% per point of HP) of everything above 500'],
  ];
  const BLESS = { 1411: 'Ice Retribution', 1412: 'Flame Retribution', 1413: 'Bloody Retribution', 1511: 'Conceal', 1512: 'Encourage', 1513: 'Favor', 1514: 'Dire Hit' }; // their words are in items.ts: Moonton's are empty
  const EXTRA = [1010, 1110, 1210, 1111, 1112, 1113, 1114], NAME = { 'Fury hammer': 'Fury Hammer' };
  const words = s => apart(s.replace(/<[^>]*>/g, '')).replace(/\n\s*/g, ' ').replace(/ +/g, ' ').trim()
    .replace(/(recover) \(\+([\d.]+) Total HP\) HP/g, (_, a, n) => `${a} ${+(n * 100).toFixed(1)}% of your HP`)
    .replace(/(Deals|deals) \(\+([\d.]+) Total ([A-Z][A-Za-z ]+?)\)/g, (_, a, n, of) => `${a} ${+(n * 100).toFixed(1)}% of your ${of} as`)
    .replace(/ ?\(\+([\d.]+) Total Physical Defense\)%/g, (_, n) => `% (+${n}% per point of Physical Defense)`)
    .replace(/ ?\(\+([\d.]+) Total ([A-Z][A-Za-z ]+?)\)/g, (_, n, of) => ` (+${+(n * 100).toFixed(1)}% ${of})`)
    .replace(' (+1 Extra Physical Defense) (+1 Extra Magic Defense)', ' (+ all your extra Physical and Magic Defense)')
    .replace(/a \(\+(\d+)\*Hero Level\) shield/g, 'a shield of $1 for each hero level').replace(/ ?\(\+([\d.]+)\*Hero Level\)(%?)/g, (_, n, p) => `${p} (+${n}${p} per hero level)`)
    .replace(/(\d+) (stack|time)\(s\)/g, (_, k, w) => `${k} ${w}${k === '1' ? '' : 's'}`).replace(/(stack|time)\(s\)/g, '$1s').replace(/^CC and Slow Duration/, 'The time you are stunned or slowed is').replace('Defense permanently increases', 'Defense permanently increase').replace(/Physical & Magic Defense is/, 'Physical and Magic Defense are').replace(/&/g, 'and').replace(/\ba 800/g, 'an 800').replace(/Hybrid Defense/g, 'Physical and Magic Defense');
  const all = kept('equipx.json') ?? await (await fetch('https://arena.rone.dev/api/academy/equipment/expanded?size=300', { headers: { 'user-agent': 'fan-page-build/1.0' }, signal: AbortSignal.timeout(40000) })).json();
  const builds = JSON.parse(fs.readFileSync(at('data/ml-builds.json'), 'utf8')).heroes, mythic = JSON.parse(fs.readFileSync(at('data/mobile-legends.json'), 'utf8')).stats.mythic, pics = new Map();
  const items = all.data.records.map(x => x.data).filter(x => x.equipid < 3300 || BLESS[x.equipid]).sort((a, b) => a.equipid - b.equipid).map(x => {
    const id = x.equipid, n = BLESS[id] ?? NAME[x.equipname] ?? x.equipname.trim(), [gold, ...made] = SHOP[id] ?? [];
    if (gold == null && !BLESS[id] && !EXTRA.includes(id)) throw new Error(`${n} (${id}) needs a price in SHOP`);
    const kind = BLESS[id] ? 'bless' : EXTRA.includes(id) ? 'extra' : id > 2300 && id < 2400 ? 'boots' : id > 3000 || (id % 100 > 5 && id > 2000 && id !== 2206) ? 'full' : 'part';
    let text = BLESS[id] ? '' : x.equipskilldesc, tips = x.equiptips;
    for (const [i, was, now] of LATE) if (i === id) { if (!(tips + text).includes(was)) console.log(`${n}: Moonton's words have changed, look at its line in LATE`); text = text.replace(was, now); tips = tips.replace(was, now); }
    const pass = text.replace(/\n: (?=\n|$)/g, '').split(/\n(?=[A-Z][A-Za-z' -]{2,24}: )/).map(t => t.trim()).filter(Boolean).map(t => { const [, a, b] = t.match(/^([^:]+): ([^]*)$/); return [a.replace('Increase power', 'Increase Power'), words(b).replace(/(?<![.)])$/, '.')]; });
    pics.set('i' + id, x.equipicon);
    return { id, n, kind, shop: x.equiptypename, gold: gold ?? 0, made, stats: BLESS[id] ? [] : [...tips.matchAll(/\+([\d.]+%?) ?([A-Z][A-Za-z &]+)/g)].map(m => [m[2].replace(/^Extra /, '').replace('Max HP', 'HP').trim(), m[1]]), pass };
  });
  // only Floryn has these two, and Moonton's list with the words leaves them out
  const floryn = (kept('equipment.json') ?? await (await fetch('https://arena.rone.dev/api/academy/equipment?size=300', { headers: { 'user-agent': 'fan-page-build/1.0' }, signal: AbortSignal.timeout(40000) })).json()).data.records.map(x => x.data);
  for (const [id, n, stats, say] of [[10001, 'Lantern of Hope', [['Magic Power', '20'], ['Movement Speed', '4%'], ['Cooldown Reduction', '2%']], 'These numbers grow with Floryn’s level.'], [10003, 'Flower of Hope', [['Adaptive Attack', '8%']], 'Every 6s, the next skill or Basic Attack deals an additional 100 (+40% Physical Attack) (+30% Magic Power) Magic Damage.']]) {
    items.push({ id, n, kind: 'extra', shop: 'Magic', gold: 0, made: [], stats, pass: [[n, say]] }); pics.set('i' + id, floryn.find(x => x.equipid === id).equipicon);
  }
  // who mostly builds it: in more than half of a lane's listed builds, the most played heroes first. Boots aren't in those builds.
  const buys = id => H.map((_, i) => { const l = Object.values(builds[i]).flat(), all = l.reduce((n, b) => n + b[5], 0); return [i, l.filter(b => b[0].includes(id)).reduce((n, b) => n + b[5], 0) / all]; });
  for (const x of items) if (x.kind === 'full') { const l = buys(x.id); x.by = l.filter(y => y[1] > 0.5).sort((a, b) => mythic[b[0]][2] - mythic[a[0]][2]).slice(0, 6).map(y => y[0]); x.use = +l.reduce((n, [i, share]) => n + share * mythic[i][2], 0).toFixed(1); } // use: its share of all picks at Mythic, to put the most bought first
  // what a team has to buy against. Healers are named by hand, the rest comes from skills, roles and builds.
  const HEAL = ['Estes', 'Rafaela', 'Angela', 'Floryn', 'Mathilda', 'Uranus', 'Ruby', 'Alucard', 'Alice', 'Esmeralda', 'Yu Zhong', 'Carmilla', 'Minotaur', 'Lolita', 'Thamuz', 'Dyrroth', 'Hanabi', 'Fredrinn', 'Gloo', 'Cici', 'Lukas', 'Hilda', 'Belerick', 'Faramis', 'Ixia', 'Bane', 'Kalea', 'Hylos', 'Joy', 'Phoveus', 'Chip', 'Argus'];
  const has = (i, ids) => { const l = Object.values(builds[i]).flat(); return l.filter(b => b[0].some(x => ids.includes(x))).reduce((n, b) => n + b[5], 0) > l.reduce((n, b) => n + b[5], 0) / 2; };
  const skills = JSON.parse(fs.readFileSync(at('data/ml-heroes.json'), 'utf8')).map(g => JSON.stringify(g.slots)), count = (s, w) => s.split(w).length;
  for (const n of HEAL) if (!H.some(h => h.n === n)) throw new Error(`HEAL names a hero this site doesn't have: ${n}`);
  const traits = H.map((h, i) => [HEAL.includes(h.n) && 'heal', count(skills[i], 'Magic Damage') > count(skills[i], 'Physical Damage') ? 'magic' : 'phys', has(i, [2008, 2006, 2009, 3005, 2108, 3015]) && 'speed', has(i, [3003, 3002, 3014, 3005]) && 'crit', h.r.includes('Tank') && 'tank', h.r[0] === 'Assassin' && 'burst', (skills[i].match(/stun|airborne|suppress|freez|petrif|taunt|charm|terrif/gi) ?? []).length > 1 && 'stun'].filter(Boolean));
  const dir = at('sections/ml/art/b/');
  for (const [id, url] of pics) {
    const f = new URL(id + '.webp', dir); if (fs.existsSync(f)) continue; // the blessings' own pictures came from Liquipedia
    const r = await fetch(url + '&w=96&output=webp', { signal: AbortSignal.timeout(30000) }); if (!r.ok) throw new Error(`Picture ${id} answered ${r.status}`);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  save('ml-items.json', { taken: new Date().toISOString().slice(0, 10), items, traits, core: H.map((h, i) => Object.values(builds[i])[0][0][0]) }); // core: the three items of each hero's most used build
  console.log('items', items.length, 'pictures', pics.size);
}

if (wants('heroes')) {
  const dir = at('sections/ml/art/s/'), pics = new Map(), clean = s => apart(s).replace(/\r/g, '').replace(/ +/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
  const [rows, combos] = await Promise.all([moonton(2756564, {}), moonton(2674711, { pageSize: 600 })]);
  const by = new Map(rows.map(r => [r.hero_id, r.hero.data]));
  const list = H.map(h => {
    const d = by.get(h.id), forms = d.heroskilllist.map(l => l.skilllist), order = [];
    for (const n of d.recommendlevel) { if (!/^[1-4]$/.test(n)) break; order.push(+n); } // "3-2-1-0-1/1": what follows the 0 is a note of theirs
    // a hero with two forms lists every skill twice: one place keeps each version that differs
    const slots = forms[0].map((_, k) => {
      const seen = new Map();
      for (const f of forms) if (f[k]) { const x = f[k], t = clean(x.skilldesc), n = x.skillname.trim(); if (!seen.has(n + t)) { seen.set(n + t, [x.skillid, n, x['skillcd&cost'].trim(), t]); pics.set(String(x.skillid), x.skillicon); } }
      return [...seen.values()];
    });
    return {
      line: d.story.trim(), order, slots, // a slot: every version of it as [id, name, cooldown and cost, words]
      combos: combos.filter(c => c.hero_id === h.id).map(c => [/fight/i.test(c.title) ? 'fight' : /jung/i.test(c.title) ? 'jungle' : 'lane', clean(c.desc), c.skill_id.filter(x => x?.data).map(({ data: x }) => {
        const hit = x.skillid === h.id * 100 ? 'a' + h.id : String(x.skillid); // hero 17's basic attack is skill 1700
        if (!pics.has(hit)) pics.set(hit, x.skillicon);
        return hit;
      })]),
    };
  });
  fs.mkdirSync(dir, { recursive: true });
  const todo = [...pics].filter(([id]) => !fs.existsSync(new URL(id + '.webp', dir)));
  await Promise.all([0, 1, 2, 3, 4, 5].map(async () => { for (let x; (x = todo.pop());) {
    const r = await fetch(`https://wsrv.nl/?url=${encodeURIComponent(x[1])}&w=96&output=webp`, { signal: AbortSignal.timeout(30000) });
    if (!r.ok) throw new Error(`Skill picture ${x[0]} answered ${r.status}`);
    fs.writeFileSync(new URL(x[0] + '.webp', dir), Buffer.from(await r.arrayBuffer()));
  } }));
  fs.writeFileSync(at('data/ml-heroes.json'), '[\n' + list.map(x => ' ' + JSON.stringify(x)).join(',\n') + '\n]\n'); // in the order of mobile-legends.json
  console.log('heroes', list.length, 'pictures', pics.size);
}

if (wants('m8')) {
  const page = async (sub, first) => {
    const have = kept(`m8-${sub}.json`); if (have) return have.parse.wikitext['*'];
    if (!first) await wait(31000);
    const r = await fetch(`https://liquipedia.net/mobilelegends/api.php?action=parse&page=M8_World_Championship${sub && '/' + sub}&format=json&prop=wikitext`, { headers: { 'user-agent': 'fan-page-build/1.0' }, signal: AbortSignal.timeout(40000) });
    if (!r.ok) throw new Error(`Liquipedia answered ${r.status}`);
    return (await r.json()).parse.wikitext['*'];
  };
  const main = await page('', true), wild = await page('Wildcard'), swiss = await page('Swiss_Stage'), knock = await page('Knockout_Stage');
  const key = s => s.toLowerCase().replace(/ (gaming|e-?sports|club)\b/g, '').replace(/[^a-z0-9]/g, '');
  const LONG = { esme: 'esmeralda', lance: 'lancelot', phove: 'phoveus', yss: 'yisunshin' }; // Liquipedia's own short names
  const byName = new Map(H.map((h, i) => [key(h.n), i])), hero = s => {
    const k = key(s), i = byName.get(LONG[k] ?? k); if (i == null) throw new Error(`M8 names a hero this site doesn't have: ${s}`); return i;
  };
  const SHOW = { 'Bigetron By Vitality': 'Bigetron by Vitality', 'Team falcons': 'Team Falcons', 'titan esports club ar': 'Titan Esports Club AR' };
  const LEAGUE = { 'MTC Turkiye Championship': 'MTC Türkiye', 'MLBB Continental Championships': 'MCC', 'MLBB Super League Thailand': 'Super League Thailand' };
  const teams = main.split(/\n\|\{\{Opponent\|/).slice(1).map(p => {
    const n = p.split('\n')[0].trim(), via = p.match(/qualification=\{\{Qualification\|[^}]*?page=([^|}]+)[^}]*?placement=(\d+)/);
    const from = via[1].replace(/_/g, ' ').split('/').filter(x => !/^(2026|Season \d+|Split \d+)$/.test(x)).join(' ');
    const people = [...p.matchAll(/\{\{Person\|([^|}]+)\|([^}]*)\}\}/g)].filter(x => /role=(exp|jgl|mid|gold|roam|flex)/.test(x[2])).map(x => [x[1].trim(), x[2].match(/role=(\w+)/)[1], /status=sub/.test(x[2])]);
    return { n: SHOW[n] ?? n, via: [LEAGUE[from] ?? from, +via[2]], five: ['exp', 'jgl', 'mid', 'gold', 'roam'].map(r => people.find(x => x[1] === r && !x[2])?.[0] ?? ''), subs: people.filter(x => x[2]).map(x => x[0]) };
  });
  const team = s => { const i = teams.findIndex(t => key(t.n) === key(s)); if (i < 0) throw new Error(`M8 match with an unknown team: ${s}`); return i; };
  const ZONE = { ICT: 7, TRT: 3, CST: 8 }; // Bangkok, Istanbul, and the few times given in China's
  const matches = [];
  const read = (text, label) => {
    let head = '';
    // headings and the notes inside a bracket name the round, then its matches follow
    for (const m of text.matchAll(/^===([^=]+)===|<!--\s*([^>]*?)\s*-->|\{\{Match\s*\n/gm)) {
      if (m[1] || (m[2] && !/hero|staff|\{|=/i.test(m[2]))) { head = (m[1] ?? m[2]).trim(); continue; }
      if (m[2] != null) continue;
      let i = m.index + 2, deep = 1; while (deep && i < text.length) { if (text.startsWith('{{', i)) { deep++; i += 2; } else if (text.startsWith('}}', i)) { deep--; i += 2; } else i++; }
      const x = text.slice(m.index, i), who = [...x.matchAll(/opponent[12]=\{\{TeamOpponent\|([^}\n|]*)/g)].map(y => y[1].trim());
      const d = x.match(/\|date=(\w+ \d+, \d+) - (\d+):(\d+)\s*\{\{abbr\/(\w+)/i); if (!d || !who[0] || !who[1]) continue; // not drawn yet
      const when = Date.parse(d[1] + ' UTC') + ((+d[2] - ZONE[d[4].toUpperCase()]) * 60 + +d[3]) * 6e4;
      const maps = x.split(/\|map\d=\{\{Map/).slice(1).map(y => {
        const g = r => y.match(r)?.[1].trim(), five = k => [1, 2, 3, 4, 5].map(n => g(new RegExp(`\\|${k}${n}=([^\\n|]*)`))).filter(Boolean).map(hero);
        const w = +(g(/\|winner=(\d)/) ?? 0);
        return w && { w, len: g(/\|length=([\d:]*)/), v: g(/\|vod=\S*?v=([\w-]{11})/), p: [five('t1h'), five('t2h')], b: [five('t1b'), five('t2b')] };
      }).filter(Boolean);
      const bo = +x.match(/bestof=(\d)/)[1], won = [1, 2].map(k => maps.filter(y => y.w === k).length);
      matches.push({ s: label(head), t: when, bo, a: team(who[0]), b: team(who[1]), won, done: Math.max(...won) > bo / 2, maps });
    }
  };
  read(wild, h => (/group/i.test(h) ? h.replace('Wildcard ', '') : /semi/i.test(h) ? 'Semifinal' : 'Last chance final'));
  read(swiss, h => 'Swiss ' + h.toLowerCase());
  read(knock, h => h.replace(/s$/, ''));
  matches.sort((a, b) => a.t - b.t);
  save('ml-m8.json', { taken: new Date().toISOString().slice(0, 10), teams, matches });
  console.log('m8 teams', teams.length, 'matches', matches.length, 'played', matches.filter(m => m.done).length);
}
