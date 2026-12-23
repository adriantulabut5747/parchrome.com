// What the best players buy: the three most used builds of a hero in each of its lanes.
import { useState } from 'react';
import raw from '~/data/ml-builds.json';
import { BEST, H, LANES, pick, ranked, type Lane } from './data';
import { Arrow, LaneIco, splash, Tabs, toolLink } from './parts';
import { Chooser, Lanes, Top, useHero } from './tools';

type Build = [items: number[], emblem: number, talents: number[], spell: number, wins: number, picks: number];
const ALL = raw.heroes as unknown as Partial<Record<Lane, Build[]>>[];
const NAME = raw.names as unknown as { item: Record<number, string>; talent: Record<number, [string, string]>; spell: Record<number, [string, string]>; emblem: Record<number, [string, string]> };
const art = import.meta.glob<string>('./art/b/*.webp', { eager: true, query: '?url', import: 'default' });
const Pic = ({ id, s }: { id: string; s: number }) => <img className="bd-pic" src={art[`./art/b/${id}.webp`]} alt="" width={s} height={s} />;
// Moonton's own lines run long; these say what the spell is for
const SPELL: Record<number, string> = {
  20020: 'Heavy damage to one jungle monster. Every jungler takes it.', 20030: 'Much faster basic attacks for five seconds.', 20040: 'Run half again as fast for six seconds.', 20050: 'A healing circle for you and your team.',
  20060: 'A shield for five seconds.', 20070: 'Turns nearby enemies to stone for a moment.', 20080: 'Removes stuns and slows, and blocks new ones for a moment.', 20100: 'Blinks you a short way.',
  20140: 'A long shot that also pushes close enemies back.', 20150: 'Finishes an enemy who is low on health.', 20190: 'Take less damage and send some of it back.',
};
const lane = (k: Lane) => LANES.find(l => l.k === k)!.name;

const FIRST = ranked(pick, BEST)[0];
export function Builds() {
  const [hero, setHero] = useHero(FIRST), n = H[hero].n;
  return (
    <div className="mb">
      <Top title="Hero builds" art="Jawhead" sub="Choose a hero. You get the items, emblem and spell that Mythic players win with."><Chooser label="Hero" hint="Find your hero" value={hero} on={setHero} /></Top>
      <Bench key={hero} hero={hero} />
      <p className="tl-note tl-note--page">What Mythic players used most, checked on {new Date(raw.taken).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' })}. The last items depend on who you are up against. Data from <a href="https://arena.rone.dev" target="_blank" rel="noopener">Rone Arena API</a>. Game data © Moonton.</p>
    </div>
  );
}

function Bench({ hero }: { hero: number }) {
  const lanes = H[hero].l, [at, setAt] = useState(lanes[0]), [k, setK] = useState(0), n = H[hero].n;
  const list = ALL[hero][at] ?? [], b = list[k], most = Math.max(...list.map(x => x[4]));
  const [items, emblem, talents, spell] = b;
  return (
    <section className="bd" aria-label={`${n} builds`}>
      <div className="bd-hero mb-box">
        <div className="hc-pic"><img src={splash(hero)} alt="" width="460" height="460" /><h2>{n}</h2><p>{H[hero].r.join(', ')}<Lanes i={hero} /></p></div>
        <a className="mb-key" href={toolLink('counter-picks', hero)}>Who beats {n}?<Arrow /></a>
      </div>
      <div className="bd-main">
        <div className="bd-top"><h2>{n} in the {at === 'Jungle' ? 'Jungle' : at === 'Roam' ? 'Roam role' : lane(at)}</h2>{lanes.length > 1 && <Tabs label="Lane" items={lanes.map(l => [l, <><LaneIco n={l} /><span>{l}</span></>])} value={at} on={l => { setAt(l); setK(0); }} />}</div>
        <div className="bd-pick" role="group" aria-label="Builds">
          {list.map((x, j) => (
            <button key={j} type="button" aria-pressed={j === k} onClick={() => setK(j)}>
              <b>{!j ? 'Most used' : x[4] === most ? 'Wins the most' : 'Also played'}</b><span>{x[0].map(i => <Pic key={i} id={'i' + i} s={34} />)}</span>
              <small><i className="mb-num">{x[4].toFixed(1)}%</i> wins</small><small><i className="mb-num">{x[5].toFixed(1)}%</i> use it</small>
            </button>
          ))}
        </div>
        <div className="bd-show mb-box" aria-live="polite">
          <div className="bd-items"><h3>Core items</h3><ol>{items.map(i => <li key={i}><Pic id={'i' + i} s={84} /><b>{NAME.item[i]}</b></li>)}</ol></div>
          <div className="bd-row"><h3>Battle spell</h3><div><Pic id={'s' + spell} s={56} /><p><b>{NAME.spell[spell][0]}</b>{SPELL[spell] ?? NAME.spell[spell][1]}</p></div></div>
          <div className="bd-row"><h3>Emblem</h3><div><Pic id={'e' + emblem} s={56} /><p><b>{NAME.emblem[emblem][0] === 'All' ? 'Common' : NAME.emblem[emblem][0]}</b>{NAME.emblem[emblem][1]}</p></div></div>
          <div className="bd-tal"><h3>Talents</h3><ol>{talents.map(t => <li key={t}><Pic id={'t' + t} s={48} /><p><b>{NAME.talent[t][0]}</b>{NAME.talent[t][1]}</p></li>)}</ol></div>
        </div>
      </div>
    </section>
  );
}
