import { Btn, VideoAt } from '~/sections/aaa';
import { L, P, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

export const DeltaTips = () => (
  <MgGuide title="Hidden tips for Delta" only="delta" art="d10" at="50% 40%" sources={read('dHidden', 'd15', 'dTips', 'dAol', 'dMiss', 'dSupp')}
    intro="Things Snake Eater Delta never tells you, sorted by when you need them."
    lead={<p><b>In short:</b> shoot the radio, blow up the food store, load a save instead of pressing Continue, and call people. The radio knows nearly everything.</p>}
    parts={[
      { id: 'watch', title: 'Watch it', body: <div className="mg-watch"><VideoAt id="9MjTFOpfabw" by="IGN" title="14 Things Metal Gear Solid Delta Doesn’t Tell You" /><div>
        <p>Eleven minutes, and good for a first evening. The best of it, and what other guides add, is below.</p>
        <p>In a hurry? Learn just these three: <b>walk</b> near guards, <b>change your outfit</b> in every new area, and <b>cure</b> each wound at once.</p>
      </div></div> },
      { id: 'guards', title: 'Against guards', body: <Pts i="radio c4 ration heli book">
        <li><b>Shoot the radio.</b> A guard who can’t call can’t bring friends.</li>
        <li><b>Hit their stores.</b> TNT in a food store makes the guards of that place hungry, in an ammo store it leaves them short of bullets. Empty the hut first.</li>
        <li><b>Feed them.</b> Hungry guards eat what you throw, rotten or poisonous too.</li>
        <li><b>TNT under the helicopter</b> in Bolshaya Past Base, and it never comes for you in the mountains.</li>
        <li><b>A magazine on the floor</b> stops a guard who walks by. He stays and reads. <P id="d-gun-book">Where to get one</P></li>
      </Pts> },
      { id: 'body', title: 'For yourself', body: <Pts i="heart mushroom mk22 goggles">
        <li><b>Life Medicine works alone.</b> Put it in your hand, and it saves you when your health hits zero.</li>
        <li><b>Glowing mushrooms</b> charge the battery. Eat one when your goggles go dark.</li>
        <li><b>Silencer off</b> when a fight is loud anyway. It only wears out while it is on the gun.</li>
        <li><b>Take the goggles early.</b> <P id="d-gear-thermal">Thermal goggles</P> lie in a locker in Sokolov’s old room on your second visit. They show men, traps and footprints.</li>
      </Pts> },
      { id: 'save', title: 'Saves and scenes', body: <Pts i="save-files door eye clock">
        <li><b>Load, don’t continue.</b> Continue counts against your rank, loading a save doesn’t.</li>
        <li><b>Every new area is a save.</b> Walk through a door and back and you have a fresh one.</li>
        <li><b>Hold <Btn ps="R1" pc="Middle_Mouse" /> in scenes</b> when the button shows up: you see through Snake’s eyes.</li>
        <li><b>You can pause a scene.</b> Good to know when the phone rings.</li>
      </Pts> },
      { id: 'secret', title: 'Small secrets', body: <Pts i="radio croc frog easter-eggs">
        <li><b>Call everyone, everywhere.</b> Change your outfit, eat something odd or stand somewhere silly, and call again. They have a line for a lot of it.</li>
        <li><b>The Crocodile Cap</b> works on guards too. <P id="d-gear-croc">Where it is</P></li>
        <li><b>Shoot the frogs and ducks</b> in every area, from the very first one. All of one kind is one of the best prizes in the game.</li>
        <li>More like this: <L at="tools/easter-eggs">Easter eggs</L> and <L at="tools/radio">secret radio numbers</L></li>
      </Pts> },
    ]} />
);
