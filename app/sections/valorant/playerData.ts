// The player page's numbers (ported from valorant-player.js): turning the Worker's answers (HenrikDev's data)
// into games, per-game details from rounds + kills, and the per-agent / per-map sums. No drawing here; Player.tsx
// draws from these.

export const REGIONS = ['na', 'eu', 'ap', 'kr', 'latam', 'br']; // = the Worker's list
export const TABS = ['overview', 'matches', 'acts', 'agents', 'maps', 'weapons'];
export const NO_ROUNDS = ['deathmatch', 'teamdeathmatch']; // modes whose numbers would skew agent / map stats

export const num = (n: number, d = 0) => (Number.isFinite(n) ? n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) : '-');
export const pct = (a: number, b: number, d = 0) => (b ? num((a / b) * 100, d) + '%' : '-');
export const ratio = (a: number, b: number) => num(b ? a / b : a, 2);
export const slug = (s: string) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const modeKey = (s: unknown) => String(s || '').toLowerCase().replace(/[^a-z]/g, '');
export const sign = (n: number) => (n > 0 ? 'up' : n < 0 ? 'down' : '');
export const plus = (n: number) => (n > 0 ? '+' : '') + n;

// Riot ID rules = the Worker's cleanName / cleanTag
export const okName = (s: string) => /^[\p{L}\p{N} _.-]{3,16}$/u.test(s);
export const okTag = (s: string) => /^[\p{L}\p{N}]{3,5}$/u.test(s);

