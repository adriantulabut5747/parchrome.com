// The choices: both sides of each one beside each other, each with its scene. The side you took is kept, and the page adds up what it gave you.
import { Fold, Icon, Key, Missable, Section, Spoiler, useStored } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { GtaGame } from '../gta/GtaGame';
import { CHOICES, type Choice, type Way } from './choiceList';

const W = 'https://www.gta.wiki/w/';
const SOURCES = [['GTA Wiki: both endings', W + 'Endings_in_GTA_IV'], ['GTA Wiki: The Holland Play', W + 'The_Holland_Play'], ['GTA Wiki: Blood Brothers', W + 'Blood_Brothers'], ['GTA Wiki: strangers', W + 'Random_Characters_in_GTA_IV'], ['Grand Theft Wiki: the scenes, cropped and made brighter (CC BY-SA 3.0), of a game by Rockstar Games', 'https://www.grandtheftwiki.com/Missions_in_GTA_IV'], ['GTA Wiki: the pictures of who you meet again', W + 'Random_Characters_in_GTA_IV']] as const;
export const Face = ({ pic, className = '', game = 'gta-4' }: { pic: string; className?: string; game?: string }) => <img className={('g4-face ' + className).trim()} src={withBase(`/aaa/${game}/people/${pic}.webp`)} alt="" width="320" height="320" loading="lazy" decoding="async" />;

const Side = ({ c, w, on, pick }: { c: Choice; w: Way; on: boolean; pick: () => void }) => (
  <div className={'g4-side' + (on ? ' is-on' : '')}>
    <img src={withBase(`/aaa/gta-4/choice/${c.id}-${w.id}.webp`)} alt={w.shows} width="800" height="450" loading="lazy" decoding="async" />
    <header><h4>{w.name}</h4>{w.best && <small>{w.best}</small>}</header>
    <ul>{w.get?.map(t => <li key={t}><Icon n="check" />{t}</li>)}{w.not?.map(t => <li key={t} className="is-no"><Icon n="x" />{t}</li>)}</ul>
    <Key small pressed={on} icon={on ? 'check' : undefined} label={'I took this: ' + w.name} onClick={pick}>I took this</Key>
  </div>
);

export function Choices() {
  const [took, save] = useStored<Record<string, string>>('pc-aaa-gta-4-choices', {});
  const mine = CHOICES.flatMap(c => { const w = c.ways.find(x => x.id === took[c.id]); return w ? [{ c, w }] : []; });
  const pick = (c: Choice, w: Way) => save(t => { const { [c.id]: was, ...rest } = t; return was === w.id ? rest : { ...rest, [c.id]: w.id }; });
  return (
    <GtaGame game="gta-4" pic="choices" at="50% 30%" title="Choices and endings" intro="Eight times the story asks you who lives. See what each side gives you, then mark the one you took." sources={SOURCES} noButtons>
      <Section id="all" title="Every choice" sub="Roughly in the order you meet them. The last two stay hidden until you open them.">
        <Missable title="The game never asks twice">Before a mission on this page, save in a second slot at a safehouse. Then you can go back and see the other side.</Missable>
        <ul className="g4-choices">{CHOICES.map(c => {
          const sides = <div className="g4-sides">{c.ways.map(w => <Side key={w.id} c={c} w={w} on={took[c.id] === w.id} pick={() => pick(c, w)} />)}</div>;
          return <li key={c.id} id={c.id} className="aa-box"><header><h3>{c.mission}</h3><p>{c.hush ? c.by : `${c.ask}. From ${c.by}`}</p></header>{c.hush ? <Spoiler what={c.hush}>{sides}{c.note && <p className="g4-note">{c.note}</p>}</Spoiler> : <>{sides}{c.note && <p className="g4-note">{c.note}</p>}</>}</li>;
        })}</ul>
      </Section>
      <Section id="mine" title="Your Liberty City" sub={mine.length ? `${mine.length} of ${CHOICES.length} marked. It stays on this device.` : 'What your choices gave you.'} act={mine.length > 0 && <Key small icon="x" onClick={() => save({})}>Clear</Key>}>
        {mine.length ? <ul className="aa-box g4-mine">{mine.map(({ c, w }) => <li key={c.id}><img src={withBase(`/aaa/gta-4/choice/${c.id}-${w.id}.webp`)} alt="" width="800" height="450" loading="lazy" decoding="async" /><div><b>{c.mission}: {w.name}</b><small>{[...(w.get ?? []), ...(w.not ?? [])].join('. ')}.</small></div></li>)}</ul>
          : <div className="aa-none"><p>Mark what you did above and it is added up here: who you can still meet, and where.</p></div>}
      </Section>
      <Section id="ask" title="Good to know" sub="Three questions people ask.">
        <Fold title="Does a choice cost me 100%" sub="No.">The people you meet again are extra. None of the eight choices changes what the game counts. <a className="aa-link" href={withBase('/gta-4/tracker')}>What counts for 100%<Icon n="go" /></a></Fold>
        <Fold title="Can I see both endings on one save" sub="Yes, with a second slot.">Save after the mission One Last Thing, in a free slot. Play one ending, load that save and drive to the other mark.</Fold>
        <Fold title="Can I date Kate after the story" sub="No, in neither ending.">The dates with Kate stop with the mission That Special Someone. So take her out before it, if you like to.</Fold>
      </Section>
    </GtaGame>
  );
}
