// Reads a player's page and a name search from Wavu Wank (wank.wavu.wiki), the only place that keeps Tekken 8 games. There is no
// data feed for one player, so the numbers are picked out of the page. It is asked only when a visitor looks somebody up.
// Checked by tests/tekken.test.mjs. If their page changes, that test's sample shows what this expects.
export interface Found { code: string; name: string }
export interface Rated { fighter: string; rating: number; games: number; seen: number; sure: boolean }
export interface Game { at: number; mine: string; theirs: string; foe: string; foeCode: string; score: [number, number]; rating: number; change: number }
export interface Player { code: string; name: string; region: string; rated: Rated[]; games: Game[] }

const text = (s: string) => s.replace(/<[^>]*>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&#x27;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const pick = (html: string, re: RegExp) => text(re.exec(html)?.[1] ?? '');
/** "3D93-b37E-5L2G" or "3D93b37E5L2G": a player's Tekken ID, without the dashes. */
export const codeOf = (q: string) => /^[A-Za-z0-9]{12}$/.exec(q.trim().replace(/-/g, ''))?.[0] ?? null;

export function readSearch(html: string): Found[] {
  const seen = new Set<string>();
  return [...html.matchAll(/<a href="\/player\/([A-Za-z0-9]{12})">([\s\S]*?)<\/a>/g)].map(m => ({ code: m[1], name: text(m[2]) })).filter(f => !seen.has(f.code) && seen.add(f.code));
}
const side = (html: string) => ({ code: /\/player\/([A-Za-z0-9]{12})/.exec(html)?.[1] ?? '', name: pick(html, /<span class="player">([\s\S]*?)<\/span>/), fighter: pick(html, /<span class="char">([\s\S]*?)<\/span>/), rating: parseInt(pick(html, /<span class="rating">([\s\S]*?)<span/), 10) || 0, change: parseInt(pick(html, /class="(?:win|lose|draw)">([\s\S]*?)<\/span>/), 10) || 0 });
/** Null when it isn't a player's page. */
export function readPlayer(html: string, code: string): Player | null {
  const name = pick(html, /<div class="name">([\s\S]*?)<\/div>/); if (!name) return null;
  const rated = html.split('<div class="rating-group">').slice(1).flatMap(group => { const sure = /&lt; 75/.test(group); return group.split('<div class="rating">').slice(1).map(r => ({ fighter: pick(r, /class="char">([\s\S]*?)<\/div>/), rating: parseInt(pick(r, /class="mu">\D*([\s\S]*?)<\/div>/), 10) || 0, games: parseInt(pick(r, /class="games">([\s\S]*?)<\/div>/), 10) || 0, seen: Number(/printDate\((\d+)\)/.exec(r)?.[1] ?? 0), sure })); });
  const games = html.split('<td class="battle-at">').slice(1).flatMap((row): Game[] => {
    const [left, right] = [row.split('<td class="left">')[1]?.split('</td>')[0], row.split('<td class="right">')[1]?.split('</td>')[0]], score = /class="result">\s*(\d+)\s*-\s*(\d+)/.exec(row); if (!left || !right || !score) return [];
    const a = side(left), b = side(right);
    return [{ at: Number(/printDateTime\((\d+)\)/.exec(row)?.[1] ?? 0), mine: a.fighter, theirs: b.fighter, foe: b.name, foeCode: b.code, score: [+score[1], +score[2]], rating: a.rating, change: a.change }];
  });
  return { code, name, region: pick(html, /<span class="region">([\s\S]*?)<\/span>/), rated, games };
}
