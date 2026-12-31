// Can I...? Elden Ring's questions in the boxes every Triple A game shares.
import { Can } from '~/sections/ac/Can';
import { Page } from '~/sections/aaa';
import { pic, TOPICS } from './canList';
import { ELD } from './data';
import './eld.css';

export const CanI = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" title="Can I...?" art="/aaa/elden-ring/photos/feast-hall.webp" noButtons intro="What everyone asks about Elden Ring, with a yes or a no. Answers about the story stay covered until you want them."
    sources={[['Bandai Namco: the multiplayer system', 'https://en.bandainamcoent.eu/elden-ring/news/elden-ring-introduction-the-multiplayer-system'], ['PC Gamer: the pause trick', 'https://www.pcgamer.com/uk/theres-an-easy-way-to-pause-elden-ring-without-mods/'], ['Destructoid: the pause trick', 'https://www.destructoid.com/elden-ring-how-to-pause-the-game-menu-trick-method/'], ['Eldenpedia: Rebirth', 'https://eldenring.wiki.gg/wiki/Rebirth'], ['Eldenpedia: Church of Vows', 'https://eldenring.wiki.gg/wiki/Church_of_Vows'], ['Eldenpedia: Leyndell, Ashen Capital', 'https://eldenring.wiki.gg/wiki/Leyndell,_Ashen_Capital'], ['Eldenpedia: New Game Plus', 'https://eldenring.wiki.gg/wiki/New_Game_Plus'], ['RPG Site: New Game Plus', 'https://www.rpgsite.net/feature/12479-elden-ring-new-game-plus-how-to-trigger-ng-what-carries-over-changes'],
      ['Windows Central: crossplay', 'https://www.windowscentral.com/does-elden-ring-have-crossplay'], ['Windows Central: the expansion', 'https://www.windowscentral.com/gaming/elden-ring-shadow-of-the-erdtree-dlc-faq-release-date-price-trailer-and-other-questions-answered'], ['gamepressure: weapons of the expansion', 'https://www.gamepressure.com/elden-ring/all-weapons-in-dlc/zf11481'], ['Siliconera: PS4 and PS5 saves', 'https://www.siliconera.com/?p=904531'], ['Steam: all 42 achievements', 'https://steamcommunity.com/stats/1245620/achievements']]}>
    <Can topics={TOPICS} pic={pic} />
  </Page>
);
