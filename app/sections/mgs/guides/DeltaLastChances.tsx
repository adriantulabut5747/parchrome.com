// Last chances (Delta): door by door, what to take before it closes. The ticks are the map's own.
import { Icon, Missable, Section, Seg, to, useStored, useTicks } from '~/sections/aaa';
import { HOME, MgPage, onMap } from '../core';
import { CAMOS, camoPic, facePic } from '../data/camo';
import { DOORS, pairsOf, thingsOf, type Door, type Pin } from '../data/doors';
import { placeIcon } from '../data/icons';
import { Done } from '../parts';
import { PICS } from '../Rows';
import { G, Shots, Wall } from '../show';
import { Ico } from '../signs';
import { read } from './bits';

const KIND: Record<string, string> = { film: 'Film', camo: 'Camouflage', face: 'Face paint', weapon: 'Weapon', gear: 'Gear', food: 'Food' };
/** The photo of a thing, not the map of its area. A uniform shows itself. */
const photo = (p: Pin) => {
  const name = p.name.replace(/^(Camo|Face paint): /, '');
  if (p.kind === 'camo' && CAMOS.some(c => c.id === p.id && c.name === name)) return camoPic(name);
  if (p.kind === 'face' && facePic(name)) return facePic(name);
  return PICS[p.id]?.find(x => !/-map/.test(x[0]))?.[0];
};
function List({ d }: { d: Door }) {
  const t = useTicks(), pairs = pairsOf(d), things = thingsOf(d), ids = [...pairs.flatMap(p => [p.frog, p.duck]), ...things.map(x => x.id)];
  return (
    <>
      <div className="aa-box mg-door"><G n={d.pic} now /><div><h3>{d.name}</h3><Missable title={d.title} before={d.before}>{d.text}</Missable>{d.note && <p>{d.note}</p>}</div></div>
      <Done n={t.count(ids)} of={ids.length} what="taken" />
      <h3 className="mg-h mg-gap">Frogs and ducks</h3>
      <ul className="mg-pairs">{pairs.map(p => <li key={p.n} className="aa-box"><b>{p.n}</b><a className="aa-link" {...to(onMap(p.frog))}>{p.area}</a>{([['frog', 'frog-sign', p.frog], ['duck', 'duck-sign', p.duck]] as const).map(([w, ico, id]) => { const on = t.has(id); return <button key={w} type="button" aria-pressed={on} aria-label={`${w === 'frog' ? 'Frog' : 'Duck'} ${p.n} taken`} onClick={() => t.toggle(id)}><Ico n={ico} /><Icon n="check" /></button>; })}</li>)}</ul>
      {things.length > 0 && <><h3 className="mg-h mg-gap">Everything else</h3>
        <Wall square items={things.map(p => ({ id: p.id, name: p.name.replace(/^(Film|Camo|Face paint): /, ''), pic: photo(p), ico: <Ico n={placeIcon(p.id, p.name) ?? 'bag'} />, tag: KIND[p.kind], how: p.area, link: ['On the map', onMap(p.id)] as const }))} /></>}
    </>
  );
}

export function DeltaLastChances() {
  const [at, pick] = useStored('pc-aaa-mgd-door', DOORS[0].id), d = DOORS.find(x => x.id === at) ?? DOORS[0];
  return (
    <MgPage title="Last chances" only="delta" art="d9" at="50% 45%" checked="2026-12-30" noButtons noSpoilers sources={[...read('dMiss', 'dTrophies', 'd15', 'dPlus'), ['Photos: Gameranx', 'https://gameranx.com/features/id/546820/article/metal-gear-solid-delta-snake-eater-all-weapon-locations/']]}
      intro="Six doors in Snake Eater Delta close for good. Pick the next one and tick what you have before you go through. Names of places and fights only.">
      <Section id="doors" title="What to take before the door closes" sub="In the order you meet them. A tick here also counts on the map.">
        <div className="mg-bar"><Seg label="Which door" items={DOORS.map(x => [x.id, x.name] as const)} value={d.id} pick={pick} /></div>
        <List key={d.id} d={d} />
      </Section>
      <Section id="how" title="How to stay safe">
        <Shots small items={[
          ['Save in a new slot', 'Call by radio before each door. The automatic save is overwritten in the next area.', 'mgs-healing-easy'],
          ['Take the pair when you come in', <>One frog and one duck in nearly every area, so look for them first. <a className="aa-link is-in" {...to(HOME + '/map?game=delta&kind=kerotan')}>All of them on the map</a></>, 'mgs-duck14'],
          ['Missed one?', 'It is not lost forever. Frogs, ducks and uniforms you have stay with you, so the rest waits in your next run.', 'mgs-collectibles'],
        ]} />
      </Section>
    </MgPage>
  );
}
