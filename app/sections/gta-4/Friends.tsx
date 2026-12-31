// Friends and dates: turn the clock to the time in your game and see who picks up the phone, then what that person likes and gives you.
import { useState } from 'react';
import { Fold, Icon, Key, Missable, Section, Steps, useTicks } from '~/sections/aaa';
import { Ico } from '../gta-5/bits';
import { GtaGame } from '../gta/GtaGame';
import { Face } from './Choices';
import { awake, hour, PEOPLE, type Person } from './people';
import { slug } from './lists';

const W = 'https://www.gta.wiki/w/';
const SOURCES = [['GTA Wiki: friends', W + 'Friendships_in_GTA_IV'], ['GTA Wiki: girlfriends', W + 'Girlfriends_in_GTA_IV'], ['GTA Wiki: 100%', W + '100%25_Completion_in_GTA_IV'], ['Pictures of the people: Rockstar Games, from the GTA Wiki', W + 'Characters_in_GTA_IV']] as const;
const open = (p: Person) => (p.to - p.from === 24 ? 'At any hour' : `${hour(p.from)} to ${hour(p.to)}`);

function Card({ p, h }: { p: Person; h: number }) {
  const t = useTicks(), up = awake(p, h);
  return (
    <li id={p.id} className={'aa-box g4-who' + (up ? '' : ' is-out')}>
      <header><Face pic={p.id} /><div><h4>{p.name}</h4><b>{up ? 'Picks up now' : `Not before ${hour(p.from)}`}</b><small>{open(p)}</small></div></header>
      {p.gift !== 'Nothing' && <p className="g4-gift"><b>{p.gift}</b>{p.at && <small>at {p.at}</small>}<span>{p.how}</span></p>}{p.gift === 'Nothing' && <p className="g4-gift"><span>{p.how}</span></p>}
      <ul className="g4-places" aria-label={p.kind === 'date' ? 'Where she likes to go' : 'What he likes to do'}>{p.places.map(x => {
        const n = p.need?.find(k => x.startsWith(k)), id = n && `f-${p.id}-${slug(n)}`;
        return <li key={x}>{id ? <button type="button" aria-pressed={t.has(id)} onClick={() => t.toggle(id)}><Icon n="check" />{x}</button> : <span>{x}</span>}</li>;
      })}</ul>
      <dl><div><dt>Starts with</dt><dd>{p.starts}</dd></div>{p.wear && <div><dt>Wear</dt><dd>{p.wear}</dd></div>}{p.cars && <div><dt>Come in</dt><dd>{p.cars}</dd></div>}{p.not && <div><dt>Never</dt><dd>{p.not}</dd></div>}</dl>
      {p.warn && <p className="g4-note">{p.warn}</p>}
    </li>
  );
}

export function Friends() {
  const [h, setH] = useState(10), up = PEOPLE.filter(x => awake(x, h)).length;
  return (
    <GtaGame game="gta-4" pic="friends" at="50% 30%" title="Friends and dates" intro="Who picks up right now, where they want to go, and what they do for you in return." sources={SOURCES} noButtons noSpoilers>
      <Section id="who" title="Who picks up" sub="Set the clock to the time on the phone in your game.">
        <div className="aa-box g4-clock"><label><span>In my game it is</span><b>{hour(h)}</b><input type="range" min="0" max="23" value={h} onChange={e => setH(+e.target.value)} aria-valuetext={hour(h)} /></label><p aria-live="polite">{up} of {PEOPLE.length} pick up</p></div>
        {([['friend', 'Friends', 'Tick what you have done. Little Jacob, Brucie and Packie count for 100%, every activity once.'], ['date', 'Dates', 'The best places stand first. None of them counts for 100%.']] as const).map(([kind, name, line]) => <div key={kind} className="g4-group"><h3>{name}<small>{line}</small></h3><ul className="g4-whos">{PEOPLE.filter(x => x.kind === kind).map(x => <Card key={x.id} p={x} h={h} />)}</ul></div>)}
      </Section>
      <Section id="fast" title="How to win them over" sub="The percent is in the pause menu, under Stats.">
        <div className="g5-two">
          <div className="aa-box g5-pad"><h3><Ico n="people" />A friend</h3><Steps steps={[['You call him', 'Pick something to do. He waits about an hour of game time.'], ['Be on time', 'A visit that goes well gives up to 7%. Being late costs about 5%.'], ['Do more than one thing', 'Eat on the way to the bowling alley. It counts as well.'], ['Drive him home', 'After a strip club you can just leave without him. He likes that too.']]} /></div>
          <div className="aa-box g5-pad"><h3><Ico n="heart" />A date</h3><Steps steps={[['Dress for her', 'Her card above says which shop she likes.'], ['Come in her kind of car', 'Five or so please each of them. They are on her card too.'], ['Take her where she likes it', 'The best places stand first.'], ['Try your luck at her door', 'If she asks you in, you get the achievement Warm Coffee. Kate never does.']]} /></div>
        </div>
        <div className="g5-gap"><Missable title="They call when you are busy">Say yes, then open the phone and pick Cancel Plans. You lose nothing. Saying no costs 5% to 10%.</Missable></div>
      </Section>
      <Section id="ask" title="Good to know" sub="Dates on the internet, and the end of the story.">
        <Fold title="How do I meet Carmen, Kiki and Alex" sub="At any internet café.">Open www.love-meet.net or www.craplist.net and write to them. The answer comes by e-mail after a day or more, sometimes much later. The first date shows up in your phone. If it goes badly, wait a few days and try again.</Fold>
        <Fold title="My friend’s favor stopped working" sub="He likes you less now.">Below 75% it is gone. Go out once or twice and it is back. Under 15% a date leaves you.</Fold>
        <Fold title="Nobody picks up any more" sub="It is the story.">After That Special Someone nobody has time until the last mission is done. Roman, Jacob and Packie are away for a few missions as well.</Fold>
        <Fold title="Which ones do I need for 100%" sub="Three friends, no dates.">Little Jacob, Brucie and Packie: every activity once with each, and their favor. <span className="g5-keys"><Key small href="/gta-4/tracker" end="go">Everything that counts</Key></span></Fold>
      </Section>
    </GtaGame>
  );
}
