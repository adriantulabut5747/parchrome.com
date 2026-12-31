// The votes on the Elden Ring boss tier list (app/sections/eld/tierVotes.ts). GET gives the totals, POST saves one visitor's answers about one boss.
// To put it online: `wrangler d1 create boss-votes`, its id into wrangler.toml, `wrangler d1 execute boss-votes --remote --file schema.sql`,
// `wrangler secret put SALT` (any long random text), `wrangler deploy`, then build the site with VITE_BOSS_VOTES=<its address>.

/** The expansion's bosses answer with a Scadutree blessing (0 to 20) and not a level. A test holds both lists against the page's. */
export const DLC = ['last-dlc-boss', 'bayle', 'messmer', 'gaius', 'rellana', 'dancing-lion'];
export const BASE = ['malenia', 'maliketh', 'elden-beast', 'mohg', 'placidusax', 'hoarah-loux', 'godskin-duo', 'radahn', 'margit', 'fire-giant', 'morgott', 'rykard', 'godrick', 'rennala'];
/** So many visitors from one address may vote on the same boss: a family or a dorm can, a script can't fill the list. */
const SHARED = 10;
const OURS = /^https:\/\/((www\.)?parchrome\.com|parchrome\.netlify\.app)$|^http:\/\/(localhost|127\.0\.0\.1):\d+$/;

const say = (body, status, origin, more) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'access-control-allow-origin': OURS.test(origin) ? origin : 'https://parchrome.com', vary: 'Origin', ...more } });
const whole = (x, lo, hi) => x === undefined || (Number.isInteger(x) && x >= lo && x <= hi);

async function totals(db) {
  const [t, lv, n, fav] = await db.batch([
    db.prepare('SELECT boss, tier AS k, COUNT(*) AS c FROM votes WHERE tier IS NOT NULL GROUP BY boss, tier'),
    db.prepare(`SELECT boss, CASE WHEN boss IN (${DLC.map(b => `'${b}'`)}) THEN lv ELSE lv / 10 END AS k, COUNT(*) AS c FROM votes WHERE lv IS NOT NULL GROUP BY 1, 2`),
    db.prepare('SELECT boss, tries AS k, COUNT(*) AS c FROM votes WHERE tries IS NOT NULL GROUP BY boss, tries'),
    db.prepare('SELECT boss, COUNT(*) AS c FROM votes WHERE fav = 1 GROUP BY boss'),
  ]);
  const b = {}, at = s => (b[s] ??= { t: [0, 0, 0, 0, 0], lv: {}, n: [0, 0, 0, 0, 0] });
  for (const r of t.results) at(r.boss).t['SABCD'.indexOf(r.k)] = r.c;
  for (const r of lv.results) at(r.boss).lv[r.k] = r.c;
  for (const r of n.results) at(r.boss).n[r.k] = r.c;
  return { b, fav: Object.fromEntries(fav.results.map(r => [r.boss, r.c])) };
}

async function vote(req, env, origin) {
  if (!OURS.test(origin)) return say({ error: 'Not from our site' }, 403, origin);
  const text = await req.text();
  let v; try { v = text.length < 500 && JSON.parse(text); } catch { /* answered below */ }
  const dlc = DLC.includes(v?.boss);
  if (!v || !/^[0-9a-f-]{36}$/.test(v.id) || !(dlc || BASE.includes(v.boss)) || !(v.t === undefined || ['S', 'A', 'B', 'C', 'D'].includes(v.t)) || !whole(v.lv, dlc ? 0 : 1, dlc ? 20 : 713) || !whole(v.n, 0, 4)) return say({ error: 'Not a vote' }, 400, origin);
  // The address itself is never kept, only a mix of it with our secret.
  const mix = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(env.SALT + req.headers.get('cf-connecting-ip'))), who = [...new Uint8Array(mix)].slice(0, 12).map(x => x.toString(16).padStart(2, '0')).join('');
  const same = await env.DB.prepare('SELECT COUNT(*) AS c FROM votes WHERE boss = ? AND who = ? AND id <> ?').bind(v.boss, who, v.id).first();
  if (same.c >= SHARED) return say({ error: 'Enough votes from here' }, 429, origin);
  const all = [env.DB.prepare('INSERT INTO votes (id, boss, who, tier, lv, tries, fav) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (id, boss) DO UPDATE SET who = excluded.who, tier = excluded.tier, lv = excluded.lv, tries = excluded.tries, fav = excluded.fav')
    .bind(v.id, v.boss, who, v.t ?? null, v.t ? v.lv ?? null : null, v.t ? v.n ?? null : null, v.fav === true ? 1 : 0)];
  if (v.fav === true) all.unshift(env.DB.prepare('UPDATE votes SET fav = 0 WHERE id = ?').bind(v.id)); // one favorite each
  await env.DB.batch(all);
  return say({ ok: true }, 200, origin);
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('origin') ?? '';
    if (req.method === 'POST') return vote(req, env, origin);
    if (req.method !== 'GET') return say({ error: 'GET or POST' }, 405, origin);
    return say(await totals(env.DB), 200, origin, { 'cache-control': 'public, max-age=300' });
  },
};
