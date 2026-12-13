// The text component editor shared by the Tellraw, Book and Sign tools: a list of parts, buttons to add
// a part, and the picked part's text, colour, style, click and hover. The parent keeps the list and
// which part is picked. Like the old editor, the edit panel is rebuilt (rev) only when a part is picked,
// added or removed, or a colour, style, click action or list choice changes, so typing never moves
// the cursor; its boxes are uncontrolled.
import { useLayoutEffect, useRef } from 'react';
import * as F from './font';
import { blank, CLICKS, hexOf, KEYS, NAMES, STY, type Comp, type CompType } from './text';

const TYPE_N: Record<CompType, string> = { text: 'Text', selector: 'Player name', score: 'Score', keybind: 'Key name' };
const PLUS = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>;
const X = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>;
const WHO = ['@p', '@a', '@s', '@r', '@e[type=minecraft:zombie,limit=1,sort=nearest]'];

export interface TextDoc { list: Comp[]; at: number; rev: number }
export const doc = (list: Comp[]): TextDoc => ({ list: list.length ? list : [blank('text')], at: 0, rev: 0 });

export function TextEditor({ id, value, onChange, types = ['text', 'selector', 'score', 'keybind'], clicks, hover = true, maxLen, base = 'ffffff' }: {
  id?: string; value: TextDoc; onChange: (d: TextDoc) => void; types?: CompType[]; clicks?: string[] | false; hover?: boolean; maxLen?: number; base?: string;
}) {
  const { list, at, rev } = value;
  const c = list[at];
  // the boxes start from the part as it was when the panel was built; React must not write later
  // values into them (a textarea's text would follow), so they read this copy
  const snap = useRef<{ rev: number; c: Comp | undefined }>({ rev: -1, c: undefined });
  if (snap.current.rev !== rev) snap.current = { rev, c };
  const s0 = snap.current.c!;
  const focusText = useRef(false);
  const editRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (focusText.current) { focusText.current = false; editRef.current?.querySelector<HTMLTextAreaElement>('.txe-text')?.focus(); }
  });
  /** A change to the picked part; `redraw` rebuilds the edit panel. */
  const edit = (p: Partial<Comp>, redraw: boolean) => onChange({ list: list.map((x, i) => (i === at ? { ...x, ...p } : x)), at, rev: rev + (redraw ? 1 : 0) });
  const field = (f: keyof Comp) => (e: { target: { value: string } }) => edit({ [f]: e.target.value } as Partial<Comp>, false);
  const acts = clicks || Object.keys(CLICKS);
  const ca = c?.click?.action;

  return (
    <div id={id} className="txe">
      <div className="txe-list" role="listbox" aria-label="Text parts">
        {list.map((x, i) => {
          const label = x.type === 'text' ? (x.text ? x.text.replace(/\n/g, '↵ ') : 'Empty text') : TYPE_N[x.type] + ': ' + (x.type === 'selector' ? x.selector : x.type === 'score' ? x.objective || '?' : x.key);
          return (
            <div key={i} className={'txe-item' + (i === at ? ' is-on' : '')} role="option" aria-selected={i === at}>
              <button type="button" className="txe-pick" data-at={i} onClick={() => onChange({ list, at: i, rev: rev + 1 })}>
                <i style={{ background: '#' + hexOf(x.color, base) }} /><span className={x.bold ? 'b' : undefined}>{label.slice(0, 40)}</span>
                {x.click ? <em>click</em> : null}{x.hover ? <em>hover</em> : null}
              </button>
              <button type="button" className="txe-x" data-del={i} aria-label="Remove this part" disabled={list.length < 2}
                onClick={() => { const next = list.filter((_, k) => k !== i); onChange({ list: next, at: Math.min(at, next.length - 1), rev: rev + 1 }); }}>{X}</button>
            </div>
          );
        })}
      </div>
      <div className="txe-add">
        {types.map(t => (
          <button key={t} type="button" className="pt-link" data-add={t} onClick={() => {
            const n = blank(t);
            if (c) n.color = c.color;
            focusText.current = true;
            onChange({ list: [...list.slice(0, at + 1), n, ...list.slice(at + 1)], at: at + 1, rev: rev + 1 });
          }}>{PLUS}{TYPE_N[t]}</button>
        ))}
      </div>
      <div className="txe-edit" ref={editRef} key={rev}>
        {c ? <>
          {c.type === 'text' ? <><label className="pt-lbl">Text</label><textarea className="pt-input txe-text" rows={2} data-f="text" spellCheck="false" maxLength={maxLen} defaultValue={s0.text} onChange={field('text')} /></> : null}
          {c.type === 'selector' ? <><label className="pt-lbl">Who</label>
            <select className="pt-input" data-f="selector" defaultValue={s0.selector} onChange={e => edit({ selector: e.target.value }, true)}>{WHO.map(v => <option key={v}>{v}</option>)}</select></> : null}
          {c.type === 'score' ? (
            <div className="txe-two">
              <div><label className="pt-lbl">Whose score</label><input className="pt-input" data-f="name" defaultValue={s0.name} spellCheck="false" onChange={field('name')} /></div>
              <div><label className="pt-lbl">Objective</label><input className="pt-input" data-f="objective" defaultValue={s0.objective} placeholder="kills" spellCheck="false" onChange={field('objective')} /></div>
            </div>
          ) : null}
          {c.type === 'keybind' ? <><label className="pt-lbl">Key</label>
            <select className="pt-input" data-f="key" defaultValue={s0.key} onChange={e => edit({ key: e.target.value }, true)}>{Object.keys(KEYS).map(k => <option key={k} value={k}>{KEYS[k] + ' (' + k + ')'}</option>)}</select>
            <p className="crd-hint">Each player sees their own key.</p></> : null}
          <label className="pt-lbl">Colour</label>
          <div className="txe-colors">
            <button type="button" className="pt-sw pt-sw--none" data-color="" aria-pressed={!c.color} aria-label="Default colour" onClick={() => edit({ color: '' }, true)}>Aa</button>
            {NAMES.map(n => <button key={n} type="button" className="pt-sw" data-color={n} aria-pressed={c.color === n} title={n.replace('_', ' ')} aria-label={n.replace('_', ' ')} style={{ background: '#' + F.NAMED[n] }} onClick={() => edit({ color: n }, true)} />)}
            <label className={'txe-hex' + (c.color && c.color[0] === '#' ? ' is-on' : '')} title="Any colour (1.16+)"><input type="color" data-f="hex" defaultValue={s0.color && s0.color[0] === '#' ? s0.color : '#ff8800'} aria-label="Any colour" onChange={e => edit({ color: e.target.value }, true)} /><span>Hex</span></label>
          </div>
          <div className="txe-styles" role="group" aria-label="Style">
            {STY.map(([k, l]) => <button key={k} type="button" data-style={k} aria-pressed={!!c[k]} title={k} className={'txe-st txe-st--' + k} onClick={() => edit({ [k]: !c[k] }, true)}>{k === 'obfuscated' ? 'Magic' : l}</button>)}
          </div>
          {clicks !== false ? (
            <div className="txe-two">
              <div><label className="pt-lbl">When clicked</label>
                <select className="pt-input" data-f="clickAction" defaultValue={s0.click?.action || ''} onChange={e => edit({ click: e.target.value ? { action: e.target.value, value: c.click ? c.click.value : '' } : null }, true)}>
                  <option value="">Nothing</option>{acts.map(a => <option key={a} value={a}>{CLICKS[a]}</option>)}
                </select></div>
              <div hidden={!c.click}><label className="pt-lbl">{ca === 'open_url' ? 'Link' : ca === 'change_page' ? 'Page' : ca === 'copy_to_clipboard' ? 'Text to copy' : 'Command'}</label>
                <input className="pt-input" data-f="clickValue" defaultValue={s0.click ? s0.click.value : ''} placeholder={ca === 'open_url' ? 'https://' : ca === 'change_page' ? '2' : '/say hi'} spellCheck="false" onChange={e => { if (c.click) edit({ click: { ...c.click, value: e.target.value } }, false); }} /></div>
            </div>
          ) : null}
          {hover ? <><label className="pt-lbl">Text on hover{' '}<span className="pt-opt">optional</span></label><input className="pt-input" data-f="hover" defaultValue={s0.hover} placeholder="Shown when the mouse is over it" spellCheck="false" onChange={field('hover')} /></> : null}
        </> : null}
      </div>
    </div>
  );
}
