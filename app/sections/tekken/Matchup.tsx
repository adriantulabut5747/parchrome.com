// Two fighters side by side: who wins more in ranked, who punishes what, what to block.
import { type CSSProperties } from 'react';
import { CAST, lean, pageOf, who, type Game } from './data';
import { blockOf, punish7, punish8, unsafe, type Answer, type Guide } from './facts';
import { inGame, known } from './FrameData';
import { day, FEW, num, useLive, versus } from './live';
import type { Move } from './moves';
import { Cast, Page, Picker, useGame, useParam } from './Page';
import { Cmd, pic, show } from './parts';
import { useGuide, useMoves } from './useMoves';

export const answersOf = (game: Game, guide: Guide | null, moves: Move[]) => (gap: number, low: boolean): Answer[] => (game === '7' ? punish7(moves, gap, low) : guide ? punish8(guide, moves, gap, low) : []);
const GAPS = [10, 11, 12, 13, 14, 15];
const Cell = ({ a, better }: { a?: Answer; better: boolean }) => <td className={better ? 'is-up' : undefined}>{a ? <><Cmd cmd={a.m[0]} /><small>{a.lifts ? (a.dmg && a.m[1] ? `${a.dmg}, launches` : 'Launches') : a.dmg}</small></> : <small>Nothing</small>}</td>;

export function Matchup() {
  const game = useGame(), live = useLive(), [p1, setMe] = useParam('me', 'jin', known), [p2, setVs] = useParam('vs', 'kazuya', known);
  const me = inGame(game, p1), vs = inGame(game, p2, 'kazuya'), a = who(game, me)!, b = who(game, vs)!, table = useMoves(game), eight = game === '8';
  const g1 = useGuide(eight ? me : null), g2 = useGuide(eight ? vs : null), at = (id: string) => live.ids.indexOf(id);
  const [games, rate] = eight && at(me) >= 0 && at(vs) >= 0 ? versus(live, 'all', at(me), at(vs)) : [0, null];
  const ready = table && table !== 'fail' && (!eight || (g1 && g2 && g1 !== 'fail' && g2 !== 'fail')), A = ready ? answersOf(game, g1 as Guide, table[me]) : null, B = ready ? answersOf(game, g2 as Guide, table[vs]) : null;
  const strong = (x?: Answer) => (x ? (x.lifts ? 1000 : 0) + x.dmg : -1);
  const rows = (low: boolean) => GAPS.map(gap => { const [x] = A!(gap, low), [y] = B!(gap, low); return <tr key={gap}><Cell a={x} better={strong(x) > strong(y)} /><th scope="row">-{gap}</th><Cell a={y} better={strong(y) > strong(x)} /></tr>; });
  const list = (moves: Move[]) => <ul>{unsafe(moves, 5).map(m => <li key={m[0]}><strong>{blockOf(m)}</strong><Cmd cmd={m[0]} /></li>)}</ul>;
  return (
    <Page id="matchup" both pad line="Put two fighters against each other and see what decides the fight.">
      <section className="mu-stage tk-box" id="stage" style={{ '--a': a.ac, '--b': b.ac } as CSSProperties} aria-label={`${a.name} against ${b.name}`}>
        <div className="mu-art" aria-hidden="true"><img key={'a' + game + me} style={{ '--lean': `${lean(me, game)}%` } as CSSProperties} src={pic('body', me, game)} alt="" /><img key={'b' + game + vs} style={{ '--lean': `${-lean(vs, game)}%` } as CSSProperties} src={pic('body', vs, game)} alt="" /></div>
        <div className="mu-pick"><Picker game={game} id={me} set={setMe} label="You" /><button type="button" className="tk-key" aria-label="Swap sides" title="Swap sides" onClick={() => { setMe(vs); setVs(me); }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8h13l-4-4M17 16H4l4 4" /></svg></button><Picker game={game} id={vs} set={setVs} label="Them" /></div>
        {eight && (rate === null ? <p className="mu-n">{me === vs ? 'A mirror match. It’s all you.' : 'Nobody played this one this week.'}</p> : (
          <div className="mu-rate" role="img" aria-label={`${a.name}’s win rate is ${rate.toFixed(1)}% over ${games} games`}>
            <b>{rate.toFixed(1)}%</b><i style={{ '--v': rate / 100 } as CSSProperties} /><b>{(100 - rate).toFixed(1)}%</b>
            <p>{games < FEW ? `Only ${num(games)} games this week, so don’t read much into it` : `Win rate over ${num(games)} ranked games up to ${day(live.updated)}`}</p>
          </div>
        ))}
        {!eight && <p className="mu-n">Nobody records Tekken 7 games any more, so there is no win rate here.</p>}
      </section>

      <h2 className="tk-h2">Who punishes harder</h2>
      <p className="tp-lead">The best answer each of them has when the other’s move leaves them this open.</p>
      {table === 'fail' || g1 === 'fail' || g2 === 'fail' ? <p className="tp-none">The moves did not load. Check your connection and reload the page.</p> : !A ? <p className="tp-none tp-wait">Getting the moves.</p> : <>
        <div className="mu-two">
          {[false, true].map(low => <table key={String(low)} className="mu-t tk-box"><caption>{low ? 'After a low' : 'After a high or a mid'}</caption><thead><tr><th scope="col">{a.name}</th><th scope="col">On block</th><th scope="col">{b.name}</th></tr></thead><tbody>{rows(low)}</tbody></table>)}
        </div>
        <h2 className="tk-h2">Block these</h2>
        <div className="mu-two">
          <article className="mu-b tk-box"><h3>From {b.name}</h3>{list(table![vs])}<a href={pageOf(vs, game)}>How to beat {b.name}</a></article>
          <article className="mu-b tk-box"><h3>From you</h3>{list(table![me])}<a href={pageOf(me, game)}>{a.name}’s page</a></article>
        </div>
      </>}

      <h2 className="tk-h2">{a.name} against everyone</h2>
      <p className="tp-lead">{eight ? 'Win rate this week. Green is good for you. Tap one to compare.' : 'Tap one to compare.'}</p>
      <Cast game={game} list={CAST[game]} on={id => id === vs} tap={id => { setVs(id); show(document.getElementById('stage'), 'center'); }}
        note={id => { if (!eight) return null; const [n, r] = versus(live, 'all', at(me), at(id)); return <em className={r === null || n < FEW ? undefined : r >= 50 ? 'is-plus' : 'is-bad'}>{r === null ? 'Mirror' : r.toFixed(1) + '%'}</em>; }} />
      {eight && <p className="tk-note">Grey numbers come from fewer than {FEW} games. Games from <a href="https://wank.wavu.wiki/" target="_blank" rel="noreferrer">Wavu Wank</a>, moves and punishes from wavu.wiki through TekkenDocs.</p>}
    </Page>
  );
}
