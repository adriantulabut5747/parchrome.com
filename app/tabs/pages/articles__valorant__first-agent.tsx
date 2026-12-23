// /articles/valorant/first-agent. Abilities and unlock rules as on /valorant/agents/ (data/valorant/agents.json).
import { u } from '~/sections/valorant/format';
import { Guide, Tool } from './valorantGuide';

const Pics = ({ agent, list }: { agent: string; list: Array<[string, string]> }) => (
  <div className="ap-chips">{list.map(([k, name]) => <span key={k} className="ap-chip"><img src={u(`/images/valorant/agents/${agent}-${k}.webp`)} alt="" width="36" height="36" loading="lazy" decoding="async" />{name}</span>)}</div>
);

export const Body = () => (
  <Guide title="Your First Valorant Agent: Which of the Free Five?" pic="/images/valorant/maps/the-range.webp" alt="The Range, Valorant's practice area" mins={4}
    toc={[['short', 'The short answer'], ['sage', 'Sage'], ['brimstone', 'Brimstone'], ['phoenix', 'Phoenix'], ['sova', 'Sova'], ['jett', 'Jett'], ['unlock', 'Unlocking the rest'], ['faq', 'FAQ']]}
    summary={[
      'Brimstone, Jett, Phoenix, Sage and Sova are free from your first match.',
      'Start with Sage or Brimstone: both help the team before you win a single fight.',
      'Pick Phoenix if you come from another shooter and want to go in first.',
      'Learn two agents with different roles, so a taken pick never leaves you stuck.',
    ]}
    more={[
      { href: '/valorant/agents/', icon: 'agents', name: 'Agents', text: 'Every agent and ability.' },
      { href: '/valorant/lineups', icon: 'lineups', name: 'Lineups', text: 'Watch them, map by map.' },
      { href: '/valorant/quiz', icon: 'quiz', name: 'Valo Quiz', text: 'Test what you know.' },
    ]}>
    <h2 id="short">The short answer</h2>
    <p>Play Sage. If someone takes her, play Brimstone. Their abilities are easy to use and help your team even when your aim is off, which it will be for a while.</p>
    <p>That's our pick, not a rule. All five free agents are good enough to climb with, so if one of them looks more fun, that's a fine reason too.</p>
    <h2 id="sage">Sage: Sentinel</h2>
    <Pics agent="sage" list={[['e', 'Healing Orb'], ['q', 'Slow Orb'], ['c', 'Barrier Orb'], ['x', 'Resurrection']]} />
    <p>She heals a teammate or herself, slows a push, blocks a doorway with a wall, and her ultimate brings a dead teammate back. Aim the heal at a hurt friend and press fire. That alone wins rounds.</p>
    <p>The hard part is staying alive to use it all, so let the Duelists walk in first.</p>
    <h2 id="brimstone">Brimstone: Controller</h2>
    <Pics agent="brimstone" list={[['e', 'Sky Smoke'], ['q', 'Incendiary'], ['c', 'Stim Beacon'], ['x', 'Orbital Strike']]} />
    <p>His smokes are the simplest in the game to place: open the map, click where you want them, confirm. Smoke the spots enemies shoot from before your team goes in, and you've done your job.</p>
    <p>Save the Incendiary for after the plant. Fire on the spike makes defusing very hard.</p>
    <h2 id="phoenix">Phoenix: Duelist</h2>
    <Pics agent="phoenix" list={[['e', 'Curveball'], ['q', 'Hot Hands'], ['c', 'Blaze'], ['x', 'Run it Back']]} />
    <p>Phoenix flashes a corner and swings it. He heals in his own fire, and his ultimate sends him back to where he started if he dies, so you can take a risky fight for free. If you've played other shooters, he'll feel the most familiar.</p>
    <p>Curveball blinds anyone looking at it, your team included. Call it before you throw.</p>
    <h2 id="sova">Sova: Initiator</h2>
    <Pics agent="sova" list={[['e', 'Recon Bolt'], ['c', 'Owl Drone'], ['q', 'Shock Bolt'], ['x', "Hunter's Fury"]]} />
    <p>Sova finds people. His bolt reveals enemies it can see, and his drone scouts ahead. He rewards learning the maps, because the best bolts bounce to spots you have to practise. Start with one bolt per site and add more later.</p>
    <p>You can watch them on the <Tool href="/valorant/lineups" icon="lineups">Lineups</Tool> page, and mark your own in the <Tool href="/valorant/lineup-builder" icon="lineup-builder">Lineup Builder</Tool> to send to friends.</p>
    <h2 id="jett">Jett: Duelist</h2>
    <Pics agent="jett" list={[['e', 'Tailwind'], ['q', 'Updraft'], ['c', 'Cloudburst'], ['x', 'Blade Storm']]} />
    <p>She dashes, jumps higher than anyone and throws knives. She's also the hardest of the five to play well: nothing she has helps you find enemies, and a dash into the wrong place ends your round. Try her once your aim feels steady.</p>
    <h2 id="unlock">Unlocking the rest</h2>
    <ul>
      <li>New players get up to 2 Free Agent Tokens from the Basic Training event. Each one unlocks any agent in the store.</li>
      <li>After that, an agent costs 8,000 Kingdom Credits or 1,000 VP and is yours for good.</li>
      <li>A brand-new agent has a 28-day event: earn 200,000 XP in that time and they're free.</li>
      <li>Xbox Game Pass unlocks every agent while you're subscribed.</li>
    </ul>
    <p>Use your first token on a role you don't have yet, not a third Duelist. You can try any agent in The Range before you pay.</p>
    <h2 id="faq">FAQ</h2>
    <h3>How many agents should I learn?</h3>
    <p>Two to start: one you like, and one from another role for when your first pick is gone. Only one player on a team can use each agent.</p>
    <h3>Are the free agents worse than the others?</h3>
    <p>No. They're the same agents everyone else plays, at every rank.</p>
  </Guide>
);
