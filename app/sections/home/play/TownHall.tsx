// Pick a Town Hall, leave with a base and an army: the site's own layouts and armies, one of each at a time.
import { useEffect, useState } from 'react';
import { json, u } from '../../codm/util';
import { readArmy } from './rules';
import { useUnits, type Unit } from './units';

interface Base { id: number; image: string; cc: string[]; link: string }
interface Army { id: number; name: string; link: string }
interface Hall { dir: string; bases: Base[]; armies: Army[] }
const HALLS = [18, 17, 16, 15, 14, 13, 12, 11, 10, 9];
const KEY = 'pc-home-th';
const icon = (th: number) => u(`/icons/th${th}icon.${th === 18 ? 'png' : 'webp'}`);
const load = (th: number): Promise<Hall | null> => Promise.all([json<{ imageDir: string; bases: Base[] }>(`/th${th}-layouts.json`), json<{ armies: Army[] }>(`/th${th}-army.json`)])
  .then(([l, a]) => (l && a ? { dir: l.imageDir, bases: l.bases, armies: a.armies } : null));

const Pile = ({ list, of }: { list: [number, number][]; of?: Record<number, Unit> }) => (
  <ul className="hq-pile">{list.map(([n, id]) => of?.[id] && <li key={id} title={of[id].name}><img src={of[id].pic} alt={of[id].name} width={56} height={56} /><b className="hh-num">{n}</b></li>)}</ul>
);

export default function TownHall() {
  const units = useUnits();
  const [th, setTh] = useState(18), [hall, setHall] = useState<Hall | null>(), [base, setBase] = useState(0), [army, setArmy] = useState(0);
  useEffect(() => { try { const t = Number(localStorage.getItem(KEY)); if (HALLS.includes(t)) setTh(t); } catch { /* private mode */ } }, []);
  useEffect(() => {
    let on = true;
    load(th).then(h => { if (on) { setHall(h); setBase(0); setArmy(0); } });
    return () => { on = false; };
  }, [th]);
  const choose = (t: number) => { setTh(t); try { localStorage.setItem(KEY, String(t)); } catch { /* private mode */ } };
  const b = hall?.bases[base % hall.bases.length], a = hall?.armies[army % hall.armies.length], has = a && readArmy(a.link);
  // the next picture is fetched ahead, so "Another base" changes at once
  const next = hall && hall.dir + hall.bases[(base + 1) % hall.bases.length].image;
  useEffect(() => { if (next && base) new Image().src = u(next); }, [next, base]);
  return (
    <>
      <div className="hq-halls hq-well" role="group" aria-label="Your Town Hall">
        {HALLS.map(t => <button key={t} type="button" aria-pressed={t === th} aria-label={'Town Hall ' + t} onClick={() => choose(t)}><img src={icon(t)} alt="" width={44} height={44} /><b className="hh-num">{t}</b></button>)}
      </div>
      {hall === null && <p className="hq-lost">These bases didn't load. Pick the Town Hall again to retry.</p>}
      <div className={'hq-hall' + (hall !== undefined && units ? '' : ' is-wait')}>
        <figure className="hq-base">
          <div className="hq-pic">{b && <img key={b.image} src={u(hall!.dir + b.image)} alt={`Town Hall ${th} base ${base % hall!.bases.length + 1}`} />}</div>
          <figcaption>
            <span><b>Base {b ? base % hall!.bases.length + 1 : 1} of {hall?.bases.length ?? 0}</b><small>{b?.cc.length ? 'Clan Castle: ' + b.cc.join(', ') : 'Tap Copy base on the phone you play on.'}</small></span>
            <span className="hq-keys"><button type="button" className="hh-key" onClick={() => setBase(base + 1)}>Another base</button><a className="hh-key is-red" href={b?.link} target="_blank" rel="noopener noreferrer">Copy base</a></span>
          </figcaption>
        </figure>
        <div className="hq-army">
          <span><b>{a?.name}</b><small>Army {a ? army % hall!.armies.length + 1 : 1} of {hall?.armies.length ?? 0} for Town Hall {th}</small></span>
          <div className="hq-piles">{has && <><h4>Troops</h4><Pile list={has.troops} of={units?.troop} /><h4>Spells</h4><Pile list={has.spells} of={units?.spell} /></>}</div>
          <span className="hq-keys"><button type="button" className="hh-key" onClick={() => setArmy(army + 1)}>Another army</button><a className="hh-key is-red" href={a?.link} target="_blank" rel="noopener noreferrer">Copy army</a></span>
        </div>
      </div>
    </>
  );
}
