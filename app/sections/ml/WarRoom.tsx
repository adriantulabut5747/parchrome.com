// The war room behind the calculators, the roulette and the rank tracker: a board with ten lamps over it, whose light means something on each page.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { Room } from './room';
import './warroom.css';

const art = import.meta.glob<string>('./art/room/*.webp', { eager: true, query: '?url', import: 'default' });
const pic = (n: string) => art[`./art/room/${n}.webp`];
const PHONE = '(max-width: 760px)'; // where the page is one column, as in warroom.css
/** What each set of pictures shows of the room: its left edge and width (scripts/ml-room/pictures.py). */
const CROP = { pc: [0, 2200], phone: [243, 1114] } as const;
export const num = new Intl.NumberFormat('en-US').format; // one for all: the lists write hundreds at a time
export const games = (n: number) => `${num(n)} ${n === 1 ? 'match' : 'matches'}`;

/** How much light a cell of a list gets: `a` from 0 to 1. Rounded, as Node and a browser differ in the last digit. */
export const glow = (a: number) => ({ '--a': +Math.min(1, Math.max(0, a)).toFixed(3) }) as CSSProperties;
export const soon = (matches: number) => glow(1 - Math.log10(matches / 10) / 2.5); // full light up to 10 matches, none past 3,000

/** The first `wins` lamps burn. It can stop between two: 5.5 leaves the sixth half lit. */
export const burning = (wins: number, near = -1) => Array.from({ length: 10 }, (_, i) => Math.max(0, Math.min(1, wins - i), i === near ? 0.16 : 0));

/** A still picture of the room, and over it the same room with lamps that go on and out. */
function Light({ lamps }: { lamps: number[] }) {
  const canvas = useRef<HTMLCanvasElement>(null), room = useRef<Room>(undefined), state = useRef(lamps);
  state.current = lamps;
  const [phone, setPhone] = useState<boolean>();
  useEffect(() => { const m = matchMedia(PHONE), on = () => setPhone(m.matches); on(); m.addEventListener('change', on); return () => m.removeEventListener('change', on); }, []);
  useEffect(() => {
    if (phone === undefined) return;
    let gone = false; const k = phone ? 'phone' : 'pc';
    import('./room').then(m => { if (gone) return; room.current = m.startRoom(canvas.current!, { flat: pic(`flat-${k}`), moon: pic(`moon-${k}`), lamps: pic(`lamps-${k}`) }, [...CROP[k]]); room.current.light(state.current); }).catch(() => {}); // the still picture stays
    return () => { gone = true; room.current?.stop(); room.current = undefined; };
  }, [phone]);
  useEffect(() => { room.current?.light(state.current); }, [lamps.join()]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="lw-room" aria-hidden="true">
      <picture><source media={PHONE} srcSet={pic('room-phone')} width="1114" height="1380" /><img src={pic('room-pc')} alt="" width="2200" height="1380" fetchPriority="high" /></picture>
      <canvas ref={canvas} key={String(phone)} />
    </div>
  );
}

/** The top of a page: its title on the wall, `board` on the board under the lamps, and the controls beside it. */
export const WarRoom = ({ title, sub, lamps, board, children }: { title: string; sub: string; lamps: number[]; board: ReactNode; children: ReactNode }) => (
  <section className="lw-top" aria-labelledby="lwT">
    <header className="lw-head"><h1 className="tp-t" id="lwT">{title}</h1><p className="tp-sub">{sub}</p></header>
    <div className="lw-stage"><Light lamps={lamps} />{board}</div>
    <div className="lw-side">{children}</div>
  </section>
);
/** The answer on the board: one big number, what it counts, and one line. */
export const Out = ({ big, name, children }: { big: string; name: string; children: ReactNode }) => (
  <p className="lw-out" aria-live="polite" style={{ '--len': Math.max(3, big.length) } as CSSProperties}><b className="mb-num">{big}</b>{' '}<strong>{name}</strong>{' '}<span>{children}</span></p>
);

/** The ten lamps can be tapped, or dragged along, 10% each. The slider in the box does the same for a keyboard. */
export function Lamps({ wins, on, near }: { wins: number; on: (n: number) => void; near: (i: number) => void }) {
  const dragged = useRef(false);
  const at = (e: React.PointerEvent | React.MouseEvent) => { const r = e.currentTarget.getBoundingClientRect(); return Math.min(10, Math.max(1, Math.ceil(((e.clientX - r.left) / r.width) * 10))); };
  return (
    <div className="lw-lamps" aria-hidden="true" title={`You win ${+(wins * 10).toFixed(2)}% from now on`}
      onPointerDown={() => { dragged.current = false; }}
      onPointerMove={e => {
        if (e.pointerType === 'mouse' && !e.buttons) return near(at(e) - 1);
        if (e.buttons && Math.abs(e.movementX) > Math.abs(e.movementY) && at(e) !== wins) { dragged.current = true; on(at(e)); }
      }}
      onPointerLeave={() => near(-1)}
      onClick={e => { if (dragged.current) return; const k = at(e); on(k === wins ? k - 1 : k); }} />
  );
}

/** Phones, choice B of the calculators: pick how often you win, and see every goal for that. The first one is yours. */
export const Paces = ({ label, paces, at, on, children }: { label: string; paces: number[]; at: number; on: (k: number) => void; children: ReactNode }) => (
  <div className="lw-paces ph-only">
    <h3>If you win</h3>
    <div className="lo-keys" role="group" aria-label={label}>{paces.map((p, k) => <button key={k} type="button" aria-pressed={k === at} onClick={() => on(k)}><b className="mb-num">{+p.toFixed(1)}%</b>{!k && <small>You</small>}</button>)}</div>
    {children}
  </div>
);
