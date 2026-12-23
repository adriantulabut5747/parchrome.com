// Refreshes what the Mobile Legends Meta pages read, next to ml-stats.mjs:
//   app/data/ml-pairs.json   who beats whom and who plays well together (Moonton, last 30 days), and Moonton's written tips
//   app/data/ml-builds.json  the most used builds per hero and lane at Mythic (Rone Arena API, credited on the page)
//   app/sections/ml/art/b/   a picture for every item, talent, spell and emblem in those builds
//   app/data/ml-m8.json      M8 teams, rosters, matches, picks and bans (Liquipedia, CC BY-SA, credited on the page)
// Usage: node scripts/ml-meta.mjs [pairs] [builds] [m8]   (all three when none is named). Builds take about 3 minutes, one
// request at a time; M8 takes 2, as Liquipedia allows one page every 30 seconds. Run m8 again after each day of play.
import fs from 'node:fs';

const at = p => new URL('../app/' + p, import.meta.url);
const H = JSON.parse(fs.readFileSync(at('data/mobile-legends.json'), 'utf8')).heroes, ix = new Map(H.map((h, i) => [h.id, i]));
const only = process.argv.slice(2), wants = k => !only.length || only.includes(k);
const cache = process.env.ML_RAW; // a folder of answers from an earlier run, to work without asking again
const kept = file => (cache && fs.existsSync(cache + '/' + file) ? JSON.parse(fs.readFileSync(cache + '/' + file, 'utf8')) : null);
const wait = ms => new Promise(r => setTimeout(r, ms));
const plain = s => s.replace(/<[^>]*>/g, '').replace(/\s*—\s*/g, ', ').replace(/\s+/g, ' ').trim();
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
  const names = { item: {}, talent: {}, spell: {}, emblem: {} }, pics = new Map(), list = [];
  const read = async (path, file) => kept(file)?.data.records.map(x => x.data) ?? (await wait(700), get(path));
  const items = new Map((await read('academy/equipment?size=300', 'equipment.json')).map(x => [x.equipid, x])), gifts = new Map((await read('academy/emblems?size=100', 'emblems.json')).map(x => [x.giftid, x]));
  for (const h of H) {
    const lanes = {};
    for (const l of h.l) {
      const d = (await read(`academy/heroes/${h.id}/builds?lane=${l.toLowerCase()}&rank=mythic`, `b-${h.id}-${l}.json`))[0];
      lanes[l] = (d?.build ?? []).map(b => {
        const e = b.emblem.data, s = b.battleskill.data.__data;
        names.emblem[e.emblemid] = [e.emblemname, plain(e.emblemattr.emblemattr.trim().replace(/\n/g, ', '))]; pics.set('e' + e.emblemid, e.attriicon);
        names.spell[s.skillid] = [s.skillname, plain(b.battleskill.data.skillshortdesc ?? '')]; pics.set('s' + s.skillid, s.skillicon);
        for (const i of b.equipid) { const x = items.get(i); if (!x) throw new Error(`Item ${i} has no name`); names.item[i] = x.equipname; pics.set('i' + i, x.equipicon); }
        for (const t of b.new_rune_skill) { const x = gifts.get(t)?.emblemskill; if (!x) throw new Error(`Talent ${t} has no name`); names.talent[t] = [x.skillname, plain(x.skilldesc).replace(/: /g, ' ')]; pics.set('t' + t, x.skillicon); }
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
