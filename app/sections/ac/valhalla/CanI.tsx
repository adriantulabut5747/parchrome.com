// Can I...? Valhalla's questions in the shared boxes (../Can).
import { Can } from '../Can';
import { AcPage } from '../core';
import { pic, TOPICS } from './can';

const PP = 'https://www.powerpyx.com/assassins-creed-valhalla-', help = (name: string, id: string) => ['Ubisoft Help: ' + name, 'https://www.ubisoft.com/help/article/' + id] as const;
export const CanI = () => (
  <AcPage game="valhalla" checked="2026-12-29" title="Can I...?" art="can-i" at="50% 30%" noButtons intro="What everyone asks about Valhalla, with a yes or a no. Answers about the story stay covered until you want them."
    sources={[help('New Game Plus', '000117675'), help('difficulty', '000079231'), help('cross-progression', '000079360'), help('hair and tattoos', '000097075'), help('where your content is', '000080986'), ['Ubisoft: update 1.8.0', 'https://news.ubisoft.com/en-us/article/79bZ5I440uHPJ3p3WmUMoB/assassins-creed-valhalla-the-most-requested-update-new-game-new-content-and-progression-and-more'],
      ['PowerPyx, back to Norway', PP + 'can-you-go-back-to-norway-starting-region/'], ['PowerPyx, nothing can be missed', PP + 'collectibles-guide-100-completion/'], ['PowerPyx, story choices', PP + 'story-choices-guide/'], ['PC Gamer, Asgard', 'https://www.pcgamer.com/assassins-creed-ac-valhalla-asgard-leave-how-to'], ['PC Gamer, the two Eivors', 'https://www.pcgamer.com/assassins-creed-valhalla-lets-you-change-eivors-gender-whenever-you-want'], ['Kotaku, skills and gear', 'https://kotaku.com/tips-for-playing-assassins-creed-valhalla-1845632842'], ['Hold to Reset, Odin', 'https://holdtoreset.com/odin-assassins-creed-valhalla-guide'], ['Assassin’s Creed Wiki, Soma', 'https://assassinscreed.fandom.com/wiki/Soma']]}>
    <Can topics={TOPICS} pic={pic} />
  </AcPage>
);
