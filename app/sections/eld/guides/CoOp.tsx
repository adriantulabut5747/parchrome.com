// Play Together: the two ways to do it, the steps with the item for each, the rules, and who you can meet.
import { Page, Section, Steps } from '~/sections/aaa';
import { ELD } from '../data';
import { Together } from '../Mine';
import { Item } from '../pinRows';
import { L } from './bits';

const SOURCES = [['Bandai Namco: the multiplayer system', 'https://en.bandainamcoent.eu/elden-ring/news/elden-ring-introduction-the-multiplayer-system'], ['PC Gamer: co-op', 'https://www.pcgamer.com/is-elden-ring-co-op-multiplayer'], ['Game8: co-op', 'https://game8.co/games/Elden-Ring/archives/338621'], ['Windows Central: co-op', 'https://www.windowscentral.com/elden-ring-co-op'], ['TechRadar: summon friends', 'https://www.techradar.com/how-to/elden-ring-co-op-how-to-summon-friends'], ['Nexus Mods: Seamless Co-op', 'https://www.nexusmods.com/eldenring/mods/510'], ['Eldenpedia: who you can meet', 'https://eldenring.wiki.gg/wiki/Multiplayer'], ['Fextralife: level and weapon ranges', 'https://eldenring.wiki.fextralife.com/Summon+Range+Calculator'], ['Gameskinny: how matching works', 'https://www.gameskinny.com/tips/how-multiplayer-matchmaking-works-in-elden-ring/'], ['Gameskinny: install Seamless Co-op', 'https://www.gameskinny.com/tips/how-to-install-the-seamless-co-op-mod-for-elden-ring/']] as const;
export const CoOp = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" title="Play together" art="/aaa/elden-ring/photos/troll.webp" noButtons noSpoilers intro="The game lets a friend in for one boss at a time. On PC, a mod lets you play all of it together." sources={SOURCES}>
    <Section id="which" title="Two ways to do it">
      <ul className="eld-cards is-two">
        <li className="aa-box"><Item i={1} name="The game’s own signs">For PC, PlayStation and Xbox. Your friend helps with one area or one boss, then goes home. No horse while you are together. Start with the <L at="#steps">five steps</L>.</Item></li>
        <li className="aa-box"><Item i="mods" name="Seamless Co-op">For PC only. A free mod for up to five players. Nobody gets sent home, and everyone can ride. <L at="#seamless">How to start it</L></Item></li>
      </ul>
    </Section>
    <Section id="steps" title="The game’s own way" sub="Host means the person whose world you play in. Guest means the one who comes to help.">
      <ol className="eld-cards eld-numbers">
        <li className="aa-box"><Item i="key" name="Both: set the same password">Open the menu, then Multiplayer, then Multiplayer Password. Big and small letters count.</Item></li>
        <li className="aa-box"><Item i={14} name="Host: use a Furlcalling Finger Remedy">You make it from the crafting menu. Now you can see signs on the ground.</Item></li>
        <li className="aa-box"><Item i={1} name="Guest: put down a gold sign">Stand in the same spot and use the Tarnished’s Furled Finger. It lies near the first grace, before you step outside.</Item></li>
        <li className="aa-box"><Item i="gesture" name="Host: touch the sign">Then wait a moment. Your friend rises out of the ground.</Item></li>
        <li className="aa-box"><Item i={584} name="Beat the boss">The guest goes home with runes, and often with a Rune Arc.</Item></li>
      </ol>
    </Section>
    <Section id="wrong" title="No sign shows up?" sub="Go through these from the top.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Stand in exactly the same place', 'Right outside the boss door is best.'],
        ['Check the password on both sides', 'Letter by letter.'],
        ['Did the host already beat this boss?', 'Then nobody can be called here. The host can still be the guest in the other world.'],
        ['Is the game set to offline?', <>Then no signs show at all. <L at="tools/fix">Fix My Game</L> tells you how to get back online.</>],
        ['Use the small statue near the door', 'Wake it up. Then the guest uses the Small Golden Effigy, and the sign goes to all of these places at once.'],
      ]} /></div>
    </Section>
    <Section id="rules" title="What you can’t do together" sub="These are the game’s own rules. Seamless Co-op drops most of them.">
      <ul className="eld-cards">
        <li className="aa-box"><Item i="flag" name="More than three">One host and up to two guests.</Item></li>
        <li className="aa-box"><Item i={3900} name="Ride, travel or call spirits">None of these work while someone is with you.</Item></li>
        <li className="aa-box"><Item i={383} name="Drink as much as at home">Guests have half their flasks.</Item></li>
        <li className="aa-box"><Item i={4} name="Go on after the boss">It ends when the area’s boss is dead, when the host dies, or when someone uses the Finger Severer.</Item></li>
        <li className="aa-box"><Item i={3} name="Stay alone">With a guest, other players can attack you. A White Cipher Ring calls a helper when that happens.</Item></li>
        <li className="aa-box"><Item i="fix" name="Mix machines">PlayStation with PlayStation, Xbox with Xbox, PC with PC.</Item></li>
      </ul>
    </Section>
    <Section id="range" title="Who you can meet" sub="Without a password, you only see the signs of players close to you in level and in weapon. Put yours in.">
      <Together />
      <p className="aa-note eld-foot">It counts the best weapon you ever had on this character, even if you sold it. With the same password none of this matters: the stronger one is made weaker, and the weaker one gets no help.</p>
    </Section>
    <Section id="seamless" title="Seamless Co-op, step by step" sub="Your friend stays through the whole game, and nobody from outside can come in.">
      <div className="aa-box va-pad"><Steps steps={[
        ['All of you install the same version', <>The steps are on our <L at="tools/mods#mods">Mods page</L>.</>],
        ['Write the same password', 'It goes into the settings file of the mod.'],
        ['Start it with its own launcher', 'Not with the button in Steam.'],
        ['One of you opens the world', 'With the Tiny Great Pot.'],
        ['The others join', 'With the Effigy of Malenia.'],
      ]} /></div>
      <p className="aa-note eld-foot">It has its own save file, so your normal one stays as it is. To take your character with you, <L at="tools/save-files">copy the save</L> first. Mods and the normal online game don’t go together, so never go online with it through Steam.</p>
    </Section>
    <Section id="nice" title="Good to know">
      <ul className="eld-cards">
        <li className="aa-box"><Item i="book" name="Group passwords">A second kind of password. You see the signs of your group first, and then those of strangers. When one of you beats a big boss, all of you get a little more runes for a while.</Item></li>
        <li className="aa-box"><Item i="skull" name="Hit, then run">Hit when the boss looks at the others. Run when it looks at you.</Item></li>
        <li className="aa-box"><Item i="revered" name="Practice for free">Helping is the safest way to learn a boss. You lose nothing when you die as a guest.</Item></li>
      </ul>
    </Section>
  </Page>
);
