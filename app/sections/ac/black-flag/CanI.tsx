// Can I...? Resynced's questions in the shared boxes (../Can).
import { Can } from '../Can';
import { AcPage } from '../core';
import { pic, TOPICS } from './can';
import { U108 } from './Fix';

const VA = 'https://vandal.elespanol.com/en/assassin-s-creed-black-flag-resynced/';
export const CanI = () => (
  <AcPage game="black-flag" checked="2026-12-30" title="Can I...?" art="can-i" at="50% 40%" noButtons noSpoilers intro="What players ask about Black Flag Resynced, with a yes or a no."
    sources={[U108, ['Ubisoft: everything to know for the launch', 'https://news.ubisoft.com/en-us/article/3TjOFiv6BDHwziF06nW4O8/assassins-creed-black-flag-resynced-everything-you-need-to-know'], ['Ubisoft: accessibility', 'https://news.ubisoft.com/en-us/article/759plQmVmAvQySTmxx0r09/assassins-creed-black-flag-resynced-accessibility-spotlight'], ['Ubisoft on Steam: sailing, climbing and fighting', 'https://store.steampowered.com/news/app/3751950'], ['The Big Lead: New Game+', 'https://www.thebiglead.com/ac4-black-flag-resynced-new-game-plus/'], ['GamingBible: what is not in it', 'https://www.gamingbible.com/news/assassins-creed-black-flag-resynced-not-content-complete-016658-20260422'], ['GamesRadar: playing missions again', 'https://www.gamesradar.com/games/assassin-s-creed/assassins-creed-black-flag-resynced-director-isnt-ruling-out-a-mirage-style-challenge-system-weve-looked-into-this-one-quite-a-bit/'], ['PowerPyx, trophy guide', 'https://www.powerpyx.com/assassins-creed-4-black-flag-resynced-trophy-guide-roadmap/'], ['RPG Site: moving a save', 'https://www.rpgsite.net/feature/20866-assassins-creed-black-flag-resynced-is-stunning-on-all-three-consoles'], ['Vandal, unlimited oxygen', VA + 'ac-black-flag-resynced-how-to-enable-unlimited-oxygen.html'], ['Vandal, legendary ships', VA + 'ac-black-flag-resynced-all-legendary-ships-and-locations.html'], ['Vandal, warehouses', VA + 'assassin-s-creed-black-flag-resynced-all-warehouses-and-keys.html']]}>
    <Can topics={TOPICS} pic={pic} />
  </AcPage>
);
