// Flyting: pick who you face or type a word of the insult, and read the answer from the sofa.
import { useRef, useState } from 'react';
import { Icon, isCalm, Key, matches, Search, Section, Tips, useStored, useTicks, VideoAt } from '~/sections/aaa';
import { AcPage } from '../core';
import { RIVALS, VERSES } from './insults';

const Verse = ({ says, answer, who }: { says: string; answer: string; who?: string }) => <li><small>{who && <>{who} · </>}“…{says}…”</small><b>{answer}</b></li>;
export function Flyting() {
  const [id, save] = useStored('pc-aaa-ac-va-rival', RIVALS[2].id), [q, setQ] = useState(''), t = useTicks(), sheet = useRef<HTMLDivElement>(null);
  const x = RIVALS.find(r => r.id === id) ?? RIVALS[2], won = t.has(x.id), n = t.count(RIVALS.map(r => r.id));
  const hits = q.trim().length > 1 ? RIVALS.flatMap(r => r.rounds.filter(v => matches(v.join(' '), q)).map(v => ({ r, v }))) : [];
  const show = RIVALS.filter(r => !q.trim() || matches(r.name + ' ' + r.where, q) || hits.some(h => h.r === r));
  const pick = (to: string) => { save(to); setQ(''); requestAnimationFrame(() => { const e = sheet.current; if (e && e.getBoundingClientRect().top > innerHeight * 0.6) e.scrollIntoView({ behavior: isCalm() ? 'auto' : 'smooth', block: 'start' }); }); };
  return (
    <AcPage game="valhalla" checked="2026-12-28" title="Flyting answers" art={7} at="50% 32%" noButtons noSpoilers intro="Pick who you are up against, or type one word of the insult. The answers are big enough to read from the sofa."
      sources={[['PowerPyx, all flytings', 'https://www.powerpyx.com/assassins-creed-valhalla-all-flyting-locations/'], ['100% Guides, all flytings', `https://www.youtube.com/watch?v=${VERSES.id}`], ['Gaming with Abyss, all flytings', 'https://www.youtube.com/watch?v=duVwZMLSWJI']]}>
      <Section id="who" title="Who are you up against?" sub={`${n} of ${RIVALS.length} won. All of them together give you the achievement Slam Master.`}>
        <div className="ac-fly-find"><Search what="insults: skull, dragon, muscles" value={q} set={setQ} /></div>
        {hits.length > 0 && <ol className="aa-box ac-verses" aria-live="polite">{hits.slice(0, 6).map(({ r, v }) => <Verse key={r.id + v[0]} says={v[0]} answer={v[1]} who={r.name} />)}</ol>}
        {show.length ? <ul className="ac-rivals">{show.map(r => <li key={r.id}><button type="button" aria-pressed={r.id === x.id} onClick={() => pick(r.id)}><b>{r.name}</b><small>{r.where}</small>{t.has(r.id) && <Icon n="check" />}</button></li>)}</ul>
          : <p className="ac-note">No insult with that word. Try one that stands out, like “dragon”.</p>}
      </Section>
      <Section id="answers" title={x.name} sub={x.find}>
        <div className="ac-fly" ref={sheet}>
          <div className="aa-box" aria-live="polite">
            {x.rounds.length ? <ol className="ac-verses">{x.rounds.map(v => <Verse key={v[0]} says={v[0]} answer={v[1]} />)}</ol> : <p className="ac-verse-any">Say what you like. Every answer wins.</p>}
            <Key className={won ? 'is-done' : ''} icon="check" pressed={won} onClick={() => t.toggle(x.id)}>Won</Key>
          </div>
          <div className="aa-box"><VideoAt key={x.id} {...VERSES} at={x.at} title={x.name} /></div>
        </div>
      </Section>
      <Section id="rule" title="If you ever have to guess">
        <Tips tips={[['Listen to the last word', 'Your line has to rhyme with it. That alone rules out most wrong answers.'], ['Stay on the subject', 'If two answers rhyme, take the one that turns their own boast against them.'], ['It is worth it', 'Winning raises your charisma, which opens extra answers in talks. You need all of them for the last charisma level.']]} />
      </Section>
    </AcPage>
  );
}
