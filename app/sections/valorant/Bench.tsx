// What the Valorant tool pages share: the keyed choices, the icons and the message at the bottom
// (styles: crosshairs.css for the bench itself, tools.css for the rest).
import { useEffect, useState, type ReactNode } from 'react';
import { copyText } from './crosshair';

const ICONS = {
  save: 'M6 3h12v18l-6-5-6 5z',
  link: 'M10 14a4 4 0 0 0 6 .5l3.5-3.5a4 4 0 0 0-6-6L12 6.5M14 10a4 4 0 0 0-6-.5L4.5 13a4 4 0 0 0 6 6l1.5-1.5',
  reset: 'M4 4v6h6M4.5 10a8 8 0 1 1-.4 5',
  undo: 'M9 5 4 10l5 5M4.5 10H14a5.5 5.5 0 0 1 0 11h-3',
  x: 'M6 6l12 12M18 6 6 18',
  next: 'M5 12h14M13 6l6 6-6 6',
  bin: 'M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13',
};
export const Icon = ({ name }: { name: keyof typeof ICONS }) => <svg className="xm-i" viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[name]} /></svg>;

/** A row of keys, one pressed. */
export function Seg<T extends string | number>({ label, items, value, pick, cls = '' }: { label: string; items: ReadonlyArray<readonly [T, ReactNode]>; value: T; pick: (v: T) => void; cls?: string }) {
  return (
    <div className={'xm-seg ' + cls} role="group" aria-label={label}>
      {items.map(([v, text]) => <button key={v} type="button" aria-pressed={v === value} onClick={() => pick(v)}>{text}</button>)}
    </div>
  );
}

interface Msg { text: string; bad?: boolean; undo?: () => void }
/** The message that floats over the page, and copying with it: `done` = the id of the key that just copied. */
export function useToast() {
  const [msg, say] = useState<Msg | null>(null);
  const [done, setDone] = useState('');
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => say(null), msg.undo ? 8000 : 5000);
    return () => clearTimeout(t);
  }, [msg]);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(''), 1600);
    return () => clearTimeout(t);
  }, [done]);
  const copy = (text: string, id: string, said: string, fail: string) => copyText(text, () => {
    setDone(id);
    say({ text: said });
  }, () => say({ text: fail, bad: true }));
  const toast = (
    <p className={'xm-toast' + (msg?.bad ? ' is-bad' : '')} role="status">
      {msg?.text}{msg?.undo && <button type="button" onClick={() => { msg.undo!(); say(null); }}>Undo</button>}
    </p>
  );
  return { toast, say, copy, done };
}