/* ---- ranks: 3 = Iron 1 ... 27 = Radiant (icons baked by the Ranks page) ---- */
const RANKS = ['Iron', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Ascendant', 'Immortal'];
export const tierName = (id?: number) => (id === 27 ? 'Radiant' : id! >= 3 && id! < 27 ? RANKS[Math.floor((id! - 3) / 3)] + ' ' + (((id! - 3) % 3) + 1) : 'Unranked');
// Elo = (tier - 3) x 100 + RR up to Ascendant 3; from Immortal 1 (2100) the RR just keeps counting
export const eloTier = (elo: number) => (elo >= 2100 ? 'Immortal+' : tierName(3 + Math.floor(elo / 100)));

/* ---- time ---- */
export const ago = (t: number) => {
  const s = (Date.now() - t) / 1000;
  if (!Number.isFinite(s)) return '';
  if (s < 3600) return Math.max(1, Math.round(s / 60)) + 'm ago';
  if (s < 86400) return Math.round(s / 3600) + 'h ago';
  if (s < 86400 * 30) return Math.round(s / 86400) + 'd ago';
  return new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
};
export const day = (t: number) => new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
export const mins = (ms: number) => (ms ? Math.round(ms / 60000) + ' min' : '');
export const clock = (ms: number) => Math.floor(ms / 60000) + ':' + String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
// Henrik's act ids: e<episode>a<act>. From 2025 Riot names acts by year: e10 = V25, e11 = V26 (valorant-weapons.json
// calls today's act "V26 Act VI" and Henrik calls it e11a6)
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
const actParts = (short?: string) => String(short || '').match(/^e(\d+)a(\d+)$/i)?.slice(1).map(Number) || null;
export const actName = (short?: string) => {
  const p = actParts(short);
  if (!p) return short || 'Unknown act';
  return p[0] >= 10 ? `V${p[0] + 15} Act ${ROMAN[p[1]] || p[1]}` : `Episode ${p[0]} · Act ${p[1]}`;
};
const actOrder = (a: Act, b: Act) => {
  const x = actParts(a.act) || [0, 0], y = actParts(b.act) || [0, 0];
  return x[0] - y[0] || x[1] - y[1];
};

/** The Riot ID in the address: /valorant/player/<name>-<tag>, or ?id=<name>-<tag> (GitHub Pages can't rewrite). */
export function idFromAddress(): { name: string; tag: string } | null {
  const seg = location.pathname.split('/valorant/player/')[1] || '';
  let raw = new URLSearchParams(location.search).get('id') || seg.replace(/\/$/, '');
  try {
    raw = decodeURIComponent(raw);
  } catch {
    return null;
  }
  const cut = raw.lastIndexOf('-'); // tags never hold a dash, names can
  if (cut < 1) return null;
  const name = raw.slice(0, cut).trim(), tag = raw.slice(cut + 1).trim();
  return okName(name) && okTag(tag) ? { name, tag } : null;
}
export const params = () => new URLSearchParams(location.search);
export function setParam(k: string, v: string) {
  const q = params();
  if (v) q.set(k, v);
  else q.delete(k);
  const s = q.toString();
  history.replaceState(history.state, '', location.pathname + (s ? '?' + s : '') + location.hash);
}

/* ---- agents: the agent pages' baked art + colours (/valorant-roster.json) ---- */
export interface Agent { id?: string; name: string; slug: string; role: string; ac: string; ac2: string }
export type Roster = Record<string, Agent>;
export const agentOf = (roster: Roster, id?: string, name?: string): Agent =>
  roster[String(id || '').toLowerCase()] || { id, name: name || 'Unknown', slug: '', role: '', ac: '#2a2c35', ac2: '#14151a' };
export const mapCard = (name: string) => `/images/valorant/maps/${slug(name)}-card.webp`;
export interface Gun { id?: string; name?: string; type?: string }
export const gunIcon = (w?: Gun) => (w?.id && w.type === 'Weapon' ? `https://media.valorant-api.com/weapons/${encodeURIComponent(w.id)}/killstreamicon.png` : '');

/* ---- the Worker's shapes (only what the page reads) ---- */
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
export interface Game {
  id: string; t: number; map: string; mode: string; mk: string; ag: Agent; res: 'w' | 'l' | 'd'; score: number[]; place?: number[] | null;
  k: number; d: number; a: number; acs: number; rounds: number; hs: number; bs: number; ls: number; dmg: number; dmgIn: number; tier?: number;
  len?: number; me?: Any; m?: Any; x?: Deep;
}
export interface Deep { kast: number; fk: number; fd: number; k3: number; k4: number; k5: number; atk: number[]; def: number[]; buys: Array<{ gun?: Gun; armor?: Gun; value: number }>; guns: Record<string, { w: Gun; n: number; dist: number[] }>; dist: number[] }

// one game from either source, the same shape: recent games keep their full match as .m
export function fromMatch(m: Any, puuid: string, roster: Roster): Game | null {
  const me = (m.players || []).find((p: Any) => p.puuid === puuid);
  if (!me) return null;
  const mine = (m.teams || []).find((t: Any) => t.team_id === me.team_id);
  const other = (m.teams || []).find((t: Any) => t.team_id !== me.team_id);
  // free-for-all (deathmatch): every player is their own "team" with a placement, only 1st has won
  const ffa = (m.teams || []).length > 2;
  const rounds = ffa ? 0 : (m.rounds || []).length || (mine?.rounds ? mine.rounds.won + mine.rounds.lost : 0);
  const won = mine?.won, lost = ffa ? !won : other?.won;
  const s = me.stats || {};
  return {
    id: m.metadata.match_id, t: Date.parse(m.metadata.started_at), map: m.metadata.map?.name || 'Unknown map',
    mode: m.metadata.queue?.name || m.metadata.queue?.id || 'Custom', mk: modeKey(m.metadata.queue?.name || m.metadata.queue?.id),
    ag: agentOf(roster, me.agent?.id, me.agent?.name), res: won ? 'w' : lost || (mine && mine.won === false && !other) ? 'l' : 'd',
    score: ffa ? [] : [mine?.rounds?.won, other?.rounds?.won], place: ffa && mine?.placement ? [mine.placement, m.teams.length] : null, k: s.kills || 0, d: s.deaths || 0, a: s.assists || 0, acs: s.score || 0,
    rounds, hs: s.headshots || 0, bs: s.bodyshots || 0, ls: s.legshots || 0, dmg: s.damage?.dealt ?? s.damage?.made ?? 0,
    dmgIn: s.damage?.received ?? 0, tier: me.tier?.id, len: m.metadata.game_length_in_ms, me, m,
  };
}
export function fromStored(x: Any, roster: Roster): Game {
  const s = x.stats || {}, meta = x.meta || {};
  const side = String(s.team || '').toLowerCase();
  const mine = x.teams?.[side], other = x.teams?.[side === 'red' ? 'blue' : 'red'];
  const has = Number.isFinite(mine) && Number.isFinite(other);
  return {
    id: meta.id, t: Date.parse(meta.started_at), map: meta.map?.name || 'Unknown map', mode: meta.mode || 'Custom', mk: modeKey(meta.mode),
    ag: agentOf(roster, s.character?.id, s.character?.name), res: !has ? 'd' : mine > other ? 'w' : mine < other ? 'l' : 'd',
    score: has ? [mine, other] : [], k: s.kills || 0, d: s.deaths || 0, a: s.assists || 0, acs: s.score || 0, rounds: has ? mine + other : 0,
    hs: s.shots?.head || 0, bs: s.shots?.body || 0, ls: s.shots?.leg || 0, dmg: s.damage?.made || 0, dmgIn: s.damage?.received || 0, tier: s.tier,
  };
}

// the Worker's slim matches carry distance; Henrik's full ones the positions it comes from (100 units = 1 m)
export function dist(k: Any): number | null {
  if (k.distance !== undefined) return k.distance;
  const at = (k.player_locations || []).find((l: Any) => l.player?.puuid === k.killer?.puuid);
  return at && k.location ? Math.hypot(at.location.x - k.location.x, at.location.y - k.location.y) / 100 : null;
}

/** A game's kills grouped by round, each round's in time order. */
export function killsByRound(m: Any): Record<string, Any[]> {
  const byRound: Record<string, Any[]> = {};
  (m.kills || []).forEach((k: Any) => (byRound[k.round] ||= []).push(k));
  return byRound;
}
export const roundKills = (byRound: Record<string, Any[]>, r: Any, i: number) =>
  (byRound[r.id ?? i] || []).slice().sort((a: Any, b: Any) => a.time_in_round_in_ms - b.time_in_round_in_ms);

// per-match numbers that need rounds + kills: KAST, first kills / deaths, multi-kills, sides, buys, weapon kills
export function deep(g: Game): Deep {
  const { m, me } = g;
  const id = me.puuid, team = me.team_id;
  const byRound = killsByRound(m);
  const out: Deep = { kast: 0, fk: 0, fd: 0, k3: 0, k4: 0, k5: 0, atk: [0, 0], def: [0, 0], buys: [], guns: {}, dist: [] };
  (m.rounds || []).forEach((r: Any, i: number) => {
    const ks = roundKills(byRound, r, i);
    const mine = ks.filter((k: Any) => k.killer?.puuid === id);
    const death = ks.find((k: Any) => k.victim?.puuid === id);
    const assisted = ks.some((k: Any) => (k.assistants || []).some((x: Any) => x?.puuid === id));
    // traded = a teammate killed my killer within 5 s
    const traded = death && ks.some((k: Any) => k.victim?.puuid === death.killer?.puuid && k.killer?.team === team && k.time_in_round_in_ms - death.time_in_round_in_ms <= 5000 && k.time_in_round_in_ms >= death.time_in_round_in_ms);
    if (mine.length || assisted || !death || traded) out.kast++;
    if (ks[0]?.killer?.puuid === id) out.fk++;
    if (ks[0]?.victim?.puuid === id) out.fd++;
    if (mine.length === 3) out.k3++;
    if (mine.length === 4) out.k4++;
    if (mine.length >= 5) out.k5++;
    mine.forEach((k: Any) => {
      // nameless kills (abilities without a name, the spike, fall damage) group by their type
      const raw = k.weapon || {};
      const w = raw.name ? raw : { name: raw.type === 'Bomb' ? 'Spike' : raw.type === 'Ability' ? 'Abilities' : 'Other', type: raw.type || '' };
      const e = (out.guns[raw.name ? raw.id || raw.name : 'x:' + w.name] ||= { w, n: 0, dist: [] });
      e.n++;
      const d = dist(k);
      if (Number.isFinite(d)) e.dist.push(d!), out.dist.push(d!);
    });
    // the side: the winners' role is given, mine is it or the other one
    const role = r.winning_team === team ? r.winning_team_role : r.winning_team_role === 'Attacker' ? 'Defender' : 'Attacker';
    const won = r.winning_team === team;
    if (role === 'Attacker') (out.atk[1]++, won && out.atk[0]++);
    else if (role === 'Defender') (out.def[1]++, won && out.def[0]++);
    const st = (r.stats || []).find((s: Any) => s.player?.puuid === id);
    if (st?.economy) out.buys.push({ gun: st.economy.weapon, armor: st.economy.armor, value: st.economy.loadout_value || 0 });
  });
  return out;
}

/* ---- rank: current / peak / this act (mmr v3, or v2's fields) ---- */
export interface Act { act?: string; games: number; wins: number; end?: number; best: number[]; lb?: number }
// Ascendant arrived in Episode 5 and moved Immortal and Radiant up 3 ids; acts before it keep the old ids (24 = Radiant)
export const tierIn = (id: number, season?: string) => (id >= 21 && /^e[1-4]a/.test(season || '') ? id + 3 : id);
export function rankNow(mmr3: Any, mmr: Any) {
  const c = mmr3?.current, p = mmr3?.peak, v2 = mmr;
  if (c) return { tier: c.tier?.id, rr: c.rr, change: c.last_change, elo: c.elo, lb: c.leaderboard_placement?.rank ?? c.leaderboard_placement, peak: tierIn(p?.tier?.id, p?.season?.short), peakSeason: p?.season?.short };
  const cd = v2?.current_data || {}, hi = v2?.highest_rank || {};
  return { tier: cd.currenttier, rr: cd.ranking_in_tier, change: cd.mmr_change_to_last_game, elo: cd.elo, lb: undefined, peak: tierIn(hi.tier, hi.season), peakSeason: hi.season };
}
export function acts(mmr3: Any, mmr: Any): Act[] {
  if (mmr3?.seasonal) return mmr3.seasonal.map((s: Any) => ({ act: s.season?.short, games: s.games, wins: s.wins, end: tierIn(s.end_tier?.id, s.season?.short), best: (s.act_wins || []).map((t: Any) => tierIn(t.id, s.season?.short)), lb: s.leaderboard_placement?.rank })).sort(actOrder);
  return Object.entries(mmr?.by_season || {}).filter(([, s]: Any) => !s.error && s.number_of_games).map(([k, s]: Any) => ({
    act: k, games: s.number_of_games, wins: s.wins, end: tierIn(s.final_rank, k), best: (s.act_rank_wins || []).map((t: Any) => tierIn(t.tier, k)),
  })).sort(actOrder);
}

/* ---- sums ---- */
export const sum = <T,>(arr: T[], f: (x: T) => number) => arr.reduce((a, g) => a + (f(g) || 0), 0);
export interface AgentSum { ag: Agent; n: number; w: number; k: number; d: number; a: number; acs: number; r: number; hs: number; sh: number; dmg: number; maps: Record<string, number>; casts: number[]; ct: number }
export function agentStats(games: Game[]): AgentSum[] {
  const by: Record<string, AgentSum> = {};
  games.forEach(g => {
    const key = g.ag.slug || g.ag.name;
    const e = (by[key] ||= { ag: g.ag, n: 0, w: 0, k: 0, d: 0, a: 0, acs: 0, r: 0, hs: 0, sh: 0, dmg: 0, maps: {}, casts: [0, 0, 0, 0], ct: 0 });
    e.n++;
    if (g.res === 'w') e.w++;
    e.k += g.k; e.d += g.d; e.a += g.a; e.acs += g.acs; e.r += g.rounds; e.hs += g.hs; e.sh += g.hs + g.bs + g.ls; e.dmg += g.dmg;
    e.maps[g.map] = (e.maps[g.map] || 0) + 1;
    const c = g.me?.ability_casts;
    if (c && g.rounds) (e.casts = [e.casts[0] + (c.grenade || 0), e.casts[1] + (c.ability1 || 0), e.casts[2] + (c.ability2 || 0), e.casts[3] + (c.ultimate || 0)]), (e.ct += g.rounds);
  });
  return Object.values(by).sort((a, b) => b.n - a.n || b.w - a.w);
}
export interface MapSum { map: string; n: number; w: number; k: number; d: number; acs: number; r: number; atk: number[]; def: number[]; ags: Record<string, { ag: Agent; n: number }> }
export function mapStats(games: Game[]): MapSum[] {
  const by: Record<string, MapSum> = {};
  games.forEach(g => {
    const e = (by[g.map] ||= { map: g.map, n: 0, w: 0, k: 0, d: 0, acs: 0, r: 0, atk: [0, 0], def: [0, 0], ags: {} });
    e.n++;
    if (g.res === 'w') e.w++;
    e.k += g.k; e.d += g.d; e.acs += g.acs; e.r += g.rounds;
    const k = g.ag.slug || g.ag.name;
    (e.ags[k] ||= { ag: g.ag, n: 0 }).n++;
    if (g.x) (e.atk[0] += g.x.atk[0]), (e.atk[1] += g.x.atk[1]), (e.def[0] += g.x.def[0]), (e.def[1] += g.x.def[1]);
  });
  return Object.values(by).sort((a, b) => b.n - a.n);
}

/** Kills per gun, kill distances and buys, from the recent games' kills + rounds. */
export function weaponStats(recent: Game[]) {
  const D = recent.filter(g => g.x);
  const guns: Record<string, { w: Gun; n: number; dist: number[] }> = {}, all: number[] = [], buys: Record<string, { w?: Gun; n: number }> = {}, armor = { Heavy: 0, Light: 0, None: 0 };
  let rounds = 0, value = 0;
  D.forEach(g => {
    Object.entries(g.x!.guns).forEach(([k, v]) => {
      const e = (guns[k] ||= { w: v.w, n: 0, dist: [] });
      e.n += v.n;
      e.dist.push(...v.dist);
    });
    all.push(...g.x!.dist);
    g.x!.buys.forEach(b => {
      rounds++;
      value += b.value;
      const n = b.gun?.name || 'Nothing';
      (buys[n] ||= { w: b.gun, n: 0 }).n++;
      const ar = /heavy/i.test(b.armor?.name || '') ? 'Heavy' : /light|regen/i.test(b.armor?.name || '') ? 'Light' : 'None';
      armor[ar]++;
    });
  });
  const kills = Object.values(guns).reduce((a, e) => a + e.n, 0);
  let list = Object.values(guns).sort((a, b) => b.n - a.n);
  if (list.length > 13) {
    const rest = list.slice(12);
    list = [...list.slice(0, 12), { w: { name: `${rest.length} more`, type: 'Everything else' }, n: rest.reduce((a, e) => a + e.n, 0), dist: rest.flatMap(e => e.dist) }];
  }
  return { kills, list, dist: all, buys: Object.entries(buys).sort((a, b) => b[1].n - a[1].n).slice(0, 8), armor, rounds, value };
}
export const avg = (arr: number[]) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : NaN);

