// Type a move the way anybody writes it and read it on your own controller. Under it, the whole alphabet.
import { useState } from 'react';
import { read, say, tokens, type Dir } from './moves';
import type { Pad } from './kept';
import { Page, useParam } from './Page';
import { Cmd, Copy, Stick } from './parts';

const TRY = ['df+2,1', 'f,F+3', 'ws2', 'f,n,d,df+2', 'H.2+3', 'qcf+1', 'd/b+4'];
const ROWS: [name: string, as: Pad | undefined, pad: string][] = [['PlayStation', 'ps', 'PlayStation'], ['Xbox', 'xbox', 'Xbox'], ['Arcade', undefined, 'Arcade']];
const LIMBS: [string, string][] = [['1', 'Left punch'], ['2', 'Right punch'], ['3', 'Left kick'], ['4', 'Right kick'], ['1+2', 'Both punches']];
const DIRS: [Dir, string][] = [['f', 'Forward, toward them'], ['b', 'Back, away from them'], ['u', 'Up'], ['d', 'Down'], ['df', 'Down and forward'], ['db', 'Down and back'], ['uf', 'Up and forward'], ['ub', 'Up and back'], ['n', 'Let go of the stick']];
const MORE: [code: string, text: string][] = [
  ['1,2', 'A comma: one after the other.'], ['1+2', 'A plus: at the same time.'], ['F+3', 'A capital letter: hold that direction.'], ['f,F+3', 'Tap forward, then hold it: a dash.'], ['ws2', 'While standing up from a crouch.'], ['FC.3', 'From a full crouch.'],
  ['qcf+1', 'Quarter circle: down, down-forward, forward.'], ['SS.2', 'Out of a sidestep.'], ['BT.4', 'With your back to them.'], ['H.2+3', 'In Heat. Tekken 8 only.'], ['1*', 'Hold the button down.'], ['wr3', 'While running.'],
];

export function Notation() {
  const [text, setText] = useParam('move', 'df+2,1', v => v.length < 60), [shown, setShown] = useState(false), cmd = read(text), ok = tokens(cmd).some(t => t.t !== 'word' && t.t !== 'then');
  return (
    <Page id="notation" line="Type a move the way you found it. See which buttons that is on your controller.">
      <div className="nt tk-box">
        <label htmlFor="nt-in">Your move</label>
        <input id="nt-in" type="text" value={text} maxLength={60} autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="df+2,1 or ↘△□" onFocus={() => setShown(true)} onChange={e => setText(e.target.value)} />
        <div className="nt-try" role="group" aria-label="Examples">{TRY.map(t => <button key={t} type="button" aria-pressed={t === text} onClick={() => setText(t)}>{t}</button>)}</div>
        <div className="nt-out" aria-live="polite">
          {ok ? <><div className="nt-big tk-well"><Cmd cmd={cmd} big as="game" /><small>As the game draws it</small></div>
            <ul>{ROWS.map(([name, as, pad]) => <li key={name}><b>{name}</b>{as ? <Cmd cmd={cmd} as={as} big /> : <span className="nt-w">{say(cmd, pad)}</span>}<Copy text={say(cmd, pad)} /></li>)}</ul></>
            : <p className="tp-none">{text.trim() ? 'That doesn’t read as a move. Numbers are buttons, letters are directions: df+2.' : shown ? 'Type a move, or tap one of the examples.' : 'Type a move.'}</p>}
        </div>
      </div>
      <h2 className="tk-h2">The buttons</h2>
      <ul className="nt-l">{LIMBS.map(([c, n]) => <li key={c} className="tk-box"><Cmd cmd={c} as="game" big /><p><b>{c}</b>{n}</p><Cmd cmd={c} as="ps" /><Cmd cmd={c} as="xbox" /></li>)}</ul>
      <h2 className="tk-h2">The directions</h2>
      <p className="tp-lead">Always seen from your side: forward is toward them, wherever you stand.</p>
      <ul className="nt-d">{DIRS.map(([d, n]) => <li key={d}><i className="tk-cmd is-big"><i><Stick d={d} /></i></i><p><b>{d}</b>{n}</p></li>)}</ul>
      <h2 className="tk-h2">Everything else</h2>
      <ul className="nt-m">{MORE.map(([c, t]) => <li key={c}><b>{c}</b><Cmd cmd={c} /><p>{t}</p></li>)}</ul>
      <p className="tk-note">Buttons are the standard ones. If you changed them in the game, use the numbers.</p>
    </Page>
  );
}
