// Weapons, trinkets and outfits: the seven best ones step by step (hunts.ts), then every other one in a list (finds.ts).
import { Icon, Section, to, useTicks } from '~/sections/aaa';
import { AcPage } from '../core';
import { Trail, type Leg } from '../Trail';
import { WeaponView } from '../WeaponView';
import './black-flag.css';
import { ART, GEAR, MODELS, PAINTINGS, STONES } from './finds';
import { BEST, HUNTS, pic, WEAPONS } from './hunts';
import { Rows } from './Rows';

const PP = 'https://www.powerpyx.com/assassins-creed-4-black-flag-resynced-', VA = 'https://vandal.elespanol.com/en/assassin-s-creed-black-flag-resynced/', PG = 'https://www.pcgamer.com/games/assassins-creed/black-flag-resynced-', AT = '/assassins-creed/black-flag/', yt = (id: string) => 'https://www.youtube.com/watch?v=' + id;
const shown = new Set(HUNTS.flatMap(h => h.legs.map(l => l.id))), REST = GEAR.filter(g => !shown.has(g.id));
/** Steps that are a whole list of their own: how far the visitor is there. */
const ELSEWHERE: Record<string, readonly [ids: string[], name: string, href: string]> = {
  'way-stones': [STONES.map(x => x.id), 'stones solved', 'mayan-stones'],
  'way-art': [[...ART, ...PAINTINGS, ...MODELS].map(x => x.id), 'pieces ticked', 'art-and-fleet#collection'],
};
export function Gear() {
  const t = useTicks(), more = (l: Leg) => { const e = ELSEWHERE[l.id]; return e && <a {...to(AT + e[2])}>{t.count(e[0])} {e[1]}. Open the list<Icon n="go" /></a>; };
  return (
    <AcPage game="black-flag" checked="2026-12-30" title="Weapons, trinkets, outfits" art="weapons-and-outfits" at="50% 50%" noButtons noSpoilers intro="Pick one of the best and get the way to it step by step. Everything else is below, with what it does and where it is."
      sources={[['Outfits, the gate and the door: PC Gamer, all outfits', PG + 'outfits/'], ['PC Gamer, Art Lover', PG + 'art-lover-art-collection/'], ['PC Gamer, treasure maps', PG + 'treasure-map-locations/'], ['Weapon pictures: Vandal, all weapons', VA + 'assassin-s-creed-black-flag-resynced-all-weapons-and-how-to-get-them.html'], ['Chest maps: Vandal, treasure chests', VA + 'assassin-s-creed-black-flag-resynced-all-treasure-chests.html'], ['Vandal, all outfits', VA + 'assassin-s-creed-black-flag-resynced-all-outfits-and-how-to-get-them.html'], ['Vandal, Templar Hunts', VA + 'assassin-s-creed-black-flag-resynced-all-templar-hunts.html'], ['Vandal, map fragments', VA + 'ac-black-flag-resynced-map-fragments-and-how-to-restore-them.html'], ['Vandal, all trinkets', VA + 'assassin-s-creed-black-flag-resynced-trinkets-and-how-to-get-them.html'], ['Vandal, secret shop', VA + 'ac-black-flag-resynced-how-to-get-the-skeleton-crew.html'], ['PowerPyx, all swords', PP + 'all-sword-locations/'], ['PowerPyx, all pistols', PP + 'all-pistol-locations/'], ['PowerPyx, all trinkets', PP + 'all-trinket-locations/'], ['PowerPyx, all outfits', PP + 'all-outfit-locations/'], ['Gamer Guides, all trinkets', 'https://www.gamerguides.com/assassins-creed-black-flag-resynced/guide/equipment/trinkets/all-trinket-locations-and-effects'], ['Guides4Gamers, Art Lover', 'https://guides4gamers.com/assassins-creed-black-flag-resynced/quests/art-lover/'], ['Backseat Guides, all swords', yt('q5v-5T4MBP8')], ['Backseat Guides, all pistols', yt('4k3O9YysWOM')], ['JorRaptor, all outfits', yt('4phFpoRh_pQ')]]}>
      <div className="ac-bf-gear"><Trail hunts={HUNTS} store="pc-aaa-ac-bf-hunt" power="Level" first={BEST} full={h => <WeaponView h={h} w={WEAPONS[h.id]} pic={pic} more={more} />} /></div>
      <Section id="gear" title="Everything else" sub="Outfits only change how Edward looks, and any weapon can wear the look of another. What is sold for real money is left out.">
        <Rows list={REST} what="weapons, trinkets and outfits" tick="Got it" lines={{ Swords: 'The strongest first. A takedown in a row is one more kill you can add right after the first.', Pistols: 'A longer range hits from further away, a higher draw speed shoots sooner.', Trinkets: 'The best ones first.', Outfits: 'Legendary ones first.' }} /></Section>
    </AcPage>
  );
}
