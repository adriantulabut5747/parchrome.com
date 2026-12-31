// Gear for The Phantom Pain: what to build first, who to take along, and how to make Mother Base grow fast.
import { Missable, Section, useStored, useTicks, VideoAt } from '~/sections/aaa';
import { HOME, MgPage, src } from '../core';
import { BUDDIES, FIRST, JOBS, type Buddy } from '../data/gear';
import { by } from '../data/shots';
import { BUILD } from '../data/icons';
import { read } from '../guides/bits';
import { Quiet } from '../guides/inside';
import { Cards, Done } from '../parts';
import { G, Jobs, PicSteps, Shots } from '../show';
import { Ico } from '../signs';

const g = (id: string) => 'gear-' + id, NAME = Object.fromEntries(BUDDIES.map(b => [b.id, b.name]));
function View({ b }: { b: Buddy }) {
  return (
    <>
      <article className="aa-box mg-foe">
        <G n={b.pic} alt={b.name} at={b.eye} now />
        <div><h2>{b.name}</h2><p>{b.best}</p>
          <dl className="mg-facts">{([['Get', b.get], ['Bond', b.bond], ['Build', b.build], ['Careful', b.watch]] as const).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      </article>
      <div className="mg-part"><h3>How to get {b.id === 'quiet' ? 'her' : 'him'}</h3>
        {b.id === 'quiet' && <Missable title="This choice counts" before="the end of Mission 11">Kill her there and she never joins.</Missable>}
        <PicSteps steps={b.how} /></div>
      <div className="mg-part"><h3>What {b.id === 'quiet' ? 'she' : 'he'} does for you</h3><Shots small items={b.does} /></div>
    </>
  );
}
export function Gear() {
  const t = useTicks(), [id, pick] = useStored('pc-aaa-mgv-buddy', BUDDIES[0].id), b = BUDDIES.find(x => x.id === id) ?? BUDDIES[0];
  return (
    <MgPage only="v" title="Gear and buddies" art="v6" at="50% 55%" checked="2026-12-30" intro="How to get all four buddies, who to take on each job, what to build first, and how to make Mother Base grow without waiting for days." sources={[...read('quiet', 'quietBack', 'gpQuiet', 'm45'), ...src(
      ['Photos: Gamer Guides', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/buddies'], ['Photos: Konami on Steam', 'https://store.steampowered.com/app/287700/'], ...by('puppy-6', 'puppy-7', 'puppy-5', 'dhorse-1', 'dhorse-5', 'dhorse-6', 'jackal-1', 'cigar-10', 'worm-5', 'box-6'), ['Steam: Missions 45 and 46, with a photo of Quiet', 'https://steamcommunity.com/sharedfiles/filedetails/?id=514991555'], ['Steam: Mission 16, with photos', 'https://steamcommunity.com/sharedfiles/filedetails/?id=2565035708'],
      ['Push Square: buddies', 'https://www.pushsquare.com/news/2015/09/guide_metal_gear_solid_v_buddies_and_how_to_get_the_best_out_of_them'], ['SegmentNext: bond guide', 'https://segmentnext.com/mgs-v-phantom-pain-max-bonding-guide-quiet-d-dog-d-horse'], ['Gameranx: buddies', 'https://gameranx.com/features/id/30259/article/mgs-v-the-phantom-pain-buddy-unlocking-and-abilities-guide/'],
      ['Gamepressure: Mother Base tips', 'https://www.gamepressure.com/mgs5thephantompain/tips-on-managing-your-mother-base/z67ffc'], ['GamesRadar: Mother Base', 'https://www.gamesradar.com/metal-gear-solid-mother-base-guide'], ['Twinfinite: expanding Mother Base', 'https://twinfinite.net/ps4/metal-gear-solid-v-tpp-guide-tips-for-expanding-mother-base/'],
      ['VideoGamer: earning GMP', 'https://www.videogamer.com/guides/metal-gear-solid-5-the-phantom-pain-guide-how-to-earn-more-gmp'], ['Gamer Guides: items', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/development/items'], ['PowerPyx: D-Dog', 'https://www.youtube.com/watch?v=QlRlduCDoGA'])]}>
      <Section id="buddies" title="The four buddies" sub="Pick one. You can swap them in the middle of a mission from the iDroid.">
        <ul className="mg-foes is-four">{BUDDIES.map(x => <li key={x.id}><button type="button" aria-pressed={x === b} onClick={() => pick(x.id)}><G n={x.pic} at={x.eye} now /><b>{x.name}</b></button></li>)}</ul>
        <View key={b.id} b={b} />
        <p className="aa-note mg-gap">Raising a bond takes many trips, because orders only add a few points each time. A buddy who gets hurt, or who you send home, loses some.</p>
      </Section>
      <Section id="job" title="Who should come along?" sub="What you are about to do, and who is best at it.">
        <Shots small items={JOBS.map(j => [j.name, <><b>Take {NAME[j.who]}.</b> {j.why}{j.also && <> Or {j.also}</>}</>, j.pic] as const)} />
      </Section>
      <Section id="first" title="Build these first" sub="In this order. Tick them off as you go.">
        <Done n={FIRST.filter(f => t.has(g(f.id))).length} of={FIRST.length} what="built" />
        <Jobs tick="Built" items={FIRST.map((f, i) => ({ id: g(f.id), name: `${i + 1}. ${f.name}`, pic: f.pic, ico: <Ico n={BUILD[f.id]} />, tag: f.tag, text: f.text }))} />
      </Section>
      <Section id="quiet" title="Quiet: keep her and bring her back" sub="Her orders, her bond, and what the story does with her."><Quiet /></Section>
      <Section id="grow" title="Make Mother Base grow">
        <Shots small items={[
          ['1. Free the Russian interpreter', 'Without one you can’t question the first guards you grab. It is one of the first Side Ops.', 'mgv-so001-2'],
          ['2. Take people, not kills', 'Put guards to sleep and lift out every one with a good letter. Prisoners are worth it too.', 'mgv-g-gr-3'],
          ['3. Build R&D first, then Base Development', 'R&D opens gear. Base Development makes building faster and mines material.', 'mgv-g-gr-5'],
          ['4. Bring every platform to level 2', 'Early on it is cheap, and every new deck has room for more staff.', 'mgv-g-gr-1'],
          ['5. Never let the Combat Unit rest', 'Send them on dispatch missions before you start a mission yourself. They bring GMP, people and material while you play.', 'mgv-g-gr-9'],
          ['6. Keep 100,000 to 200,000 GMP', 'Below zero, your people get unhappy and some leave. Gear and helicopter rides cost GMP every time.', 'mgv-g-gr-7'],
          ['7. Get an FOB later', 'It opens after Mission 22. A second base means more room and two more dispatch missions at once.', 'mgv-g-gr-8'],
        ]} />
      </Section>
      <Section id="money" title="Quick money and materials">
        <Shots small items={[
          ['Target practice', 'Each platform has a shooting range Side Op. It takes a minute and pays about 30,000 GMP.', 'mgv-mb-3'],
          ['Search new decks', 'Every new deck has diamonds lying around. Walk it once.', 'mgv-m04-4'],
          ['Lift trucks', 'One costs 10,000 GMP to lift and sells for 20,000.', 'mgv-m16-2'],
          ['Travel light', 'Each weapon you bring costs GMP. On a Side Op, leave the big guns at home.', 'mgv-c-dhorse-5'],
          ['Don’t fly between jobs', 'Ride, or post yourself in a cardboard box. A helicopter ride costs GMP every time.', 'mgv-c-box-6'],
          ['The Mission 12 hangar', 'With the Wormhole Fulton, take the three containers on the left side, pick up the file for a checkpoint, restart, and do it again: 7,500 fuel, 4,000 minor metal and 500 precious metal each time.', 'mgv-g-gr-10'],
        ]} />
      </Section>
      <Section id="watch" title="Watch where the puppy waits"><div className="mg-one"><VideoAt id="QlRlduCDoGA" at={0} by="PowerPyx" title="Where the D-Dog puppy waits" wide /></div></Section>
      <Section id="more" title="Next">
        <Cards items={[
          { name: 'Every key item', ico: 'key', text: 'What opens the Raiden suit, the bandana and the rest.', href: HOME + '/tools/unlocks', link: 'Unlocks' },
          { name: 'All 27 blueprints', ico: 'blueprint', text: 'Each one lets R&D build a new gun or tool.', href: HOME + '/map?game=v&kind=blueprint', link: 'Blueprints on the map' },
        ]} />
      </Section>
    </MgPage>
  );
}
