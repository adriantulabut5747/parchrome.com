import type { ReactNode } from 'react';
import { Btn } from '~/sections/aaa';
import { At, EldGuide, L, P, Pts } from './bits';

const LIST: readonly (readonly [string, ReactNode])[] = [
  ['Too little Vigor', <>Health is what keeps a mistake from being the end. Aim for 40 by the capital and 50 to 60 for the last fights. <L at="guides/levels">Where levels should go</L>.</>],
  ['Fighting the first castle at level 10', <>The gold light at a grace shows the main road. It is not a list of things you can already do. Go south first, to the <At pin="g76157">Weeping Peninsula</At>.</>],
  ['Rolling when the arm goes up', <>Bosses hold their arm up on purpose. Roll when it comes down, and roll toward it, not back.</>],
  ['Hitting one time too many', <>Two hits and out. Most deaths come from the third.</>],
  ['Only light attacks', <>Jump attacks and charged strong attacks break an enemy’s stance, and then you get a free big hit. So does a strong attack right after you block.</>],
  ['Carrying too much', <>Over 70% of your limit you roll slowly, like a sack. Take off a piece until the menu says medium load.</>],
  ['Five weapons at +2', <>Stones are rare at first. Take one weapon up as far as you can, and hold the others back until the shop sells stones.</>],
  ['Saving every rune until you die', <>Before a boss, a new area or the end of the evening, spend them. The Golden Runes in your bag stay yours when you die, so keep those and use them when a level is close.</>],
  ['Never calling a spirit', <>A spirit is part of the game, not a cheat. Look for the small gray stone statue: near it you can call one. <L at="guides/spirit-ashes">The best eight</L>.</>],
  ['Skipping what people say', <>There is no list of quests. Talk to people until they repeat themselves, and look them up in <L at="tools/quests">the quests</L> when you lose one.</>],
  ['Not marking the map', <>Open the map and put a marker on every locked door, big dragon and closed tower. You will be back in twenty hours, and you will have forgotten.</>],
  ['Staying at one boss all night', <>Everything else on the map makes you stronger. Leave, come back with three more levels and one more flask, and it is a different fight.</>],
];
export const Mistakes = () => (
  <EldGuide slug="common-mistakes" next={['first-hours', 'hidden-mechanics', 'levels']} buttons calm
    intro="Nearly everyone makes the first four. Fix those and the game gets much kinder."
    lead={<p><b>In short:</b> more Vigor, fewer hits in a row, one weapon at a time, and walk away when a door is too hard.</p>}
    parts={[
      { id: 'twelve', icon: 'stake', title: 'The twelve', body: <ol>{LIST.map(([b, t]) => <li key={b}><b>{b}.</b> {t}</li>)}</ol> },
      { id: 'keys', icon: 12051, title: 'Three button tricks people find late', body: <Pts>
        <P i={10120}><b>Hold your weapon with both hands:</b> <Btn ps="triangle+R1" pc="E+Left_Mouse" />. It hits harder and counts as half as much Strength again.</P>
        <P i={554}><b>Use the pouch:</b> <Btn ps="triangle+up" pc="E+Up" />. Four things you need fast, like your horse and your flask, without scrolling.</P>
        <P i={12051}><b>Answer from behind the shield:</b> block a hit, then press <Btn ps="R2" pc="Shift+Left_Mouse" /> at once. This guard counter breaks stance like nothing else early on.</P>
      </Pts> },
    ]}
    sources={[['PC Gamer: Elden Ring tips', 'https://pcgamer.com/elden-ring-tips-guide'], ['Windows Central: 10 things to know', 'https://www.windowscentral.com/10-things-every-elden-ring-player-should-know'], ['Superjump: ten ways you play it wrong', 'https://superjumpmagazine.com/10-ways-your-playing-elden-ring-wrong'], ['Den of Geek: tips', 'https://www.denofgeek.com/games/elden-ring-best-tips-tricks-starting-guide-new-players'], ['MeinMMO: 12 tips', 'https://mein-mmo.de/en/beginners-guide-to-elden-ring-easier-start-with-12-tips-and-tricks,792378'], ['Shacknews: controls', 'https://shacknews.com/article/128968/elden-ring-controls-and-pc-keybindings']]} />
);
