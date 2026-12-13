// Small pieces the Minecraft tools share.
import { useEffect, useLayoutEffect, useRef, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react';
import { copyText } from './core';

/** A number box that, like the old pages', only takes what was typed once it's done (Enter or leaving
 *  the box: the browser's own change event), then shows the value the page settled on. */
export function NumBox({ value, onCommit, ...rest }: { value: number | string; onCommit: (text: string) => void } & Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'>) {
  const [text, setText] = useState<string | null>(null);
  const ref = useRef<HTMLInputElement>(null);
  const commit = useRef(onCommit);
  commit.current = onCommit;
  useEffect(() => {
    const el = ref.current!;
    const done = () => { commit.current(el.value); setText(null); };
    el.addEventListener('change', done);
    return () => el.removeEventListener('change', done);
  }, []);
  // When what was typed changes nothing (say "abc"), the value React last wrote is the same, so React
  // leaves the box alone; put the settled value back by hand.
  useLayoutEffect(() => {
    const el = ref.current!;
    if (text === null && el.value !== String(value)) el.value = String(value);
  });
  return <input ref={ref} type="number" {...rest} value={text ?? String(value)} onChange={e => setText(e.target.value)} />;
}

const COPY_ICON = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9h11v11H9zM5 15H4V4h11v1" /></svg>;

/** The Minecraft pages' copy key: "Copied" for a moment once the text is on the clipboard,
 *  "Press Ctrl+C" when the browser won't allow it. */
export function CopyBtn({ text, className = '', icon = COPY_ICON, label = 'Copy', ...rest }: { text: string; className?: string; icon?: ReactNode; label?: string } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>) {
  const [said, setSaid] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = () => copyText(text).then(() => {
    setDone(true);
    setSaid('Copied');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setDone(false); setSaid('Copy'); }, 1600); // "Copy" whatever it said before, as the old pages did
  }, () => setSaid('Press Ctrl+C'));
  return (
    <button type="button" className={'mch-copy' + (className ? ' ' + className : '') + (done ? ' is-done' : '')} data-copy={text} {...rest} onClick={copy}>
      {icon}<span>{said ?? label}</span>
    </button>
  );
}

/** The pages' .mch-tabs: a tab list whose tabs show one panel each. Arrow keys move along, skipping
 *  tabs a page has hidden. Until a tab is picked the first keeps no tabindex, as the old markup had. */
export function useTabs<T extends string>(first: T) {
  const [on, setOn] = useState<T>(first);
  const [moved, setMoved] = useState(false);
  const refs = useRef<HTMLButtonElement[]>([]);
  const pick = (id: T) => { setOn(id); setMoved(true); };
  const tab = (id: T, i: number) => ({
    role: 'tab' as const,
    className: 'mch-tab' + (on === id ? ' is-on' : ''),
    'aria-selected': on === id,
    tabIndex: on === id ? (moved ? 0 : undefined) : -1,
    ref: (el: HTMLButtonElement | null) => { if (el) refs.current[i] = el; },
    onClick: () => pick(id),
    onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      const tabs = refs.current, n = tabs.length;
      let j = i + d, next = tabs[(j + n) % n];
      while (next.hidden && next !== tabs[i]) { j += d; next = tabs[(j + n) % n]; }
      next.click();
      next.focus();
    },
  });
  return { on, tab };
}
