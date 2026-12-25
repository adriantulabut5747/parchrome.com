import { At, EldGuide, L, P, Pts } from './bits';

export const NewGamePlus = () => (
  <EldGuide slug="new-game-plus" next={['missables', 'fastest-100', 'great-runes']} calm
    intro="Play the whole story again with the character you built. You can’t come back from it, so look around first."
    lead={<p><b>In short:</b> you keep your level, your gear and your spells. You lose your graces, your Great Runes, your key items and every quest. The game asks you after the ending, and you can say no and do it later.</p>}
    parts={[
      { id: 'how', icon: 176, title: 'How it starts', body: <><p>After the last boss and the ending, the game asks if you want to begin Journey 2. Say no, and you go on in your old world. When you are ready, rest at the Table of Lost Grace in <At pin="g71190">Roundtable Hold</At> and pick it there.</p><p>The ending itself can’t be taken back. Want another one? You see one ending in each journey. The way round it is in <L at="guides/fastest-100">the fastest way to 100%</L>.</p></> },
      { id: 'keep', icon: 554, title: 'What you keep, and what you lose', body: <table><thead><tr><th scope="col">You keep</th><th scope="col">You lose</th></tr></thead><tbody>
        <tr><td>Your level and all your runes</td><td>Every grace you found</td></tr>
        <tr><td>Weapons, armor, talismans and their upgrades</td><td>Great Runes</td></tr>
        <tr><td>Spells, spirit ashes and gestures</td><td>Key items: medallions, keys, letters</td></tr>
        <tr><td>Flask charges and strength, Crystal Tears</td><td>Every quest</td></tr>
        <tr><td>Your horse, map pieces, whetblades and cookbooks</td><td>Doors you opened with a Stonesword Key</td></tr>
        <tr><td>Memory Stones and Talisman Pouches</td><td>Bell Bearings still in your bag</td></tr>
        <tr><td>Blessings from the Land of Shadow</td><td>Varré’s medal</td></tr>
      </tbody></table> },
      { id: 'before', icon: 'checklist', title: 'Do this first', body: <Pts>
        <P i="bell"><b>Hand in your Bell Bearings.</b> Give them all to the Twin Maiden Husks. The ones in your bag are gone. Those with a person’s name on them you have to find again.</P>
        <P i={176}><b>Trade your Remembrances.</b> Copy the ones you want both prizes from at a <L at="tools/puzzles#zmausoleums">Walking Mausoleum</L>. Or leave it: the same boss drops it again in the next journey.</P>
        <P i={3270}><b>Finish the hidden places.</b> All the way back to the <L at="guides/hidden-places#haligtree">Haligtree</L> is long.</P>
        <P i={3824}><b>Play the expansion.</b> You would have to beat Radahn and Mohg again to get back in.</P>
        <P i={2008}><b>Spend your Ancient Dragon Smithing Stones</b> on weapons you love, not on every sword.</P>
      </Pts> },
      { id: 'harder', icon: 'skull', title: 'Is it harder?', body: <p>Yes, and it goes up each time, until Journey 8. After that it stays the same. Enemies are stronger and give more runes, most of all in the first areas. The start still feels easy, because you walk into Limgrave with a finished character.</p> },
      { id: 'why', icon: 821, title: 'Why do it at all', body: <ul>
        <li>A second copy of a weapon you can only get once, to hold one in each hand.</li>
        <li>The second prize for each Remembrance, without a mausoleum.</li>
        <li>Another ending, and the quests you missed.</li>
      </ul> },
    ]}
    sources={[['Push Square: New Game Plus', 'https://pushsquare.com/guides/elden-ring-new-gameplus-what-carries-over-and-how-to-start-new-gameplus'], ['RPG Site: New Game Plus', 'https://www.rpgsite.net/feature/12479-elden-ring-new-game-plus-how-to-trigger-ng-what-carries-over-changes'], ['Game8: New Game Plus', 'https://game8.co/games/Elden-Ring/archives/355390'], ['TheGamer: runes in New Game Plus', 'https://www.thegamer.com/elden-ring-new-game-plus-changes-rune-increase/'], ['Elden Ring Wiki: New Game Plus', 'https://eldenring.wiki.gg/wiki/New_Game_Plus']]} />
);
