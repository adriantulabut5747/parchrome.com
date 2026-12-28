// Tekken 7's fighters, moves and combos in the shape Tekken 8's are in (app/sections/tekken/moves.ts, Move).
// node scripts/tekken7-data.mjs [folder] writes app/data/tekken7.json, tekken7-moves.json and tekken7-combos.json. The folder keeps what was
// downloaded, so a second run asks nobody. Moves: RBNorway's sheets through tekkendocs.com. Combos: tekken7combo.kagewebsite.com.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** name, fighting style, colour; without a style the fighter is in Tekken 8 too and both come from there. */
const NEW = {
  akuma: ['Akuma', 'Satsui no Hado', '#d2452f'], eliza: ['Eliza', 'Vampire sorcery', '#a3243c'], ganryu: ['Ganryu', 'Sumo wrestling', '#7d5bb0'], geese: ['Geese', 'Hakkyokuseiken', '#c22f4d'], gigas: ['Gigas', 'Brute strength', '#b0322a'],
  'jack-7': ['Jack-7', 'Machine power', '#3f9f74'], josie: ['Josie', 'Eskrima and kickboxing', '#d9a62b'], julia: ['Julia', 'Chinese martial arts', '#a0559a'], katarina: ['Katarina', 'Harimau Silat', '#c0623a'], kazumi: ['Kazumi', 'Hachijo karate', '#c9434a'],
  lei: ['Lei', 'Five Form kung fu', '#3f79b8'], 'lucky-chloe': ['Lucky Chloe', 'Freestyle dance', '#e07da6'], marduk: ['Marduk', 'Vale tudo', '#2e9f8d'], 'master-raven': ['Master Raven', 'Ninjutsu', '#5866c9'], miguel: ['Miguel', 'Street brawling', '#a8413f'],
  negan: ['Negan', 'A baseball bat called Lucille', '#6d7685'], noctis: ['Noctis', 'Royal arms and warping', '#5277b8'],
};
const KAGE = { 'jack-7': 'jack7', feng: 'feng-wei' };

