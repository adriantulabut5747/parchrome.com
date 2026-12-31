// Board Games: keep it open beside a tavern table. It shows your best move; you tap what the other side did. The rules and the
// search are in games.ts and run in a worker, so the page never freezes.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Key, Section, Seg, Tips } from '~/sections/aaa';
import { AcPage } from '../core';
import './black-flag.css';
import { GAMES, ways, type GameId, type Move, type State } from './games';

type XY = [number, number];
const M: XY[] = Array.from({ length: 24 }, (_, p) => { const r = p >> 3, i = p % 8, e = 1 + r, s = 7 - r, c = 4; return ([[e, e], [c, e], [s, e], [s, c], [s, s], [c, s], [e, s], [e, c]] as XY[])[i].map(v => (v - 0.4) * 10) as XY; });
const BOARD: Record<GameId, { w: number; h: number; at: (p: number) => XY; r: number; lines: string }> = {
  morris: { w: 72, h: 72, r: 3.6, at: p => M[p], lines: [0, 1, 2].map(r => `M${M[r * 8]}H${M[r * 8 + 2][0]}V${M[r * 8 + 4][1]}H${M[r * 8][0]}Z`).join('') + [1, 3, 5, 7].map(i => `M${M[i]}L${M[i + 16]}`).join('') },
  fanorona: { w: 96, h: 56, r: 3.9, at: p => [8 + (p % 9) * 10, 8 + ((p / 9) | 0) * 10], lines: Array.from({ length: 45 }, (_, p) => ways(p).filter(d => d[0] > 0 || (d[0] === 0 && d[1] > 0)).map(d => `M${8 + (p % 9) * 10} ${8 + ((p / 9) | 0) * 10}l${d[1] * 10} ${d[0] * 10}`).join('')).join('') },
  checkers: { w: 84, h: 84, r: 3.9, at: p => [7 + (p & 7) * 10, 7 + (p >> 3) * 10], lines: '' },
};
const HOW: Record<GameId, { name: string; where: string; rules: [string, string][] }> = {
  morris: { name: 'Nine Men’s Morris', where: 'Easiest table: Salt Key Bank, 467, 605', rules: [['Three in a row', 'Put three of your pieces on one line and you take one of theirs.'], ['First place, then move', 'Each side places nine pieces. After that a piece moves one step along a line.'], ['Safe pieces', 'A piece that is part of a row can only be taken when nothing else is left.'], ['The last three', 'With three pieces left you may jump to any free point. With two you have lost.']] },
  fanorona: { name: 'Fanorona', where: 'Easiest table: Crooked Island, 777, 520', rules: [['Walk up or walk away', 'Step up to a line of their pieces, or step away from one, and the whole line is gone.'], ['You must take', 'If any move takes something, you have to make one that does.'], ['Go on', 'The same piece may take again, in another direction, on points it has not used in this turn.'], ['The end', 'Whoever has no pieces left has lost.']] },
  checkers: { name: 'Checkers', where: 'Easiest table: Andreas Island, 543, 697', rules: [['You must jump', 'If you can jump over a piece you have to, and you go on while you can.'], ['Only forward', 'Normal pieces move and jump forward only.'], ['Kings', 'A piece that reaches the far side becomes a king and moves both ways. Its turn ends there.'], ['The end', 'Whoever can’t move has lost.']] },
};
const same = (a: number[], b: number[]) => a.every((x, i) => x === b[i]);

