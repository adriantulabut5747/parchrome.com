import { Together } from '../Mine';
import { EldGuide, L } from './bits';

export const CoOp = () => (
  <EldGuide slug="co-op" next={['great-runes', 'spirit-ashes', 'levels']} calm
    intro="The game has its own way to help a friend through a boss. For the whole game together, PC has a mod."
    lead={<p><b>In short:</b> one of you puts down a gold sign, the other one touches it. Set the same password first. To play everything together from start to end, use Seamless Co-op on PC.</p>}
    parts={[
      { id: 'steps', icon: 5, title: 'The game’s own way, step by step', body: <ol>
        <li><b>Both:</b> open the menu, then Multiplayer, and set the same Multiplayer Password. Big and small letters count. If one of you has a much higher level, the game brings that one down to the other.</li>
        <li><b>The host:</b> craft and use a Furlcalling Finger Remedy. Now you see signs on the ground.</li>
        <li><b>The guest:</b> stand in the same spot and use the Tarnished’s Furled Finger. It puts down a gold sign. This item lies near the first grace, before you step outside.</li>
        <li><b>The host:</b> touch the sign, and wait a moment.</li>
        <li>Beat the boss. Then the guest goes home, with runes and often a Rune Arc.</li>
      </ol> },
      { id: 'rules', icon: 'checklist', title: 'The rules', body: <ul>
        <li>One host and up to two guests.</li>
        <li>No horse, no fast travel and no spirits while someone is with you.</li>
        <li>Guests have half their flasks.</li>
        <li>It ends when the host dies, when the boss of the area is dead, or when someone uses the Finger Severer.</li>
        <li>You can’t call anyone where you already beat the boss. But you can still be the guest there.</li>
        <li>With a guest, other players can attack you. A White Cipher Ring calls a helper when that happens.</li>
        <li>You must be on the same family of machines: PlayStation with PlayStation, Xbox with Xbox, PC with PC.</li>
      </ul> },
      { id: 'wrong', icon: 'fix', title: 'No sign shows up?', body: <ul>
        <li>Stand exactly where your friend stands, right outside the boss door.</li>
        <li>Check the password on both sides, letter by letter.</li>
        <li>Did the host already beat this boss? Then it can’t work here.</li>
        <li>Is the game set to offline? See <L at="tools/fix">Fix my game</L>.</li>
        <li>Wake the small statue near the door. Then the guest can use the Small Golden Effigy and the sign goes to all of these pools at once.</li>
      </ul> },
      { id: 'range', icon: 162, title: 'Who you can meet', body: <><p>Without a password, the game only shows you signs of players close to you in level and in weapon. Put yours in:</p><Together /><p>It counts the best weapon you ever had on this character, even if you sold it. With the same password all of this is off, so friends should always use one. The stronger one is made weaker. The weaker one gets no help.</p></> },
      { id: 'groups', icon: 'flag', title: 'Group passwords', body: <p>There is a second kind of password. With it you see the signs of your group first, and only then those of strangers. When someone in the group beats a big boss, all of you get a little more from every kill for a while.</p> },
      { id: 'seamless', icon: 'mods', title: 'Seamless Co-op, for PC', body: <><p>With this mod your friend stays. You explore, ride, die and win together, up to five of you, and nobody from outside can come in.</p><ol>
        <li>All of you install the same version. The steps are on our <L at="tools/mods#mods">mods page</L>.</li>
        <li>Write the same password in its settings file.</li>
        <li>Start the game with its own launcher, not with the Steam button.</li>
        <li>One of you uses the Tiny Great Pot to open the world. The others use the Effigy of Malenia to join.</li>
      </ol><p>It keeps its own save file, so your normal one stays as it is. To take your character over, <L at="tools/save-files">copy the save</L> first.</p></> },
      { id: 'nice', icon: 7004, title: 'Being a good guest', body: <ul><li>Bow, then follow. The host sets the pace.</li><li>Hit when the boss looks at the others, and run when it looks at you.</li><li>Helping is also the safest way to learn a boss: you lose nothing when you die.</li></ul> },
    ]}
    sources={[['Bandai Namco: the multiplayer system', 'https://en.bandainamcoent.eu/elden-ring/news/elden-ring-introduction-the-multiplayer-system'], ['PC Gamer: co-op', 'https://www.pcgamer.com/is-elden-ring-co-op-multiplayer'], ['Game8: co-op', 'https://game8.co/games/Elden-Ring/archives/338621'], ['Windows Central: co-op', 'https://www.windowscentral.com/elden-ring-co-op'], ['TechRadar: summon friends', 'https://www.techradar.com/how-to/elden-ring-co-op-how-to-summon-friends'], ['Nexus Mods: Seamless Co-op', 'https://www.nexusmods.com/eldenring/mods/510'], ['Eldenpedia: who you can meet', 'https://eldenring.wiki.gg/wiki/Multiplayer'], ['Fextralife: level and weapon ranges', 'https://eldenring.wiki.fextralife.com/Summon+Range+Calculator'], ['Gameskinny: how matching works', 'https://www.gameskinny.com/tips/how-multiplayer-matchmaking-works-in-elden-ring/'], ['Gameskinny: install Seamless Co-op', 'https://www.gameskinny.com/tips/how-to-install-the-seamless-co-op-mod-for-elden-ring/']]} />
);
