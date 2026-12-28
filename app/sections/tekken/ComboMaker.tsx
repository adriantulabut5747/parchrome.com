// Write a combo by tapping it, then copy it as text or send it as a link that opens on it.
import { useEffect, useState } from 'react';
import { saveQuery } from '~/sections/codm/util';
import { withBase } from '~/shell/paths';
import { command, isWord, packCombo, PADS, spell, unpackCombo, WORDS, type Dir, type Step, type Word } from './moves';
import { Page, Seg, useGame } from './Page';
import { Cmd, Copy, Limbs, pic, Stick } from './parts';

const MOST = 24;
const NAMES: [Dir, string][] = [['ub', 'Up and back'], ['u', 'Up'], ['uf', 'Up and forward'], ['b', 'Back'], ['n', 'Let go of the stick'], ['f', 'Forward'], ['db', 'Down and back'], ['d', 'Down'], ['df', 'Down and forward']];
const SAYS: Record<Word, string> = { CH: 'Counter hit', ws: 'While standing', FC: 'Crouching', dash: 'Dash', 'T!': 'Tornado', 'W!': 'Wall' };
const START = unpackCombo('df2_b3_f_12_T!_dash_b2_1');

export function ComboMaker() {
  const game = useGame(), [combo, set] = useState<Step[]>(START), [past, setPast] = useState<Step[][]>([]), [dir, setDir] = useState<Dir | ''>(''), [as, setAs] = useState('Numbers');
  useEffect(() => { const c = unpackCombo(new URLSearchParams(location.search).get('c') ?? ''); if (c.length) set(c.slice(0, MOST)); }, []);
  const change = (next: Step[]) => { setPast(p => [...p, combo].slice(-50)); set(next); setDir(''); saveQuery({ c: packCombo(next) }); };
  const add = (s: Step) => change([...combo, s]), full = combo.length >= MOST;
  // a direction waits for its button; tapped twice (or neutral) it goes in alone
  const stick = (d: Dir) => (d === 'n' || d === dir ? add([d, []]) : setDir(d));
  const word = (w: Word) => (w === 'T!' && game === '7' ? 'Screw' : SAYS[w]), text = spell(combo, as).replace('T!', game === '7' ? 'S!' : 'T!');
  const undo = () => { const last = past.at(-1); if (last) { setPast(p => p.slice(0, -1)); set(last); setDir(''); saveQuery({ c: packCombo(last) }); } };
  return (
    <Page id="combo-maker" both pad line="Tap the stick, then a button. Copy the combo the way your friends read it, or send it as a link.">
      <div className="cm tk-box">
        <div className="cm-out tk-well">
          {combo.length ? <ol>{combo.map((s, i) => <li key={i}><button type="button" aria-label={`Take out ${isWord(s[0]) ? word(s[0]) : command([s])}`} title="Tap to take it out" onClick={() => change(combo.filter((_, k) => k !== i))}>{s[0] === 'T!' && game === '8' ? <img src={pic('icon', 'tornado')} alt="" width="34" height="34" /> : isWord(s[0]) ? <span className="tk-word">{word(s[0])}</span> : <Cmd cmd={command([s])} big />}</button></li>)}</ol> : <span>Pick a direction, then a button.</span>}
          <p>{text}</p>
        </div>
        <div className="cm-in">
          <div className="cm-dirs" role="group" aria-label="Direction">{NAMES.map(([d, n]) => <button key={d} type="button" aria-label={n} title={n} aria-pressed={d === dir} disabled={full} onClick={() => stick(d)}><Stick d={d} /></button>)}</div>
          <div className="cm-limbs" role="group" aria-label="Buttons">{[[1], [2], [1, 2], [3], [4], [3, 4], [1, 3], [2, 4], [2, 3]].map(l => <button key={l.join()} type="button" disabled={full} aria-label={l.join(' and ')} onClick={() => add([dir, l])}><Limbs on={l} />{l.join('+')}</button>)}</div>
          <div className="cm-words" role="group" aria-label="Words">{WORDS.map(w => <button key={w} type="button" disabled={full} onClick={() => add([w, []])}>{word(w)}</button>)}</div>
        </div>
        <p className="cm-hint" aria-live="polite">{full ? 'That is as long as it gets. Take something out first.' : dir ? 'Now a button. Tap the same arrow again to put it in alone.' : `${combo.length} of ${MOST}. Tap a step up there to take it out.`}</p>
        <div className="cm-foot">
          <Seg label="Copy it as" all={Object.keys(PADS).map(p => [p, p])} on={as} set={setAs} />
          <div>
            <button type="button" className="tk-key" disabled={!past.length} onClick={undo}>Undo</button>
            <button type="button" className="tk-key" disabled={!combo.length} onClick={() => change([])}>Clear</button>
            <Copy text={() => withLink(packCombo(combo), game)} off={!combo.length}>Copy link</Copy>
            <Copy text={text} red>Copy</Copy>
          </div>
        </div>
      </div>
      <p className="tk-note">Looking for one that works? <a href={withBase('/tekken/combos')}>The combo library</a> has them for every fighter.</p>
    </Page>
  );
}
const withLink = (c: string, game: string) => location.origin + withBase('/tekken/combo-maker') + '?' + new URLSearchParams({ c, ...(game === '7' && { game }) });
