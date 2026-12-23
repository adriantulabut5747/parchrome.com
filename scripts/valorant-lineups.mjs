// Writes app/data/valorant/lineups.json: ready-made lineups as moments in their creators' own YouTube videos, read from
// the timestamps in each description. To add a video put its id under its agent and map: node scripts/valorant-lineups.mjs
// It asks YouTube only for videos that are not saved yet, one at a time: many at once get this address blocked for a while.
// After a change to lineup-stamps.mjs, --all reads every video again. A video without timestamps goes in lineup-cuts.mjs, timed by hand.
import fs from 'node:fs';
import { CUTS } from './lineup-cuts.mjs';
import { lineups, onlyMap, USUAL } from './lineup-stamps.mjs';

const VIDEOS = {
  sova: { summit: 'ej8mSinpIs4', corrode: 'jjEY2x0lTLY', abyss: 'liTRXcUDWus', sunset: 'rfEYg_5YvoQ', lotus: 'K8b5qR-bTek', pearl: '1PoPOCFS-8Q', fracture: 'VEXXlIl2FXo', breeze: '9STlc0XPsrw', icebox: 'od_cIVFDROE', ascent: 'MMni5F7Pfl0', split: 'uFxNsLk7Akk', haven: 'AksBk2MLF3o', bind: 'eTxQTyMcgog' },
  fade: { summit: 'zwwwAiHOpu4', corrode: 'LxlHaE1ClBE', abyss: '7N1Q4SFvaHE', sunset: 'ftRFbSVJg3s', lotus: 'noBoH0o5vRY', pearl: 'CLBuxW8BYRU', fracture: 'MeHnpk4K_kw', breeze: 'aU5FIn8RiuM', ascent: 'dgijTLxlLC4', split: 'x_zb4ksT3hM', haven: 'BjfxjSvotvo', bind: 'VwAOti2dCvs' },
  viper: { fracture: 'jlv-X3Q7EVg', bind: 'aw1o6z4RjoU', summit: 'DoFq0TyLJrU', corrode: 'wrMecRo7d-0', abyss: 'VNYjHQrBmoY', sunset: 'V5212_RxPYQ', lotus: 'hpN32V33POA', pearl: 'ZiKCxbPXjXk', breeze: 'cap3O67lzR0', icebox: 'zraT_niVJIk', ascent: 'y64OUdXKwi4', split: 'w_oIH6VHMKs', haven: 'IeIN2w4C2Hc' },
  brimstone: { summit: 'rGuaYFkE6PM', corrode: '9hBz0cEP9QY', abyss: '9HdWaEJvxCE', sunset: '_VRT37oV590', lotus: 'uoMXUSplRpE', pearl: 'klHwe-DbS9I', fracture: 'fEikigj9UVs', breeze: 'oIRa_5vwuV0', ascent: 'bG3DYaMJidY', split: 'RB-EarRD1a0', haven: 'LzvESrh0mjE', bind: 'lM3ncyGiYIU' },
  'kay-o': { summit: 'P3FbvaUcB-A', corrode: 'l4pQlc_YDGc', abyss: 'bC_GFxeWVjE', sunset: 'zL9ZP3JjR5Q', lotus: 'wJ7FwDO9VkA', pearl: 'A-Iclr9S0_Q', fracture: 'WeFrgsitYUk', breeze: 'TT6KELpquAU', ascent: '69sMI1UqbYk', split: 'kEyU458r2g0', haven: 'AduUQFWaFqk', bind: 'TX2J9pq2UVY', icebox: 'LntWlR9E9Jo' },
  yoru: { summit: 'sX4X-zKKmM8', corrode: '-SulgT8VjEQ', abyss: 'drTyfjRKE-A', haven: 'VSuTqym7Rn0', bind: '6w0mvf20rnQ', sunset: 'wPl5QhgoStU', ascent: '-Do4faz5R-I', icebox: 'cq6_z2hT3mQ', split: 'hUiv9j94tbc', pearl: 'laP1AmYS9ds', fracture: 'rVXtVnvy-eY' },
  cypher: { summit: 'y8XT-7jCBLA', corrode: 'q7B6Zt_kpxg', abyss: 'mLtLqWULAqQ', haven: 'xs8hLwfkyus', bind: 'jqcxT_i8ApA', sunset: 'AqbapzWItwU', lotus: 'oXi8SvpXrSw', ascent: '3FXSqll2naE', split: 'bQEiCTK0NBM', fracture: '9WWU4_wKa44', pearl: '4oOTy3qNec0' },
  killjoy: { summit: 'Sa1JTXfaBFY', bind: 'cTmTey6FCgI', haven: '1FScWR9StjI', lotus: 'qV3b3x0OY54', sunset: 'shvDHsAXn9g', split: 'u2CM5Cra06o', abyss: '2p8YLCxkY74', ascent: 'YZp--CnEu4M', fracture: 'jXF88KnIq8g' },
  phoenix: { haven: 'cr8-RUTk_DM', sunset: 'fEiV1zAq1Y4', lotus: 'Ph0O-IF71ew', split: 'aWxjHR5GXRQ', pearl: 'Bgkx5umbosw', ascent: '4ELBSkiYgGA', bind: 'W0Wlk_FKCsg' },
  vyse: { corrode: 'V0K6kacM-Fk', sunset: 'vGdyjTmPSN4', pearl: 'J_4q3NUw9RM', split: '6iTAaPVkrRU', fracture: 'HELCuSSM01U' },
  deadlock: { corrode: 'YZrJYIypNvA', sunset: 'fGmbnhEKMWo', split: 'q_XmbfmVbOU', icebox: 'CdCHybbXgac', summit: 'zXL7q-cgggQ' },
  gekko: { summit: 'iDc90HVufj0', sunset: 'kxjJ1rXFUOo', split: 'w5pqJv5B3P4', lotus: 'EH8nhZLwpXU' },
  omen: { haven: 'YYcACGO3CzY', fracture: 'kzKwxxJ_7Lc', lotus: 'JFo182H21hk', pearl: '2S0kn6qUrnc' },
  astra: { summit: 'Ird3WcWVoBQ', breeze: 'e7hRRvVruSs', haven: 'bUZcQoXzcHQ', sunset: 'a7ip7JtPDio', split: 'sTdi2V5Li3Q', ascent: 'pu4VB-G7ylw' },
  harbor: { bind: '1LyMk3FAJMk', pearl: '-oMofbJAz8Q', fracture: 'nyMm_yPyHqc' },
  miks: { bind: 'br2L71Vbot4' },
  chamber: { summit: 'CorKgQcPUnw', fracture: 'Kwu5f65nGGY' },
  veto: { summit: '2XrR-KuLssk', ascent: 'JnH8kn9X32k', fracture: 'NKQytA989Sc', breeze: 'pOwM1IMnJmQ' },
  sage: { summit: '2s4YuwbBJr0', corrode: 'Er8M0vj0Mh4', abyss: 'Ag-MFMqm2hM', sunset: 'tRhSS19bRMQ', pearl: 'kb0Dc3efA_U' },
  breach: { abyss: 'SYQWxg2VHRM', bind: 'E7hEOrr-KB0', haven: ['we3IJnedfis', '4hEUd7U2ZUY'], sunset: 'bZJMMtU8odY', split: 'ZuUOJYYMLHs', fracture: 'YdRweoHncu4', pearl: 'nBrB5X2cd_E' },
  raze: { abyss: 'toQQmkNkPgM', split: 'BT9el3Ai9eQ', bind: 'btuhU6tn1Lc' },
  neon: { ascent: 'YlCL5HjbX-0' },
  reyna: { bind: 'lXtyD8zbv34' },
  waylay: { summit: '0m3UHz4aomk' },
  hush: { abyss: 'HMyH_iLsTdc', bind: 'cERXbGzOSTM' },
};

