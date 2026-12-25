import { Missable, Spoiler, VideoAt } from '~/sections/aaa';
import { L, P, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

export const VQuiet = () => (
  <MgGuide title="Quiet, start to finish" only="v" art="v5" at="50% 24%" sources={read('quiet', 'quietBack', 'gpQuiet', 'gpBuddy', 'bond', 'bothBuddies', 'twin8', 'm45')}
    intro="How to get her on your side, make her strong, and keep or bring back the best sniper in the game."
    lead={<p><b>In short:</b> spare her in Mission 11, visit her after Mission 14, and take her out often. What happens later is hidden below until you open it.</p>}
    parts={[
      { id: 'get', title: 'How to get her', body: <>
        <Missable title="This choice counts" before="the end of Mission 11">Kill her there and she never joins. Win the duel, then don’t shoot when the game lets you.</Missable>
        <ol>
          <li><b>Mission 11, the duel.</b> Drop two supply crates on her head: mark where she lies, order any drop on that spot, do it again. She is out, and she lives.</li>
          <li><b>Pick her up</b> and take her to the helicopter.</li>
          <li><b>After Mission 14</b> do Side Op 111, Visit Quiet. <P id="v-mb-quiet">Her cell</P> is on the Medical Platform. Then she is yours to call.</li>
        </ol>
      </> },
      { id: 'use', title: 'How to use her', body: <Pts i="binos scope hush rain grenade people">
        <li><b>Scout:</b> send her to a spot on the map. She marks everyone in the base before you arrive.</li>
        <li><b>Cover me:</b> from then on she shoots who comes near you.</li>
        <li><b>Give her a silencer</b> and later the tranquilizer rifle. Until then each of her shots wakes the whole base.</li>
        <li><b>Rain and water</b> slow her down.</li>
        <li><b>Shoot a grenade out of the air:</b> with a strong bond, throw one up and she hits it toward the enemy.</li>
        <li>Not sure she is the right one? <L at="tools/gear">Which buddy for which job</L></li>
      </Pts> },
      { id: 'bond', title: 'Raise the bond quickly', body: <Pts i="again door heli unlocks">
        <li>Take her along and give orders. They count a few times in each mission, so short missions are best.</li>
        <li>Visit her cell each time you are home, once per stay.</li>
        <li>In the helicopter, look at her for a few seconds.</li>
        <li>From 20% on, every step of 10% opens new gear for her.</li>
      </Pts> },
      { id: 'leave', title: 'What happens later', body: <>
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
      { id: 'back', title: 'How to bring her back', body: <Spoiler what="Getting her back after she left">
        <div className="mg-watch"><VideoAt id="U63IPmYETlQ" by="edepot" title="Get Quiet Back (Works)" /><div>
          <p>An update in November 2015 made it possible.</p>
          <ol><li>Play Mission 11, Cloaked in Silence, again. Then once more, and so on.</li><li>After six to eight times the name changes and says “[Reunion]”.</li><li>Play that one and spare her. She is your buddy again, with her gear and bond.</li></ol>
        </div></div>
      </Spoiler> },
    ]} />
);
