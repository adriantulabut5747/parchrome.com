// Text with colours, styles and links, written as plain text: select words, then pick what they look like (styled.ts
// keeps the styles on them). The Book, Tellraw and MOTD tools. Styles: richtext.css, on the shared bench.
import { useEffect, useEffectEvent, useRef, useState, type ClipboardEvent, type MouseEvent, type ReactNode } from 'react';
import { Group } from './Bench';
import * as F from './font';
import { cut, partAt, penAt, plain, restyle, retype } from './styled';
import * as T from './text';
import './richtext.css';

/** What a click can do: its action, its name, what its box asks for, an example. */
export type Click = [action: string, name: string, asks: string, eg: string];
const nice = (n: string) => n.replace('_', ' ').replace(/^./, x => x.toUpperCase());

/** `base` = the colour text has when none is picked. `inserts` = keys that write something at the cursor: [name, text].
 *  `under` = below the colours. Give it a `key` that changes when it starts on another text. */
export function RichText({ parts, set, base, label, rows, placeholder, note, warn, hint, inserts = [], clicks, linkColor = 'blue', paste, under }: {
  parts: T.Comp[]; set: (p: T.Comp[]) => void; base?: string; label: string; rows: number; placeholder?: string; note?: ReactNode; warn?: ReactNode; hint?: ReactNode;
  inserts?: [string, string][]; clicks?: Click[]; linkColor?: string; paste?: (text: string) => T.Comp[] | null; under?: (sel: [number, number]) => ReactNode;
}) {
  const [sel, setSel] = useState<[number, number]>([0, 0]); // the selection in the box
  const [pen, setPen] = useState<T.Comp | null>(null); // a style picked with nothing selected: the next letters take it
  const [from, to] = sel, some = to > from, text = plain(parts);
  // the document's own event: React's onSelect stays silent while the handles are dragged on a phone
  const box = useRef<HTMLTextAreaElement>(null);
  const moved = useEffectEvent(() => { const t = box.current; if (t && document.activeElement === t && (t.selectionStart !== from || t.selectionEnd !== to)) { setSel([t.selectionStart, t.selectionEnd]); setPen(null); } });
  useEffect(() => { const on = () => moved(); document.addEventListener('selectionchange', on); return () => document.removeEventListener('selectionchange', on); }, []);
  const now = pen ?? (some ? cut(parts, from, to)[1][0] ?? parts[0] : penAt(parts, from));
  const style = (change: Partial<T.Comp>) => (some ? set(restyle(parts, from, to, change)) : setPen({ ...now, ...change }));

  // the link boxes work on the words selected, or on the link the cursor is in
  const here = partAt(parts, from), target: [number, number] | null = some ? sel : here.part.click ? [here.from, here.to] : null;
  const first = target && cut(parts, ...target)[1][0], click = first?.click ?? null, kind = clicks?.find(c => c[0] === click?.action);
  const link = (change: Partial<T.Comp>) => { if (target) { setSel(target); set(restyle(parts, ...target, change)); } };
  const act = (a: string) => link(!a ? { click: null, hover: '', color: '', underlined: false }
    : { click: { action: a, value: a === 'change_page' ? '1' : '' }, ...(click ? {} : { color: linkColor, underlined: true }) });

  const keep = (e: MouseEvent) => e.preventDefault(); // the box keeps its selection when a key is pressed
  const write = (added: T.Comp[]) => {
    const [before, , after] = cut(parts, from, to), at = from + plain(added).length;
    set(restyle([...before, ...added, ...after], 0, 0, {})); setSel([at, at]); setPen(null);
    requestAnimationFrame(() => box.current?.setSelectionRange(at, at)); // new text sends the cursor to the end
  };
  const pasted = (e: ClipboardEvent) => { const got = paste?.(e.clipboardData.getData('text/plain')); if (got) { e.preventDefault(); write(got); } };
  return <>
    <Group title="Text" note={note} acts={inserts.length > 0 && inserts.map(([name, t]) => <button key={name} type="button" title={'Adds ' + t} onMouseDown={keep} onClick={() => write([{ ...now, text: t, click: null, hover: '' }])}>+ {name}</button>)}>
      <div className="rt-write">
        <div className="rt-styles" role="group" aria-label="Style">
          {T.STY.map(([k, letter]) => <button key={k} type="button" className={'rt-' + k} aria-pressed={now[k]} aria-label={k === 'obfuscated' ? 'Scrambled' : nice(k)} title={k === 'obfuscated' ? 'Scrambled' : nice(k)} onMouseDown={keep} onClick={() => style({ [k]: !now[k] })}>{k === 'obfuscated' ? 'Abc' : letter}</button>)}
        </div>
        <textarea ref={box} rows={rows} style={{ '--rows': rows } as React.CSSProperties} aria-label={label} placeholder={placeholder} spellCheck={false} value={text} onPaste={pasted}
          onChange={e => { const t = e.currentTarget; set(retype(parts, t.value, pen)); setSel([t.selectionStart, t.selectionEnd]); setPen(null); }} />
      </div>
      {warn && <p className="mb-warn" role="status">{warn}</p>}
      <div className="mb-sws rt-colors" role="group" aria-label="Text colour">
        {T.NAMES.map(n => { const v = n === base ? '' : n, on = now.color === v; return <button key={n} type="button" className="mb-sw" style={{ '--c': '#' + F.NAMED[n] } as React.CSSProperties} title={nice(n)} aria-label={nice(n)} aria-pressed={on} onMouseDown={keep} onClick={() => style({ color: on ? '' : v })} />; })}
      </div>
      <p className="mb-hint">{hint ?? 'Select words, then pick a style or a colour.'}</p>
      {under?.(sel)}
    </Group>
    {clicks && <Group title="Link">
      {!target ? <p className="mb-hint rt-nolink">Select words in the text to make them a link.</p> : <div className="mb-pair rt-pair">
        <label className="mb-field"><span>When clicked</span><select value={click?.action ?? ''} onChange={e => act(e.target.value)}><option value="">Nothing</option>{clicks.map(([a, name]) => <option key={a} value={a}>{name}</option>)}</select></label>
        {click && <label className="mb-field"><span>{kind?.[2]}</span><input type="text" inputMode={click.action === 'change_page' ? 'numeric' : undefined} spellCheck={false} autoComplete="off" placeholder={kind?.[3]} value={click.value} onChange={e => link({ click: { ...click, value: e.target.value } })} /></label>}
      </div>}
      {click && <label className="mb-field rt-hover"><span>Text when the mouse is over it</span><input type="text" spellCheck={false} autoComplete="off" value={first!.hover} onChange={e => link({ hover: e.target.value })} /></label>}
    </Group>}
  </>;
}
