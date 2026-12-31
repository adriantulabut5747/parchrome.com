// Girlfriends: turn the clock and set CJ's bars, and each card says if she is home and if she says yes.
import { useState } from 'react';
import { Fold, Icon, Key, Missable, Section, Steps, useStored } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { Ico } from '../gta-5/bits';
import { Face } from '../gta-4/Choices';
import { hour } from '../gta-4/people';
import { GtaGame } from '../gta/GtaGame';
import { Bars } from './Bars';
import { type Body, NEW_GAME } from './body';
import { type Girl, GIRLS, homeAt, isHome, missing } from './girls';

const W = 'https://www.gta.wiki/w/', G = 'gta-san-andreas';
const SOURCES = [['GTA Wiki: girlfriends', W + 'Girlfriends_in_GTA_San_Andreas'], ['GTA Wiki: sex appeal', W + 'Sex_Appeal'], ['Grand Theft Wiki: the clothes they give you (CC BY-SA 3.0, made brighter)', 'https://www.grandtheftwiki.com/Clothing_in_GTA_San_Andreas'], ['Pictures of the people and the cars: Rockstar Games, from the GTA Wiki', W + 'Characters_in_GTA_San_Andreas']] as const;
/** What he gets to wear from her at 100%: public/aaa/gta-san-andreas/cj. */
const SUIT: Record<string, string> = { denise: 'pimp', helena: 'rural', katie: 'medic', michelle: 'racing', barbara: 'cop' };
const hours = (g: Girl) => g.home.map(([a, b]) => `${hour(a)} to ${hour(b % 24)}`).join(' and ');

function Card({ g, h, b }: { g: Girl; h: number; b: Body }) {
  const home = isHome(g, h), m = missing(g, b);
  return (
    <li id={g.id} className={'aa-box g4-who sa-girl' + (home ? '' : ' is-out')}>
      <header><Face game={G} pic={g.id} /><div><h4>{g.name}</h4><b>{home ? 'Home now' : `Home from ${hour(homeAt(g, h))}`}</b><small>{hours(g)}</small>
        <em data-no={m.length > 0 || undefined}><Icon n={m.length ? 'x' : 'check'} />{m.length ? 'Needs ' + m.join(' and ') : g.asks ? 'Likes how CJ looks' : 'Likes CJ as he is'}</em></div></header>
      <dl>
        <div><dt>Meet her</dt><dd>{g.meet}</dd></div>
        <div><dt>She lives</dt><dd>{g.lives}</dd></div>
        <div><dt>Eat</dt><dd>{g.eat}. Close by: {g.near}.</dd></div>
        <div><dt>Never</dt><dd>{g.not}</dd></div>
        <div><dt>Drive</dt><dd>{g.drive}</dd></div>
      </dl>
      <div className="sa-gifts"><ul>{g.extra && <li><small>At once</small>{g.extra}</li>}<li><small>At 50%</small>{g.car}</li>{g.suit && <li><small>At 100%</small>{g.suit}</li>}</ul>
        <img src={withBase(`/aaa/${G}/cars/${g.carPic}.webp`)} alt={g.car} width="560" height="280" loading="lazy" decoding="async" />{SUIT[g.id] && <img src={withBase(`/aaa/${G}/cj/${SUIT[g.id]}.webp`)} alt={g.suit} width="220" height="560" loading="lazy" decoding="async" />}</div>
    </li>
  );
}

export function Girlfriends() {
  const [h, setH] = useState(18), [b, set] = useStored<Body>('pc-gta-sa-body', NEW_GAME);
  const home = GIRLS.filter(g => isHome(g, h)).length, bar = (k: 'fat' | 'muscle' | 'looks') => (n: number) => set({ ...b, [k]: n });
  return (
    <GtaGame game={G} pic="girlfriends" at="50% 3%" title="Girlfriends" intro="Who is home right now, where to take her, and what CJ has to look like before she says yes." sources={SOURCES} noButtons noSpoilers>
      <Section id="who" title="Who is home, and who says yes" sub="Set the clock and the bars like the ones in your game. You see the bars when you hold L1, LT or Tab, or left on the D-pad in the Definitive Edition.">
        <div className="aa-box g4-clock"><label><span>In my game it is</span><b>{hour(h)}</b><input type="range" min="0" max="23" value={h} onChange={e => setH(+e.target.value)} aria-valuetext={hour(h)} /></label><p aria-live="polite">{home} of {GIRLS.length} are home</p></div>
        <div className="aa-box sa-mine"><Bars rows={[['Fat', b.fat, bar('fat')], ['Muscle', b.muscle, bar('muscle')], ['Sex appeal', b.looks, bar('looks')]]} />
          <div><button type="button" className="sa-tick" aria-pressed={b.oysters} onClick={() => set({ ...b, oysters: !b.oysters })}><Icon n="check" /><span><b>I have all 50 oysters</b>Then nobody looks at the bars any more.</span></button>
            <Key small href="/gta-san-andreas/stats" end="go">How to change the bars</Key></div></div>
        <ul className="g4-whos">{GIRLS.map(g => <Card key={g.id} g={g} h={h} b={b} />)}</ul>
      </Section>
      <Section id="date" title="How a date goes" sub="The percent is in the pause menu, under Stats, Achievements.">
        <div className="g5-two">
          <div className="aa-box g5-pad"><h3><Ico n="heart" />What to do</h3><Steps steps={[['Stop in front of her house', 'Go when she is home. She tells you if she wants to eat, dance or drive.'], ['Do that one thing', 'Eating is the easy one. A diner or a bar near her house takes two minutes.'], ['Bring her back', 'You have five minutes for the whole date. Stay under three stars.'], ['Give her flowers and try a kiss', 'Flowers lie around in many places. Each one you give is 1% more.']]} /></div>
          <div className="aa-box g5-pad"><h3><Ico n="star-plus" />What it is worth</h3><div className="g5-cmp sa-worth"><table><tbody>{[['A good date', '+5%'], ['She asks you in for coffee', '+10%'], ['A gift, each one', '+1%'], ['A kiss she likes', '+1%'], ['A bad date', '−5%'], ['You don’t answer her call', 'A little less']].map(([a, n]) => <tr key={a}><th>{a}</th><td>{n}</td></tr>)}</tbody></table></div></div>
        </div>
        <div className="g5-gap"><Missable title="Millie holds the key to the heist">You need her keycard, so take her out until she calls about it. The other way: when CJ kills her, Woozie calls and her house is open. Then she is gone for good.</Missable></div>
      </Section>
      <Section id="ask" title="Good to know">
        <Fold title="Do I need them for 100%" sub="No.">None of the six counts. Millie only matters for the casino missions.</Fold>
        <Fold title="My percent goes down by itself" sub="She called, and you didn’t answer.">The game even counts a call you never heard, when you were in a car or in a mission. While you are in another city, she waits for you and nothing is lost.</Fold>
        <Fold title="She left me" sub="At 0% it is over.">With all 50 oysters you can meet Helena, Katie, Michelle and Barbara again. Denise and Millie don’t come back.</Fold>
        <Fold title="Go up faster" sub="More than one date a day.">When she has had her fun, go into an Ammu-Nation with a shooting range or a gym instead of driving home. The date ends well at once, and you can pick her up again on the same day. It is a hole in the game, so Rockstar may close it one day.</Fold>
        <Fold title="Another girlfriend is following us" sub="It can happen with two of them.">Drive away from her. If she catches you, the date is over and you lose a bit with both.</Fold>
      </Section>
    </GtaGame>
  );
}
