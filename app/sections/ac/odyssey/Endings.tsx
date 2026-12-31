// The Ending Finder: tap the six choices, see who comes to the last dinner, and watch that dinner.
import { useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { Icon, Key, Missable, Section, Seg, Steps, Tips, useClip, useStored, VideoAt } from '~/sections/aaa';
import { AcPage } from '../core';
import { BEST, DINNERS, endOf, type Dinner, type Picks, type Who } from './rules';
import './odyssey.css';

const SOURCES = [
  ['PowerPyx: how to get the good ending', 'https://www.powerpyx.com/assassins-creed-odyssey-how-to-get-good-ending-everyone-lives/'], ['Gamers Decide: how to get each ending', 'https://www.gamersdecide.com/articles/ac-odyssey-best-ending-all-endings-ranked'],
  ['Screen Rant: the nine endings', 'https://screenrant.com/assassins-creed-odyssey-every-ending-ranked/'], ['TheGamer: the nine endings', 'https://www.thegamer.com/assassins-creed-odyssey-best-endings/'],
  ['xLetalis: the endings and the talk in prison', 'https://www.youtube.com/watch?v=OHsI81Hlftw'], ['Retbit: the exact lines', 'https://www.retbit.com/2025/12/01/how-to-see-the-different-ac-odyssey-endings-in-assassins-creed-odyssey/'], ['Assassin’s Creed Wiki: pictures', 'https://assassinscreedwiki.accesstheanimus.com/'],
] as const;
/** A scene of a choice or a face of the family. */
const Pic = ({ id }: { id: string }) => <img src={withBase(`/aaa/ac/odyssey/end/${id}.webp`)} alt="" loading="lazy" decoding="async" />;
const clip = (d: Dinner) => ({ id: 'yLu0ICA9VVg', at: d.at, end: d.end, by: 'deathmule', title: `The dinner: ${d.name.toLowerCase()}` });

/** id, where it is, what it is, the good and the other answer, and a word on it. */
const ASK: readonly [id: keyof Picks, where: string, what: string, yes: string, no: string, tip: ReactNode][] = [
  ['spare', 'Chapter 2', 'You meet Nikolaos on the cliff', 'Spare him', 'Kill him', 'Say “I’ve come to get answers”.'],
  ['promise', 'Chapter 6', 'Myrrine asks about Deimos', 'Promise to save Deimos', 'Don’t promise', 'Break this promise later and she leaves you.'],
  ['send', 'Chapter 7', 'Nikolaos is back', 'Send him to Stentor', 'Don’t send him', 'Say “Go to him”.'],
  ['mercy', 'Chapter 7', 'Stentor wants a duel', 'Let him live', 'Kill him', 'Nikolaos steps in, if you sent him.'],
  ['doubt', 'Chapter 8', 'Deimos talks to you in prison', 'Deimos doubts the cult', 'Deimos trusts the cult', 'Pick answers 2, 1 and 1. It worked if Deimos tells Kleon “I am not your puppet”. If not, load your save.'],
  ['peace', 'Chapter 9', 'Deimos, on the mountain', 'Don’t fight', 'Fight', 'Say “I don’t want to fight you”.'],
];
const FAMILY: readonly [Who, string, string][] = [['myrrine', 'Myrrine', 'Your mother'], ['deimos', 'Deimos', 'Your brother or sister'], ['nikolaos', 'Nikolaos', 'Your stepfather'], ['stentor', 'Stentor', 'Your stepbrother']];

function DinnerBox({ d, on, set }: { d: Dinner; on: boolean; set: () => void }) {
  const [watch, sheet] = useClip(clip(d));
  return (
    <li className="aa-box ac-dinner">
      <h3>{d.name}{on && <small>Yours now</small>}</h3><p>{d.what}</p>
      <ul className="ac-od-table" aria-hidden="true">{FAMILY.map(([w]) => <li key={w} data-home={!endOf(d.picks).fate[w] || undefined}><Pic id={w} /></li>)}</ul>
      <div><Key small icon="play" onClick={watch} label={`Watch the dinner: ${d.name}`}>Watch</Key><Key small onClick={set} label={`How to get it: ${d.name}`}>How to get it</Key></div>
      {sheet}
    </li>
  );
}

export function Endings() {
  const [p, save] = useStored<Picks>('pc-ac-odyssey-ending', BEST), e = endOf(p), d = DINNERS.find(x => x.key === e.key)!, [said, say] = useState('');
  const load = (x: Dinner) => { save(x.picks); say(`Set to: ${x.name}`); document.getElementById('choices')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
  // no Stentor to talk about once his father is dead or never went to him
  const off = (id: keyof Picks) => (id === 'send' && !p.spare) || (id === 'mercy' && !(p.spare && p.send));
  return (
    <AcPage game="odyssey" checked="2026-12-30" title="Odyssey Ending Finder" art="endings" at="50% 52%" noButtons noSpoilers sources={SOURCES}
      intro="Six choices decide which of the nine family endings you get. Tap yours and see who comes home.">
      <Section id="choices" title="Your choices" sub="It opens on the best ending. Change what you did, or what you plan to do.">
        <div className="ac-od-warn"><Missable title="This page gives away the ending">Your whole family is named and shown here, and who lives or dies. Come back later if you still want to be surprised.</Missable></div>
        <div className="ac-find">
          <ol className="ac-asks">
            {ASK.map(([id, where, what, yes, no, tip]) => (
              <li key={id} className="aa-box ac-ask ac-od-ask" data-off={off(id) || undefined}>
                <Pic id={id} /><div><small>{where}</small><h3>{what}</h3><p>{off(id) ? (id === 'send' ? 'He is dead in your game, so this never happens.' : 'Without Nikolaos beside him, you lose Stentor.') : tip}</p></div>
                {!off(id) && <Seg label={what} items={[['yes', yes], ['no', no]] as const} value={p[id] ? 'yes' : 'no'} pick={v => { say(''); save(x => ({ ...x, [id]: v === 'yes' })); }} />}
              </li>
            ))}
          </ol>
          <div className="aa-box ac-end">
            <div aria-live="polite"><small>At the last dinner{said && <span> · {said}</span>}</small><h3>{d.name}</h3><p>{d.what}</p>
              {!e.sure && <p className="ac-unsure"><Icon n="warn" />Two guides say you must make the promise in chapter 6 to save Deimos, one isn’t sure. Make it, to be safe.</p>}
            </div>
            <ul className="ac-od-family">{FAMILY.map(([w, name, is]) => <li key={w} data-home={!e.fate[w] || undefined}><Pic id={w} /><Icon n={e.fate[w] ? 'x' : 'check'} /><b>{name}<small>{is}</small></b><span>{e.fate[w] || 'Comes home'}</span></li>)}</ul>
            <VideoAt key={d.key} {...clip(d)} />
          </div>
        </div>
      </Section>
      <Section id="nine" title="All nine endings" sub="From the happiest to the loneliest. “How to get it” sets the choices above for you."><ol className="ac-dinners">{DINNERS.map(x => <DinnerBox key={x.key} d={x} on={x.key === d.key} set={() => load(x)} />)}</ol></Section>
      <Section id="safe" title="Get the best one without a mistake">
        <Steps steps={[
          ['Be kind to Deimos every time', 'Don’t push Deimos when you first meet, and never say “You won’t leave the mountain alive”.'],
          ['Save by hand before the prison', 'The talk in chapter 8 is the one most people get wrong. Make your own save first, because the game’s own saves are soon written over.'],
          ['Don’t kill Stentor in chapter 7', 'Nikolaos only comes to stop the duel if you told him “Go to him”.'],
          ['Put the weapon down in chapter 9', 'Refuse to fight. It only works if Deimos already doubts the cult.'],
        ]} />
      </Section>
      <Section id="more" title="The other two stories">
        <Tips tips={[
          ['The Cult of Kosmos', 'Kill every cultist, then finish the last quest to meet their leader. Your family choices change nothing here.'],
          ['Atlantis', 'Beat the four great creatures, bring their artifacts to Pythagoras and seal the gate. It ends the same way for everyone.'],
        ]} />
      </Section>
    </AcPage>
  );
}
