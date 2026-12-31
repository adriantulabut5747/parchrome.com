// Boss Rewards (Delta): pick a boss, see what it gives and where that lies, then how to win without killing or the quick way.
import { useEffect, useState } from 'react';
import { Cover, Icon, Missable, Section, Seg, Spoiler, to, useSpoilers, useStored, useTicks, VideoAt } from '~/sections/aaa';
import { HOME, MgPage, onMap, src } from '../core';
import { BOSSES, VIDEO, type Boss } from '../data/bosses';
import { CAMOS } from '../data/camo';
import { Done } from '../parts';
import { G, nb, PicSteps, Shots } from '../show';
import { Tips } from '../signs';

const COVER = 5; // the fights from here on give away part of the story
const tick = (b: Boss) => b.pin ?? 'd-boss-' + b.id, next = (b: Boss) => BOSSES[BOSSES.indexOf(b) + 1]?.at ?? 5976;

function Fight({ b }: { b: Boss }) {
  const [way, setWay] = useState<'soft' | 'hard'>('soft'), t = useTicks(), id = tick(b), on = t.has(id), camo = CAMOS.find(c => c.id === b.pin), w = b[way];
  const own = <button type="button" className="aa-key is-small" aria-pressed={on} onClick={() => t.toggle(id)}><Icon n={on ? 'check' : 'plus'} />{b.gets ? (on ? 'You have it' : 'Mark as yours') : on ? 'Beaten' : 'Mark as beaten'}</button>;
  return (
    <>
      <article className="aa-box mg-foe">
        <G n={b.pic} alt={b.name} at={b.eye} now />
        <div>
          <h2>{b.name}</h2><p>{nb(b.soft.answer)}</p>
          <dl className="mg-facts"><div><dt>Where</dt><dd>{b.where}</dd></div><div><dt>Bring</dt><dd>{nb(b.needs)}</dd></div>{b.time && <div><dt>Time</dt><dd>{b.time}</dd></div>}<div><dt>You win</dt><dd>{nb(b.gets ?? 'Nothing to pick up')}</dd></div></dl>
          {!b.gets && <p className="mg-gap">{own}</p>}
        </div>
      </article>
      {b.gets && b.pick && <div className="mg-part">
        <h3>What you win</h3>
        {b.lose && <Missable {...b.lose} />}
        <div className="aa-box mg-win">
          <G n={'camo-' + b.skin} alt={`Snake in the ${b.gets}`} />
          <div className="mg-win-t"><h4>{nb(b.gets)}</h4>{camo?.does && <p className="is-does">{camo.does}</p>}<p>{b.pick.how}</p><footer>{own}<a className="aa-key is-small" {...to(onMap(b.pin!))}><Icon n="pin" />On the map</a></footer></div>
          <div className="mg-win-p">{b.pick.pics.map(([p, alt]) => <G key={p} n={p} alt={alt} />)}</div>
        </div>
      </div>}
      <div className="mg-part">
        <header><h3>How to win</h3><Seg label="How to win" items={[['soft', 'Without killing'], ['hard', 'Quick and lethal']] as const} value={way} pick={setWay} /></header>
        {way === 'hard' && b.gets && b.id !== 'sorrow' && <Missable title="You lose the reward" before="you use real bullets">A boss you kill gives no camouflage, and you can’t go back for it in the same run.</Missable>}
        {way === 'hard' && <p className="aa-note mg-lead-t">{nb(w.answer)}</p>}
        <PicSteps steps={w.steps} />
      </div>
      {b.does.length > 0 && <div className="mg-part"><h3>When this happens</h3><Shots small items={b.does} /></div>}
      <div className="mg-part mg-one"><VideoAt {...VIDEO} at={b.at} end={next(b)} title={`${b.name}, the whole fight without killing`} poster={b.end && `/aaa/metal-gear/g/${b.end}.webp`} wide /></div>
    </>
  );
}

