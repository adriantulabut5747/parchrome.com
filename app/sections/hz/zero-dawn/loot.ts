// What each machine of Zero Dawn can leave behind: the loot tables of the Horizon Wiki (one source; see docs/triple-a/horizon-status.md).
import type { Machine } from '../hunter';

const by = (s: string) => new Set(s.split(', '));
const SMALL = by('Watcher, Redeye Watcher, Strider, Grazer, Broadhead, Charger, Lancehorn, Scrapper, Glinthawk'), LARGE = by('Behemoth, Thunderjaw, Stormbird, Rockbreaker, Deathbringer, Fireclaw');
const ALSO: [string, Set<string>][] = [
  ['Blaze', by('Broadhead, Charger, Fire Bellowback, Fireclaw, Grazer, Rockbreaker, Sawtooth, Scorcher, Snapmaw, Stormbird, Strider, Thunderjaw')],
  ['Chillwater', by('Behemoth, Freeze Bellowback, Frostclaw, Glinthawk, Lancehorn, Ravager, Snapmaw, Stormbird, Thunderjaw')],
  ['Echo Shell', by('Behemoth, Fireclaw, Frostclaw, Longleg, Rockbreaker, Stalker, Stormbird, Thunderjaw')],
  ['Metalburn', by('Corruptor, Deathbringer')],
  ['Metal Vessel', by('Broadhead, Charger, Deathbringer, Lancehorn, Scrapper, Shell-Walker, Stalker, Trampler')],
];
/** Its own two parts first, then what other machines leave too. */
export function lootOf({ n }: Machine): string[] {
  const own = n.endsWith('Bellowback') ? 'Bellowback' : n === 'Redeye Watcher' ? 'Watcher' : n;
  const core = SMALL.has(n) ? ['Machine Core - Small', 'Wire', 'Sparker'] : LARGE.has(n) ? ['Machine Core - Large', 'Crystal Braiding'] : ['Machine Core - Medium', 'Luminous Braiding'];
  return [`${own} Heart`, `${own} Lens`, ...core, ...ALSO.filter(([, m]) => m.has(n)).map(([x]) => x)];
}
