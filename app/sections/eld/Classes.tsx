// Tools: the twelve starting classes, what each has, who it is for, and which one a build should start from.
import { useState } from 'react';
import { Page, Seg, Tips } from '~/sections/aaa';
import { at, L, Pic, Sec } from './bits';
import { BUILDS, CLASSES, EIGHT, levelFor, type Class } from './buildList';
import { CHECKED, ELD } from './data';
import { GEAR } from './gear';

const SOURCES = [
  ['Den of Geek: every class’s stats and gear', 'https://www.denofgeek.com/games/elden-ring-starting-stats-equipment-every-class-gear-specs/'], ['Games.gg: all 12 classes, with the Tarnished Pack', 'https://games.gg/elden-ring/guides/elden-ring-classes-all-12-starting-classes-and-stats/'],
  ['Maxroll: who each class is for', 'https://maxroll.gg/elden-ring/guides/elden-ring-starting-classes'], ['GameSpot: which class is best for you', 'https://www.gamespot.com/articles/which-elden-ring-starting-class-is-best-for-you/1100-6500837/'],
] as const;
export const byName = new Map(GEAR.map(g => [g.kind + ':' + g.n, g]));
const thing = (n: string) => byName.get('weapon:' + n) ?? byName.get('spell:' + n) ?? byName.get('ash:' + n);
const SORT = [['', 'All'], ...BUILDS.map(b => [b.id, b.name] as const)] as const;

/** Eight stats with a thin bar each. `max` is where the bar is full, `marks` are points on it worth stopping at. */
export function Eight({ v, max, base }: { v: readonly number[]; max: number; base?: readonly number[] }) {
  return (
    <dl className="eld-eight">
      {EIGHT.map((n, i) => (
        <div key={n} className={(base ? v[i] > base[i] : v[i] >= Math.max(13, Math.max(...v) - 2)) ? 'is-high' : ''}>
          <dt>{n}</dt><dd>{v[i]}</dd><i aria-hidden="true"><u style={{ transform: `scaleX(${Math.min(1, v[i] / max)})` }} /></i>
        </div>
      ))}
    </dl>
  );
}

function Card({ k, need, best }: { k: Class; need?: number; best?: number }) {
  const gear = k.gear.map(thing);
  return (
    <article className="aa-box eld-class" id={k.id}>
      <header>
        <span className="eld-class-i"><Pic i={gear[0]!.i} size={60} /></span>
        <h3>{k.name}<small>{need ? <>Full build at level {need}{best && need > best ? <>, {need - best} {need - best === 1 ? 'level' : 'levels'} later</> : <>, the earliest</>}</> : <>Starts at level {k.level}{k.pack && <> · <L at="guides/tarnished-pack">Tarnished Pack</L></>}</>}</small></h3>
      </header>
      <p>{k.who}</p>
      <Eight v={k.v} max={18} />
      <ul className="eld-gets">{k.gear.map((n, i) => <li key={n}><Pic i={gear[i]!.i} size={36} />{k.id === 'warrior' && !i ? 'Two scimitars' : n}</li>)}</ul>
    </article>
  );
}

function List() {
  const [at, setAt] = useState<string>(''), late = BUILDS.find(b => b.id === at)?.stages[2].v;
  const list = late ? CLASSES.map(k => ({ k, need: levelFor(k, late) })).sort((a, b) => a.need - b.need) : CLASSES.map(k => ({ k, need: undefined }));
  return (
    <>
      <div className="aa-tools"><Seg label="What you want to play" items={SORT} value={at} pick={setAt} /></div>
      <div className="eld-classes">{list.map(x => <Card key={x.k.id} k={x.k} need={x.need} best={list[0].need} />)}</div>
    </>
  );
}

export function Classes() {
  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} title="Starting classes" art="/aaa/elden-ring/photos/jars.webp" intro="Your class is only where you start. Any class can become anything. Pick the one that is closest to what you want." sources={SOURCES} noButtons noSpoilers>
      <Sec id="list" ico="classes" title="Which one to pick" sub="Choose what you want to play. The classes line up by how soon each one has all the stats of that build."><List /></Sec>
      <Sec id="tips" ico="hidden-rules" title="Before you choose" sub="Three things nobody tells you at the first screen.">
        <Tips tips={[
          ['The level is not a bonus', 'A class that starts at level 9 has already spent those points for you. What counts is how few of them went where you don’t need them.', at('levels')],
          ['You can change your mind', 'Once Rennala is beaten in Raya Lucaria, she lets you place all your points again for one Larval Tear. You can’t go below what your class began with.', at('larval')],
          ['Take the Golden Seed or the keys', 'As your gift, pick the Golden Seed for one more flask, or the two Stonesword Keys if you want the first locked door open right away.', at('seed')],
        ]} />
      </Sec>
    </Page>
  );
}
