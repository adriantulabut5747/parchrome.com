import { VideoAt } from '~/sections/aaa';
import { L, P, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

export const VShortcuts = () => (
  <MgGuide title="Shortcuts in MGS V" only="v" art="v1" at="50% 45%" noButtons noSpoilers sources={read('gr20', 'twin8', 'pcg', 'vg13', 'prima', 'travel', 'twin', 'trusted')}
    intro="Half of your time in this game is spent on the way to somewhere. These cut most of it."
    lead={<p><b>In short:</b> travel in a cardboard box, leave on a flying container, and end free roam from the pause menu. You nearly never need the helicopter.</p>}
    parts={[
      { id: 'box', title: 'Fast travel in a box', body: <div className="mg-watch"><VideoAt id="lQWi4x03Xjw" by="kasplat" title="Invoice, Delivery Point and Fast Travel" /><div>
        <ol>
          <li>Look for the orange loading plate in a base. A sign stands beside it.</li>
          <li>Take the paper from the sign. That is the invoice for this place.</li>
          <li>With two or more, stand on a plate in your cardboard box and hold the action button.</li>
          <li>Pick where to go. A truck brings you.</li>
        </ol>
        <p>It doesn’t work while the base looks for you. Each land has its own plates. <L at="map?game=v&kind=invoice">All 21 on the map</L></p>
      </div></div> },
      { id: 'out', title: 'Leave a place at once', body: <Pts i="balloon heli run">
        <li><b>Ride a container out.</b> Put a balloon on a container or a vehicle and jump on. You leave with it, for less than a helicopter costs. You need the cargo upgrade for the Fulton.</li>
        <li><b>Free roam:</b> pause, then Return to ACC. You are in the helicopter, and nothing had to land.</li>
        <li><b>In a mission:</b> run or ride out of the red area once the goal is done.</li>
      </Pts> },
      { id: 'base', title: 'At Mother Base', body: <Pts i="box helipad staff">
        <li>The box works between platforms too, and it is free. <P id="v-mb-box">Where to stand</P></li>
        <li>On the flight home you can pick another platform to land on, so you don’t have to drive there.</li>
        <li>Give your men orders from the iDroid. You never have to go there for it.</li>
      </Pts> },
      { id: 'work', title: 'Less work', body: <Pts i="dish side-ops mine horse run">
        <li><b>Breaking an anti-air radar is forever.</b> Do it once, and you land right there next time. <L at="tools/s-rank">Where it pays</L></li>
        <li><b>Do two Side Ops on one trip.</b> Look at the list for ones close together before you land.</li>
        <li><b>A minefield Side Op</b> is over in a minute with an air strike on it.</li>
        <li><b>Stop a truck</b> by leaving your horse on the road. Drivers stop for it.</li>
        <li><b>Slide:</b> dive down a hill in your cardboard box, and you slide all the way.</li>
      </Pts> },
      { id: 'wait', title: 'Less waiting', body: <Pts i="cigar dish mods">
        <li><b>Phantom Cigar:</b> smoke it, and the hours run until it is night or morning.</li>
        <li><b>Menus feel slow?</b> Log out of the servers in the pause menu. Everything in the iDroid opens faster.</li>
        <li><b>On PC</b> a mod takes most of the timers away. <L at="tools/mods">Less waiting</L></li>
      </Pts> },
    ]} />
);
