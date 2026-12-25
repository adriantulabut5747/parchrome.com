import { Btn, VideoAt } from '~/sections/aaa';
import { L, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

export const DeltaStealth = () => (
  <MgGuide title="Stealth in Snake Eater" only="delta" art="d6" at="50% 40%" noSpoilers sources={read('dTips', 'dBegin', 'dCamo', 'dCamo2', 'dCqc', 'dSupp', 'dHidden', 'dLevels')}
    intro="There is no radar here. You have a number, your ears and the grass. This is how they work together."
    lead={<p><b>In short:</b> lie down, keep still, match the ground. Put a dart in the head from far away, or walk up slowly and grab. If they see you, break the line, hide, and wait.</p>}
    parts={[
      { id: 'number', title: 'The camo number', body: <>
        <p>It stands beside your health and says how well you blend in, up to 100%. Four things move it:</p>
        <Pts i="steps run camo paint">
          <li><b>How you stand:</b> lying down is best, crouching is next, standing is worst.</li>
          <li><b>If you move:</b> every step costs you. Lie still and it climbs.</li>
          <li><b>What you wear:</b> the pattern has to fit the ground under you, not the trees behind you.</li>
          <li><b>Your face:</b> paint counts too. So does mud: roll in it once and you keep some of it.</li>
        </Pts>
        <p>Press <Btn ps="up" pc="1" /> to change without leaving the game, and do it in every new area. <L at="tools/camo">What to wear in each area</L></p>
      </> },
      { id: 'grab', title: 'Up close: CQC', body: <>
        <div className="mg-watch"><VideoAt id="DSD_fAtBQc4" by="Snake Eater Gaming" title="The Ultimate CQC Guide, New Style and Legacy Style" /><div>
          <p>CQC works with a pistol, a knife or empty hands. Put the rifle away first.</p>
          <ol>
            <li>Walk up from behind. Hold <Btn ps="L1" pc="Left_Shift" /> for the last steps: you make no sound.</li>
            <li>Hold <Btn ps="R2" pc="Left_Mouse" /> to grab him, with your thumb off the stick. Push the stick while you do it and you throw him instead: he is out at once.</li>
            <li>Now ask him something with <Btn ps="L3" pc="Z" />. Each guard knows three or four things. Then choke him until he goes limp, or drag him into the grass first.</li>
          </ol>
        </div></div>
        <p>Choking for too long kills him, and so does the knife. For a run without kills, let go as soon as he is limp.</p>
      </> },
      { id: 'far', title: 'From far away: the Mk22', body: <Pts i="aim mk22 radio hand">
        <li><b>Head:</b> he sleeps at once. Chest or leg: he has time to call.</li>
        <li><b>The silencer wears out.</b> The small bar beside the gun shows how much is left. Take it off in the weapon list when a fight is loud anyway.</li>
        <li><b>Shoot his radio</b> when he is about to call. No call, no reinforcements.</li>
        <li><b>Hide him.</b> Drag him into the grass or a locker. Pick him up and drop him once and he loses an item.</li>
      </Pts> },
      { id: 'tricks', title: 'Make them look away', body: <Pts i="hand snake nest c4">
        <li>Knock on a wall, or throw an empty magazine. The nearest guard comes to look.</li>
        <li>Throw a live snake into a group. They have other worries then.</li>
        <li>A hornet nest above a guard is a free weapon. Shoot it.</li>
        <li>Blow up a food store and the guards of that area get hungry. Blow up an ammo store and they run short of bullets. Take what you want out of it first.</li>
      </Pts> },
      { id: 'seen', title: 'When they see you', body: <><ol>
        <li><b>Break the line.</b> Round a corner, into a hole, under water.</li>
        <li><b>Hide and lie still.</b> The alert turns into a search, and the search ends too.</li>
        <li><b>Or call it off.</b> Some radio numbers end an alert at once. <L at="tools/radio">All numbers</L></li>
      </ol><p>Know the basics? <L at="tools/no-alert">Clear it with no alert</L> goes through the game area by area.</p></> },
    ]} />
);