const DIR = /\b([udUD])\/([fbFB])/g;
/** "in rage d/f+1+2" is "R.df+1+2", "WS+1, 2" is "ws1,2", "SAV 1" is "SAV.1". Of "d+3 or FC+3" the first way counts. Null when it is a sentence and not a command. */
export function cmd7(raw) {
  const c = raw.replace(/\s+/g, ' ').replace(DIR, '$1$2').replace(/\(.*?\)/g, ' ').replace(/\bdp\b/g, 'f,d,df').replace(/(?:\b[udfbUDFB]{1,2} or )+([udfbUDFB]{1,2})\b/g, '$1').trim();
  for (const way of c.split(/ or |(?<=[1-4]) (?=(?:FC|WS|WR|BT)\b)/)) { const r = one(way.trim()); if (r) return r; }
  return null;
}
function one(c) {
  c = c.replace(/\bN\b/g, 'n');
  let head = ''; const take = (re, h) => { const m = re.exec(c); if (m) { head += h(m); c = c.slice(m[0].length).trim(); } return m; };
  take(/^in rage[ +]*/i, () => 'R.');
  while (take(/^(?!WS|WR)([A-Z]{2,6})[ +.]+(?=[1-4udfbnUDFBqhA-Z])/, m => m[1] + '.')); // one or two stances
  take(/^(WS|WR)[ +]*(?=[1-4])/, m => m[1].toLowerCase());
  c = c.replace(/\s*,\s*/g, ',').replace(/\s*([+~:*])\s*/g, '$1').replace(/,+$/, '');
  return /^(?:qcf|qcb|hcf|hcb|[udfb]{1,2}|[UDFB]{1,2}|n|[1-4])\*?(?:[+,~:](?:qcf|qcb|hcf|hcb|[udfb]{1,2}|[UDFB]{1,2}|n|[1-4])\*?)*$/.test(c) && /[1-4]/.test(c) ? head + c : null;
}
/** "m (TJ), hh" is "m,h,h" and "m x3" is "m,m,m"; "!" can't be blocked, "th" is a throw. What isn't a hit is left out. */
export const levels7 = s => s.toLowerCase().replace(/special|parry|reversal|absorb/g, '?').replace(/^\W*throw\W*$/, 'th').replace(/\(.*?\)|\s/g, '').split(',').flatMap(p => p === 'th' ? ['th'] : /^!+$/.test(p) ? ['!'] : (m => m ? Array(+m[3] || 1).fill(m[1].match(/sm|[hml]/g).map(x => x + (m[2] ?? ''))).flat() : [])(/^((?:sm|[hml])+)(!)?(?:[x*](\d))?\??$/.exec(p))).join(',');
const num = s => /^\D*(\d+(?:~\d+)?)/.exec(s?.replace(/^(?:js|cs|pc|s|a)\d.*/, '') ?? '')?.[1] ?? '';
/** What a hit does to them, in one word, or the frames. JG and Launch both put them in the air. */
export const hit7 = s => { const t = (s ?? '').trim(); return !t || t === '-' ? '' : /^(launch|jg|tail)/i.test(t) ? 'Launch' : /^cs/i.test(t) ? 'Crumple' : /throw/i.test(t) ? 'Throw' : /^kn?d/i.test(t) ? 'Down' : /^sh/i.test(t) ? 'Stagger' : /^[+-]?\d/.test(t) ? t.replace(/^(?=[1-9])/, '+').split(/[~ (]/)[0].replace(/[a-z?]+$/i, '') : ''; };
const TAGS = [[/homing/i, 'hom'], [/power cr?u/i, 'pc'], [/ta[il]+ ?sp/i, 'ts'], [/rage art/i, 'ra'], [/rage drive/i, 'rd'], [/wall ?bou/i, 'wb'], [/wall cr/i, 'wc']];
export function move7(m) {
  const cmd = cmd7(m.command); if (!cmd) return null;
  const lv = levels7(m.hitLevel ?? ''), dmg = (m.damage ?? '').replace(/[^\d,]+/g, ',').replace(/,+/g, ',').replace(/^,|,$/g, ''), speed = num(m.startup), block = /^[+-]?\d/.test(m.block?.trim() ?? '') ? hit7(m.block) : '', hit = hit7(m.hit);
  if (!speed && !dmg && !hit) return null; // a way into a stance, with no numbers
  return [cmd, '', lv, dmg, speed && 'i' + speed, block === '+0' ? '0' : block, hit, hit7(m.counterHit), TAGS.filter(t => t[0].test(m.notes ?? '')).map(t => t[1]).join(' ')];
}

/** One line per fighter, in our words. */
const LINE = {
  akuma: "A Street Fighter guest. He jumps in, spends meter and cancels one attack into the next.",
  alisa: "Quick jabs, long kicks and a chainsaw stance that keeps you blocking.",
  anna: "Up close she makes you guess. Swing at the wrong time and she launches you.",
  "armor-king": "A wrestler with a real dash launcher. Fewer throws than King, better punishes.",
  asuka: "She waits for you to attack, then turns it around with parries and reversals.",
  bob: "Big but fast. Good pokes, safe moves and an answer for everything.",
  bryan: "Keeps you out, waits for one mistake and takes half your health for it.",
  claudio: "Simple and strong. Once he lands a Starburst, his best moves get better.",
  "devil-jin": "Electrics, a laser and some of the biggest combos in the game.",
  dragunov: "Walks you down with safe mids and a quick low until you crack.",
  eddy: "Dances between handstands and the floor, so half of your highs miss.",
  eliza: "A vampire with fireballs, cancels and a meter of her own.",
  fahkumram: "The longest arms and legs in the game, and he keeps you at the end of them.",
  feng: "Strong pokes, great lows and a sway that makes your best hit miss.",
  ganryu: "Sumo palms up close. Slow on his feet, heavy when he lands.",
  geese: "A Fatal Fury guest. He builds meter, reads your attack and cashes in.",
  gigas: "The biggest body in the game. He needs very few hits to win.",
  heihachi: "Electrics and a Hell Sweep, and no tricks around them. One hit pays a lot.",
  hwoarang: "Kick after kick from two stances. The hard part is knowing when it’s your turn.",
  "jack-7": "Long arms, safe jabs and heavy lows. He keeps you where he wants you.",
  jin: "An answer for everything: good pokes, a parry and strong punishes.",
  josie: "Walks forward kicking and hits very hard near a wall.",
  julia: "Carries you to the wall, then doesn’t let you leave.",
  katarina: "Easy to start with. One kick button already takes you a long way.",
  kazumi: "Solid pokes and a tiger. Simple, safe and good at every range.",
  kazuya: "One electric or one Hell Sweep and half your health is gone. Hard to play well.",
  king: "The throw specialist. His chains take half a health bar if you can’t break them.",
  kuma: "A bear. Huge body, huge paws and a crawl few people know how to fight. Panda plays the same.",
  kunimitsu: "Fast in, fast out. Small damage, but very hard to catch.",
  lars: "Flies in from far away and makes you guess between two stances.",
  law: "Big damage from one launch, a nasty slide and a parry for impatient people.",
  lee: "Stylish kicks that pay for perfect timing. Great if you love practice.",
  lei: "Five animal stances and a habit of lying on the floor. Few people know how to beat him.",
  leo: "Strong in front of you, stronger at the wall. A good move for every job.",
  leroy: "Patient. He catches your string halfway and hits back before you finish.",
  lidia: "Builds up in her stances, then goes through you with hard, safe mids.",
  lili: "Slips to the side and launches you for hitting the air.",
  "lucky-chloe": "Dances, rolls and hops. Very tricky if you have never met her.",
  marduk: "Tackles you to the ground and punches until you learn to get out.",
  "master-raven": "Teleports, turns her back on you and spins into fast hits.",
  miguel: "One stance and big hits. He hurts most when you attack at the wrong time.",
  negan: "Swings Lucille from far away. Slow, but every hit is huge.",
  nina: "Pressure that never ends, if your fingers can keep up.",
  noctis: "Reach like nobody else: swords, spears and a warp to close the gap.",
  paul: "One clean Deathfist and the round is half over.",
  shaheen: "Honest and solid. A good slide, a good launcher and safe mids.",
  steve: "No kicks. A boxer who ducks, weaves and catches you mid-attack.",
  xiaoyu: "Ducks under nearly everything. Fighting her is a quiz about her stances.",
  yoshimitsu: "A sword, a Flash that stops almost anything, and tricks nobody else would dare.",
  zafina: "Crawls under your attacks and hits from angles you don’t expect.",
};

/** "d/f 2 1 , f F WR 3" is "df+2,1 f,F,WR.3". */
export function combo7(raw) {
  return raw.replace(/&amp;/g, '&').replace(DIR, '$1$2').replace(/[()]/g, ' ').split(/ , |\s*\*\s*/).flatMap(part => {
    const out = []; let cur = '';
    const push = () => { if (cur) out.push(cur.replace(/\.$/, '')); cur = ''; };
    for (const w of part.trim().split(/\s+/)) {
      if (!w || w === ',' || w === '~') continue;
      if (/^dash$/i.test(w)) { push(); out.push('dash'); }
      else if (/^(W!|WB!)$/.test(w)) { push(); out.push('W!'); }
      else if (/^(F!|BB!)$/.test(w)) { push(); out.push('F!'); }
      else if (/^i?WS$/.test(w)) { push(); cur = 'ws'; }
      else if (/^e?wgf$/.test(w)) { push(); out.push(w === 'ewgf' ? 'f,n,d,df#2' : 'f,n,d,df+2'); }
      else if (/^EX\d?$/.test(w)) { push(); if (out.at(-1) !== 'EX') out.push('EX'); }
      else if (/^[A-Z][A-Z0-9]{1,4}$/.test(w) && !/^[UD][FB]$/.test(w)) { push(); cur = w + '.'; }
      else if (/^N$/.test(w)) cur += cur && !cur.endsWith('.') ? ',n' : 'n';
      else if (/^(u|d|f|b|uf|ub|df|db)$/i.test(w)) cur += (cur && !/(\.|ws)$/.test(cur) ? ',' : '') + w;
      else if (/^[1-4](\+[1-4])*$/.test(w)) cur += /[udfbn]$/i.test(cur) && !/ws$/.test(cur) ? '+' + w : (cur && !/(\.|ws)$/.test(cur) ? ',' : '') + w;
      else return ['?'];
    }
    push(); return out;
  }).join(' ');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = new URL('../app/data/', import.meta.url), dir = process.argv[2] ?? 'tekken7-cache', eight = new Map(JSON.parse(fs.readFileSync(new URL('tekken.json', root), 'utf8')).fighters.map(f => [f.id, f])); fs.mkdirSync(dir, { recursive: true });
  const cached = async (name, url) => { const f = path.join(dir, name); if (!fs.existsSync(f)) { const r = await fetch(url, { headers: { 'user-agent': 'parchrome-data' } }); if (!r.ok) throw Error(r.status + ' ' + url); fs.writeFileSync(f, await r.text()); await new Promise(ok => setTimeout(ok, 600)); } return fs.readFileSync(f, 'utf8'); };
  const ids = ['akuma', 'alisa', 'anna', 'armor-king', 'asuka', 'bob', 'bryan', 'claudio', 'devil-jin', 'dragunov', 'eddy', 'eliza', 'fahkumram', 'feng', 'ganryu', 'geese', 'gigas', 'heihachi', 'hwoarang', 'jack-7', 'jin', 'josie', 'julia', 'katarina', 'kazumi', 'kazuya', 'king', 'kuma', 'kunimitsu', 'lars', 'law', 'lee', 'lei', 'leo', 'leroy', 'lidia', 'lili', 'lucky-chloe', 'marduk', 'master-raven', 'miguel', 'negan', 'nina', 'noctis', 'paul', 'shaheen', 'steve', 'xiaoyu', 'yoshimitsu', 'zafina'];
  const fighters = [], moves = {}, combos = {}, lost = []; let all = 0;
  for (const id of ids) {
    const raw = JSON.parse(await cached(id + '.json', `https://tekkendocs.com/api/t7/${id}/framedata`)).framesNormal, seen = new Set(); all += raw.length;
    moves[id] = raw.map(m => { const r = move7(m); if (!r) lost.push(id + ': ' + m.command); return r; }).filter(r => r && !seen.has(r[0]) && seen.add(r[0]));
    const f = NEW[id] ? { name: NEW[id][0], style: NEW[id][1], ac: NEW[id][2] } : { name: eight.get(id).name, style: eight.get(id).style, ac: eight.get(id).ac }; fighters.push({ id, ...f, line: LINE[id], n: moves[id].length });
    const html = await cached(`combos-${KAGE[id] ?? id}.html`, `https://tekken7combo.kagewebsite.com/combos-${KAGE[id] ?? id}/`), list = html.split('<li class="combo-item').slice(1).map(li => {
      const badge = [...li.matchAll(/<span class="badge[^"]*"[^>]*>([\s\S]*?)<\/span>/g)].map(b => b[1].replace(/<[^>]+>/g, '').trim()), has = w => badge.some(b => b.toLowerCase() === w), n = re => +(re.exec(badge.join('|'))?.[1] ?? 0);
      return { no: n(/#(\d+)/), season: n(/SEASON PASS (\d)/), hits: n(/(\d+) hits/), dmg: n(/(\d+) damages/), art: has('rage art'), rage: has('rage'), wall: has('wall'), ch: has('counter hit'), back: has('back turned') || has('low parry'), text: combo7(/itemprop="text">([\s\S]*?)<\/p>/.exec(li)?.[1].trim() ?? '?') };
    }).filter(c => c.dmg > 20 && c.dmg < 200 && !/\?/.test(c.text) && c.text.split(' ').length > 2 && !c.back);
    const first = new Set(); // the newest season first, one combo per starter, a Rage Art only when there is little else
    combos[id] = list.sort((a, b) => b.season - a.season || a.art - b.art || b.dmg - a.dmg).filter(c => { const k = c.text.split(' ')[0] + c.wall + c.art; return !first.has(k) && first.add(k); }).slice(0, 6).sort((a, b) => b.dmg - a.dmg).map(c => [c.dmg, c.text, c.hits, [c.ch && 'counter', c.wall && 'wall', c.art ? 'art' : c.rage && 'rage'].filter(Boolean).join(' '), c.no, c.season]);
  }
  const date = new Date().toISOString().slice(0, 10), save = (n, d) => fs.writeFileSync(new URL(n, root), JSON.stringify(d));
  save('tekken7.json', { date, fighters }); save('tekken7-moves.json', moves); save('tekken7-combos.json', combos);
  console.log(`${fighters.length} fighters, ${Object.values(moves).flat().length} of ${all} moves, ${Object.values(combos).flat().length} combos, fewest ${Math.min(...Object.values(combos).map(c => c.length))}`);
  if (process.argv.includes('--lost')) console.log(lost.join('\n'));
}
