// /articles/call-of-duty-mobile/diamond-camo
// The two-gun trick is Adrian's own (Dec 25 2026). The match counts (150, 120, 80) are the ones every guide gives; no
// guide has one for marksman rifles, so they are left out. Pictures still to be taken are marked SHOT.
import { Guide, Start, Table, To } from './valorantGuide';

export const Body = () => (
  <Guide title="Stop Grinding Diamond Camos One Gun at a Time" mins={5} game="Call of Duty: Mobile" icons="/icons/codm-nav/" ext=".webp"
    pic="/images/codm/articles/diamond-camo/banner.webp" alt="An AK117 rifle and a KRM-262 shotgun, each with a row of 10 kill marks"
    toc={[['stop', 'Stop at 10 Kills'], ['gold', 'Step 1: Get Gold First'], ['kills', 'Step 2: Get 10 Kills, Match After Match'], ['ffa', 'Why Play Free For All?'], ['secret', 'The Real Secret: Two Guns in One Match'], ['lose', 'What If Someone Else Gets 20 First?'], ['pistol', 'Can You Switch Without Dying?'], ['mistakes', 'Mistakes That Waste a Match'], ['time', 'How Long Does Diamond Take?'], ['faq', 'FAQ']]}
    summary={[
      'Diamond counts matches, not kills. A match counts when you get 10 kills with the gun.',
      'Get gold first by finishing all six camo sets.',
      'Assault rifles need 150 matches, most other guns need 120 and pistols need 80.',
      'Play Free For All, because the match ends at 20 kills.',
      'The real secret: get 10 kills with one gun, die with C4, switch and get 10 with the other.',
      'Kills only count from the gun itself, and you have to stay until the end.',
    ]}
    end="Twenty kills win the match. Make them count for two diamonds."
    more={[
      { href: '/call-of-duty-mobile/tools#cwtQuick', icon: 'tools', name: 'Camo Tracker', text: 'Tick off each class when it is done.' },
      { href: '/call-of-duty-mobile/loadouts', icon: 'loadouts', name: 'Loadouts', text: 'Builds for both of your guns.' },
      { href: '/call-of-duty-mobile/attachments', icon: 'attachments', name: 'Attachments', text: 'Gunsmith builds to fill every slot.' },
    ]}>
    <h2 id="stop">Stop at 10 Kills</h2>
    <p>You get 18 kills with your favorite gun and feel great. Then you open the diamond camo, and it only moved up by one.</p>
    <p>For diamond, the game does not count your kills. It counts your matches. A match counts once you get 10 kills with that gun, and every kill after that adds nothing.</p>
    <p><strong>Your goal is not more kills with one gun. Your goal is 10 kills with one gun, then 10 kills with another.</strong></p>
    <Start steps={['Get gold on both guns.', 'Play Free For All and get 10 kills with the first gun.', 'Die on purpose, switch to the second gun and get 10 more.']} />

    <h2 id="gold">Step 1: Get Gold First</h2>
    <p>You can't start diamond on a gun that isn't gold yet. The order is basic camos&nbsp;→ gold&nbsp;→ diamond.</p>
    <p>Every gun has six sets of basic camos, and each set asks for a different kind of kill. Finish all six, play one more match with the gun, and you have gold.</p>
    <Table head={['Camo', 'What it asks for']} rows={[
      ['Sand', 'Any kills with the gun'],
      ['Dragon', 'Hip-fire kills. Snipers and marksman rifles need kills while\u00a0crouching.'],
      ['Splinter', 'Long-distance kills'],
      ['Tiger', 'Kills with every attachment slot\u00a0full'],
      ['Jungle', 'Headshots'],
      ['Reptile', 'Kills with no attachments'],
    ]} />
    <p>The number of kills is different for each gun. To see yours, open Loadout&nbsp;→ your gun&nbsp;→ Gunsmith&nbsp;→ Camo and tap a locked camo. Some sets stay locked until your gun reaches a higher level.</p>
    {/* SHOT: the Camo screen of one gun, with the six sets and the gold camo in view. */}
    <p>Some sets go faster together, so plan them like this:</p>
    <ul>
      <li><strong>Tiger and Jungle:</strong> fill every attachment slot and go for headshots.</li>
      <li><strong>Reptile and Dragon:</strong> take every attachment off and shoot from the hip.</li>
      <li><strong>Splinter:</strong> save it for a bigger map with a long lane.</li>
      <li><strong>Sand:</strong> don't grind it. Every kill counts for it, so it fills up while you do the others.</li>
    </ul>
    <p>You don't need platinum or Damascus for this. Diamond only needs gold on the gun you are using.</p>

    <h2 id="kills">Step 2: Get 10 Kills, Match After Match</h2>
    <p>Once the gun is gold, its diamond counter starts. Every match with 10 kills adds one.</p>
    <Table head={['Your gun', 'For diamond']} rows={[
      ['Assault rifles', '150 matches'],
      ['SMGs, LMGs, snipers and\u00a0shotguns', '120 matches'],
      ['Pistols', '80 matches'],
      ['Melee', '500 kills in total'],
      ['Launchers', '100 UAVs shot\u00a0down'],
    ]} />
    {/* SHOT: the diamond camo of one gun, with its match counter in view. */}
    <p>Three things decide if a match counts:</p>
    <ul>
      <li><strong>The gun:</strong> every kill has to come from the gun itself. C4, scorestreaks and operator skills don't count.</li>
      <li><strong>The end:</strong> you have to stay until the match is over. If you leave after 10 kills, you get nothing.</li>
      <li><strong>Your deaths:</strong> they don't matter. Dying does not reset your kills.</li>
    </ul>
    <p>When a whole class is done, tick it off in the <To href="/call-of-duty-mobile/tools#cwtQuick">Camo Tracker</To>.</p>

    <h2 id="ffa">Why Play Free For All?</h2>
    <p>Because the match ends at 20 kills. That is exactly 10 kills for each of your two guns.</p>
    <p>Everyone on the map is an enemy, so there is always someone close to fight. Small maps like Shipment are the best ones, because you find the next kill faster.</p>
    {/* SHOT: a Free For All match with the score and the 20-kill limit in view. */}

    <h2 id="secret">The Real Secret: Two Guns in One Match</h2>
    <p>Most players bring one gun, get their kills and add one match to one counter. Bring two guns, and the same 20 kills add a match to both.</p>
    <p>Set up two loadouts before you start:</p>
    <ul>
      <li><strong>Loadout 1:</strong> your first gun, with C4 as your lethal.</li>
      <li><strong>Loadout 2:</strong> your second gun.</li>
    </ul>
    <p>Then do this in the match:</p>
    <ol>
      <li><strong>Get 10 kills with the first gun.</strong> Count them, and stop at 10.</li>
      <li><strong>Die on purpose.</strong> Throw the C4 at your feet and set it off. That is the quickest way, but you can also let an enemy kill you.</li>
      <li><strong>Switch to Loadout 2</strong> before you respawn.</li>
      <li><strong>Get 10 kills with the second gun.</strong> That makes 20, and the match ends.</li>
      <li><strong>Stay for the results.</strong> Both guns are now one match closer to diamond.</li>
    </ol>
    {/* SHOT: the screen after you die, with the second loadout picked. */}
    <p><strong>Two assault rifles take 150 matches this way. One after the other, they take 300.</strong></p>
    {/* SHOT: the two guns after one match, both with one more match on the diamond counter. */}
    <p>Start with the gun you want most. Its 10 kills are already safe if the match ends early. Two guns from the same class also reach diamond at the same time.</p>
    <p>Need a build for one of them? Look it up in <To href="/call-of-duty-mobile/loadouts">Loadouts</To>.</p>

    <h2 id="lose">What If Someone Else Gets 20 First?</h2>
    <p>The match ends, and your second gun gets nothing this time. If your first gun already has its 10 kills, that match still counts for it. You never do worse than a player with one gun.</p>
    <p>Does this happen in most of your matches? Use the same trick in Hardpoint. It has no kill limit, so you have more time for both guns.</p>

    <h2 id="pistol">Can You Switch Without Dying?</h2>
    <p>Yes, with a pistol. It is already in your secondary slot, so it can be your second gun. Get 10 kills with the first gun, change weapons and get 10 more.</p>

    <h2 id="mistakes">Mistakes That Waste a Match</h2>
    <Table head={['Mistake', 'What happens']} rows={[
      ['Going past 10 with the first gun', 'The match ends before your second gun is\u00a0done.'],
      ['Killing with C4, a scorestreak or an operator skill', 'It brings the match closer to 20, but neither gun gets the\u00a0kill.'],
      ['Leaving after your 10\u00a0kills', 'The match does not\u00a0count.'],
      ['Starting diamond before gold', "Your matches don't count until the gun is\u00a0gold."],
    ]} />

    <h2 id="time">How Long Does Diamond Take?</h2>
    <p>About one month for two assault rifles, if you finish five good matches a day. A good match is one where both guns get their 10 kills.</p>
    <p>If you grind the same two guns one after the other, it takes about two months.</p>

    <h2 id="faq">FAQ</h2>
    <h3>How do you get diamond camo in Call of Duty: Mobile?</h3>
    <p>Get gold on the gun first. Then get 10 kills with it in 150 matches for an assault rifle, 120 for most other guns or 80 for a pistol.</p>
    <h3>What is the fastest way to get diamond camo in Call of Duty: Mobile?</h3>
    <p>Use two guns in one Free For All match. Get 10 kills with the first gun, die on purpose, switch and get 10 more with the second.</p>
    <h3>Do you need platinum before diamond in Call of Duty: Mobile?</h3>
    <p>No. You only need gold on the gun you want in diamond.</p>
  </Guide>
);
