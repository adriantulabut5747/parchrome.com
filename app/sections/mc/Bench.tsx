// What the Minecraft tool pages share: one raised box with the picture and what you take away on the left, the controls
// on the right (styles: bench.css). The look is the Valorant Crosshair Maker's; red is Copy's alone.
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { CopyBtn, NumBox } from './parts';
import * as D from './dyes';
import './bench.css';

/** `left` = the picture and the command, `children` = the controls, `top` / `foot` = a strip over / under both. */
export function Bench({ label, top, left, children, foot, className = '' }: { label: string; top?: ReactNode; left: ReactNode; children: ReactNode; foot?: ReactNode; className?: string }) {
  return (
    <section className={('mb ' + className).trim()} aria-label={label}>
      <div className="mb-bench">
        {top && <div className="mb-top">{top}</div>}
        {foot ? <div className="mb-side"><div className="mb-left">{left}</div></div> : <div className="mb-left">{left}</div>}
        <div className="mb-panel">{children}</div>
        {foot && <div className="mb-foot">{foot}</div>}
      </div>
    </section>
  );
}

/** One titled part of the bench. `note` = what's picked, beside the title; `acts` = small keys at the right end. */
export function Group({ title, note, acts, children }: { title: string; note?: ReactNode; acts?: ReactNode; children: ReactNode }) {
  return (
    <div className="mb-group" role="group" aria-label={title}>
      <div className="mb-head"><h2>{title}{note && <span>{note}</span>}</h2>{acts && <div className="mb-acts">{acts}</div>}</div>
      {children}
    </div>
  );
}

/** A row of keys, one pressed. */
export function Seg<T extends string | number>({ label, items, value, pick }: { label: string; items: ReadonlyArray<readonly [T, ReactNode]>; value: T; pick: (v: T) => void }) {
  return (
    <div className="mb-seg" role="group" aria-label={label}>
      {items.map(([v, text]) => <button key={v} type="button" aria-pressed={v === value} onClick={() => pick(v)}>{text}</button>)}
    </div>
  );
}

export function Select({ label, value, items, pick }: { label: string; value: string | number; items: ReadonlyArray<readonly [string | number, string]>; pick: (v: string) => void }) {
  return (
    <label className="mb-field"><span>{label}</span>
      <select value={value} onChange={e => pick(e.target.value)}>{items.map(([v, text]) => <option key={v} value={v}>{text}</option>)}</select>
    </label>
  );
}
export const TARGETS = [['@p', 'Nearest player'], ['@s', 'Yourself'], ['@a', 'Everyone'], ['@r', 'Random player']] as const;

export function Switch({ label, note, on, set }: { label: string; note?: string; on: boolean; set: (on: boolean) => void }) {
  return <label className="mb-switch"><span>{label}{note && <small>{note}</small>}</span><input type="checkbox" role="switch" checked={on} onChange={e => set(e.target.checked)} /></label>;
}

/** A small whole number with a key on each side. */
export function Stepper({ label, value, min = 0, max, set }: { label: string; value: number; min?: number; max: number; set: (n: number) => void }) {
  return (
    <div className="mb-step" role="group" aria-label={label}>
      <button type="button" aria-label="One less" disabled={value <= min} onClick={() => set(value - 1)}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg></button>
      <output>{value}</output>
      <button type="button" aria-label="One more" disabled={value >= max} onClick={() => set(value + 1)}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button>
    </div>
  );
}

/** A slider, with its number in a box to type in. `say` = the value in words, for screen readers and beside the name. */
export function Range({ label, value, min = 0, max, set, say }: { label: string; value: number; min?: number; max: number; set: (n: number) => void; say?: string }) {
  const put = (v: string) => set(Math.min(max, Math.max(min, Math.round(+v) || min)));
  return (
    <div className="mb-range">
      <span>{label}{say && <b>{say}</b>}</span>
      <input type="range" min={min} max={max} value={value} aria-label={label} style={{ '--p': (max > min ? (value - min) / (max - min) : 1) } as CSSProperties} onChange={e => put(e.target.value)} />
      <NumBox className="mb-num" min={min} max={max} value={value} aria-label={label + ', number'} onCommit={put} />
    </div>
  );
}

