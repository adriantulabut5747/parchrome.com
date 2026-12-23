// The timestamps in a lineup video's description -> [title, start, end, ability key, side, site] rows.
// Creators write them their own way ("ATT A Site 2", "ZERO/point: A Lobby to B", "Defender Sova Lineups: 4:02").
const STAMP = /\(?\b(?:(\d+):)?(\d{1,2}):(\d\d)\b\)?/;
const SKIP = /^\(?(intro(duction)?|outt?ro|finished|(final )?thoughts|set ?up disclaimer|end|gameplay|thanks?|like and|join|subscribe|music|examples|core ideas|summary|where to play|general knowledge|(extra|overall|advanced)( setup)? tips)\b|\b(clips|summary)$|\bintro$|\blineups you need\b/i;
const TITLE = /\blineups (on|for)\b|^(all|best|new) .*\blineups\b|^\S+ (\S+ )?lineups( \S+)?$/i; // the video's own name, on its first stamp
const ABILITY = {
  sova: [['Q', /shock/i]], fade: [['Q', /seize/i]], brimstone: [], gekko: [],
  viper: [['C', /molly|snake ?bite/i], ['E', /\bwalls?\b(?! ?bang)|toxic screen/i], ['Q', /smoke|orb\b|poison|one.?way/i], ['X', /\bult/i]],
  yoru: [['C', /fakeout|clone/i], ['Q', /flash(?!\w* ?tp)|blindside/i], ['E', /\btp|gatecrash|teleport/i], ['X', /\bult/i]],
  cypher: [['C', /trip/i], ['Q', /cage|one.?way/i], ['E', /\bcam/i]],
  killjoy: [['C', /molly|line.?up|swarm/i], ['Q', /alarm ?bot/i], ['E', /turret/i], ['X', /\bult|lockdown/i]],
  phoenix: [['C', /\bwall/i], ['E', /flash/i]],
  vyse: [['C', /vine/i], ['Q', /wall|shear/i], ['E', /flash|rose/i], ['X', /\bult/i]],
  deadlock: [['C', /wall|mesh/i], ['Q', /trap|sensor/i], ['E', /grav ?net/i], ['X', /\bult/i]],
  'kay-o': [['C', /frag\/?ment|molly/i], ['Q', /flash/i], ['E', /zero\/?point|knife/i]],
  omen: [['C', /\btp|teleport|shrouded/i], ['Q', /paranoia|flash|blind/i], ['E', /smoke|one.?way|dark cover/i], ['X', /\bult/i]],
  sage: [['C', /\bwall|barrier/i], ['Q', /slow/i]],
  jett: [['C', /smoke|cloudburst/i], ['Q', /updraft/i], ['E', /\bdash|tailwind/i], ['X', /\bult/i]],
  raze: [['C', /\bboom ?bot|\bbot\b/i], ['Q', /satchel|blast ?pack/i], ['E', /nade|paint/i], ['X', /\bult|showstopper/i]],
  breach: [['C', /aftershock/i], ['Q', /flash/i], ['E', /fault|stun/i], ['X', /\bult|thunder/i]],
  reyna: [['C', /leer|flash/i]],
  skye: [['Q', /\bdog|tiger|trailblazer/i], ['E', /flash|bird|hawk|guiding/i], ['X', /\bult|seeker/i]],
  astra: [['C', /suck|gravity|\bpull/i], ['Q', /stun|pulse/i], ['E', /smoke|nebula|one.?way/i], ['X', /\bult|\bwall|divide/i]],
  chamber: [['C', /\btrap|\btrip|trademark/i], ['E', /\btp|teleport|rendezvous/i]],
  neon: [['C', /\bwall|fast lane/i], ['Q', /stun|bolt|concuss/i], ['E', /slide/i], ['X', /\bult|overdrive/i]],
  harbor: [['C', /storm surge/i], ['Q', /high tide|\bwall/i], ['E', /cove|smoke/i], ['X', /\bult|reckoning/i]],
  iso: [['C', /\bwall|contingency/i], ['Q', /undercut/i], ['X', /\bult|kill contract/i]],
  clove: [['Q', /meddle|decay/i], ['E', /smoke|ruse|one.?way/i], ['X', /\bult/i]],
  tejo: [['C', /drone/i], ['Q', /special delivery|stun|sticky/i], ['E', /salvo|missile|rocket/i], ['X', /\bult|armageddon/i]],
  waylay: [['C', /saturate/i], ['Q', /lightspeed|\bdash/i], ['E', /refract/i], ['X', /\bult|convergent/i]],
  veto: [['C', /\btp|teleport|crosscut/i], ['Q', /chokehold|molly/i], ['E', /interceptor/i], ['X', /\bult|evolution/i]],
  miks: [['C', /m.?pulse|stun|concuss/i], ['E', /smoke|waveform/i], ['X', /\bult|bassquake/i]],
  hush: [['Q', /flash/i], ['E', /displacement/i], ['X', /\bult|suspension/i]],
};
const AGENTS = Object.keys(ABILITY).map(a => a.replace('kay-o', 'kay\\/?o')).join('|');
const HEAD = new RegExp(String.raw`^(?:(?:att(?:ack(?:er|ing)?)?|def(?:en[cs]e|end(?:er|ing)?)?|side|AGENTS|every|flash|knife|molly|lineups?|\(?(?:zero|flash|frag)\/(?:point|drive|ment)\)?|shock dart|on \w+)[\s,:]*)+$`.replace('AGENTS', AGENTS), 'i');
export const USUAL = { sova: 'E', fade: 'E', brimstone: 'Q', gekko: 'C', viper: 'C', phoenix: 'Q', clove: 'Q', sage: 'C', miks: 'C', neon: 'Q', skye: 'E' }; // when the line names none; the others stay open
const SENTINELS = ['cypher', 'killjoy', 'vyse', 'deadlock', 'chamber', 'veto'];

const abilityIn = (agent, s) => ABILITY[agent].map(([k, re]) => [k, s.search(re)]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1])[0]?.[0] || '';
const sideIn = s => (/^\W*att|\battack/i.test(s) ? 'A' : /^\W*def(?!ault|use)|\bdefen[sdc]/i.test(s) ? 'D' : '');
const sideMeant = (s, agent) => (/plant (denial|prevention)|anti.?(plant|execute)|retake|support/i.test(s) ? 'D' : /post.?plant|after.?plant|execute|defuse|deactivation/i.test(s) ? 'A'
  : SENTINELS.includes(agent) && /setup|\bcam|trip|cage|one.?way|turret|flank/i.test(s) ? 'D' : ''); // what a sentinel leaves on a site guards it

