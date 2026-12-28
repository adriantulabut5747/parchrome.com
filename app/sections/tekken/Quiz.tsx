// They attack, you block. Can you hit back? Ten rounds with real moves.
import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { pageOf, who, type Game } from './data';
import { Page, Seg, useGame } from './Page';
import { bare, Cmd, first, pic } from './parts';
import { ANSWERS, rounds, type Round } from './quizRound';
import { useMoves } from './useMoves';
import type { Move } from './moves';

const MANY = 10, TIME = 8, BEST = 'pc-tekken-quiz-';
const WHY = [(b: string) => `It’s ${b}. Nothing in the game is faster than 10 frames, so they get away with it.`, (b: string) => `It’s ${b}. A quick punch string reaches, a launcher doesn’t.`, (b: string) => `It’s ${b}. That is enough time to launch them.`];

function Play({ game, table, again }: { game: Game; table: Record<string, Move[]>; again: () => void }) {
  const [list] = useState<Round[]>(() => rounds(table, MANY)), [said, setSaid] = useState<number[]>([]), [open, setOpen] = useState(false), [timed, setTimed] = useState<'off' | 'on'>('off'), [best, setBest] = useState(0);
  const at = open ? said.length - 1 : said.length, r = list[at], done = !open && said.length === list.length, score = said.filter((a, i) => a === list[i].right).length;
  const answer = useCallback((a: number) => { setSaid(s => (s.length < list.length ? [...s, a] : s)); setOpen(true); }, [list]);
  useEffect(() => { try { setBest(Number(localStorage.getItem(BEST + game)) || 0); } catch { /* no best score then */ } }, [game]);
  useEffect(() => { if (done && score > best) { setBest(score); try { localStorage.setItem(BEST + game, String(score)); } catch { /* it just isn't remembered */ } } }, [done, score, best, game]);
  useEffect(() => { if (open || done || timed === 'off') return; const t = setTimeout(() => answer(-1), TIME * 1000); return () => clearTimeout(t); }, [open, done, timed, at, answer]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA)$/.test((e.target as HTMLElement).tagName) || document.querySelector('dialog[open]')) return; const n = '123'.indexOf(e.key); if (n >= 0 && !open && !done) { e.preventDefault(); answer(n); } };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [open, done, answer]);
  if (done) return (
    <section className="qz-end tk-box" aria-live="polite">
      <p className="qz-score"><b>{score}</b> of {list.length}</p>
      <h2>{score === list.length ? 'Perfect. Nobody gets away with anything.' : score >= 8 ? 'You’d make them pay.' : score >= 5 ? 'Good start. You know the big ones.' : 'They got away with a lot. Look at the list and go again.'}</h2>
      <p>{best > score ? `Your best is ${best}.` : 'That is your best so far.'}</p>
      <button type="button" className="tk-key is-red" onClick={again} autoFocus>Play again</button>
      <ol className="qz-list">{list.map((x, i) => <li key={i} className={said[i] === x.right ? 'is-ok' : undefined}><img src={pic('face', x.id, game)} alt="" width="40" height="40" loading="lazy" /><span><Cmd cmd={x.m[0]} /><small>{who(game, x.id)!.name}{x.m[1] && ', ' + x.m[1]}</small></span><b>{first(bare(x.m[5]))}</b><em>{said[i] === x.right ? 'Right' : ANSWERS[x.right]}</em></li>)}</ol>
    </section>
  );
  const f = who(game, r.id)!, ok = open && said[at] === r.right;
  return (
    <section className="qz tk-box" style={{ '--ac': f.ac } as CSSProperties}>
      <div className="qz-art" aria-hidden="true"><img key={at} src={pic('body', r.id, game)} alt="" /></div>
      <div className="qz-in">
        <ol className="qz-dots" aria-label={`Round ${at + 1} of ${list.length}`}>{list.map((x, i) => <li key={i} className={i < said.length ? (said[i] === x.right ? 'is-ok' : 'is-no') : i === at ? 'is-now' : undefined} />)}</ol>
        <p className="qz-who">{f.name} does this and you block it.</p>
        <div className="qz-cmd"><Cmd cmd={r.m[0]} big />{r.m[1] && <b>{r.m[1]}</b>}</div>
        <h2>Can you punish it?</h2>
        <div className="qz-a">{ANSWERS.map((a, i) => <button key={a} type="button" disabled={open} className={open ? (i === r.right ? 'is-right' : i === said[at] ? 'is-wrong' : undefined) : undefined} onClick={() => answer(i)}><i aria-hidden="true">{i + 1}</i>{a}</button>)}</div>
        <div className="qz-foot">
          {open ? <><p role="status"><b className={ok ? 'is-plus' : 'is-bad'}>{ok ? 'Right.' : said[at] < 0 ? 'Too slow.' : 'No.'}</b> {WHY[r.right](first(bare(r.m[5])))}</p><button type="button" className="tk-key is-red" autoFocus onClick={() => setOpen(false)}>{said.length === list.length ? 'See your score' : 'Next'}</button></>
            : timed === 'on' ? <u className="qz-time" key={at} style={{ '--t': TIME + 's' } as CSSProperties} /> : <p>Take your time, or turn the clock on.</p>}
        </div>
      </div>
      <div className="qz-opt"><Seg<'off' | 'on'> label="Clock" all={[['off', 'No clock'], ['on', `${TIME} seconds`]]} on={timed} set={setTimed} /><a href={pageOf(r.id, game)}>{f.name}’s moves</a></div>
    </section>
  );
}
export function Quiz() {
  const game = useGame(), table = useMoves(game), [turn, setTurn] = useState(0);
  return (
    <Page id="frame-quiz" both pad line="They attack, you block. Safe, a quick hit back, or a launch? Ten rounds with real moves.">
      {table === 'fail' ? <p className="tp-none">The moves did not load. Check your connection and reload the page.</p> : !table ? <p className="tp-none tp-wait">Getting the moves.</p> : <Play key={game + turn} game={game} table={table} again={() => setTurn(t => t + 1)} />}
      <ul className="tp-key"><li><b>-9 or better</b>Safe. Take your turn, but don’t swing for free.</li><li><b>-10 to -12</b>Hit back with something quick, like 1,2.</li><li><b>-15 or worse</b>Launch them. Nearly everybody can.</li></ul>
      <p className="tk-note">Moves that are -13 or -14 are left out, because only some fighters can launch those. The Punish Finder tells you if yours can.</p>
    </Page>
  );
}
