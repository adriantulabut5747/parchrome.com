// Gear for The Phantom Pain: what to build first, who to take along, and how to make Mother Base grow fast.
import { useState } from 'react';
import { Steps, VideoAt, useTicks, Section } from '~/sections/aaa';
import { HOME, MgPage, src } from '../core';
import { BUDDIES, FIRST, JOBS } from '../data/gear';
import { BUDDY, BUILD, JOB } from '../data/icons';
import { read } from '../guides/bits';
import { Quiet } from '../guides/inside';
import { Cards, Done, Lines } from '../parts';
import { Ico, Tips } from '../signs';

const g = (id: string) => 'gear-' + id;
export function Gear() {
  const [id, setId] = useState(JOBS[0].id), t = useTicks(), job = JOBS.find(j => j.id === id)!, who = BUDDIES.find(b => b.id === job.who)!;
  return (
    <MgPage only="v" title="Gear and buddies" art="v6" at="50% 55%" intro="What to build first, who to take on each job, and how to make Mother Base grow without waiting for days." sources={[...read('quiet', 'quietBack', 'gpQuiet', 'm45'), ...src(
      ['Push Square: buddies', 'https://www.pushsquare.com/news/2015/09/guide_metal_gear_solid_v_buddies_and_how_to_get_the_best_out_of_them'], ['SegmentNext: bond guide', 'https://segmentnext.com/mgs-v-phantom-pain-max-bonding-guide-quiet-d-dog-d-horse'], ['Gameranx: buddies', 'https://gameranx.com/features/id/30259/article/mgs-v-the-phantom-pain-buddy-unlocking-and-abilities-guide/'],
      ['Gamepressure: Mother Base tips', 'https://www.gamepressure.com/mgs5thephantompain/tips-on-managing-your-mother-base/z67ffc'], ['GamesRadar: Mother Base', 'https://www.gamesradar.com/metal-gear-solid-mother-base-guide'], ['Twinfinite: expanding Mother Base', 'https://twinfinite.net/ps4/metal-gear-solid-v-tpp-guide-tips-for-expanding-mother-base/'],
      ['VideoGamer: earning GMP', 'https://www.videogamer.com/guides/metal-gear-solid-5-the-phantom-pain-guide-how-to-earn-more-gmp'], ['Gamer Guides: items', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/development/items'], ['PowerPyx: D-Dog', 'https://www.youtube.com/watch?v=QlRlduCDoGA'])]}>
      <Section id="first" title="Build these first" sub="In this order. Tick them off as you go.">
        <Done n={FIRST.filter(f => t.has(g(f.id))).length} of={FIRST.length} what="built" />
        <div className="mg-two"><Lines items={FIRST.map((f, i) => ({ id: g(f.id), name: `${i + 1}. ${f.name}`, ico: BUILD[f.id], tag: f.tag, text: f.text }))} /></div>
      </Section>
      <Section id="job" title="Who should come along?" sub="Tap what you are about to do.">
        <div className="mg-wear">
          <ul className="aa-item-l">{JOBS.map(j => <li key={j.id}><button type="button" aria-pressed={j === job} onClick={() => setId(j.id)}><Ico n={JOB[j.id]} />{j.name}</button></li>)}</ul>
          <article className="aa-box mg-wear-c" aria-live="polite">
            <header><small>Take</small></header>
            <dl className="is-one"><div><Ico n={BUDDY[who.id]} /><dt>Buddy</dt><dd>{who.name}</dd></div></dl>
            <p>{job.why}</p>
            {job.also && <p className="mg-or"><b>Or</b> {job.also}</p>}
          </article>
        </div>
      </Section>
      <Section id="buddies" title="The four buddies" sub="You can swap them in the middle of a mission from the iDroid.">
        <Cards items={BUDDIES.map(b => ({ name: b.name, ico: BUDDY[b.id], text: b.best, rows: [['Get', b.get], ['Bond', b.bond], ['Build', b.build], ['Careful', b.watch]] as const }))} />
        <div className="mg-watch">
          <VideoAt id="QlRlduCDoGA" at={0} by="PowerPyx" title="Where the D-Dog puppy waits" />
          <div>
            <h3 className="mg-h">Get D-Dog first</h3>
            <p className="mg-how">He is a small gray puppy at the landing zone of Mission 4. Walk up slowly, use the Fulton, and forget about him. One day Ocelot calls you to Mother Base, and he is ready.</p>
            <p className="mg-how">Raising a bond takes many trips, because orders only add a few points each time. A buddy who gets hurt, or who you send home, loses some.</p>
          </div>
        </div>
      </Section>
      <Section id="quiet" title="Quiet, start to finish" sub="How to get the best sniper in the game, keep her, and bring her back."><Quiet /></Section>
      <Section id="grow" title="Make Mother Base grow">
        <div className="aa-box mg-pad"><Steps steps={[
          ['Free the Russian interpreter', 'Without one you can’t question the first guards you grab. It is one of the first Side Ops.'],
          ['Take people, not kills', 'Put guards to sleep and lift out every one with a good letter. Prisoners are worth it too.'],
          ['Build R&D first, then Base Development', 'R&D opens gear. Base Development makes building faster and mines material.'],
          ['Bring every platform to level 2', 'Early on it is cheap, and every new deck has room for more staff.'],
          ['Never let the Combat Unit rest', 'Send them on dispatch missions before you start a mission yourself. They bring GMP, people and material while you play.'],
          ['Keep 100,000 to 200,000 GMP', 'Below zero, your people get unhappy and some leave. Gear and helicopter rides cost GMP every time.'],
          ['Get an FOB later', 'It opens after Mission 22. A second base means more room and two more dispatch missions at once.'],
        ]} /></div>
      </Section>
      <Section id="money" title="Quick money and materials">
        <Tips tips={[
          ['Target practice', 'Each platform has a shooting range Side Op. It takes a minute and pays about 30,000 GMP.', 'aim'],
          ['Search new decks', 'Every new deck has diamonds lying around. Walk it once.', 'diamond'],
          ['Lift trucks', 'One costs 10,000 GMP to lift and sells for 20,000.', 'truck'],
          ['Travel light', 'Each weapon you bring costs GMP. On a Side Op, leave the big guns at home.', 'bag'],
          ['Don’t fly between jobs', 'Ride, or post yourself in a cardboard box. A helicopter ride costs GMP every time.', 'heli'],
          ['The Mission 12 hangar', 'With the Wormhole Fulton, take the three containers on the left side, pick up the file for a checkpoint, restart, and do it again: 7,500 fuel, 4,000 minor metal and 500 precious metal each time.', 'generator'],
        ]} />
      </Section>
      <Section id="more" title="Next">
        <Cards items={[
          { name: 'Every key item', ico: 'key', text: 'What opens the Raiden suit, the bandana and the rest.', href: HOME + '/tools/unlocks', link: 'Unlocks' },
          { name: 'All 27 blueprints', ico: 'blueprint', text: 'Each one lets R&D build a new gun or tool.', href: HOME + '/map?game=v&kind=blueprint', link: 'Blueprints on the map' },
        ]} />
      </Section>
    </MgPage>
  );
}
