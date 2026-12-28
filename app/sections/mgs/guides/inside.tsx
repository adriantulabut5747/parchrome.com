// The guides that live inside another page: the FOXHOUND rank and what guards learn (No alert run), Quiet (Gear and buddies),
// the way to the real ending (Unlocks), wounds (Food list), the levels and the first question (Styles).
import { Missable, Parts, Spoiler, VideoAt, type GuidePart } from '~/sections/aaa';
import { at } from '../signs';
import { L, P, Pts } from './bits';

const FOXHOUND: GuidePart[] = [
  { id: 'fox-rules', title: 'The rules', icon: at('medal'), body: <>
    <table><tbody>{[['Level', 'Extreme or European Extreme'], ['Time', 'Under 5 hours'], ['Alerts', 'None'], ['Kills', 'None'], ['Continues', 'None. Load a save instead'], ['Serious wounds', '20 at most'], ['Health lost', '5 bars at most'], ['Life Medicine', 'None'], ['Special items', 'No Stealth Camo, no EZ Gun, no Infinity face paint']].map(([a, b]) => <tr key={a}><th>{a}</th><td>{b}</td></tr>)}</tbody></table>
    <p>You may use the Ghillie Suit from the ducks and the Patriot. The rank gives you the Stealth Camo, the Infinity face paint and the EZ Gun.</p>
  </> },
  { id: 'watch', title: 'Watch a full run', icon: at('camera'), body: <div className="mg-watch"><VideoAt id="-NVOIWUGOHY" by="Perfect Stealth" title="The Ultimate Foxhound Rank Guide" /><div>
    <p>Two hours and twenty minutes, from the first jump to the last scene. Keep it open on a second screen and play one area after another.</p>
    <p>Want it in words? <a href="#route">The whole way</a> has a line for every area, with ticks.</p>
  </div></div> },
  { id: 'ready', title: 'Get ready first', icon: at('bag'), body: <Pts i="book duck bosses">
    <li><b>Play it once on Normal.</b> You need to know where every guard walks.</li>
    <li><b>Shoot all 64 ducks</b> in that run or this one. The Ghillie Suit makes hiding much easier, and it is allowed.</li>
    <li><b>Learn the bosses without killing.</b> Sleep darts only, and stun grenades. <L at="tools/bosses">All of them</L></li>
  </Pts> },
  { id: 'load', title: 'How to save and load', icon: at('save-files'), body: <Pts i="save-files again clock film">
    <li><b>Every new area saves by itself.</b> Someone saw you? Open the menu and load that save. The alert never happened.</li>
    <li><b>Never press Continue</b> on the screen after you die. Load from there.</li>
    <li><b>The clock runs in the radio and in menus,</b> but not in the pause menu. Pause when the phone rings.</li>
    <li><b>Skip every scene and call.</b> That alone keeps you far under five hours.</li>
  </Pts> },
  { id: 'kills', title: 'What counts as a kill', icon: at('mistakes'), body: <>
    <Pts i="mistakes rabbit">
      <li><b>Counts:</b> a sleeping man who is eaten by vultures, drowns, falls or touches a live fence after you put him out.</li>
      <li><b>Doesn’t count:</b> animals, men who die by a barrel you shot, and the pilots of the flying platforms you put to sleep.</li>
    </Pts>
    <p>Look it up at any time: pause, Records and Titles, Records (Now), Humans Killed. It must say 0.</p>
  </> },
  { id: 'else', title: 'Close, but not quite', icon: at('aim'), body: <p>The same run on Hard gives the rank FOX, on Normal DOBERMAN and on Easy HOUND. Only FOXHOUND has a trophy.</p> },
];
export const Foxhound = () => <Parts parts={FOXHOUND} />;