export function Bosses() {
  const [all] = useSpoilers(), t = useTicks(), [id, pick] = useStored('pc-aaa-mgd-boss', BOSSES[0].id), b = BOSSES.find(x => x.id === id) ?? BOSSES[0], n = BOSSES.indexOf(b);
  useEffect(() => { const h = location.hash.slice(1), to = h && BOSSES.find(x => x.id === h || tick(x) === h); if (to) pick(to.id); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <MgPage only="delta" checked="2026-12-30" title="Boss rewards" art="d7" at="50% 30%" intro="Empty a boss’s STAMINA instead of its LIFE and you win a camouflage. Pick a fight to see what you get, where it lies and how to win." sources={src(
      ['Photos of the fights and maps, and how each one goes: Gameranx', 'https://gameranx.com/features/id/546913/article/metal-gear-solid-delta-snake-eater-volgin-boss-fight-guide/'], ['Big boss pictures: PCGamesN', 'https://www.pcgamesn.com/metal-gear-solid-delta/bosses'], ['Pictures of the uniforms, and the walkthrough: Into Indie Games', 'https://intoindiegames.com/walkthroughs/metal-gear-solid-delta-walkthrough-part-6-the-fury/'],
      ['GamingBolt: quickest way to beat every boss', 'https://gamingbolt.com/metal-gear-solid-delta-snake-eater-guide-quickest-ways-to-defeat-all-bosses'], ['Game8: all bosses', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/536774'], ['PowerPyx: trophy guide', 'https://www.powerpyx.com/metal-gear-solid-3-delta-snake-eater-ps5-remake-trophy-guide-roadmap/'],
      ['Push Square: all uniforms', 'https://www.pushsquare.com/guides/metal-gear-solid-delta-all-uniforms-and-how-to-get-them'], ['Ben-Gun: all bosses without killing', 'https://www.youtube.com/watch?v=c-kuGmu3SNA'])}>
      <Section id="fights" title="Pick a boss" sub="In story order. The green ticks are the rewards you have, the same ones as on the map.">
        <ul className="mg-foes">{BOSSES.map((x, i) => { const hid = i >= COVER && !all; return (
          <li key={x.id}><button type="button" data-hid={hid || undefined} aria-pressed={x === b} onClick={() => pick(x.id)}>{hid ? <><Cover /><b>Fight {i + 1}</b></> : <><G n={x.pic + '-s'} at={x.eye} now /><b>{x.name}</b></>}{t.has(tick(x)) && <span className="mg-won"><Icon n="check" /></span>}</button></li>
        ); })}</ul>
        <Done n={t.count(BOSSES.map(tick))} of={BOSSES.length} what="done" />
        {n < COVER ? <Fight key={b.id} b={b} /> : <Spoiler key={b.id} what={`Fight ${n + 1} of ${BOSSES.length}`}><Fight b={b} /></Spoiler>}
      </Section>
      <Section id="any" title="In every fight" sub="Six things that help against all of them.">
        <Tips tips={[
          ['Watch the lower bar', 'A boss has LIFE and STAMINA. Darts, stun grenades and CQC throws drain STAMINA. Only an empty STAMINA bar gives the camouflage.', 'heart'],
          ['Heads, always', 'A dart in the head takes far more than one in the body.', 'aim'],
          ['Take the suppressor off', 'Nobody else can hear you in a boss fight, and it wears out with each shot.', 'mk22'],
          ['Refill with a song', <>Tune the radio to a healing number and your STAMINA fills. <a className="aa-link is-in" {...to(HOME + '/tools/radio')}>Radio numbers</a></>, 'radio'],
          ['Skip the slow reload', nb('Put the Mosin-Nagant or the RPG-7 away right after a shot and take it out again. It is loaded at once.'), 'again'],
          ['Cure in the pause', 'Open the Cure menu at any time. The fight waits for you.', 'cure'],
        ]} />
      </Section>
    </MgPage>
  );
}