// one video with a chapter per map, for the maps its agent has no video of its own for (the first that covers the map)
const EVERY_MAP = {
  brimstone: ['-Pe_XafliG8'], cypher: ['YjsZlMQDraM'], fade: ['5yqNa4HIq5Q'], killjoy: ['1Q3Nj6NLRVc'],
  gekko: ['wVcy4d50AaE', 'TfMQq0kxjFM'], vyse: ['dSuqFdGn1YE', 'k1q4xcykEXk'],
  omen: ['qH7ZIczFUzo'], clove: ['IvmVxV-5nYI'], astra: ['QHz3kllIU1E'], harbor: ['VCYmRe2QrIE'], miks: ['1d0jQUnGqRY'],
  veto: ['2XWLETtVHOk', 'JsYan4KdrNg'], chamber: ['ukrThNybaBg', '4mu9aASIz2E', 'qRb8EUu-o7s'], sage: ['tnNyr5fVWiI'],
  tejo: ['w8zL8aJSes0', 'yU4Dzs9Ze2A'], skye: ['881uAjwxtP8'], breach: ['H89MOPcaHHM'],
  raze: ['omDPsXrv4S0', 'uAM4vCMmOz0'], jett: ['lpOpzegPpSk', 'Kl-jE_voscI'], neon: ['DQUnF-PCjJU', 'd1ErdgTpq9A'],
  waylay: ['PKbBfL7EhOE', '_a_VEUP4uBk', 'f2VPjNvz0vo', 'rjBorJDf5VE'], hush: ['29RCL7POoPA'],
};

