// /articles/genshin-impact/resin. Facts for version 7.3, checked Dec 24 2026: HoYoverse's update notes (4.8 for domain unlocks,
// Luna I for the 40 and 60 resin claims and the first week of a banner), the wiki for resin itself, KeqingMains for artifact
// drops at rank 40 and 45, Icy Veins and Game8 for Stygian Onslaught,
// Game8, GamingonPhone and Adrian's own play for the returning player bonus. The videos were picked by reading their transcripts:
// many others still say a Condensed Resin costs 40 and pays double. Check all of it again when a version changes resin.
// Pictures still to be taken are marked SHOT, each with the figure to put in its place once the file is there.
import { u } from '~/sections/valorant/format';
import { GuideVideo } from './guideVideo';
import { GuideWeek } from './guideWeek';
import { Guide, Start, Table, To } from './valorantGuide';

export const Body = () => (
  <Guide title="Genshin Impact Resin: What to Farm First Each Day" pic="/images/genshin/art/klee-campfire.webp" alt="Klee sitting by a campfire at night" mins={4}
    game="Genshin Impact" icons="/images/genshin/nav/" ext=".webp"
    toc={[['rule', 'Farm What Stops You'], ['cost', 'What Each Run Costs'], ['order', 'What to Farm First'], ['condensed', 'How to Get Condensed Resin'], ['artifacts', 'Leave Artifacts Until Rank 45'], ['secret', 'The Real Secret: New Banner Week'], ['faq', 'FAQ']]}
    summary={[
      'Spend your resin on one character at a time.',
      'Each day, farm what stops them: a level cap, a talent or their weapon.',
      'Make Condensed Resin on the days you have no time to farm.',
      'Leave artifacts until Adventure Rank 45.',
      'In the first week of a new banner, farm talent books and weapon materials.',
    ]}
    end="Finish one character, then start the next."
    more={[
      { href: '/genshin-impact/timers', icon: 'timers', name: 'Resin & timers', text: 'When your resin is full.' },
      { href: '/genshin-impact/farm', icon: 'farm', name: 'Daily domains', text: 'The books and weapon materials open today.' },
      { href: '/genshin-impact/artifacts', icon: 'artifacts', name: 'Artifacts', text: 'Every set, and where it drops.' },
    ]}>
    <h2 id="rule">Farm What Stops You</h2>
    <p>You log in with full resin and run whatever is closest: a boss, a domain, some Mora. You do that all week, and your team still hits as hard as it did on Monday.</p>
    <p>Your resin went to four characters, so nobody got stronger. Give it all to one.</p>
    <Start steps={['Pick the character who does your damage.', 'See what stops them: a level cap, a talent or their weapon.', 'Farm that until it is done.']} />
    <p>Open them in the <To href="/genshin-impact/characters">Characters list</To> to see every material they need, and how many.</p>

    <h2 id="cost">What Each Run Costs</h2>
    <p>You get 1 resin every 8 minutes, which is 180 a day. It stops at 200, so spend some every day.</p>
    <div className="ap-cost"><Table head={['Run', 'Resin', 'What you get']} rows={[
      ['Domain', '20', 'Talent books, weapon materials or artifacts'],
      ['Ley Line', '20', 'Mora or character EXP books'],
      ['Normal boss', '40', 'Materials to raise a level cap'],
      ['Weekly boss', '30, or 60 after the first three', 'Materials for talents above level 6'],
    ]} /></div>
    <p>After a domain or a Ley Line, you can pay 40 for double rewards, or use a <a href="#condensed">Condensed Resin</a> for triple.</p>

    <h2 id="order">What to Farm First</h2>
    <p>Start at the top each day and do what fits your character, until your resin is gone.</p>
    <ol>
      <li><strong>Weekly bosses, if you want a talent above level 6.</strong> Do three, then stop, because the next one costs double. The count starts again on Monday at 04:00 server time.</li>
      <li><strong>A normal boss, if they are stuck at a level cap.</strong> Get only what this cap needs. Bosses drop more as your World Level goes up.</li>
      <li><strong>Today's domain, if it has their talent books or weapon materials.</strong> The <To href="/genshin-impact/farm">Daily domains page</To> shows what is open.</li>
      <li><strong>Ley Lines, if you are out of Mora or EXP books.</strong> Do them too when an event doubles their rewards.</li>
      <li><strong>Artifacts, if you are Adventure Rank 45 or higher.</strong> Below that, go back to books and weapon materials.</li>
    </ol>

    <h2 id="condensed">How to Get Condensed Resin</h2>
    <p>Your resin is full and you have a few minutes. At 40 resin a run, that is five domain runs. With Condensed Resin, it is three, and you still have 20 left.</p>
    <ol>
      <li><strong>Get the recipe.</strong> You unlock it at Liyue Reputation level 3.</li>
      <li><strong>Catch a few Crystalflies.</strong> They give you Crystal Cores, and they glow, so look for them at night. Fontaine's Crystalfly Trap also makes 15 a week.</li>
      <li><strong>Go to a Crafting Bench.</strong> One Condensed Resin takes 60 resin, 1 Crystal Core and 100 Mora. You can hold 5.
        {/* SHOT 1: the Crafting Bench with Condensed Resin picked, the 60 resin, the Crystal Core and the Mora showing.
        <figure className="ap-fig"><img src={u('/images/genshin/articles/resin/bench.webp')} width="1600" height="900" alt="A Crafting Bench with Condensed Resin selected and its three materials" loading="lazy" decoding="async" /><figcaption>What one Condensed Resin takes.</figcaption></figure> */}</li>
      <li><strong>Finish a domain or a Ley Line.</strong> Choose Condensed Resin when you take the rewards, and you get three runs' worth.
        {/* SHOT 2: the reward screen after a domain, with the 20, the 40 and the Condensed Resin choices showing.
        <figure className="ap-fig"><img src={u('/images/genshin/articles/resin/claim.webp')} width="1600" height="900" alt="The reward screen after a domain, with the 20 resin, 40 resin and Condensed Resin choices" loading="lazy" decoding="async" /><figcaption>Choose Condensed Resin here for triple rewards.</figcaption></figure> */}</li>
    </ol>
    <p>It saves you time, not resin, because three normal runs cost 60 too.</p>
    <p><strong>Make some when you have no time to farm.</strong> Log in for a minute, turn your resin into Condensed Resin and log off. Your resin keeps refilling, and you spend what you made another day.</p>
    <p><strong>Just came back to the game? Don't make any yet.</strong> After 14 days or more away, you can get double rewards from a few domains or Ley Lines each day. That only works when you pay with normal resin, so finish those runs first.</p>
    <GuideVideo id="fTUTAcJtI94" start={192} title="You're Wasting Your Resin! Fix This NOW (F2P Guide)" by="Lumi's Corner" date="March 2026">Condensed Resin in domains, and why full resin is wasted resin.</GuideVideo>

    <h2 id="artifacts">Leave Artifacts Until Rank 45</h2>
    <p>At Adventure Rank 45, the top level of the artifact domains opens, and every run gives you at least one 5-star artifact. At rank 40, you get about one every three runs for the same resin.</p>
    <p>Until then, wear what you find and level the pieces with a good main stat. Save your Fragile Resin for rank 45 too.</p>
    <p><strong>From rank 45, keep five Condensed Resin for Stygian Onslaught.</strong> It comes back every version. For its first 10 days, from the third difficulty up, you can spend resin there on any artifact set you want. Every 120 resin gives you one more 5-star artifact.</p>
    {/* SHOT 4, only if it is open to you: Stygian Onslaught's reward screen in its first 10 days, where you choose an artifact set.
    <figure className="ap-fig"><img src={u('/images/genshin/articles/resin/stygian.webp')} width="1600" height="900" alt="Stygian Onslaught's reward screen with an artifact set selected" loading="lazy" decoding="async" /><figcaption>Choose your set in Stygian Onslaught.</figcaption></figure> */}
    <GuideVideo id="_1fd3LhINs8" start={171} title="How to Spend Your Resin Efficiently, Genshin AR60 Daily and Weekly Routine" by="Cleo" date="March 2026">Saving five Condensed Resin for Stygian Onslaught.</GuideVideo>

    <h2 id="secret">The Real Secret: New Banner Week</h2>
    <p>Talent books and weapon materials take turns. What is open on Monday comes back on Thursday, and so on. On Sunday, everything is open. Pick a day to see what you can farm.</p>
    <GuideWeek />
    <p><strong>In the first week of a new banner, you don't have to wait for the day.</strong> Every talent and weapon domain you have unlocked is open all week. If you just pulled someone new, get their books before the week ends.</p>
    <p>The Domains tab in your Adventurer Handbook shows how much time is left.</p>
    {/* SHOT 3: the Domains tab of the Adventurer Handbook in the first week of a banner, with the time left showing.
    <figure className="ap-fig"><img src={u('/images/genshin/articles/resin/handbook.webp')} width="1600" height="900" alt="The Domains tab of the Adventurer Handbook in a new banner's first week, with the time left" loading="lazy" decoding="async" /><figcaption>The time left on open domains.</figcaption></figure> */}

    <h2 id="faq">FAQ</h2>
    <h3>How long does it take to refill resin in Genshin Impact?</h3>
    <p>From 0 to 200 takes 26 hours and 40 minutes. The <To href="/genshin-impact/timers">resin timer</To> tells you when yours is full.</p>
    <h3>Can you use Condensed Resin on bosses in Genshin Impact?</h3>
    <p>No, not on normal or weekly bosses. It works in domains and on Ley Lines.</p>
    <h3>Should I buy resin with Primogems in Genshin Impact?</h3>
    <p>Not while you are new. The first 60 resin costs 50 Primogems, and the price goes up if you keep buying that day.</p>
    <h3>What rank do you need for domains in Genshin Impact?</h3>
    <p>Adventure Rank 10 opens most of them. A few, like the ones in Nod-Krai, open later.</p>
  </Guide>
);