/** Per-player numbers the scoreboard needs from kills: first kills, multi-kills, KAST. */
export function boardNumbers(m: Any) {
  const rounds = m.rounds || [], players = m.players || [];
  const per: Record<string, { fk: number; mk: number; kast: number }> = {};
  players.forEach((p: Any) => (per[p.puuid] = { fk: 0, mk: 0, kast: 0 }));
  const byRound = killsByRound(m);
  rounds.forEach((r: Any, i: number) => {
    const ks = roundKills(byRound, r, i);
    if (ks[0]?.killer && per[ks[0].killer.puuid]) per[ks[0].killer.puuid].fk++;
    const cnt: Record<string, number> = {};
    ks.forEach((k: Any) => k.killer && (cnt[k.killer.puuid] = (cnt[k.killer.puuid] || 0) + 1));
    Object.entries(cnt).forEach(([p, n]) => n >= 3 && per[p] && per[p].mk++);
    players.forEach((p: Any) => {
      const death = ks.find((k: Any) => k.victim?.puuid === p.puuid);
      const did = ks.some((k: Any) => k.killer?.puuid === p.puuid || (k.assistants || []).some((x: Any) => x?.puuid === p.puuid));
      const traded = death && ks.some((k: Any) => k.victim?.puuid === death.killer?.puuid && k.killer?.team === p.team_id && k.time_in_round_in_ms >= death.time_in_round_in_ms && k.time_in_round_in_ms - death.time_in_round_in_ms <= 5000);
      if (did || !death || traded) per[p.puuid].kast++;
    });
  });
  return { per, byRound };
}

/* ---- the last players you opened (localStorage vl-recent) ---- */
export interface Recent { n: string; t: string; card: string }
export function readRecent(): Recent[] {
  try {
    return (JSON.parse(localStorage.getItem('vl-recent') || '[]') as Recent[]).filter(x => okName(x.n) && okTag(x.t));
  } catch {
    return [];
  }
}
export function remember(n: string, t: string, card: string) {
  try {
    const list = [{ n, t, card }, ...readRecent().filter(x => (x.n + '#' + x.t).toLowerCase() !== (n + '#' + t).toLowerCase())].slice(0, 6);
    localStorage.setItem('vl-recent', JSON.stringify(list));
  } catch {
    /* private mode: nothing to remember */
  }
}
