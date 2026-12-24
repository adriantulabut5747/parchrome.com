// The rules of the home page's games, without the page: tests/home.test.mjs checks them. `rnd` is Math.random, or a fixed one in a test.

type Rnd = () => number;
export const any = <T,>(list: readonly T[], rnd: Rnd = Math.random): T => list[Math.floor(rnd() * list.length)];
export function shuffled<T>(list: readonly T[], rnd: Rnd = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** What a Copy Army link holds, without the Clan Castle: [how many, the unit's id] for troops (u) and spells (s). */
export function readArmy(link: string) {
  const code = /[?&]army=([^&]+)/.exec(link)?.[1] ?? link;
  const part = (key: string) => (new RegExp(key + '([0-9x-]+)').exec(code)?.[1] ?? '').split('-').filter(Boolean).map(p => p.split('x').map(Number) as [n: number, id: number]);
  return { troops: part('u'), spells: part('s') };
}

/** Four totals to choose from, the right one among them, lowest first. */
export function totals(right: number, rnd: Rnd = Math.random): number[] {
  const low = Math.max(1, right - Math.floor(rnd() * 4));
  return [0, 1, 2, 3].map(i => low + i);
}
/** Three cards at first, one more after every two right answers, eight at most. */
export const handSize = (streak: number) => Math.min(8, 3 + Math.floor(streak / 2));

/** 160 Primogems a wish; the shop's biggest pack is 8,080 Genesis Crystals (one crystal is one Primogem) for $99.99. */
export const primos = (wishes: number) => wishes * 160;
export const dollars = (wishes: number) => Math.round((primos(wishes) / 8080) * 99.99);