const QUIET: GuidePart[] = [
  { id: 'get', title: 'How to get her', icon: at('scope'), body: <>
    <Missable title="This choice counts" before="the end of Mission 11">Kill her there and she never joins. Win the duel, then don’t shoot when the game lets you.</Missable>
    <ol>
      <li><b>Mission 11, the duel.</b> Drop two supply crates on her head: mark where she lies, order any drop on that spot, do it again. She is out, and she lives.</li>
      <li><b>Pick her up</b> and take her to the helicopter.</li>
      <li><b>After Mission 14</b> do Side Op 111, Visit Quiet. <P id="v-mb-quiet">Her cell</P> is on the Medical Platform. Then she is yours to call.</li>
    </ol>
  </> },
  { id: 'use', title: 'How to use her', icon: at('aim'), body: <Pts i="binos scope hush rain grenade people">
    <li><b>Scout:</b> send her to a spot on the map. She marks everyone in the base before you arrive.</li>
    <li><b>Cover me:</b> from then on she shoots who comes near you.</li>
    <li><b>Give her a silencer</b> and later the tranquilizer rifle. Until then each of her shots wakes the whole base.</li>
    <li><b>Rain and water</b> slow her down.</li>
    <li><b>Shoot a grenade out of the air:</b> with a strong bond, throw one up and she hits it toward the enemy.</li>
    <li>Not sure she is the right one? <a href="#job">Which buddy for which job</a></li>
  </Pts> },
  { id: 'bond', title: 'Raise the bond quickly', icon: at('heart'), body: <Pts i="again door heli unlocks">
    <li>Take her along and give orders. They count a few times in each mission, so short missions are best.</li>
    <li>Visit her cell each time you are home, once per stay.</li>
    <li>In the helicopter, look at her for a few seconds.</li>
    <li>From 20% on, every step of 10% opens new gear for her.</li>
  </Pts> },
  { id: 'leave', title: 'What happens later', icon: at('mistakes'), body: <>
    <Spoiler what="How her story ends">
      <p>She leaves. It happens in Mission 45, which starts right out of Side Op 150, Secure Quiet. That Side Op only shows up when all of this is true:</p>
      <ul><li>your bond with her is full,</li><li>you have heard the “Questioning Huey” tapes,</li><li>the scene is over in which Emmerich is sent away.</li></ul>
      <p>So as long as you don’t start Side Op 150, she stays. Build her best gear first, because the way to Mission 46 doesn’t need Side Op 150.</p>
      <p>A butterfly on your emblem changes this too, and guides don’t agree how. Leave it off until you have seen the real ending.</p>
    </Spoiler>
    <h3>Ready for Mission 45</h3>
    <Spoiler what="How to win it">
      <p>Side Op 150 gives you no time to get ready. Before you start it, put on your best Battle Dress and take a rocket launcher that locks on.</p>
      <Pts i="house balloon aim"><li>Stay near the building where the fight starts, shoot from behind it, and take the tanks first.</li><li>Order rockets all the time: call the next drop when one lands.</li><li>Keep shooting. When you hide for long, they turn on Quiet, and she must live.</li></Pts>
    </Spoiler>
  </> },
  { id: 'back', title: 'How to bring her back', icon: at('again'), body: <Spoiler what="Getting her back after she left">
    <div className="mg-watch"><VideoAt id="U63IPmYETlQ" by="edepot" title="Get Quiet Back (Works)" /><div>
      <p>An update in November 2015 made it possible.</p>
      <ol><li>Play Mission 11, Cloaked in Silence, again. Then once more, and so on.</li><li>After six to eight times the name changes and says “[Reunion]”.</li><li>Play that one and spare her. She is your buddy again, with her gear and bond.</li></ol>
    </div></div>
  </Spoiler> },
];
export const Quiet = () => <Parts parts={QUIET} />;

const ENDING: GuidePart[] = [
  { id: 'skip', title: 'What you can skip', icon: at('run'), body: <p>Chapter 2 is full of missions you have played before, now with words like Extreme, Subsistence or Total Stealth behind the name. None of them is needed. Play them later for S ranks if you like them.</p> },
  { id: 'stuck', title: 'Nothing happens?', icon: at('fix'), body: <ol>
    <li><b>Go home.</b> Many scenes only play when you land at Mother Base.</li>
    <li><b>Look at the tapes.</b> One yellow dot is enough to stop the story.</li>
    <li><b>Do two or three Side Ops,</b> any of them. New things come after you have finished something else.</li>
    <li><b>Look at the list again.</b> A yellow Side Op can be far down on it.</li>
    <li><b>Still nothing?</b> Build your Mother Base platforms up to level 2 or 3.</li>
  </ol> },
  { id: 'after', title: 'What you get', icon: at('gift'), body: <>
    <p>A key item that lets you build the <a href="#big">Infinity Bandana</a>: endless ammo for every gun. And the answer to a question the game asks in its first hour.</p>
    <Spoiler what="What Mission 46 tells you"><p>You were never Big Boss. You are the medic from the helicopter, made to look and think like him, so that the real one could disappear.</p></Spoiler>
  </> },
];
export const Ending = () => <Parts parts={ENDING} />;