export function Boards() {
  const [id, setId] = useState<GameId>('morris'), [s, setS] = useState<State>(() => GAMES.morris.start()), [past, setPast] = useState<State[]>([]), [taps, setTaps] = useState<number[]>([]), [hint, setHint] = useState<{ move: Move; win?: number } | null>(null), [edit, setEdit] = useState<number | null>(null), [flip, setFlip] = useState(false), [busy, setBusy] = useState(false);
  const worker = useRef<Worker | null>(null), ask = useRef(0), B = BOARD[id], list = useMemo(() => GAMES[id].moves(s), [id, s]), mine = s.turn === 1, over = edit == null && !list.length, fresh = !past.length;
  useEffect(() => { const w = new Worker(new URL('./games.worker.ts', import.meta.url), { type: 'module' }); w.onmessage = e => { if (e.data.n === ask.current) { setHint(e.data.got); setBusy(false); } }; worker.current = w; return () => w.terminate(); }, []);
  useEffect(() => { ask.current++; setHint(null); setTaps([]); const go = mine && edit == null && list.length > 0; setBusy(go); if (go) worker.current?.postMessage({ n: ask.current, id, s }); }, [s, id, edit]); // eslint-disable-line react-hooks/exhaustive-deps
  const begin = (g: GameId, theirs = false, f = flip) => { const x = GAMES[g].start(f); setId(g); setPast([]); setEdit(null); setS({ ...x, turn: theirs ? 2 : 1 }); };
  const play = (m: Move) => { setPast([...past, s]); setS(m.next); };
  const fit = list.filter(m => same(taps, m.taps)), can = new Set(fit.map(m => m.taps[taps.length])), whole = fit.find(m => m.taps.length === taps.length && taps.length > 0);
  const tap = (p: number) => {
    if (edit != null) { if (id === 'checkers' && ((p >> 3) + p) % 2 === 0) return; setS({ ...s, b: s.b.map((x, i) => (i === p ? (x === edit ? 0 : edit) : x)) }); return; }
    let t = can.has(p) ? [...taps, p] : list.some(m => m.taps[0] === p) ? [p] : []; const now = list.filter(m => same(t, m.taps));
    if (t.length && now.length === 1 && now[0].taps.length === t.length) play(now[0]); else setTaps(t);
  };
  // the piece tapped so far, drawn where it stands now; the taps that only name a taken piece are not steps
  const path = (m: Move | null | undefined) => (m ? m.taps.filter(p => !m.take.includes(p)) : []), show = mine && hint && !taps.length ? hint.move : null, way = path(show), left = [1, 2].map(t => s.b.filter(x => x && (x % 2 ? 1 : 2) === t).length + s.hand[t - 1]);
  const say = edit != null ? 'Pick a piece, then tap the points where it stands. Tap again to take it off.' : over ? (mine ? 'You have no move left. They win this one.' : 'They have no move left. You win.') : taps.length ? (whole ? 'Tap on, or stop here.' : 'Now tap where it goes, and what it takes if you are asked.') : mine ? (busy ? 'Looking for your best move.' : hint?.win ? `You can win in ${hint.win} ${hint.win === 1 ? 'move' : 'moves'}. Follow the marks.` : 'Your best move is marked on the board.') : 'Now tap the move they made.';
  return (
    <AcPage game="black-flag" checked="2026-12-28" title="Board games" art="board-games" at="50% 12%" noButtons noSpoilers intro="Play a tavern game with this page beside you. It shows your best move every turn."
      sources={[['Steam guide, how the three games work', 'https://steamcommunity.com/sharedfiles/filedetails/?id=3765218449'], ['PowerPyx, the achievement Grandmaster', 'https://www.powerpyx.com/assassins-creed-4-black-flag-resynced-trophy-guide-roadmap/']]}>
      <Section id="board" title="Your board" sub="You sit at the bottom with the light pieces.">
        <ol className="ac-bf-use"><li>Sit down at a table in the game and pick the same game here.</li><li>Play the move that is marked, then press “I played it”.</li><li>Tap the move they made. Your next one shows up.</li></ol>
        <div className="aa-tools"><Seg label="Game" items={(Object.keys(HOW) as GameId[]).map(g => [g, HOW[g].name] as const)} value={id} pick={g => begin(g)} /></div>
        <div className="ac-game" data-wide={id === 'fanorona' || undefined}>
          <div className="ac-board"><svg viewBox={`0 0 ${B.w} ${B.h}`} role="group" aria-label={HOW[id].name + ', the board'}>
            {id === 'checkers' ? s.b.map((_, p) => <rect key={p} x={2 + (p & 7) * 10} y={2 + (p >> 3) * 10} width="10" height="10" className={((p >> 3) + p) % 2 ? 'dark' : 'light'} />) : <path d={B.lines} className="line" />}
            {s.b.map((x, p) => { const [cx, cy] = B.at(p), dark = id !== 'checkers' || ((p >> 3) + p) % 2; return dark ? (
              <g key={p} transform={`translate(${cx} ${cy})`} role="button" tabIndex={0} aria-label={`Point ${p + 1}: ${x ? (x % 2 ? 'yours' : 'theirs') + (x > 2 ? ', a king' : '') : 'empty'}`} data-can={(edit == null && taps.length > 0 && can.has(p)) || undefined} data-on={taps.at(-1) === p || undefined} data-take={show?.take.includes(p) || undefined} onClick={() => tap(p)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(p); } }}>
                <circle r="5" className="hit" />{!x && id !== 'checkers' && <circle r="0.9" className="dot" />}
                {x > 0 && <><circle r={B.r} cy="0.5" className="under" /><circle r={B.r} className={x % 2 ? 'me' : 'them'} /><circle r={B.r - 1.1} className="rim" />{x > 2 && <path d="M-1.900 1.500V-1.400L-.700-.200 0-1.800l.700 1.600 1.200-1.200V1.500z" className="king" />}</>}
                <circle r={B.r + 0.7} className="ring" />{show?.take.includes(p) && <path d="M-1.500-1.500l3 3m0-3l-3 3" className="x" />}
              </g>) : null; })}
            {way.length > 0 && <g className="hint" aria-hidden="true">{way.length > 1 && <polyline points={way.map(p => B.at(p).join()).join(' ')} />}{way.map((p, i) => { const [x, y] = B.at(p); return i || way.length === 1 ? <g key={i} transform={`translate(${x} ${y})`}><circle r="2.700" /><text y="1.150">{way.length > 1 ? i : ''}</text></g> : <circle key={i} cx={x} cy={y} r={B.r + 0.7} className="from" />; })}</g>}
          </svg></div>
          <div className="ac-game-side">
            <div className="ac-bf-turn" aria-live="polite">{edit == null && !over && <h3><i className={mine ? 'me' : 'them'} />{mine ? 'Your turn' : 'Their turn'}</h3>}<p className="ac-say">{say}</p></div>
            {edit == null ? <>
              <div className="ac-keys"><Key red icon="check" disabled={!show} onClick={() => show && play(show)}>I played it</Key>{whole && <Key onClick={() => play(whole)}>Stop here</Key>}<Key disabled={fresh} onClick={() => { const back = past.findLastIndex(x => x.turn === 1), k = back < 0 ? 0 : back; setS(past[k]); setPast(past.slice(0, k)); }}>Undo</Key></div>
              <dl className="ac-score"><div><dt><i className="me" />You</dt><dd>{left[0]}</dd></div><div><dt><i className="them" />They</dt><dd>{left[1]}</dd></div></dl>
              <div className="ac-keys">{fresh && <Key small onClick={() => setS({ ...s, turn: mine ? 2 : 1 })}>{mine ? 'They go first' : 'I go first'}</Key>}{!fresh && <Key small onClick={() => begin(id)}>New game</Key>}{id === 'fanorona' && fresh && <Key small onClick={() => { setFlip(!flip); begin(id, !mine, !flip); }}>Turn the middle row around</Key>}<Key small onClick={() => setEdit(1)}>Set up my board</Key></div>
            </> : <>
              <div className="ac-keys" role="group" aria-label="Piece">{([[1, 'Yours'], [2, 'Theirs'], ...(id === 'checkers' ? [[3, 'Your king'], [4, 'Their king']] as const : [])] as const).map(([v, w]) => <Key key={v} small pressed={edit === v} onClick={() => setEdit(v)}>{w}</Key>)}<Key small onClick={() => setS({ ...s, b: s.b.map(() => 0) })}>Clear</Key></div>
              {id === 'morris' && <div className="ac-hands">{([0, 1] as const).map(k => <label key={k}>{k ? 'They still place' : 'You still place'}<select value={s.hand[k]} onChange={e => { const h: [number, number] = [...s.hand]; h[k] = +e.target.value; setS({ ...s, hand: h }); }}>{Array.from({ length: 10 }, (_, v) => <option key={v}>{v}</option>)}</select></label>)}</div>}
              <div className="ac-keys"><Key red onClick={() => { setPast([]); setS({ ...s, turn: 1 }); setEdit(null); }}>My turn</Key><Key onClick={() => { setPast([]); setS({ ...s, turn: 2 }); setEdit(null); }}>Their turn</Key></div>
            </>}
          </div>
        </div>
      </Section>
      <Section id="rules" title={`How ${HOW[id].name} works`} sub={`${HOW[id].where}. One win at each of the three games is enough for the achievement Grandmaster, and the one-star tables count.`}><Tips tips={HOW[id].rules} /></Section>
    </AcPage>
  );
}
