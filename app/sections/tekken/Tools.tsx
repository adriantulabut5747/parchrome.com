// The two tools that work right on the lobby: the combo maker and the rank ladder.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { command, PADS, RANKS, rankAt, spell, TOP, type Dir, type Step } from './moves';
import { calm, Cmd, Limbs, pic, Section, Stick } from './parts';

const MOST = 14; // two full lines on a phone
const NAMES: [Dir, string][] = [['ub', 'Up and back'], ['u', 'Up'], ['uf', 'Up and forward'], ['b', 'Back'], ['n', 'Neutral'], ['f', 'Forward'], ['db', 'Down and back'], ['d', 'Down'], ['df', 'Down and forward']];

export function ComboMaker() {
  const [combo, setCombo] = useState<Step[]>([['df', [2]], ['b', [3]], ['f', []], ['', [1, 2]]]);
  const [dir, setDir] = useState<Dir | ''>(''), [pad, setPad] = useState('Numbers'), [said, setSaid] = useState('');
  useEffect(() => { if (!said) return; const t = setTimeout(() => setSaid(''), 2000); return () => clearTimeout(t); }, [said]);
  const add = (s: Step) => { setCombo(c => [...c, s]); setDir(''); }, full = combo.length >= MOST, text = spell(combo, pad);
  // a direction waits for its button; tapped twice (or neutral) it goes in alone
  const stick = (d: Dir) => (d === 'n' || d === dir ? add([d, []]) : setDir(d));
  const copy = () => navigator.clipboard.writeText(text).then(() => setSaid('Copied'), () => setSaid('Select the text'));
  return (
    <Section id="combo" title="Combo maker" say="Tap out a combo, then copy it the way your friends read it.">
      <div className="cm tk-box">
        <div className="cm-out tk-well">
          {combo.length ? <Cmd cmd={command(combo)} big /> : <span>Pick a direction, then a button.</span>}
          <p>{text}</p>
        </div>
        <div className="cm-in">
          <div className="cm-dirs" role="group" aria-label="Direction">{NAMES.map(([d, n]) => <button key={d} type="button" aria-label={n} aria-pressed={d === dir} disabled={full} onClick={() => stick(d)}><Stick d={d} /></button>)}</div>
          <div className="cm-limbs" role="group" aria-label="Buttons">{[[1], [2], [1, 2], [3], [4], [3, 4]].map(l => <button key={l.join()} type="button" disabled={full} aria-label={l.join(' and ')} onClick={() => add([dir, l])}><Limbs on={l} />{l.join('+')}</button>)}</div>
        </div>
        <div className="cm-foot">
          <div className="tk-seg" role="group" aria-label="Notation">{Object.keys(PADS).map(p => <button key={p} type="button" aria-pressed={p === pad} onClick={() => setPad(p)}>{p}</button>)}</div>
          <div>
            <button type="button" className="tk-key" disabled={!combo.length} onClick={() => setCombo(c => c.slice(0, -1))}>Undo</button>
            <button type="button" className="tk-key" disabled={!combo.length} onClick={() => { setCombo([]); setDir(''); }}>Clear</button>
            <button type="button" className="tk-key is-red" disabled={!combo.length} onClick={copy}><span role="status">{said || 'Copy'}</span></button>
          </div>
        </div>
      </div>
    </Section>
  );
}

const SAVED = 'pc-tekken-points', num = (n: number) => n.toLocaleString('en-US');
export function Ranks() {
  const [points, setPoints] = useState(88000), row = useRef<HTMLOListElement>(null);
  const i = rankAt(points), [name, art] = RANKS[i], next = RANKS[i + 1];
  useEffect(() => { try { const n = Number(localStorage.getItem(SAVED) ?? NaN); if (n >= 0 && n <= TOP) setPoints(n); } catch { /* storage is off: start in the middle */ } }, []);
  useEffect(() => { const ol = row.current!, li = ol.children[i] as HTMLElement; ol.scrollTo({ left: li.offsetLeft - (ol.clientWidth - li.clientWidth) / 2, behavior: calm() ? 'auto' : 'smooth' }); }, [i]);
  const set = (n: number) => { setPoints(n); try { localStorage.setItem(SAVED, String(n)); } catch { /* it just isn't remembered */ } };
  return (
    <Section id="ranks" title="Ranks" say="Drag to your points to see your rank and how far the next one is.">
      <div className="lad tk-box">
        <div className="lad-top">
          <img src={pic('rank', art)} alt="" width="220" height="110" />
          <div>
            <label htmlFor="lad-points">Drag to your points</label>
            <h3>{name}</h3>
            <input id="lad-points" type="range" min="0" max={TOP} step="500" value={points} aria-valuetext={`${num(points)} points, ${name}`} style={{ '--p': (points / TOP) * 100 + '%' } as CSSProperties} onChange={e => set(+e.target.value)} />
            <p><b>{num(points)}</b> points. {next ? <><b>{num(next[2] - points)}</b> more for {next[0]}.</> : 'Past here it only counts higher Gods of Destruction.'}</p>
          </div>
        </div>
        <ol className="lad-row tk-well" ref={row}>
          {RANKS.map(([n, p, at], k) => <li key={p}><button type="button" className={k <= i ? 'is-got' : undefined} aria-pressed={k === i} aria-label={`${n}, ${num(at)} points`} onClick={() => set(at)}><img src={pic('rank', p)} alt="" width="104" height="52" loading="lazy" /><span>{num(at)}</span></button></li>)}
        </ol>
      </div>
    </Section>
  );
}
