import { VideoAt } from '~/sections/aaa';
import { L, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

export const DeltaFoxhound = () => (
  <MgGuide title="The FOXHOUND rank" only="delta" art="d2" at="50% 40%" sources={read('dFox', 'dFox2', 'dNoKill', 'dNoKill2', 'dLevels', 'dHidden')}
    intro="The hardest rank in Snake Eater Delta, what it really asks for, and a way to do it with calm hands."
    lead={<p><b>In short:</b> Extreme, under five hours, and nobody sees you, nobody dies, no Continue. Loading a save is free, so load whenever something goes wrong.</p>}
    parts={[
      { id: 'rules', title: 'The rules', body: <>
        <table><tbody>{[['Level', 'Extreme or European Extreme'], ['Time', 'Under 5 hours'], ['Alerts', 'None'], ['Kills', 'None'], ['Continues', 'None. Load a save instead'], ['Serious wounds', '20 at most'], ['Health lost', '5 bars at most'], ['Life Medicine', 'None'], ['Special items', 'No Stealth Camo, no EZ Gun, no Infinity face paint']].map(([a, b]) => <tr key={a}><th>{a}</th><td>{b}</td></tr>)}</tbody></table>
        <p>You may use the Ghillie Suit from the ducks and the Patriot. The rank gives you the Stealth Camo, the Infinity face paint and the EZ Gun.</p>
      </> },
      { id: 'watch', title: 'Watch a full run', body: <div className="mg-watch"><VideoAt id="-NVOIWUGOHY" by="Perfect Stealth" title="The Ultimate Foxhound Rank Guide" /><div>
        <p>Two hours and twenty minutes, from the first jump to the last scene. Keep it open on a second screen and play one area after another.</p>
        <p>Want it in words? <L at="tools/no-alert">Clear it with no alert</L> has a line for every area, with ticks.</p>
      </div></div> },
      { id: 'ready', title: 'Get ready first', body: <Pts i="book duck bosses">
        <li><b>Play it once on Normal.</b> You need to know where every guard walks.</li>
        <li><b>Shoot all 64 ducks</b> in that run or this one. The Ghillie Suit makes hiding much easier, and it is allowed.</li>
        <li><b>Learn the bosses without killing.</b> Sleep darts only, and stun grenades. <L at="tools/bosses">All of them</L></li>
      </Pts> },
      { id: 'load', title: 'How to save and load', body: <Pts i="save-files again clock film">
        <li><b>Every new area saves by itself.</b> Someone saw you? Open the menu and load that save. The alert never happened.</li>
        <li><b>Never press Continue</b> on the screen after you die. Load from there.</li>
        <li><b>The clock runs in the radio and in menus,</b> but not in the pause menu. Pause when the phone rings.</li>
        <li><b>Skip every scene and call.</b> That alone keeps you far under five hours.</li>
      </Pts> },
      { id: 'kills', title: 'What counts as a kill', body: <>
        <Pts i="mistakes rabbit">
          <li><b>Counts:</b> a sleeping man who is eaten by vultures, drowns, falls or touches a live fence after you put him out.</li>
          <li><b>Doesn’t count:</b> animals, men who die by a barrel you shot, and the pilots of the flying platforms you put to sleep.</li>
        </Pts>
        <p>Look it up at any time: pause, Records and Titles, Records (Now), Humans Killed. It must say 0.</p>
      </> },
      { id: 'else', title: 'Close, but not quite', body: <p>The same run on Hard gives the rank FOX, on Normal DOBERMAN and on Easy HOUND. Only FOXHOUND has a trophy.</p> },
    ]} />
);