/** Rare fields, closed until asked for. */
export const Fold = ({ title, children }: { title: string; children: ReactNode }) => <details className="mb-fold"><summary>{title}</summary><div>{children}</div></details>;

const CHAT = 256; // Java's chat box takes no more
/** The command on one line, with Copy beside it; a list = commands to run one after the other, each with its own Copy.
 *  `children` = its options (version, who gets it); `long` = false when the text isn't for the chat box. */
export function Command({ text, label = 'Command', bad, id, copyId, long = true, children }: { text: string | string[]; label?: string; bad?: string; id?: string; copyId?: string; long?: boolean; children?: ReactNode }) {
  const list = Array.isArray(text) && text.length ? text : [String(text)];
  return (
    <div className="mb-cmd">
      {list.map((t, i) => (
        <div key={i} className="mb-cmdline">
          <label className="mb-codebox"><span>{list.length > 1 ? `${label} ${i + 1} of ${list.length}` : label}</span><input id={id} readOnly value={t} spellCheck={false} onFocus={e => e.target.select()} /></label>
          <CopyBtn id={copyId} className="mb-copy" text={t} disabled={!t} icon={null} />
        </div>
      ))}
      {bad || (long && list.some(t => t.length > CHAT)) ? <p className={'mb-warn' + (bad ? '' : ' is-note')} role="status">{bad || 'Too long for the chat box. Paste it into a command block.'}</p> : null}
      {children && <div className="mb-opts">{children}</div>}
    </div>
  );
}

/** Any colour: the browser's picker beside a hex box. What's typed counts once it is a whole code. */
export function AnyColor({ value, pick }: { value: number; pick: (n: number) => void }) {
  const [text, setText] = useState<string | null>(null);
  const done = () => { const n = D.parse(text); if (n != null) pick(n); setText(null); };
  return (
    <div className="mb-any">
      <label className="mb-any-pick" style={{ background: D.hex(value) }}><input type="color" value={D.hex(value)} aria-label="Pick any colour" onChange={e => { setText(null); pick(D.parse(e.target.value)!); }} /></label>
      <label className="mb-field"><span>Hex code</span>
        <input type="text" maxLength={7} spellCheck={false} autoComplete="off" value={text ?? D.hex(value)} onBlur={done} onKeyDown={e => { if (e.key === 'Enter') done(); }}
          onChange={e => { const v = e.target.value; setText(v); if (v.replace('#', '').length === 6 && D.parse(v) != null) pick(D.parse(v)!); }} />
      </label>
    </div>
  );
}

/** How close a colour came: the one you want and the one you get, side by side in one swatch. */
export const Match = ({ want, get }: { want: number; get: number }) => (
  <span className="mb-match"><i style={{ background: `linear-gradient(90deg, ${D.hex(want)} 50%, ${D.hex(get)} 50%)` }} /><b>{D.match(get, want)}%</b></span>
);

/** A search in a worker: starts again when `ask` changes and drops the one before. Until it answers, `found` is the last answer. */
export function useWorker<A, T>(make: () => Worker, ask: A): { found: T | null; busy: boolean; failed: boolean } {
  const [s, setS] = useState<{ found: T | null; key: string; failed: boolean }>({ found: null, key: '', failed: false });
  const key = JSON.stringify(ask);
  useEffect(() => {
    let w: Worker | undefined;
    // a colour dragged in the picker changes many times a second
    const t = setTimeout(() => {
      w = make();
      w.onmessage = e => setS({ found: e.data, key, failed: false });
      w.onerror = () => setS(x => ({ ...x, key, failed: true }));
      w.postMessage(ask);
    }, 80);
    return () => { clearTimeout(t); w?.terminate(); };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return { found: s.found, busy: s.key !== key, failed: s.failed };
}

/** A crafting table: nine slots, read left to right from the top. */
export const Craft = ({ slots, label }: { slots: ReactNode[]; label: string }) => (
  <span className="mb-craft" role="img" aria-label={label}>{Array.from({ length: 9 }, (_, i) => <span key={i} className="mb-slot">{slots[i]}</span>)}</span>
);