const CURE = [
  ['Cut', 'Disinfectant, styptic, suture kit, bandage'], ['Gunshot', 'Knife, disinfectant, styptic, bandage'], ['Burn', 'Ointment, bandage'], ['Broken bone', 'Splint, bandage'],
  ['Arrow from The Fear', 'Serum for the poison, then knife, disinfectant, styptic'], ['Dart from The End', 'Knife'], ['Leeches', 'Cigar'], ['Food poisoning', 'Antidote'], ['Poison from a bite', 'Serum'], ['Stomach ache', 'Digestive medicine'], ['Cold', 'Cold medicine'],
];
export const Cure = () => (
  <div className="aa-read is-in"><section>
    <p>The clock stops in the Cure menu, so you can do this in the middle of a fight.</p>
    <table><thead><tr><th>You have</th><th>Use</th></tr></thead><tbody>{CURE.map(([a, b]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td></tr>)}</tbody></table>
    <p>The red part of your health bar is a wound. It doesn’t fill up again until you treat it. Poison is worse: your health drops all the time.</p>
    <p>When your STAMINA is low, your stomach growls so loud that guards hear it.</p>
  </section></div>
);

const LEVELS = [
  ['Very Easy', 'You start with the EZ Gun. Double health, little damage, sleepy guards.', 'The story, or your first stealth game'],
  ['Easy', 'Half again as much health.', 'A relaxed first run'],
  ['Normal', 'As it was meant to be. Sensors that show living things still exist.', 'Most people'],
  ['Hard', 'More damage, sharper guards, only one sensor left.', 'A second run'],
  ['Extreme', 'A third less health and no sensors at all.', 'The FOXHOUND rank'],
  ['European Extreme', 'The same, and one alert ends the game. Opens after you finish Extreme.', 'Showing off'],
] as const;
export const Levels = () => (
  <div className="aa-read is-in"><section>
    <table><thead><tr><th>Level</th><th>What changes</th><th>Good for</th></tr></thead><tbody>{LEVELS.map(([a, b, c]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td><td>{c}</td></tr>)}</tbody></table>
    <p>You can’t change it during a run. Only one trophy needs a special level: <L at="tools/no-alert#foxhound">FOXHOUND</L>.</p>
  </section></div>
);
const FIRST = [
  ['I’m playing for the first time', 'Mummy', 'No wound needs a bandage.'], ['I like MGS1', 'DPM and Auscam', 'Health comes back twice as fast, or a third less damage.'], ['I like MGS2', 'Desert Tiger, and a mask in the opening', 'Silencers never wear out.'],
  ['I like MGS3', 'Flecktarn', 'Batteries never run down.'], ['I like MGS4', 'Green and Brown face paint', 'Hang on longer, or breathe longer under water.'], ['I like Peace Walker', 'Banana', 'All food tastes great.'], ['I like MGSV', 'Flag face paints', 'Only for looks.'], ['I like all of them', 'Grenade', 'Grenades never run out.'],
] as const;
export const Question = () => (
  <div className="aa-read is-in"><section>
    <table><thead><tr><th>Your answer</th><th>You get</th><th>What it does</th></tr></thead><tbody>{FIRST.map(([a, b, c]) => <tr key={a}><td>{a}</td><td><b>{b}</b></td><td>{c}</td></tr>)}</tbody></table>
    <p>Nothing is lost: finish the game once and all of these outfits are yours.</p>
  </section></div>
);

const LEARN = [
  ['Many headshots', 'Helmets', 'Come close and grab'], ['Many missions at night', 'Flashlights, then night vision', 'Go by day for a while'], ['Balloons they can see', 'They shoot the balloons down', 'Carry men out of sight before you send them home'],
  ['Taking whole bases unseen', 'Cameras, dummies, mines', 'Turn the power off first'], ['Loud fights', 'Vests, shields, more men', 'Be quiet for a few missions'], ['Shots from far away', 'Snipers of their own', 'Mark the towers and roofs first'], ['Smoke and sleep gas', 'Gas masks', 'Darts and grabs'],
];
export const Learn = () => (
  <div className="aa-read is-in"><section>
    <table><thead><tr><th>You do this a lot</th><th>They bring</th><th>What helps</th></tr></thead><tbody>{LEARN.map(([a, b, c]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td><td>{c}</td></tr>)}</tbody></table>
    <p>The quickest cure: send your Combat Unit on the missions that hit their supply of helmets, shields or night vision. Then a while without them.</p>
    <table><thead><tr><th>Break this</th><th>And this happens</th></tr></thead><tbody>
      <tr><td><b>Radio station</b></td><td>They can’t call other bases for help.</td></tr>
      <tr><td><b>Power box</b></td><td>Lights and cameras go out.</td></tr>
      <tr><td><b>Anti-air radar</b></td><td>Your helicopter can land there from now on, forever.</td></tr>
    </tbody></table>
  </section></div>
);
