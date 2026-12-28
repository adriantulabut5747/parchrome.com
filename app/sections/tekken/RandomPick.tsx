// Random select: one fighter, or one for each of you, and a stage to go with it. Tap a face to leave that fighter out.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { CAST, lean, pageOf, who, type Game } from './data';
import { Cast, Page, Seg, useGame } from './Page';
import { calm, pic } from './parts';
import { STAGES } from './stages.data';

const OUT = 'pc-tekken-out-', out = (g: Game): string[] => { try { const l: unknown = JSON.parse(localStorage.getItem(OUT + g) ?? '[]'); return Array.isArray(l) ? l.filter(x => typeof x === 'string' && !!who(g, x)) : []; } catch { return []; } };
const any = <T,>(l: T[]) => l[Math.floor(Math.random() * l.length)];
const SPIN = 1100;

function Pick({ game, many }: { game: Game; many: '1' | '2' }) {
  const [off, setOff] = useState<string[]>([]), [got, setGot] = useState<[string, string]>(['king', 'nina']), [stage, setStage] = useState(STAGES[game][0]), [going, setGoing] = useState(false), [asked, setAsked] = useState(false), stop = useRef(() => {});
  useEffect(() => { setOff(out(game)); return () => stop.current(); }, [game]);
  const pool = CAST[game].map(f => f.id).filter(id => !off.includes(id));
  const leave = (id: string) => { const next = off.includes(id) ? off.filter(x => x !== id) : [...off, id]; keep(next); };
  const keep = (next: string[]) => { setOff(next); try { localStorage.setItem(OUT + game, JSON.stringify(next)); } catch { /* it just isn't remembered */ } };
  const spin = () => {
    stop.current(); const last = got[0], a = any(pool.length > 1 ? pool.filter(x => x !== last) : pool), b = any(pool), to = any(STAGES[game]); setAsked(true);
    if (calm()) { setGot([a, b]); setStage(to); return; }
    setGoing(true); const from = performance.now(); let timer = 0;
    for (const id of [a, b]) new Image().src = pic('body', id, game); // so it lands on a picture that is there
    const tick = () => { const t = performance.now() - from; if (t >= SPIN) { setGot([a, b]); setStage(to); setGoing(false); return; } setGot([any(pool), any(pool)]); timer = window.setTimeout(tick, 45 + (t / SPIN) ** 3 * 190); };
    tick(); stop.current = () => { clearTimeout(timer); setGoing(false); };
  };
  const shown = many === '2' ? got : [got[0]];
  return (
    <>
      <div className={'rp tk-box is-' + many + (going ? ' is-going' : '')} aria-live="polite" aria-busy={going}>
        {stage.pic && <img className="rp-bg" src={pic('stage', stage.pic)} alt="" />}
        <div className="rp-row">{shown.map((id, i) => { const f = who(game, id)!; return (
          <figure key={i} style={{ '--ac': f.ac } as CSSProperties}>
            <div className="rp-art">{going ? <img className="rp-face" src={pic('face', id, game)} alt="" /> : <img key={id} className="rp-body" style={{ '--lean': `${lean(id, game)}%` } as CSSProperties} src={pic('body', id, game)} alt="" />}</div>
            <figcaption>{many === '2' && <small>Player {i + 1}</small>}<b>{f.name}</b>{!going && <a className="tk-key" href={pageOf(id, game)}>Open the page</a>}</figcaption>
          </figure>); })}</div>
        <div className="rp-foot"><button type="button" className="tk-key is-red" disabled={!pool.length || going} onClick={spin}>{asked ? 'Again' : 'Pick for me'}</button>{!going && asked && <p>On <b>{stage.name}</b></p>}</div>
      </div>
      <div className="rp-h"><div><h2 className="tk-h2">Who’s in</h2><p>{pool.length} of {CAST[game].length}. Tap a face to leave them out.</p></div>
        <button type="button" className="tk-key" disabled={!off.length} onClick={() => keep([])}>All back in</button></div>
      <Cast game={game} on={id => !off.includes(id)} tap={leave} />
      {!pool.length && <p className="tp-none">You left everybody out. Tap someone back in.</p>}
    </>
  );
}
export function RandomPick() {
  const game = useGame(), [many, setMany] = useState<'1' | '2'>('1');
  return <Page id="random" both bar={<Seg<'1' | '2'> label="How many" all={[['1', 'One fighter'], ['2', 'Two players']]} on={many} set={setMany} />} line="Can’t decide? Let it pick your fighter, or one for you and one for a friend."><Pick key={game} game={game} many={many} /></Page>;
}