function siteIn(s) {
  const t = s.replace(/\(.*?\)/g, ' ').replace(/BSite/, 'B Site');
  const at = t.split(/ to /i)[1] ?? t.split(/ from /i)[0]; // "A Lobby to C" lands on C, "B Default from Mid" on B
  for (const x of [at, t]) {
    const m = x.match(/\b([ABC])\b(?! \w+ing\b)|\b(mid|middle)\b/i);
    if (m && (m[2] || m[1] === m[1].toUpperCase())) return m[2] ? 'M' : m[1];
  }
  return '';
}

const clean = (s, map) => s
  .replace(/^\[(.*)\]$/, '$1').replace(/^(attack|def[ae]n[cs]e)\s*[-–:]\s*/i, '').replace(/\*/g, '').replace(/^\s*(ATT|DEF|SHOCK)\s+/, '').replace(/\[(.*?)\]/g, '($1)')
  .replace(new RegExp(`^${map} (attack|defense|defence)?\\s*-?\\s*`, 'i'), '')
  .replace(/^(ZERO\/point|FLASH\/drive|FRAG\/ment)\s*:\s*/i, '')
  .replace(/^(attack|defend)(er|ing) (?!side\b)/i, '').replace(/ ?- +(attacker|defender) /i, ' ')
  .replace(/\bBSite\b/, 'B Site').replace(/\b([ABC])-(?=[a-z]{2})/gi, '$1 ').replace(/\bSite ([ABC])\b[:,]?/i, '$1 Site').replace(/^([ABC] \w+)[:,] /, '$1 ')
  .replace(/Prevention of Deactivation\s*-?|Defuse Prevention/i, 'Defuse Denial').replace(/Plant Prevention/i, 'Plant Denial')
  .replace(/\btp'?s\b/i, 'teleports').replace(new RegExp(` on ${map}$`, 'i'), '').replace(/ \| .*/, '')
  .replace(/^([ABC])$/, '$1 site').replace(/^([ABC]) [-–] /, '$1 ')
  .replace(/recon ?volt/i, 'Recon Bolt').replace(/\b0(\d)\b/g, '$1').replace(/ ?#(?=\d)/g, ' ')
  .replace(/\b[A-Z]{4,}\b(?!\/)/g, w => w[0] + w.slice(1).toLowerCase()).replace(/\b(ULT|MID|GOD|TOP|OFF|FROM|FOR)\b/g, w => w[0] + w.slice(1).toLowerCase())
  .replace(/\s+/g, ' ').replace(/^[\s\-–:|]+|[\s\-–:|!]+$/g, '').replace(/^[a-z]/, c => c.toUpperCase());

/** One map's part of an "every map" video's description: its own lines, and bare stamps where the others start. */
export function onlyMap(desc, map, maps) {
  const names = maps.join('|');
  const heading = new RegExp(`^(?:\\d+\\.\\s*)?(\\([CQEX]\\) )?(?:\\S+ (?:lineups?|setups?) |site entries – )?(${names})(?=\\b|lineups)[\\s:.\\-–|]*`, 'i');
  let now = '', chapters = false; // chapters: the maps carry the stamps, so a stamped line without a map ends one
  return desc.split('\n').flatMap(raw => {
    const stamp = raw.match(STAMP)?.[0] || '';
    const text = raw.replace(STAMP, '').replace(/^[\s\-–:|]+|\s+$/g, '');
    const m = text.match(heading);
    if (m && (stamp || m[0].length === text.length)) { now = m[2].toLowerCase(); chapters = !!stamp; } // a sentence that starts with a map is no heading
    else if (!stamp) return [text]; // may be a side or an ability
    if (now !== map || (chapters && !m)) return [stamp && `${stamp} End`];
    return [`${stamp} ${m ? (m[1] || '') + (text.slice(m[0].length).replace(/^(lineups?|setups?)\W*$/i, '') || 'Every lineup') : text}`];
  }).join('\n');
}

export function lineups(desc, { agent, map, length }) {
  const marks = [];
  let side = '', key = '', first = '', before = 0;
  for (const raw of desc.split('\n')) {
    const m = raw.match(STAMP);
    const named = raw.match(/\(([CQEX])\) /)?.[1]; // "(E) Bind"
    const text = raw.replace(STAMP, '').replace(/^\s*[-–]\s*\d+:\d\d/, '').replace(/^[\s\-–:|]*(\([CQEX]\) )?|[\s\-–:|!]+$/g, '').replace(/^[abc] /, c => c.toUpperCase())
      .replace(new RegExp(`^${agent} (?=\\S)`, 'i'), '');
    const tool = named || abilityIn(agent, text);
    const start = m && +(m[1] || 0) * 3600 + +m[2] * 60 + +m[3];
    const lead = text.match(/^(attack|defen[cs]e)\s*,\s*(.+)$/i); // "Defense, ZERO/point: A to A Main" is a heading and a lineup
    if (text && (HEAD.test(m ? text : text.replace(/^[ABC] /, '')) || lead)) { // "A DEFENSE" over a list
      if (sideIn(text)) { side = sideIn(text); if (!first) { first = side; before = marks.length; } }
      if (tool) key = tool;
      // a stamped heading is only a card between lineups, unless it runs long: then the lineups are inside it
      if (!lead) { if (m) marks.push({ start, card: true, title: clean(text, map), key: tool || USUAL[agent] || '', side: sideIn(text), site: '' }); continue; }
    }
    if (!m) continue;
    const line = lead ? lead[2] : text;
    const lineSide = sideIn(line.replace(/\b(attack(er)?|defender) side\b/gi, '')); // "A Default from Attacker Side" names a place
    if (/^(ZERO|FLASH|FRAG)\//i.test(line)) key = tool;
    const name = line.replace(/\*/g, '');
    if (!line || name.toLowerCase() === map || SKIP.test(name) || (!start && TITLE.test(name))) { marks.push({ start }); continue; }
    marks.push({ start, title: clean(line, map), key: tool || key || USUAL[agent] || '', side: lineSide || (/^SHOCK /.test(line) ? '' : side) || sideMeant(line, agent), said: !!lineSide, site: siteIn(line) });
  }
  // the first half has no heading of its own when only "Defender lineups" is announced
  if (first) for (const x of marks.slice(0, before)) if (x.title && !x.said) x.side = first === 'A' ? 'D' : 'A';
  marks.sort((a, b) => a.start - b.start);
  const seen = {};
  return marks.flatMap((x, i) => {
    const end = marks[i + 1]?.start ?? length;
    if (!x.title || end - x.start < (x.card ? 15 : 4)) return [];
    const same = [x.title, x.key, x.side].join();
    seen[same] = (seen[same] || 0) + 1;
    return [[seen[same] > 1 ? `${x.title} (${seen[same]})` : x.title, x.start, end, x.key, x.side, x.site]];
  });
}
