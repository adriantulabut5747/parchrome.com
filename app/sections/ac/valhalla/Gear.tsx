// Legendary Gear: pick what you want and get the way to it, one step after the other.
import { Icon, to, useTicks } from '~/sections/aaa';
import { AcPage } from '../core';
import { Trail, type Leg } from '../Trail';
import { WeaponView } from '../WeaponView';
import { HUNTS, pic, W } from './hunts';
import { ORDER } from './order';
import { WEAPONS } from './weapons';

const yt = (id: string) => 'https://www.youtube.com/watch?v=' + id, PP = 'https://www.powerpyx.com/assassins-creed-valhalla-';
export function Gear() {
  const killed = useTicks().count(ORDER.map(o => o.id));
  const more = (l: Leg) => l.id === 'gear-thor-cloak' && <a {...to('/assassins-creed/valhalla/the-order')}>{killed} of {ORDER.length} killed. Open the list<Icon n="go" /></a>;
  return (
    <AcPage game="valhalla" checked="2026-12-29" title="Legendary gear" art="legendary-gear" at="50% 12%" noButtons noSpoilers intro="Pick what you want to own. You get every step in order, the power you need and where to go."
      sources={[['Weapon, armor and character pictures: Ubisoft, from the Assassin’s Creed Wiki. The numbers too', 'https://assassinscreedwiki.accesstheanimus.com/wiki/Thor%27s_Set'], ['Maps and chests of every armor set: Game8', 'https://game8.co/games/Assassins-Creed-Valhalla/archives/305850'], ['Maps to Excalibur: GamesRadar', 'https://www.gamesradar.com/assassins-creed-valhalla-treasures-of-britain-excalibur-sword/'], ['Nodens’ Arc, the lake and the rock: GamesRadar', 'https://www.gamesradar.com/assassins-creed-valhalla-nodens-arc-bow-ark-isu-how-to-get/'], ['Gungnir’s map: Hold to Reset', 'https://holdtoreset.com/gungnir-mythical-spear-location-assassins-creed-valhalla-guide'], ['Gungnir’s cave: Gamers Heroes', 'https://www.gamersheroes.com/game-guides/where-to-find-odins-spear-gungnir-in-assassins-creed-valhalla/'], ['Spear of Leonidas, map and chest: Prima Games', 'https://primagames.com/gaming/assassins-creed-valhalla-spear-of-leonidas-guide'], ['Hero’s Sword: Gamepressure', 'https://www.gamepressure.com/assassins-creed-valhalla/crossover-stories-gear-chests-in-isle-of-skye-locations/z3f373'], ['Prices in Vinland: Game8', 'https://game8.co/games/Assassins-Creed-Valhalla/archives/311387'], ['Balor and Gae Bolg: Game8', 'https://game8.co/games/Assassins-Creed-Valhalla/archives/330466'], ['Maps and the hammer in the rock: GamesRadar', 'https://www.gamesradar.com/assassins-creed-valhalla-thor-mjolnir-armor/'], ['Lifting the hammer: Windows Central', 'https://www.windowscentral.com/assassins-creed-valhalla-how-get-thors-hammer-mjolnir'], ['Game8, Mjolnir’s numbers', 'https://game8.co/games/Assassins-Creed-Valhalla/archives/314467'], ['PowerPyx, all gear', PP + 'all-gear-locations-weapons-armor/'], ['PowerPyx, Mjolnir', PP + 'how-to-get-mjolnir-thors-hammer/'], ['PowerPyx, Excalibur', PP + 'how-to-get-excalibur/'], ['JorRaptor, all armor sets', yt('M8j_vI5qSJo')], ['HarryNinetyFour, Excalibur', yt('6T-QBG1Z6Ec')], ['Arekkz Gaming, Mjolnir', yt('fDq_Kif0kek')], ['Legacy Gaming, Gungnir', yt('E8A8qzCsA9Q')], ['PowerPyx, the Children of Danu', yt('yZrf9IMGb6U')], ['Lord Fenton Gaming, Isle of Skye', yt('QK4bEDG1Z4A')], ['Legacy Gaming, Reaper', yt('h0OsGpMgfgg')], ['pulpytonight, Nodens’ Arc', yt('UqCyJ7EjmTs')], ['PowerPyx, Dublin Champion', PP + 'how-to-get-dublin-champion-armor-set/'], ['PowerPyx, Reaper', PP + 'how-to-get-reaper-armor-set/']]}>
      <Trail hunts={HUNTS} store="pc-aaa-ac-va-hunt" power="Power" more={more} first={W} full={h => WEAPONS[h.id] && <WeaponView h={h} w={WEAPONS[h.id]} pic={pic} more={more} />} />
    </AcPage>
  );
}
