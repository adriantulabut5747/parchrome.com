// Boss rewards (Delta): every fight in story order, without killing or the quick way, and the camouflage each one gives.
import { useState } from 'react';
import { Missable, Seg, Spoiler, to, useTicks } from '~/sections/aaa';
import { HOME, MgPage, onMap, src } from '../core';
import { swatch } from '../data/icons';
import { BOSSES, VIDEO, type Boss } from '../data/bosses';
import { Done } from '../parts';
import { at, Find, Sec, SIGNS, Tips } from '../signs';

const next = (b: Boss) => BOSSES[BOSSES.indexOf(b) + 1]?.at ?? 5976;
/** The camouflage's own shirt beside what you get. */
const prize = (b: Boss) => { const m = b.gets?.match(/^(.+?) camouflage/); return m ? { ...SIGNS, get: at(swatch('c', m[1])) } : SIGNS; };
export function Bosses() {
  const [way, setWay] = useState<'soft' | 'hard'>('soft'), t = useTicks(), ids = BOSSES.map(b => b.pin ?? 'd-boss-' + b.id);
  const card = (b: Boss) => {
    const w = b[way], n = BOSSES.indexOf(b) + 1;
    return <Find key={b.id} signs={way === 'soft' || b.id === 'sorrow' ? prize(b) : undefined} id={b.pin ?? 'd-boss-' + b.id} shot={b.pin ?? 'd-boss-' + b.id} n={n} tick title={b.name} answer={w.answer} landmark={b.look} when={`You reach ${b.where}`} needs={way === 'soft' ? b.needs : undefined}
      gets={way === 'soft' ? b.gets ?? 'Nothing to pick up' : b.id === 'sorrow' ? b.gets : 'No camouflage'} steps={w.steps} map={b.pin && onMap(b.pin)} lose={way === 'soft' ? b.lose : undefined}
      video={{ ...VIDEO, at: b.at, end: next(b), title: b.name + ' without killing' }} />;
  };
  return (
    <MgPage only="delta" title="Boss rewards" art="d7" at="50% 30%" intro="Beat a boss by draining STAMINA instead of LIFE and you get a camouflage. Here is how, fight by fight, and the quick lethal way too." sources={src(
      ['GamingBolt: quickest way to beat every boss', 'https://gamingbolt.com/metal-gear-solid-delta-snake-eater-guide-quickest-ways-to-defeat-all-bosses'], ['Game8: all bosses', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/536774'], ['PowerPyx: trophy guide', 'https://www.powerpyx.com/metal-gear-solid-3-delta-snake-eater-ps5-remake-trophy-guide-roadmap/'],
      ['Push Square: all uniforms', 'https://www.pushsquare.com/guides/metal-gear-solid-delta-all-uniforms-and-how-to-get-them'], ['PCGamesN: bosses', 'https://www.pcgamesn.com/metal-gear-solid-delta/bosses'], ['Into Indie Games: walkthrough', 'https://intoindiegames.com/walkthroughs/metal-gear-solid-delta-walkthrough-part-6-the-fury/'], ['Ben-Gun: all bosses without killing', 'https://www.youtube.com/watch?v=c-kuGmu3SNA'])}>
      <Sec id="fights" title="Every fight" by="EVA" say="The videos start at the right second and show the way without killing. The ticks are the camouflages on the map.">
        <div className="mg-bar"><Seg label="How to win" items={[['soft', 'Without killing'], ['hard', 'Quick and lethal']] as const} value={way} pick={setWay} /></div>
        {way === 'hard' && <Missable title="You lose the reward" before="you use real bullets">A boss you kill gives no camouflage. You can’t go back for it in the same run.</Missable>}
        <Done n={ids.filter(i => t.has(i)).length} of={ids.length} what="fights won" />
        <div className="mg-stack">{BOSSES.slice(0, 5).map(card)}</div>
        <div className="mg-stack mg-gap"><Spoiler what="The last four fights"><div className="mg-stack">{BOSSES.slice(5).map(card)}</div></Spoiler></div>
      </Sec>
      <Sec id="any" title="In every fight" by="Snake" say="Six things that help against all of them.">
        <Tips tips={[
          ['Watch the lower bar', 'A boss has LIFE and STAMINA. Darts, stun grenades and CQC throws drain STAMINA. Only an empty STAMINA bar gives the camouflage.', 'heart'],
          ['Heads, always', 'A dart in the head takes far more than one in the body.', 'aim'],
          ['Save at the door', 'The game saves when you enter a new area. Keep your own save from before the fight too.', 'save-files'],
          ['Refill with a song', <>Tune the radio to a healing number and your STAMINA fills. <a className="aa-link is-in" {...to(HOME + '/tools/radio')}>Radio numbers</a></>, 'radio'],
          ['Bring good food', 'Calorie Mate and Instant Noodles fill nearly everything and never go bad.', 'ration'],
          ['Cure in the pause', 'Open the Cure menu at any time. The fight waits for you.', 'cure'],
        ]} />
      </Sec>
    </MgPage>
  );
}