// a video from before its map was rebuilt shows walls that are gone
const REBUILT = { lotus: '2026-03', breeze: '2026-01-06' };

/** The JSON object that follows `name` in a page's source. */
function objectAfter(html, name) {
  const from = html.indexOf('{', html.indexOf(name));
  for (let i = from, depth = 0, text = false; i < html.length; i++) {
    const c = html[i];
    if (text) { if (c === '\\') i++; else if (c === '"') text = false; }
    else if (c === '"') text = true;
    else if (c === '{') depth++;
    else if (c === '}' && !--depth) return JSON.parse(html.slice(from, i + 1));
  }
  throw new Error('no ' + name);
}

const FILE = 'app/data/valorant/lineups.json';
const MAPS = JSON.parse(fs.readFileSync('app/data/valorant/maps.json', 'utf8')).maps.filter(m => m.mode === 'competitive').map(m => m.slug);
const saved = process.argv.includes('--all') ? [] : JSON.parse(fs.readFileSync(FILE, 'utf8')).videos;
const videos = [], left = [], pages = new Map();

async function page(id) {
  if (pages.has(id)) return pages.get(id);
  if (pages.size) await new Promise(r => setTimeout(r, 1500));
  const r = await fetch(`https://www.youtube.com/watch?v=${id}&hl=en`, { headers: { 'accept-language': 'en' }, signal: AbortSignal.timeout(20000) });
  if (r.status === 429) throw Object.assign(new Error('YouTube is refusing this address for now. Nothing was saved: try again in a few hours.'), { stop: true });
  pages.set(id, objectAfter(await r.text(), 'ytInitialPlayerResponse = '));
  return pages.get(id);
}

/** Reads one video for one agent and map; false when it can't be used. `cuts`: its rows, timed by hand. */
async function add(agent, map, id, every, cuts) {
  const same = v => v.id === id && v.agent === agent && v.map === map;
  if (videos.some(same)) return true; // its hand-timed rows are in already
  const old = saved.find(same);
  if (old) return videos.push(cuts ? { ...old, rows: cuts } : old);
  try {
    const p = await page(id);
    if (!p.playabilityStatus?.playableInEmbed) throw new Error('cannot be shown on other sites, or is gone');
    const v = p.videoDetails, date = p.microformat.playerMicroformatRenderer.publishDate.slice(0, 10);
    if (date < REBUILT[map] && !cuts) {
      if (every) return false;
      throw new Error('older than the rebuilt map');
    }
    if (every && date < '2022' && !['ascent', 'bind', 'haven'].includes(map)) return false; // the other old maps changed too much since
    const rows = cuts || lineups(every ? onlyMap(v.shortDescription, map, MAPS) : v.shortDescription, { agent, map, length: +v.lengthSeconds });
    if (every && !rows.length) return false; // skips this map
    if (rows.length === 1 && !every && !cuts) throw new Error('only one timestamp');
    if (!rows.length) rows.push(['The whole video', 0, +v.lengthSeconds, USUAL[agent] || '', '', '']); // its creator gave no timestamps
    return videos.push({ id, map, agent, by: v.author.split(' - ')[0].split(' | ')[0], date, rows });
  } catch (e) {
    if (e.stop) throw e;
    left.push(`${agent} ${map} ${id}: ${e.message}`);
    return false;
  }
}

for (const agent of new Set([...Object.keys(VIDEOS), ...Object.keys(EVERY_MAP)])) {
  for (const map of MAPS) {
    let got = false;
    for (const [id, maps] of Object.entries(CUTS[agent] || {})) if (maps[map]) await add(agent, map, id, false, maps[map]);
    for (const id of [VIDEOS[agent]?.[map] || []].flat()) if (await add(agent, map, id)) got = true;
    if (!got) for (const id of EVERY_MAP[agent] || []) if (await add(agent, map, id, true)) break;
  }
}
if (left.length) console.log('Left out:\n' + left.join('\n'));
if (videos.length < saved.length - 6) throw new Error('too many videos are missing: lineups.json is unchanged');
videos.sort((a, b) => a.map.localeCompare(b.map) || a.agent.localeCompare(b.agent));
fs.writeFileSync(FILE, JSON.stringify({ updated: new Date().toISOString().slice(0, 10), videos }));
console.log(`${videos.length} videos, ${videos.reduce((n, v) => n + v.rows.length, 0)} lineups`);
