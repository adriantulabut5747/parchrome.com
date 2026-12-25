// The Elden Ring map page.
import { GameMap, Page, Tips } from '~/sections/aaa';
import { at, Sec } from './bits';
import { CHECKED, ELD } from './data';
import { KINDS, PINS, SHEETS } from './mapData';
import './eld.css';

const SOURCES = [
  ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'], ['MapGenie: Elden Ring', 'https://mapgenie.io/elden-ring'],
  ['Maxroll: Golden Seeds', 'https://maxroll.gg/elden-ring/guides/golden-seed-locations'], ['Game Checklists: Golden Seeds', 'https://game-checklists.com/elden-ring/all-golden-seeds/'],
  ['Prima Games: fragments and spirit ashes', 'https://primagames.com/gaming/all-scadutree-fragment-and-revered-spirit-ash-locations-in-elden-ring-shadow-of-the-erdtree'], ['Gameranx: fake walls', 'https://gameranx.com/features/id/292789'],
  ['Dot Esports: fake walls', 'https://dotesports.com/general/news/all-illusory-wall-locations-in-elden-ring'], ['Dot Esports: the best order', 'https://dotesports.com/general/news/best-progression-route-and-boss-order-in-elden-ring'],
  ['GameSkinny: Larval Tears', 'https://www.gameskinny.com/tips/elden-ring-where-to-find-all-larval-tears/'], ['Prima Games: Larval Tears in the expansion', 'https://primagames.com/gaming/all-larval-tear-locations-in-elden-ring-shadow-of-the-erdtree'],
  ['GamesRadar: Deathroot', 'https://www.gamesradar.com/elden-ring-deathroot-locations-gurranq'], ['Gamer Guides: Ancient Dragon Smithing Stones', 'https://www.gamerguides.com/elden-ring/guide/smithing-stones/ancient-dragon-smithing-stones/where-to-find-all-ancient-dragon-smithing-stones'],
  ['Gamer Guides: the Somber ones', 'https://www.gamerguides.com/elden-ring/guide/smithing-stones/somber-ancient-dragon-smithing-stones/where-to-find-all-somber-ancient-dragon-smithing-stones'],
  ['eXputer: gestures', 'https://exputer.com/guides/how-to-gesture-in-elden-ring/'], ['Elden Ring Wiki (wiki.gg): gestures', 'https://eldenring.wiki.gg/wiki/Gestures'],
  ['GamerTweak: level for each area', 'https://gamertweak.com/recommended-level-elden-ring'], ['CharlieIntel: levels, with the expansion', 'https://charlieintel.com/games/elden-ring-progression-best-route-recommended-levels-311691'],
] as const;

export function Map() {
  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} title="Map" art="/aaa/elden-ring/photos/erdtree.webp" intro="Every grace, seed, tear, boss, gesture and fake wall, on the game’s own map. Tick what you have, and it stays ticked on this device." sources={SOURCES} noButtons>
      <Sec id="map" ico="map" title="All places" sub="Tap a pin to see how to get there and what you get."><GameMap sheets={SHEETS} kinds={KINDS} pins={PINS} /></Sec>
      <Sec id="tips" ico={3900} title="Do it faster" sub="How to use the map without losing an evening to it.">
        <Tips tips={[
          ['Map pieces first', 'When you reach a new area, follow the road to its pillar and take the map piece. The empty map already shows the pillar.', at('map')],
          ['Seeds, then tears', 'More flasks help every build. Show only seeds and tears, and clear the area you are in before its big boss.', at('seed')],
          ['Read the level on a grace', 'Each grace says the level and weapon that suit its area. If you are far under it, turn around and come back later.', at('grace')],
          ['In the Land of Shadow', 'Your level matters less there. Take fragments and spirit ashes before you fight the big bosses.', at('fragment')],
        ]} />
      </Sec>
    </Page>
  );
}
