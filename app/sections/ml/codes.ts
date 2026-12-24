// What we know of a redeem code somebody typed in.
export interface Code { code: string; on: string[]; note?: string }
export interface Free { name: string; how: string; from: string; to: string; hero?: string; icon?: string }
export interface Data { checked: string; lists: Record<string, string[]>; try: Code[]; long: Code[]; free: Free[]; adventure: string[]; dead: string[] }
export type Answer = { kind: 'try' | 'long' | 'dead' | 'adventure'; code: string } | { kind: 'short' | 'odd' | 'new'; code: '' };

/** The right spelling comes back with it, as the game tells capitals from small letters. */
export function lookUp(typed: string, d: Data): Answer | null {
  const t = typed.replace(/\s/g, ''), hit = (l: string[]) => l.find(c => c === t) ?? l.find(c => c.toLowerCase() === t.toLowerCase());
  if (!t) return null;
  for (const [kind, l] of [['try', d.try.map(c => c.code)], ['long', d.long.map(c => c.code)], ['adventure', d.adventure], ['dead', d.dead]] as const) { const code = hit(l); if (code) return { kind, code }; }
  return { kind: /[^a-z0-9]/i.test(t) ? 'odd' : t.length < 6 ? 'short' : 'new', code: '' };
}
export const day = (d: string) => new Date(Date.parse(d + 'T00:00:00Z')).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
/** Days from `today` (a midnight UTC) to the date: 0 on the day itself. */
export const daysTo = (d: string, today: number) => Math.round((Date.parse(d + 'T00:00:00Z') - today) / 864e5);
