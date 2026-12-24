// /articles/call-of-duty-mobile/diamond-camo
// The two-gun trick is Adrian's own (Dec 25 2026). Kills per set, gun levels and match counts were checked for Season 11
// (Dec 25 2026), each at more than one place where one could be found. The tiers are for a match that ends at 20 kills.
// The six pictures marked SHOT are placeholders: save the real screenshot over the file (1600 wide, .webp) and nothing here changes.
import { u } from '~/sections/valorant/format';
import ak117 from '~/sections/codm/art/gun-ak117.webp';
import krm262 from '~/sections/codm/art/gun-krm262.webp';
import { Fig, Guide, Start, Table, To } from './valorantGuide';

const PICS = '/images/codm/articles/diamond-camo/';
const icon = (name: string) => u(`/icons/codm-nav/${name}.webp`);

const SETS = ['Sand', 'Dragon', 'Splinter', 'Tiger', 'Jungle', 'Reptile'];
/** Kills for the last camo of each set. When it is done, the set is done. */
const KILLS: Array<[name: string, icon: string, ...kills: number[]]> = [
  ['ARs', 'ar', 600, 50, 80, 125, 100, 80],
  ['SMGs', 'smg', 400, 75, 45, 200, 80, 60],
  ['LMGs', 'lmg', 400, 45, 45, 125, 50, 60],
  ['Shotguns', 'shotgun', 300, 50, 30, 200, 40, 80],
  ['Snipers', 'sniper', 350, 45, 120, 125, 50, 60],
  ['Marksman', 'marksman', 350, 45, 120, 125, 50, 60],
  ['Pistols', 'pistol', 200, 25, 25, 90, 45, 60],
];

const TIERS: Array<['S' | 'A' | 'B' | 'C', name: string, icon: string, why: string]> = [
  ['S', 'SMGs', 'smg', 'Fast kills up close, and you run fast between fights.'],
  ['A', 'Shotguns', 'shotgun', 'One or two shots per kill on a small map. They do nothing across a long lane.'],
  ['A', 'Assault rifles', 'ar', 'Good at any distance, but they need the most matches.'],
  ['B', 'Pistols', 'pistol', 'Only 80 matches. Ten kills are hard to get with one, so use it as your second gun.'],
  ['B', 'LMGs', 'lmg', 'Big magazines, but slow to aim and slow to reload.'],
  ['C', 'Marksman rifles', 'marksman', 'Only 100 matches, but you have to hit your shots while people rush you.'],
  ['C', 'Snipers', 'sniper', 'The same problem, with a slower gun.'],
];

const PAIRS: Array<[a: string, aIcon: string, b: string, bIcon: string, why: string]> = [
  ['Static-HV', 'smg', 'KRM-262', 'shotgun', 'The fastest pair on a small map. Both need 120 matches.'],
  ['BAL-27', 'ar', 'AK-47', 'ar', 'Two rifles for players who like more space. Both need 150 matches.'],
  ['Type 63', 'marksman', 'SKS', 'marksman', 'Both need 100 matches, the fewest of any two main guns. Pick them only if your aim is good.'],
  ['Any main gun', 'gun-stats', 'J358', 'pistol', 'You carry both at once, so you never have to die to switch.'],
];

const Chip = ({ icon: i, children }: { icon: string; children: string }) =>
  <span className="ap-chip"><img src={icon(i)} alt="" width="36" height="36" loading="lazy" decoding="async" />{children}</span>;

/** The site has no diamond of its own. */
const Gem = () => (
  <svg className="cd-gem" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M13 8h22l9 11-20 23L4 19z" fill="#8fc4e6" />
    <path d="M13 8l3 11H4z" fill="#b9def3" /><path d="M13 8h11l-8 11z" fill="#e4f4fd" /><path d="M24 8h11l-3 11z" fill="#cbe8f8" /><path d="M24 8l8 11H16z" fill="#a7d3ee" /><path d="M35 8l9 11H32z" fill="#7db5da" />
    <path d="M4 19h12l8 23z" fill="#7fb8dd" /><path d="M16 19h16l-8 23z" fill="#9ccbea" /><path d="M32 19h12L24 42z" fill="#5c97c1" />
    <path d="M13 8h22l9 11-20 23L4 19z" fill="none" stroke="#0d0f12" strokeWidth="2.6" strokeLinejoin="round" />
  </svg>
);

