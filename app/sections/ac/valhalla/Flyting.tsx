// Flyting: all 16 open, each with their three answers. Type a word of the insult and only the right one is left.
import { Section, Tips } from '~/sections/aaa';
import { AcPage } from '../core';
import { RIVALS, VERSES } from './insults';
import { Rows, type Row } from './Rows';

const LIST: Row[] = RIVALS.map(r => ({
  id: r.id, name: r.name, group: r.where, sub: r.find, at: r.at, what: r.also ?? '', k: r.rounds.flat().join(' '),
  more: r.rounds.length ? <ol className="va-verses">{r.rounds.map(([says, answer]) => <li key={says}><small>“{says}”</small><b>{answer}</b></li>)}</ol> : <p className="va-verse-any">Say what you like. Every answer wins.</p>,
}));
export const Flyting = () => (
  <AcPage game="valhalla" checked="2026-12-29" title="Flyting answers" art="flyting" at="50% 36%" noButtons noSpoilers intro="All 16 insult duels: what they say, and the answer that wins. Type one word of the insult and only the right one stays."
    sources={[['Game8, all flytings', 'https://game8.co/games/Assassins-Creed-Valhalla/archives/309418'], ['PowerPyx, all flytings', 'https://www.powerpyx.com/assassins-creed-valhalla-all-flyting-locations/'], ['100% Guides, all flytings', `https://www.youtube.com/watch?v=${VERSES.id}`], ['Assassin’s Creed Wiki, pictures', 'https://assassinscreed.fandom.com/wiki/Assassin%27s_Creed:_Valhalla']]}>
    <Section id="who" title="Who are you up against?" sub="In the order you meet them. Win them all for the achievement Slam Master."><Rows list={LIST} what="insults: skull, dragon, muscles" tick="Won" video={VERSES} watch="Watch the duel" flat /></Section>
    <Section id="rule" title="If you ever have to guess">
      <Tips tips={[['Listen to the last word', 'Your line has to rhyme with it. That alone rules out most wrong answers.'], ['Stay on the subject', 'If two answers rhyme, take the one that turns their own boast against them.'], ['It is worth it', 'Winning raises your charisma, which opens extra answers in talks. You need all of them for the last charisma level.']]} />
    </Section>
  </AcPage>
);
