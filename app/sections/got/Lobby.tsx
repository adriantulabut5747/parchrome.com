// The Ghost of Tsushima lobby: the banner, every tool, the newest guides, where players stop, the facts, the PC needs,
// the stores and Sony's pictures.
import { Challenge, Facts, Gallery, GuideCards, Hero, Section, Specs, Stops, Stores, Tips, ToolIndex } from '~/sections/aaa';
import { gameNav } from '~/shell/nav';
import { ART, GOT, GotPage, HOME, P, PHOTOS, pic, SONY, sources } from './core';
import SRC from './data/sources.json';
import { GUIDE_CARDS } from './guides/list';
/** Only pages that are built: a menu row without a link is still coming. */
const live = (group: string) => (gameNav[GOT]?.groups ?? []).find(g => g.name === group)?.pages.filter(p => p.link && !p.soon).map(p => p.link!) ?? [];
import { FACTS, PSN, RELEASES, SCORES, SPECS, STOPS, STORES } from './data/lobby';

const SOURCES = sources(SRC.lobby);

const START: [string, string][] = [
  ['Play the first story missions first', 'They hand you the bow, the grappling hook and your first allies.'],
  ['Wait, then strike', 'Parry when an attack glints blue, dodge when it glints red or orange, then counter.'],
  ['Follow the wind', 'There is no arrow on screen. The wind blows toward wherever you are going.'],
  ['Nothing can be missed', 'Every duel, tale and collectible stays open after the story ends.'],
];
const DARES = [
  { name: 'The honorable samurai', hard: 'Story', rules: 'No ghost weapons, no stealth kills and no poison. Start every camp with a Standoff.' },
  { name: 'Only the Ghost', hard: 'Story', rules: 'Never get spotted on purpose. If a camp sees you, leave and come back later.' },
  { name: 'Lethal from the start', hard: 'Hard', rules: 'Lethal difficulty on a new game, and no switching down.' },
  { name: 'One stance', hard: 'Hard', rules: 'Stone stance only, from the first fight to the last.' },
  { name: 'Bow and blade only', hard: 'Story', rules: 'No ghost weapons at all. Arrows and the katana are allowed.' },
  { name: 'Kurosawa run', hard: 'Easy', rules: 'Kurosawa Mode on and the Japanese voices on, for the whole story.' },
  { name: 'No upgrades', hard: 'Hard', rules: 'Keep the katana and every armor at their first level until the credits.' },
  { name: 'Iki on a clean slate', hard: 'Hard', rules: 'Go to Iki as soon as it opens, with nothing done in Toyotama.' },
] as const;

export function Lobby() {
  const tools = live('Tools'), guides = GUIDE_CARDS.filter(g => live('Guides').includes(g.href));
  return (
    <GotPage sources={SOURCES} hero={
      <Hero name="Ghost of" red="Tsushima" art={ART('duel')} phone="/aaa/ghost-of-tsushima/photos/duel-phone.webp" at="62% 50%"
        text="One samurai against an invasion, and an island full of foxes, shrines and old legends. Find every spot, solve every Mythic Tale and win every duel."
        keys={[['Browse tools', HOME + '/tools/'], ['Open the map', HOME + '/map']]}
        strip={[['13 million+', 'copies sold'], ['89', 'on Metacritic, PC'], ['Best Art Direction', 'The Game Awards 2020'], ['July 2020', 'first released']]} />
    }>
      {tools.length > 0 && <Section id="tools" title="Every tool" sub="Free, with nothing to install." all={['All tools', HOME + '/tools/']}><ToolIndex /></Section>}
      {guides.length > 0 && <Section id="guides" title="Newest guides" sub="Written in plain words, checked against the game." all={['All guides', HOME + '/guides/']}><GuideCards guides={guides.slice(0, 6)} /></Section>}
      <Section id="before" title="Before you start" sub="Four things worth knowing in the first hour. No spoilers." all={['All ten tips', HOME + '/guides/before-you-start']}>
        <div className="got-four"><Tips tips={START} /></div>
      </Section>
      <Section id="stops" title="Where players stop" sub="The share of Steam players who got each one. The lower it is, the more people gave up there."><Stops stops={STOPS} /></Section>
      <Section id="dare" title="Play it another way" sub="Already finished it? Pick a challenge for your next run, or let the button pick one."><Challenge dares={DARES} /></Section>
      <Section id="facts" title="About the game" sub="Who made it, when it came out and what it scored."><Facts items={FACTS} releases={RELEASES} scores={SCORES} /></Section>
      <Section id="specs" title="System requirements" sub="The Director’s Cut on PC, with Iki Island and Legends.">
        <Specs versions={SPECS} />
        <ul className="got-psn" aria-label="What needs a PlayStation account on PC">
          {PSN.map(([what, say, need]) => <li key={what} className={'aa-box is-' + need}><b>{what}</b><small>{need === 'yes' ? 'Account needed' : need === 'no' ? 'No account' : 'Your choice'}</small><p>{say}</p></li>)}
        </ul>
      </Section>
      <Section id="get" title="Get the game" sub="The official stores only. Every one sells the Director’s Cut with Iki Island."><Stores stores={STORES} /></Section>
      <Section id="photos" title="Photos" sub="Sony’s own pictures, captured on PS5. The last one is Iki Island."><Gallery pics={PHOTOS.filter(x => !x.src.includes(P.duel) && !x.src.includes(P.ride))} credit={SONY} /></Section>
    </GotPage>
  );
}
