// Legends: the online co-op mode. How you start it, the four modes, the four classes and how you get stronger, each with its picture.
import type { ReactNode } from 'react';
import { Btn, Section, Tips } from '~/sections/aaa';
import { ART, GotPage, sources } from '../core';
import SRC from '../data/sources.json';
import { Rows, type Row } from '../Rows';

const Ult = () => <Btn ps="L1+R1" pc="Shown_in_game" />;
const m = (id: string, name: string, tag: string, what: string, steps: Row['steps'], pays: string): Row => ({ id: 'legends-' + id, group: '', name, tag, what, steps, facts: [['Good for', pays]] });
const MODES: readonly Row[] = [
  m('story', 'Story missions', '2 players', 'The stories Gyozen tells, played as a pair. Start here.', ['Glowing stones give your sword the sun (orange) or the moon (blue). Take one each.', 'Sun hurts enemies with an orange glow, moon the ones with a blue glow. So split them by color.', 'Play them again on Silver: new parts, new enemies and bonus goals. You then have three tries for a mission.'], 'Learning the mode and your first gear'),
  m('survival', 'Survival', '4 players', 'Hold places on the map against waves. Every place you lose takes health from the whole team.', ['Fireworks go up over the spot where the next wave comes from. Mark it for the others while you aim.', 'Later waves come from more sides. Go in two pairs, not alone.', 'Bonus goals pay Magatama. Spend it at a shrine: burn everyone near it, or call a spirit bear.', 'Every fifth wave is a boss. Beat it and you get your lost places back.'], 'Gear and experience, the longer you last'),
  m('raid', 'Raid: The Tale of Iyo', '4 players', 'Three long chapters in Iyo’s realm, and the hardest thing in the mode.', ['Bring gear of about Ki 100.', 'Bring your own team: the game does not find players for you here.', 'Talk to each other. Many parts need all four at the right place at the same time.', 'Want it in smaller pieces? Trials of Iyo has the fights one at a time, only harder.'], 'The best teams'),
  m('rivals', 'Rivals', '2 against 2', 'Two pairs race through the same map. You never meet the others, but you can make it hard for them.', ['Kill enemies to collect Magatama.', 'Spend it at a shrine on trouble for the other pair: a Shade that blocks their shrine, a curse on their health, or a rain of fire arrows.', 'Spend 65 between the two of you and the Final Stand opens: hold one place for three waves.', 'If you fall in a Final Stand wave, that wave starts again. Finish all three first and you win.'], 'Good gear without a team of four'),
];

const c = (id: string, name: string, tag: string, what: string, one: string, two: string, ult: string, tip: string): Row => ({ id: 'legends-' + id, group: '', name, tag, what, facts: [['First skill', one], ['Second skill', two], ['Ultimate', <>{ult} <Ult /></>], ['Do this', tip]] as [string, ReactNode][] });
const CLASSES: readonly Row[] = [
  c('samurai', 'Samurai', 'Front line', 'Runs in and stays in. The easiest class to begin with.', 'Spirit Pull takes health from an enemy near you and gives it to you', 'Explosive Strike makes your sword set off blasts', 'Hachiman’s Fury jumps from enemy to enemy, up to five. Push the left stick to choose who is next.', 'Keep the crowd busy while a friend gets someone up'),
  c('hunter', 'Hunter', 'From far away', 'The only class that starts with the longbow. Best from a roof or a hill.', 'Staggering Arrow knocks a whole group off balance', 'Explosive Arrow blows up and sets them on fire', 'Eye of Uchitsune sends arrows at up to five heads at once.', 'Shoot from above: shields don’t block that. Save special arrows for the big ones'),
  c('ronin', 'Ronin', 'Healer', 'Keeps the team alive. The class you want on the harder levels.', 'Spirit Animal calls a dog that fights with you. You can pet it', 'Healing Incense heals everyone near you for some seconds', 'Breath of Izanami gets every fallen friend up, however far away.', 'Don’t use the ultimate for one fallen friend if you can reach them'),
  c('assassin', 'Assassin', 'Stealth', 'Takes out one strong enemy at a time, then disappears.', 'Toxic Vanish hides you in a poison cloud that staggers everyone near', 'Group Vanish hides your friends too', 'Shadow Strike jumps across the field and hits up to five.', 'Kill the small ones before the fight starts. Turn invisible to get a friend up in peace'),
];

export function Legends() {
  return (
    <GotPage noSpoilers title="Legends mode" art={ART('legends')} checked="2026-12-30" intro="The online co-op mode: how to start it, the four ways to play, the four classes and how you get stronger." sources={sources(SRC.legends)}>
      <Section id="need" title="What you need" sub="It stands apart from the story. Nothing you do here changes Jin’s game.">
        <Rows tall what="ways" list={[{ id: 'legends-start', group: '', name: 'How to start it', what: 'You can go there from the first hour. After a short lesson you pick your first class.', steps: ['Choose Enter Legends Mode in the main menu or the pause menu.', 'Or talk to Gyozen the storyteller, who sits in many towns.', 'Or say yes to a friend’s invite.'],
          facts: [['PS4 and PS5', 'Free with any version of the game. Online play needs PlayStation Plus'], ['Only Legends', 'Sold alone on PlayStation for $19.99, without the story'], ['PC', 'Free, but an add-on of its own: add it from the game’s store page. You sign in with a PlayStation account'], ['Together', 'PC, PS4 and PS5 can play together. Invite them through your PlayStation friends list'], ['Platinum', 'Needs nothing from Legends']] }]} />
      </Section>
      <Section id="modes" title="Four ways to play">
        <Rows tall list={MODES} what="modes" />
      </Section>
      <Section id="class" title="Which class?" sub="All four use swords, bows and stealth. The second skill opens as you rank up, and you wear one of the two.">
        <Rows list={CLASSES} what="classes" />
        <p className="aa-note got-gap">The next class opens as you rank up, about every eight ranks. Low ranks go fast, so switch between the classes you have. You can’t be killed while your ultimate runs.</p>
      </Section>
      <Section id="ki" title="How you get stronger">
        <Rows what="ways" list={[
          { id: 'legends-gear', group: '', name: 'Wear better gear', tag: 'Up to Ki 110', what: 'Ki is the level of what you wear: a sword, a bow, a charm and two ghost weapons. Harder missions drop better pieces, and all your classes share them.', facts: [['Green pieces', 'Take them apart'], ['Blue and up', 'Change one trait, or roll the whole piece again: it then comes back near your own Ki'], ['Stances', 'Most swords have only one. Let each friend bring another']] },
          { id: 'legends-mastery', group: '', name: 'Master a piece', tag: 'Up to Ki 120', what: 'From Ki 110 you can take on a Mastery Challenge for a piece.', steps: ['Pick the piece and one of its challenges, for example 25 Survival waves with it on.', 'It now belongs to that class for good.', 'Done, it goes up to Ki 120 and gets a second perk.'], facts: [['Also opens', 'A new skill and new techniques for the class']] },
        ]} />
        <div className="got-four got-gap-wide"><Tips tips={[
          ['Take your daily rewards by hand', 'Daily challenges are at the bottom of the Legends menu. Press the button on each one you finished, or you get nothing and no new one comes.'],
          ['Jump', 'Falling never hurts you in Legends. The fastest way down is off the cliff.'],
          ['Leave the drum for a friend', 'A healing drum heals everyone near it. Wait until the others stand there too.'],
          ['Look up a word', <>On the screen where you change a trait, <Btn ps="R2" pc="Shown_in_game" /> explains every one of them.</>],
        ]} /></div>
      </Section>
    </GotPage>
  );
}
