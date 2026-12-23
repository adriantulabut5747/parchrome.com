// What a visitor typed or pasted into the Player Tracker's one search field, read as a tag, a clan name or
// both. Test: tests/coc.test.mjs.

/** "#abc o" -> "ABC0"; null if it isn't a real tag (tags only use 0289PYLQGRJCUV). Same rules as cleanTag in
 * cloudflare/coc-api/worker.js. */
export function cleanTag(raw: unknown): string | null {
  const t = String(raw || '').toUpperCase().replace(/O/g, '0').replace(/[^0-9A-Z]/g, '');
  return /^[0289PYLQGRJCUV]{3,12}$/.test(t) ? t : null;
}

export type Lookup = { tag: string | null; name: string | null; badTag: boolean };

/** A "#" or the game's own share link means a tag. Without one, "LULU" may be a tag or a clan's name, so it's both. */
export function readLookup(raw: string): Lookup {
  const s = raw.trim();
  const link = s.match(/[?&]tag=(?:%23|#)?([0-9a-z]+)/i);
  if (link || s.startsWith('#')) {
    const tag = cleanTag(link ? link[1] : s);
    return { tag, name: null, badTag: !tag };
  }
  return { tag: /^[0-9a-z]+$/i.test(s) ? cleanTag(s) : null, name: s.length >= 3 ? s : null, badTag: false };
}

/** The game's name search puts look-alikes and empty clans anywhere: exact names first, then the strongest. */
export function rankClans<C extends { name: string; clanPoints: number }>(clans: C[], name: string): C[] {
  const exact = (c: C) => Number(c.name.toLowerCase() === name.trim().toLowerCase());
  return [...clans].sort((a, b) => exact(b) - exact(a) || b.clanPoints - a.clanPoints);
}
