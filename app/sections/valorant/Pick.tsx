// A dropdown in the site's own look: the browser's list can't be styled or show pictures. Focus stays on the button, which
// takes the arrows, Home/End, Enter, Escape and typing a name, like a normal select.
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

export interface Option<T> { value: T; text: string; img?: string }

export function Pick<T extends string | number>({ label, showLabel, value, options, onChange }: {
  label: string; showLabel?: boolean; value: T; options: Option<T>[]; onChange: (v: T) => void;
}) {
  const [open, setOpen] = useState<'' | 'down' | 'up'>('');
  const [room, setRoom] = useState(320);
  const [at, setAt] = useState(0);
  const id = useId();
  const button = useRef<HTMLButtonElement>(null), list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', when: 0 });
  const now = Math.max(0, options.findIndex(o => o.value === value));

  useEffect(() => { if (open) list.current?.children[at]?.scrollIntoView({ block: 'nearest' }); }, [open, at]);

  const show = () => {
    // the phone's bottom bar and the bars at the top cover part of the screen
    const r = button.current!.getBoundingClientRect(), below = innerHeight - r.bottom - (innerWidth <= 970 ? 100 : 16), above = r.top - 100;
    const up = below < 200 && above > below;
    setRoom(Math.max(150, Math.min(320, up ? above : below)));
    setAt(now);
    setOpen(up ? 'up' : 'down');
  };
  const choose = (i: number) => { setOpen(''); if (options[i] && i !== now) onChange(options[i].value); };
  const onKey = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const last = options.length - 1;
    const to = ({ ArrowDown: Math.min(at + 1, last), ArrowUp: Math.max(at - 1, 0), Home: 0, End: last } as Record<string, number>)[e.key];
    const search = e.timeStamp - typed.current.when < 700 ? typed.current.text : '';
    if (to !== undefined) { e.preventDefault(); if (open) setAt(to); else show(); }
    else if (e.key === 'Escape' && open) { e.preventDefault(); setOpen(''); }
    else if (e.key === 'Tab') setOpen('');
    else if (e.key === 'Enter' || (e.key === ' ' && !search)) { e.preventDefault(); if (open) choose(at); else show(); }
    else if (e.key.length === 1) {
      e.preventDefault();
      typed.current = { text: search + e.key.toLowerCase(), when: e.timeStamp };
      const i = options.findIndex(o => o.text.toLowerCase().startsWith(typed.current.text));
      if (!open) show();
      if (i >= 0) setAt(i);
    }
  };

  const face = (o: Option<T>) => <>{o.img && <img src={o.img} alt="" loading="lazy" decoding="async" />}<span>{o.text}</span></>;
  return (
    <div className="vpk">
      {showLabel && <span className="ve-lab">{label}</span>}
      <div className="vpk-box">
        <button ref={button} type="button" className="vpk-now" role="combobox" aria-haspopup="listbox" aria-expanded={!!open} aria-controls={id} aria-label={`${label}: ${options[now]?.text}`}
          aria-activedescendant={open ? `${id}-${at}` : undefined} onClick={() => (open ? setOpen('') : show())} onKeyDown={onKey} onBlur={() => setOpen('')}>
          {options[now] && face(options[now])}
          <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 6 6.5l5-5" /></svg>
        </button>
        {/* keep focus on the button while the list is pressed or scrolled */}
        {open && (
          <ul ref={list} id={id} className="vpk-list" data-up={open === 'up' || undefined} role="listbox" aria-label={label} style={{ maxHeight: room }} onMouseDown={e => e.preventDefault()}>
            {options.map((o, i) => (
              <li key={o.value} id={`${id}-${i}`} role="option" aria-selected={i === now} data-at={i === at || undefined} onPointerMove={() => setAt(i)} onClick={() => choose(i)}>{face(o)}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
