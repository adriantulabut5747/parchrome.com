// Refreshes "What's new" on the Mobile Legends lobby: app/data/ml-feed.json, and a picture per league team in app/sections/ml/art/t/.
//   patch    every hero and map change of the newest patch (Rone Arena API, credited on the page)
//   game     the version in the store and its own notes (App Store)
//   videos   the five newest full videos of the official channel, no Shorts (YouTube)
//   news     the newest posts of the official news page (Moonton)
//   leagues  standings and winners of the four MPL leagues Rone Arena covers
// Usage: node scripts/ml-feed.mjs. A part that does not answer keeps what it had. .github/workflows/ml-feed.yml runs it every three hours and
// puts the file on the branch `ml-feed`, where the built site looks for a newer one than its own (Events.tsx).
import fs from 'node:fs';

const FILE = new URL('../app/data/ml-feed.json', import.meta.url), ART = new URL('../app/sections/ml/art/t/', import.meta.url);
const LIVE = 'https://raw.githubusercontent.com/adriantulabut5747/parchrome.com/ml-feed/ml-feed.json';
const ask = async (url, init) => {
  const r = await fetch(url, { headers: { 'user-agent': 'fan-page-build/1.0', 'content-type': 'application/json' }, signal: AbortSignal.timeout(40000), ...init });
  if (!r.ok) throw new Error(`${r.status} from ${url}`);
  return r;
};
const rone = async path => (await ask('https://arena.rone.dev/api/' + path)).json();
const day = t => new Date(t).toISOString().slice(0, 10);
const tidy = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\bExp Lane\b/g, 'EXP Lane').replace(/\s*[—–]\s*(?=[A-Z])/g, ', ').replace(/\s+/g, ' ').trim();

