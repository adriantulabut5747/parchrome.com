import { VideoAt } from '~/sections/aaa';
import { L, P, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

export const VTips = () => (
  <MgGuide title="Hidden tips for MGS V" only="v" art="v6" at="50% 45%" noButtons noSpoilers sources={[...read('pcg', 'twin8', 'gr20', 'kotaku', 'prima', 'vg13'), ['Stryker Of Enyo: ten advanced tips', 'https://www.youtube.com/watch?v=-flwbjR33kI']]}
    intro="Small things that work and that the game never mentions. Most of them stay useful to the last mission."
    lead={<p><b>In short:</b> drop crates on people, shoot water at machines, throw magazines at heads, and listen to your men. Try anything once: it often works.</p>}
    parts={[
      { id: 'watch', title: 'Ten good ones to watch', body: <div className="mg-watch"><VideoAt id="-flwbjR33kI" by="Stryker Of Enyo" title="Top 10 Advanced Tips" /><div>
        <p>Half an hour for players who know the basics and want to do it faster and quieter.</p>
        <p>New to the game? Read <L at="guides/before-you-start">Before you start</L> first.</p>
      </div></div> },
      { id: 'fight', title: 'In the field', body: <Pts i="balloon water rifle horse bottle poster">
        <li><b>A crate on the head.</b> Order a supply drop on a marked man. It knocks out nearly everyone, one boss too.</li>
        <li><b>Water Pistol against machines.</b> It breaks radios, cameras and other things with a plug.</li>
        <li><b>Magazine to the face.</b> Throw an empty one at a head in Reflex Mode, and he is out.</li>
        <li><b>D-Horse on the road, on command.</b> With some bond he can leave droppings. A truck that drives over them slides off.</li>
        <li><b>A bait bottle calls wolves</b> and other animals. Throw it close to a base and let them work.</li>
        <li><b>Posters on your box.</b> A man who salutes the officer on it doesn’t shoot, and some posters bring them closer. <P id="v-mb-box">The box also travels</P></li>
      </Pts> },
      { id: 'home', title: 'At Mother Base', body: <Pts i="shower tape cash soldier diamond">
        <li><b>Take a shower.</b> Dirty for too long, and flies follow you and Reflex Mode gets shorter. <P id="v-mb-shower">Where it is</P></li>
        <li><b>Listen to the tapes in the helicopter.</b> You miss nothing and lose no time.</li>
        <li><b>Out of money?</b> Sell plants, extra materials and old vehicles in the iDroid.</li>
        <li><b>Play as someone else.</b> Men and women from the Combat Unit can go on missions in your place.</li>
        <li><b>Diamonds:</b> they lie in many bases. A guard you ask for one tells you where.</li>
      </Pts> },
      { id: 'set', title: 'Settings worth a look', body: <Pts i="cap sound screen">
        <li><b>Tired of the Chicken Hat?</b> You can tell the game in the options to stop offering it.</li>
        <li><b>Your own music on PC:</b> put MP3 files in the folder <code>CustomSoundtrack</code> inside the game’s folder. You can even use one as the helicopter’s song.</li>
        <li><b>Sharper picture on PC:</b> turn off Depth of Field.</li>
      </Pts> },
      { id: 'more', title: 'Even more', body: <p>The strange ones are in <L at="tools/easter-eggs">Easter eggs</L>, and everything that saves time is in <L at="guides/v-shortcuts">Shortcuts</L>.</p> },
    ]} />
);
