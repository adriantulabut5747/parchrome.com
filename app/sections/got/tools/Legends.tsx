// Legends: the online co-op mode. What you need to play, the four modes, the four classes, and how gear levels work.
import { useState } from 'react';
import { Btn, Section, Seg, Tips } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { ART, GotPage, sources } from '../core';
import SRC from '../data/sources.json';

type Cls = 'samurai' | 'hunter' | 'ronin' | 'assassin';
const CLASSES: Record<Cls, { role: string; skills: string; ult: string; tip: string }> = {
  samurai: { role: 'Front line, takes the hits', skills: 'Spirit Pull drains health from a nearby enemy. Explosive Strike adds a blast to your sword.', ult: "Hachiman's Fury cuts down several enemies around you.", tip: 'The best first class. Stay with the team and hold enemies off a friend who is down.' },
  hunter: { role: 'Damage from range', skills: 'Staggering Arrow stuns a group. Explosive Arrow does what it says.', ult: 'Eye of Uchitsune shoots several enemies in the head at once.', tip: 'Arrows run out. Keep the special ones for the big enemies.' },
  ronin: { role: 'Healer and support', skills: 'Spirit Animal calls a spirit dog to fight with you. Healing Incense heals everyone nearby.', ult: 'Breath of Izanami brings back every downed teammate.', tip: 'Stay near the team. On the harder levels a good Ronin keeps the run alive.' },
  assassin: { role: 'Stealth and burst damage', skills: 'Toxic Vanish disappears in a cloud of poison. Group Vanish hides the whole team.', ult: 'Shadow Strike teleports through several enemies and kills them.', tip: 'Thin the enemies before the fight starts, and use invisibility to revive friends safely.' },
};
const MODES: [name: string, who: string, text: string][] = [
  ['Story', '2 players', 'Short co-op chapters with harder levels and bonus goals. Start here.'],
  ['Survival', '4 players', 'Hold points on the map against waves. A chest every five waves; staying longer pays more.'],
  ['Raid: The Tale of Iyo', '4 players', "Three chapters in Iyo's world. Bring gear around Ki 100, and bring your own team: there is no matchmaking."],
  ['Rivals', '2 against 2', 'Both teams race through waves. Kill enemies for Magatama and spend it to slow the other team down.'],
];

export function Legends() {
  const [c, setC] = useState<Cls>('samurai'), k = CLASSES[c];
  return (
    <GotPage title="Legends mode" art={ART('legends')} intro="The online co-op mode set in a spirit world from Japanese myth: what you need to play, the four modes and which class to pick." sources={sources(SRC.legends)}>
      <Section id="need" title="What you need" sub="Legends is the only part of the game that needs an account.">
        <ul className="got-armor">
          <li className="aa-box"><h3>On PS4 and PS5</h3><p>Online play, which Sony's own page says needs PlayStation Plus.</p></li>
          <li className="aa-box"><h3>On PC</h3><p>It is free. Since Patch 8 (Oct 27, 2025) it is an add-on of its own, which you add from the game's store page. You sign in with a PlayStation account to play it; the story never asks for one.</p></li>
          <li className="aa-box"><h3>Playing together</h3><p>PC and PlayStation players can play together. Invite your friends through PlayStation's friends list.</p></li>
        </ul>
        <p className="aa-note got-gap">Legends has trophies of its own, but the platinum only needs the story's trophies. You can skip Legends and still get it.</p>
      </Section>
      <Section id="modes" title="Four ways to play">
        <ul className="got-armor">{MODES.map(([n, w, t]) => <li key={n} className="aa-box"><h3>{n}</h3><p>{t}</p><dl><div><dt>Players</dt><dd>{w}</dd></div></dl></li>)}</ul>
      </Section>
      <Section id="class" title="Which class?" sub="Each class levels up on its own, so trying another one costs nothing.">
        <Seg label="Class" items={[['samurai', 'Samurai'], ['hunter', 'Hunter'], ['ronin', 'Ronin'], ['assassin', 'Assassin']] as const} value={c} pick={setC} />
        <article className="aa-box got-stance got-cls" aria-live="polite">
          <img src={withBase(`/aaa/ghost-of-tsushima/photos/legends-${c}.webp`)} alt={`The ${c} class, PlayStation's own art`} width="368" height="368" loading="lazy" decoding="async" />
          <header><small>{k.role}</small><h3>{c}</h3></header>
          <p>{k.tip}</p>
          <dl><div><dt>Skills</dt><dd>{k.skills}</dd></div><div><dt>Ultimate</dt><dd>{k.ult} When you have enough Resolve, press <Btn ps="L1+R1" pc="Shown_in_game" />.</dd></div></dl>
        </article>
        <p className="aa-note got-gap">Class art: Sony Interactive Entertainment, from PlayStation's Legends page.</p>
      </Section>
      <Section id="ki" title="How you get stronger">
        <div className="got-four"><Tips tips={[
          ['Ki is your power', 'It is the level of the gear you wear. Harder missions drop better gear; the most anyone can reach is Ki 110.'],
          ['Match your team', 'A mission goes badly with one player far below the rest. Keep everyone close in Ki.'],
          ['Dismantle what you outgrow', 'Old gear breaks down into what you spend on reforging and new perks.'],
          ['Rank each class', 'Each class has its own rank. Two trophies ask you to max one out.'],
        ]} /></div>
      </Section>
    </GotPage>
  );
}
