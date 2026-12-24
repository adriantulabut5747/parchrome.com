// Ten wishes on Genshin's live banner with the game's real odds and pity, and what they would have cost.
import { useEffect, useState } from 'react';
import { withBase as u } from '~/shell/paths';
import { feed, json, now, srvEnd } from '../../gi/core';
import { NEW_LUCK, wish, type Drop } from '../../gi/odds';
import { any, dollars, primos } from './rules';

interface Art { r: number; strip?: string; art?: string }
interface Pool { pool: Record<'5c' | '4c' | '4w' | '3w', string[]>; chars: Record<string, Art>; weapons: Record<string, Art> }
interface Banner { star: string; strip: string; fours: string[] }
interface Got extends Drop { name: string; pic: string; weapon: boolean }

export default function Wish() {
  const [pool, setPool] = useState<Pool>(), [banners, setBanners] = useState<Banner[] | null>(), [at, setAt] = useState(0);
  const [luck, setLuck] = useState(NEW_LUCK), [got, setGot] = useState<Got[]>([]), [fives, setFives] = useState<Got[]>([]);
  useEffect(() => {
    let on = true;
    Promise.all([feed(), json<Pool>('/genshin-wishpool.json')]).then(([f, p]) => {
      if (!on) return;
      type C = { name: string; rarity: number; splash?: string };
      const live = (f.banners || []).filter(b => srvEnd(b.end) > now()).flatMap(b => {
        const c = (b.characters || []) as C[], star = c.find(x => x.rarity === 5);
        return star?.splash ? [{ star: star.name, strip: star.splash.replace('/splash/', '/strip/'), fours: c.filter(x => x.rarity === 4 && p.chars[x.name]).map(x => x.name) }] : [];
      });
      setPool(p); setBanners(live);
    }, () => on && setBanners(null));
    return () => { on = false; };
  }, []);
  if (banners === null || banners?.length === 0) return <p className="hq-lost">The live banner isn't in yet. The Wish Simulator has the standard one.</p>;
  const b = banners?.[at];
  const ten = () => {
    if (!pool || !b) return;
    let s = luck;
    const out = Array.from({ length: 10 }, (): Got => {
      const [next, d] = wish(s);
      s = next;
      if (d.stars === 5) { const name = d.featured ? b.star : any(pool.pool['5c'].filter(n => n !== b.star)); return { ...d, name, weapon: false, pic: d.featured ? b.strip : pool.chars[name].strip! }; }
      if (d.stars === 4 && ((d.featured && b.fours.length) || Math.random() < 0.5)) { const name = any(d.featured && b.fours.length ? b.fours : pool.pool['4c'].filter(n => !b.fours.includes(n))); return { ...d, name, weapon: false, pic: pool.chars[name].strip! }; }
      const name = any(pool.pool[d.stars === 4 ? '4w' : '3w']);
      return { ...d, name, weapon: true, pic: pool.weapons[name].art! };
    });
    setLuck(s); setGot(out); setFives([...fives, ...out.filter(x => x.stars === 5)]);
  };
  const other = (i: number) => { setAt(i); setGot([]); }; // the pity carries over, as in the game
  const last = got.filter(x => x.stars === 5).at(-1);
  return (
    <div className={'hq-wish' + (banners ? '' : ' is-wait')}>
      <ul className="hq-ten" key={luck.n}>
        {got.length ? got.map((x, i) => <li key={i} className={`is-${x.stars}` + (x.weapon ? ' is-weapon' : '')} style={{ animationDelay: i * 55 + 'ms' }}><img src={u(x.pic)} alt="" width={320} height={512} /><b>{x.name}</b><span aria-label={x.stars + ' stars'}>{'★'.repeat(x.stars)}</span></li>)
          : Array.from({ length: 10 }, (_, i) => <li key={i} className="is-back"><img src={u('/images/genshin/fate.webp')} alt="" width={64} height={64} /></li>)}
      </ul>
      <div className="hq-tray">
        {(!banners || banners.length > 1) && <div className="hq-well hq-tabs" role="group" aria-label="Banner">{banners?.map((x, i) => <button key={x.star} type="button" aria-pressed={i === at} onClick={() => other(i)}><img src={u(x.strip)} alt="" width={32} height={32} />{x.star}</button>)}</div>}
        <button type="button" className="hh-key is-red" disabled={!b} onClick={ten}>Wish ten times</button>
        <p aria-live="polite">{!luck.n ? 'A 5-star comes in 0.6% of wishes at first, climbs from the 74th and is certain on the 90th.'
          : last ? (last.featured ? `${last.name} on wish ${last.pity}.` : `${last.name} on wish ${last.pity}. You lost the 50/50, so the next 5-star is ${b!.star} for sure.`)
          : `No 5-star. That is ${luck.p5} wishes without one${luck.sure5 ? `, and the next is ${b!.star} for sure` : ''}.`}</p>
      </div>
      <dl className="hq-bill">
        <div><dt>Wishes</dt><dd className="hh-num">{luck.n}</dd></div>
        <div><dt>Primogems</dt><dd className="hh-num">{primos(luck.n).toLocaleString('en-US')}</dd></div>
        <div><dt>In the shop, about</dt><dd className="hh-num">${dollars(luck.n).toLocaleString('en-US')}</dd></div>
        <div><dt>5-stars</dt><dd className="hh-num">{fives.length}</dd></div>
      </dl>
    </div>
  );
}