export const Body = () => (
  <Guide title="Stop Grinding Diamond Camos One Gun at a Time" mins={13} game="Call of Duty: Mobile" icons="/icons/codm-nav/" ext=".webp"
    pic={PICS + 'banner.webp'} alt="An AK117 rifle and a KRM-262 shotgun, each with a row of 10 kill marks"
    toc={[
      ['stop', 'Stop at 10 Kills'], ['road', 'The Road to Diamond'], ['level', 'Step 1: Level the Gun'], ['gold', 'Step 2: Finish the Six Camo Sets'],
      ['kills', 'Step 3: Get 10 Kills, Match After Match'], ['ffa', 'Why Play Free For All?'], ['class', 'Which Guns Should You Start With?'],
      ['loadouts', 'Set Up Your Two Loadouts'], ['secret', 'The Real Secret: Two Guns in One Match'], ['melee', 'Melee and Launchers Follow Other Rules'],
      ['platinum', 'Should You Get Platinum First?'], ['speed', 'Speed-Ups You Are Leaving Behind'], ['routine', 'Your Daily Routine'],
      ['time', 'How Long Does Diamond Take?'], ['mistakes', 'Stop Wasting Matches Like This'], ['cheat', 'Cheat Sheet'], ['faq', 'FAQ'],
    ]}
    summary={[
      'Diamond counts matches, not kills. A match counts when you get 10 kills with the gun.',
      'Level the gun first, then finish all six camo sets for gold.',
      'Tiger goes with Jungle, Reptile goes with Dragon, and Sand fills itself.',
      'Assault rifles need 150 matches, marksman rifles 100, pistols 80 and most other guns 120.',
      'Play Free For All, because the match ends at 20 kills.',
      'The real secret: get 10 kills with one gun, die with C4, switch and get 10 with the other.',
      'Kills only count from the gun itself, and you have to stay until the end.',
      'You don\'t need platinum or Damascus. Gold on the gun is enough.',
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
    <Start steps={[
      'Level both guns, so every camo set is open.',
      'Finish all six sets on both guns. That gives you gold.',
      'Put one gun in Loadout 1 with C4, and the other in Loadout 2.',
      'Play Free For All and get 10 kills with the first gun.',
      'Die on purpose, switch to the second gun and get 10 more.',
    ]} />

    <h2 id="road">The Road to Diamond</h2>
    <p>Every gun takes the same road, and each step opens the next one. You can't skip ahead.</p>
    <div className="ap-viz">
      <div className="ap-viz-title">Four steps to <em>diamond</em></div>
      <p className="ap-viz-sub">Each gun does this on its own</p>
      <ol className="ap-steps">
        <li><div className="ap-steps-pics"><img src={icon('gun-stats')} alt="" loading="lazy" decoding="async" /></div><b>Level the gun</b><span>Higher levels open more camo sets</span></li>
        <li><div className="ap-steps-pics"><img src={icon('color-codes')} alt="" loading="lazy" decoding="async" /></div><b>Finish six sets</b><span>All six give you gold</span></li>
        <li><div className="ap-steps-pics"><img src={icon('mp')} alt="" loading="lazy" decoding="async" /></div><b>Get 10 kills</b><span>In 80 to 150 matches</span></li>
        <li><div className="ap-steps-pics"><Gem /></div><b>Diamond</b><span>On that one gun</span></li>
      </ol>
    </div>
    <p>The third step is the long one. It is also the only one where two guns can move in the same match without slowing each other down, and that is what this guide is built around.</p>

    <h2 id="level">Step 1: Level the Gun</h2>
    <p>Camo sets are locked behind gun levels, so a new gun needs levels first. You don't have to wait for the last level. Start each set as soon as it opens.</p>
    <Table head={['Camo set', 'Opens on an assault\u00a0rifle']} rows={[
      ['Sand', 'Level 2'], ['Dragon', 'Level 10'], ['Splinter', 'Level 18'], ['Tiger', 'Level 25'], ['Jungle', 'Level 32'], ['Reptile', 'Level 37'],
    ]} />
    <p>Other guns are close to this. The last set opens at level 42 for SMGs and LMGs, 40 for shotguns, 32 for snipers and marksman rifles, and 30 for pistols.</p>
    <p>To level faster:</p>
    <ul>
      <li><strong>Use your weapon XP cards</strong> on the gun you want in diamond, not on a gun that is already done.</li>
      <li><strong>Play Hardpoint on small maps.</strong> Everyone runs to the same spot, so you get more kills than in a slow mode.</li>
      <li><strong>Keep the gun in your hands.</strong> It earns XP while you hold it too, so don't run around with your pistol or knife.</li>
    </ul>

    <h2 id="gold">Step 2: Finish the Six Camo Sets</h2>
    <p>You can't start diamond on a gun that isn't gold yet. Every gun has six sets of ten camos, and each set asks for a different kind of kill. Finish all six, play one more match with the gun, and you have gold.</p>
    <p>This is how many of those kills finish each set:</p>
    <div className="ap-table cd-sets"><table>
      <thead><tr><th>Gun</th>{SETS.map(s => <th key={s}>{s}</th>)}</tr></thead>
      <tbody>{KILLS.map(([name, i, ...kills]) => <tr key={name}><td><img src={icon(i)} alt="" loading="lazy" decoding="async" /><strong>{name}</strong></td>{kills.map((k, n) => <td key={SETS[n]}>{k}</td>)}</tr>)}</tbody>
    </table></div>
    <p>Some guns are a little different. To see the exact number for yours, open Loadout&nbsp;→ your gun&nbsp;→ Gunsmith&nbsp;→ Camo and tap a locked camo.</p>
    {/* SHOT 1, camo-screen.webp: the Camo screen of one gun, with the six sets and the gold camo in view. */}
    <Fig src={PICS + 'camo-screen.webp'} alt="The Camo screen of a gun with its six camo sets and the gold camo">Tap a locked camo to see how many kills it still needs.</Fig>

    <h3>Sand: Any Kill Counts</h3>
    <p>Don't grind this one. Every kill with the gun counts, so it fills up while you do the other five. On an assault rifle, those five give you up to 435 of the 600 kills.</p>
    <h3>Dragon: Shoot From the Hip</h3>
    <p>Get the kill without aiming down your sights. Bullets spread wide when you do that, so get close first. Snipers and marksman rifles need kills while crouching instead.</p>
    <h3>Splinter: Kill From Far Away</h3>
    <p>Expect to need about 20 meters with SMGs and pistols, 30 with assault rifles, and 40 with LMGs, marksman rifles and snipers. Play Domination on a map with a long lane, like Highrise, and hold one end of it.</p>
    <p>Shotguns skip the distance. They need two kills without dying, 30 times.</p>
    <h3>Tiger: Fill Every Slot</h3>
    <p>Put an attachment in all five Gunsmith slots, then play like you always do. Copy a full build from <To href="/call-of-duty-mobile/attachments">Attachments</To> if you don't have one.</p>
    <h3>Jungle: Go for the Head</h3>
    <p>Keep your crosshair at neck height. Recoil pulls the gun up, so the next bullets land on the head.</p>
    <h3>Reptile: Take Everything Off</h3>
    <p>Remove every attachment. The gun kicks more and aims slower, so fight up close and don't take long fights.</p>
    <h3>Do Two Sets at Once</h3>
    <p>One kill can count for more than one set. If your gun already has every set open, play them in this order:</p>
    <ol>
      <li><strong>Tiger and Jungle:</strong> use a full build and go for headshots. One headshot counts for both, and for Sand.</li>
      <li><strong>Reptile and Dragon:</strong> take everything off and shoot from the hip. One hip-fire kill counts for both, and for Sand.</li>
      <li><strong>Splinter:</strong> do it alone, on a bigger map.</li>
    </ol>

    <h2 id="kills">Step 3: Get 10 Kills, Match After Match</h2>
    <p>Once the gun is gold, its diamond counter starts. Every Multiplayer match with 10 kills adds one.</p>
    <Table head={['Your gun', 'For diamond']} rows={[
      ['Assault rifles', '150 matches'],
      ['SMGs, LMGs, snipers and\u00a0shotguns', '120 matches'],
      ['Marksman rifles', '100 matches'],
      ['Pistols', '80 matches'],
    ]} />
    {/* SHOT 2, diamond-counter.webp: the diamond camo of one gun, with its match counter in view. */}
    <Fig src={PICS + 'diamond-counter.webp'} alt="The diamond camo of a gun with its match counter">The counter goes up by one per match, even if you got 20 kills.</Fig>
    <p>Three things decide if a match counts:</p>
    <ul>
      <li><strong>The gun:</strong> every kill has to come from the gun itself. C4, scorestreaks and operator skills don't count.</li>
      <li><strong>The end:</strong> you have to stay until the match is over. If you leave after 10 kills, you get nothing.</li>
      <li><strong>Your deaths:</strong> they don't matter. Dying does not reset your kills.</li>
    </ul>

    <h2 id="ffa">Why Play Free For All?</h2>
    <p>Because the match ends at 20 kills. That is exactly 10 kills for each of your two guns.</p>
    <p>Everyone on the map is an enemy, so there is always someone close to fight. Small maps like Shipment are the best ones, because you find the next kill faster.</p>
    {/* SHOT 3, free-for-all.webp: a Free For All match with the score and the 20-kill limit in view. */}
    <Fig src={PICS + 'free-for-all.webp'} alt="A Free For All match with the score and the 20-kill limit at the top">First to 20 wins, so your two guns get 10 kills each.</Fig>
    <p>The other modes still have a job:</p>
    <Table head={['Mode', 'Use it for']} rows={[
      ['Free For All', 'Diamond, with two gold\u00a0guns'],
      ['Hardpoint', 'Leveling a gun, Tiger and Jungle. It also works for diamond when Free For All is too\u00a0hard.'],
      ['Domination', 'Splinter, because players hold long\u00a0lanes'],
      ['Battle\u00a0Royale', "Nothing here. Its matches don't count for\u00a0diamond."],
    ]} />

    <h2 id="class">Which Guns Should You Start With?</h2>
    <p>An SMG and a shotgun. Free For All is fast and close, and that is where both of them win. They also need the same 120 matches, so they reach diamond on the same day.</p>
    <div className="ap-table ap-tiers cd-tiers"><table>
      <thead><tr><th>Tier</th><th>Class</th><th>Why</th></tr></thead>
      <tbody>{TIERS.map(([t, name, i, why]) => <tr key={name}><td><span className={`ap-tier ap-tier-${t.toLowerCase()}`}>{t}</span></td><td className="ap-def"><img src={icon(i)} alt="" loading="lazy" />{name}</td><td>{why}</td></tr>)}</tbody>
    </table></div>
    <p>Tiers show how easy it is to get 10 kills in Free For All. They don't say how good the gun is in Ranked.</p>
    <h3>Pairs Worth Running</h3>
    <p>Pick two guns that need the same number of matches. All of these have a build in <To href="/call-of-duty-mobile/attachments">Attachments</To>.</p>
    <div className="ap-pairs">{PAIRS.map(([a, ai, b, bi, why]) => (
      <div key={a} className="ap-pair"><div className="ap-pair-chips"><Chip icon={ai}>{a}</Chip><span className="ap-plus" aria-hidden="true">+</span><Chip icon={bi}>{b}</Chip></div><p>{why}</p></div>
    ))}</div>

    <h2 id="loadouts">Set Up Your Two Loadouts</h2>
    <p>Do this before you queue. The two loadouts should only differ in the gun and the lethal, so you play the same way with both.</p>
    <Table head={['Slot', 'Loadout 1', 'Loadout 2']} rows={[
      ['Gun', 'First gold gun', 'Second gold gun'],
      ['Lethal', 'C4, to die on\u00a0purpose', 'Any'],
      ['Tactical', 'Stim Shot', 'Stim Shot'],
      ['Perks', 'Lightweight, Quick Fix, Dead\u00a0Silence', 'The same three'],
    ]} />
    {/* SHOT 4, two-loadouts.webp: the Loadout screen with both guns set up, C4 on the first one. */}
    <Fig src={PICS + 'two-loadouts.webp'} alt="Two loadouts side by side, one gun in each, with C4 on the first">One gun in each loadout, with C4 on the first.</Fig>
    <ul>
      <li><strong>Leave Flak Jacket off Loadout 1.</strong> It cuts explosive damage, so your own C4 may not kill you.</li>
      <li><strong>Leave out scorestreaks that shoot.</strong> Their kills bring the match closer to 20, but neither gun gets them. A UAV is fine.</li>
    </ul>

    <h2 id="secret">The Real Secret: Two Guns in One Match</h2>
    <p>Most players bring one gun, get their kills and add one match to one counter. Bring two guns, and the same 20 kills add a match to both.</p>
    <div className="ap-viz" role="img" aria-label="A Free For All match has 20 kills. The first gun gets kills 1 to 10, then you use C4 and switch, and the second gun gets kills 11 to 20.">
      <div className="ap-viz-title">One match, <em>two counters</em></div>
      <p className="ap-viz-sub">How to split the 20 kills of a Free For All match</p>
      <div className="cd-guns"><img src={ak117} alt="" width="620" height="204" loading="lazy" decoding="async" /><img src={krm262} alt="" width="620" height="122" loading="lazy" decoding="async" /></div>
      <div className="ap-meter">
        <div className="ap-meter-flag">C4, then switch</div>
        <div className="ap-meter-track"><span className="ap-meter-done cd-one">10 kills</span><span className="cd-two">10 kills</span></div>
        <div className="ap-meter-ticks"><span>0</span><span>10</span><span>20</span></div>
      </div>
    </div>
    <p>This is the whole match, step by step:</p>
    <ol>
      <li><strong>Get 10 kills with the first gun.</strong> Watch your kill count and stop when it says 10.</li>
      <li><strong>Die on purpose.</strong> Throw the C4 at your feet and set it off. That is the quickest way, but you can also let an enemy kill you.</li>
      <li><strong>Switch to Loadout 2</strong> before you respawn.</li>
      <li><strong>Get 10 kills with the second gun.</strong> That makes 20, and the match ends.</li>
      <li><strong>Stay for the results.</strong> Both guns are now one match closer to diamond.</li>
    </ol>
    {/* SHOT 5, switch-loadout.webp: the screen after you die, with the second loadout picked. */}
    <Fig src={PICS + 'switch-loadout.webp'} alt="The screen after dying, with the second loadout picked">Pick the second loadout before you respawn.</Fig>
    <p><strong>Why it works:</strong> diamond never needed 20 kills. It only needs 10, so half of every winning match was going to waste.</p>
    <div className="ap-viz" role="img" aria-label="Two assault rifles take 150 matches when you play them together, and 300 matches one after the other.">
      <div className="ap-viz-title">Half the matches</div>
      <p className="ap-viz-sub">Two assault rifles, from gold to diamond</p>
      <div className="ap-bars cd-bars">
        <div className="ap-bar-good"><div className="ap-bar-head"><b>Both in one match</b><span className="ap-verdict">Do this</span></div><div className="ap-bar-track"><div className="ap-bar-fill" style={{ width: '50%' }}>150 matches</div></div></div>
        <div className="ap-bar-bad"><div className="ap-bar-head"><b>One after the other</b><span className="ap-verdict">Skip</span></div><div className="ap-bar-track"><div className="ap-bar-fill" style={{ width: '100%' }}>300 matches</div></div></div>
      </div>
    </div>
    {/* SHOT 6, one-match-closer.webp: the two guns after one match, both with one more match on the diamond counter. */}
    <Fig src={PICS + 'one-match-closer.webp'} alt="Two guns after one match, each with one more match on its diamond counter">One match played, and both counters moved.</Fig>
    <div className="ap-note"><b>Only use it when both are true</b>{' '}<ol>
      <li>Both guns are gold. A gun without gold gets nothing for diamond.</li>
      <li>You can get 10 kills with one gun before another player gets 20.</li>
    </ol></div>
    <h3>What If Someone Else Gets 20 First?</h3>
    <p>The match ends, and your second gun gets nothing this time. If your first gun already has its 10 kills, that match still counts for it. You never do worse than a player with one gun.</p>
    <p>Does this happen in most of your matches? Use the same trick in Hardpoint. It has no kill limit, so you have more time for both guns.</p>
    <h3>Can You Switch Without Dying?</h3>
    <p>Yes, with a pistol. It is already in your secondary slot, so it can be your second gun. Get 10 kills with the first gun, change weapons and get 10 more.</p>
    <p>Pistols finish after 80 matches. When one is done, put the next gold pistol in the same slot.</p>

    <h2 id="melee">Melee and Launchers Follow Other Rules</h2>
    <p>A melee weapon has the same six sets, but none of them are about aim:</p>
    <Table head={['Set', 'What it asks for', 'How many']} rows={[
      ['Sand', 'Any kills', '50'],
      ['Dragon', 'Kills from behind', '30'],
      ['Splinter', 'Kills while crouching or\u00a0sliding', '30'],
      ['Tiger', 'Two kills without\u00a0dying', '30\u00a0times'],
      ['Jungle', 'Kills with Dead Silence\u00a0on', '50'],
      ['Reptile', 'Three kills without\u00a0dying', '18\u00a0times'],
    ]} />
    <p>After gold, melee needs 500 kills in total. It counts kills and not matches, so don't stop at 10.</p>
    <p>Launchers come in two kinds. The FHJ-18 and SMRS need 100 UAVs shot down. The Thumper and D13 Sector work like a gun, with 10 kills in 100 matches. Leave launchers for last, unless you want the whole collection.</p>

    <h2 id="platinum">Should You Get Platinum First?</h2>
    <p><strong>No. Diamond only needs gold on the gun you are using.</strong> Platinum and Damascus are for players who want gold on everything:</p>
    <Table head={['Camo', 'What you need']} rows={[
      ['Gold', 'All six sets on one\u00a0gun'],
      ['Platinum', 'Gold on every gun in one\u00a0class'],
      ['Diamond', 'Gold on one gun, then 10 kills in enough\u00a0matches'],
      ['Damascus', 'Gold on every gun in the game, new guns\u00a0included'],
    ]} />
    <p>Nothing is wasted if you change your mind later. Every gun you take to gold for diamond also counts for platinum and Damascus.</p>

    <h2 id="speed">Speed-Ups You Are Leaving Behind</h2>
    <ul>
      <li><strong>Only one gun is gold? Still switch at 10.</strong> Use the last 10 kills on a gun that needs its camo sets. You get a diamond match and work on the next gold together.</li>
      <li><strong>Throw the C4 right after kill 10.</strong> Don't look for a quiet corner first. Other players keep scoring while you run.</li>
      <li><strong>Check both counters after your first match.</strong> If one didn't move, you find out after one match and not after ten.</li>
      <li><strong>Put the gun that is behind in Loadout 1.</strong> The first gun gets its 10 kills more often, because someone else can end the match early.</li>
      <li><strong>Always have the next gold gun ready.</strong> When a gun reaches diamond, the next one takes its place in the same loadout.</li>
      <li><strong>Mark what you finish.</strong> Tick off each class in the <To href="/call-of-duty-mobile/tools#cwtQuick">Camo Tracker</To>, so you always know what is left.</li>
    </ul>

    <h2 id="routine">Your Daily Routine</h2>
    <ol>
      <li><strong>Pick the first gun.</strong> Open both diamond counters and start with the lower one.</li>
      <li><strong>Warm up in Hardpoint</strong> for a match or two, with the next gun you want in gold.</li>
      <li><strong>Play one Free For All match</strong> with your two guns, then check that both counters moved.</li>
      <li><strong>Keep going until you have five good matches.</strong> A good match is one where both guns get their 10 kills.</li>
      <li><strong>Stop there.</strong> When you get tired, you miss shots and lose matches that would have counted.</li>
    </ol>

    <h2 id="time">How Long Does Diamond Take?</h2>
    <p>About one month for two assault rifles, if you finish five good matches a day. This is how long two guns take once both are gold:</p>
    <Table head={['Two guns of this\u00a0class', 'Together', 'One after the\u00a0other']} rows={[
      ['Assault rifles', '30 days', '60 days'],
      ['SMGs, LMGs, snipers or\u00a0shotguns', '24 days', '48 days'],
      ['Marksman rifles', '20 days', '40 days'],
    ]} />
    <p>That is the best case, because some matches will end before your second gun is done. Expect a few more days, and add the time you need for gold.</p>

    <h2 id="mistakes">Stop Wasting Matches Like This</h2>
    <ul>
      <li><strong>Going past 10 with the first gun.</strong> Every extra kill is one your second gun needed.</li>
      <li><strong>Killing with C4, a scorestreak or an operator skill.</strong> It brings the match closer to 20, but neither gun gets the kill.</li>
      <li><strong>Leaving after your 10 kills.</strong> The match only counts if you stay until the end.</li>
      <li><strong>Starting diamond before gold.</strong> Those matches don't get added later.</li>
      <li><strong>Pairing two guns you can't kill with.</strong> Give every hard gun an easy partner, so at least one counter always moves.</li>
      <li><strong>Hiding to protect your score.</strong> Dying costs you nothing here. Slow play does.</li>
    </ul>

    <h2 id="cheat">Cheat Sheet</h2>
    <Table head={['Your situation', 'Do this']} rows={[
      ['New gun', 'Hardpoint and weapon XP cards. Start each set when it\u00a0opens.'],
      ['Every set is open', 'Tiger with Jungle, then Reptile with Dragon, then\u00a0Splinter'],
      ['Two gold guns', 'Free For All: 10 kills, C4, switch, 10\u00a0kills'],
      ['One gold gun', '10 kills with it, then switch to a gun that needs camo\u00a0sets'],
      ['Gold pistol', 'Carry it as your second gun and switch without\u00a0dying'],
      ['Others keep getting 20\u00a0first', 'The same two guns in\u00a0Hardpoint'],
      ['A gun reached diamond', 'Put the next gold gun in its\u00a0place'],
    ]} />

    <h2 id="faq">FAQ</h2>
    <h3>How do you get diamond camo in Call of Duty: Mobile?</h3>
    <p>Get gold on the gun by finishing its six camo sets. Then get 10 kills with it in 150 matches for an assault rifle, 100 for a marksman rifle, 80 for a pistol or 120 for most other guns.</p>
    <h3>What is the fastest way to get diamond camo in Call of Duty: Mobile?</h3>
    <p>Use two guns in one Free For All match. Get 10 kills with the first gun, die on purpose, switch and get 10 more with the second.</p>
    <h3>Do you need platinum before diamond in Call of Duty: Mobile?</h3>
    <p>No. You only need gold on the gun you want in diamond.</p>
  </Guide>
);
