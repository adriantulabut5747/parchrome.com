import { CanPage, wiki } from '../CanPage';
import { PICS, TOPICS } from './can';

export const CanI = () => (
  <CanPage game="forbidden-west" name="Forbidden West" topics={TOPICS} pics={PICS} sources={[['RPG Site: update 1.14, New Game+, skills and looks', 'https://rpgsite.net/news/12856-horizon-forbidden-west-version-114-adds-new-game-transmog-respec-performance-updates-new-trophies-and-more'], ['Kotaku: the look back at Zero Dawn', 'https://kotaku.com/horizon-forbidden-west-zero-dawn-lore-recap-what-happen-1848550996'], ['PlayStation: help for Forbidden West', 'https://www.playstation.com/en-us/support/games/horizon-forbidden-west-support/'], ['PlayStation: Burning Shores', 'https://www.playstation.com/en-gb/games/horizon-forbidden-west/burning-shores/'], ['PowerPyx: trophy guide', 'https://www.powerpyx.com/horizon-forbidden-west-trophy-guide-roadmap/'], ['PowerPyx: the flying mount', 'https://www.powerpyx.com/horizon-forbidden-west-how-to-get-flying-mount-sunwing/'], wiki('New_Game%2B'), wiki('Difficulty'), wiki('Stash'), wiki('Diving_Mask'), wiki('Varl'), wiki('Regalla'), wiki('Seyka')]} />
);
