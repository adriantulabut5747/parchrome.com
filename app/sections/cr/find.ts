/** " pekka bridge spam": lower case, "P.E.K.K.A", "X-Bow" and "2.6" squashed to pekka, xbow and 26, a space before every word. */
export const flat = (t: string) => ' ' + t.toLowerCase().replace(/[.'’\-]/g, '').split(/[^a-z0-9]+/).filter(Boolean).join(' ');

/** What a search finds in `names` (made by flat): the whole phrase inside one name first ("goblin barrel" is that card), else every word somewhere. */
export function find<T extends { names: string[] }>(list: T[], q: string): T[] {
  const all = flat(q);
  if (all === ' ') return list;
  const whole = list.filter(d => d.names.some(n => n.includes(all)));
  return whole.length ? whole : list.filter(d => all.trim().split(' ').every(w => d.names.some(n => n.includes(' ' + w))));
}