/** [part, stat, before, after] for a number that moved, [part, words] for the rest. The page shows the first few and counts the others. */
const linesOf = e => {
  const parts = [{ name: '', changes: e.changes, notes: [] }, ...e.parts];
  return [...parts.flatMap(p => p.changes.map(c => (c.before ? [p.name, c.stat, c.before, c.after] : [p.name, c.text]))), ...parts.flatMap(p => p.notes.map(n => [p.name, n]))].map(l => l.map(x => tidy(x ?? '')));
};
const parts = {
  async patch() {
    const { data: p } = await rone('patches/latest');
    // "all" leaves out what only counts in one mode or above Mythical Honor; the battlefield effects belong to a mode too, but are not marked
    const list = p.sections.filter(s => ['hero', 'battlefield'].includes(s.kind) && s.scope === 'all' && !/^Battlefield Effect/.test(s.title)).flatMap(s => s.entries)
      .filter(e => e.change).map(e => ({ ...(e.hero_id ? { id: e.hero_id } : {}), n: tidy(e.name), k: e.change, say: tidy(e.notes[0] ?? ''), ch: linesOf(e) }));
    if (!list.length) throw new Error(`patch ${p.version} has no list`);
    return { v: p.version, on: day(p.date), post: p.post_id, list };
  },
  async game() {
    const [g] = (await (await ask('https://itunes.apple.com/lookup?id=1160056295&country=ph')).json()).results;
    return { v: g.version, on: g.currentVersionReleaseDate.slice(0, 10), notes: g.releaseNotes.split('\n').map(l => tidy(l.replace(/^\d+\.\s*/, '')).match(/^.+?[.!](?= |$)/)?.[0] ?? '').filter(Boolean) };
  },
  async videos(had = []) {
    const xml = await (await ask('https://www.youtube.com/feeds/videos.xml?channel_id=UCqmld-BIYME2i_ooRTo1EOg')).text();
    const now = xml.split('<entry>').slice(1).filter(e => !e.includes('/shorts/')).map(e => {
      const [t, ...sub] = tidy(e.match(/<title>([^<]*)/)[1]).split(/\s*\|\s*/).filter(x => !/^(Mobile Legends: Bang Bang|MLBB)$/.test(x));
      return { id: e.match(/<yt:videoId>([^<]+)/)[1], t, sub: sub.join(', '), on: e.match(/<published>(.{10})/)[1] };
    });
    // some days bring only Shorts: the list fills up with the ones it had
    return [...now, ...had.filter(v => !now.some(x => x.id === v.id))].slice(0, 5);
  },
  async news() {
    const r = await ask('https://api.gms.moontontech.com/api/gms/source/2669606/2672947', { method: 'POST', body: JSON.stringify({ pageSize: 30, pageIndex: 1,
      filters: [{ field: 'channel', operator: 'hasAnyOf', value: [2678958] }, { field: 'title.(i18n)', operator: 'contain', value: '/.*/' }, { field: 'title.(i18n)', operator: 'notEmpty' }],
      sorts: [{ data: { field: 'start_time', order: 'desc' }, type: 'sequence' }], fields: ['id', 'start_time', 'title'] }) });
    const all = (await r.json()).data.records.map(x => ({ id: x.id, t: tidy(x.data.title).replace(/\s*\([\d-]+\)$/, '').replace('PATCH NOTES', 'patch notes'), on: day(x.data.start_time) }));
    // the weekly list of punished players would fill the whole column: only its newest one stays
    return all.filter((a, k) => all.findIndex(b => b.t === a.t) === k).slice(0, 3);
  },
  async leagues() {
    const m8 = JSON.parse(fs.readFileSync(new URL('../app/data/ml-m8.json', import.meta.url), 'utf8')).teams;
    // some leagues shout their names: "ALTER EGO ESPORTS"
    const calm = (n, code) => (n === n.toUpperCase() && n.includes(' ') ? n.split(' ').map(w => (w === 'BY' ? 'by' : w === code || w.length < 3 || !/[AEIOU]/.test(w) ? w : w[0] + w.slice(1).toLowerCase())).join(' ') : n);
    const out = [];
    for (const [k, name] of [['PH', 'Philippines'], ['ID', 'Indonesia'], ['MY', 'Malaysia'], ['KH', 'Cambodia']]) {
      const at = `esports/${k.toLowerCase()}/`, [{ standings }, { teams }, { days }] = [await rone(at + 'standings'), await rone(at + 'teams'), await rone(at + 'playoffs')];
      const full = c => calm([...teams, ...standings.map(s => s.team)].find(t => t.name === c && t.full_name)?.full_name ?? c, c);
      const games = days.flatMap(d => d.matches).sort((a, b) => a.start_at.localeCompare(b.start_at)), last = games.at(-1), over = last && games.every(g => g.status === 'finished');
      const [w, l] = over && last.winner === 'team1' ? [1, 2] : [2, 1];
      // Malaysia's final never got its score there: the team that came to M8 as its first won it
      const late = last && Date.now() - Date.parse(last.start_at) > 2 * 864e5, first = late && m8.find(t => t.via[0] === 'MPL ' + name && t.via[1] === 1)?.n;
      out.push({ k, name, won: over ? { n: full(last['team' + w].name), score: `${last['score' + w]} to ${last['score' + l]}`, over: full(last['team' + l].name), on: last.start_at.slice(0, 10) } : first ? { n: first } : null,
        rows: standings.map(s => [s.team.name, full(s.team.name), s.match_wl.win, s.match_wl.lose]) });
      fs.mkdirSync(ART, { recursive: true });
      for (const { team: t } of standings) {
        const file = new URL(`${k}-${t.name}.webp`, ART);
        if (!fs.existsSync(file) && t.logo) fs.writeFileSync(file, Buffer.from(await (await ask(t.logo + '&w=80&h=80&fit=contain&output=webp')).arrayBuffer()));
      }
    }
    return out;
  },
};

const own = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {};
const live = await ask(LIVE).then(r => r.json()).catch(() => ({})); // the branch can be ahead of the file in this copy
const had = (live.at ?? '') > (own.at ?? '') ? live : own;
const names = Object.keys(parts), got = await Promise.allSettled(names.map(k => parts[k](had[k])));
got.forEach((g, k) => console.log(names[k], g.status === 'fulfilled' ? 'ok' : 'kept as it was: ' + g.reason.message));
if (got.every(g => g.status === 'rejected')) process.exit(1);
const all = { at: new Date().toISOString(), ...Object.fromEntries(names.map((k, n) => [k, got[n].value ?? had[k]])) };
// one hero, video or league to a line, so a refresh reads as a short diff
const row = v => (Array.isArray(v) ? '[\n' + v.map(x => '  ' + JSON.stringify(x)).join(',\n') + '\n ]' : v?.list ? JSON.stringify({ ...v, list: 0 }).replace('"list":0', () => '"list":' + row(v.list)) : JSON.stringify(v));
fs.writeFileSync(FILE, '{\n' + Object.entries(all).map(([k, v]) => ` ${JSON.stringify(k)}: ${row(v)}`).join(',\n') + '\n}\n');
