// One big picture over the whole screen, to look at closely: wheel, pinch, double tap and the keys zoom, a drag moves it.
// Moves like the map (GameMap.tsx). Back, Escape, the X and a tap beside the picture close it.
import { useEffect, useRef } from 'react';
import { withBase } from '~/shell/paths';
import { useBackClose } from '~/shell/useBackClose';
import { Icon } from './ui';

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function ZoomView({ src, alt, w, h, open, close }: { src: string; alt: string; /** The picture's size in pixels. */ w: number; h: number; open: boolean; close: () => void }) {
  const box = useRef<HTMLDialogElement>(null), stage = useRef<HTMLDivElement>(null), img = useRef<HTMLImageElement>(null);
  const v = useRef({ x: 0, y: 0, z: 1 }); // z = 1 shows the whole picture; x and y = how far its middle is from the screen's
  const down = useRef(new Map<number, { x: number; y: number }>()), moved = useRef(false), last = useRef({ t: -1e4, x: 0, y: 0 });
  useBackClose(open, close);

  /** The screen, and the picture on it before any zoom. */
  const size = () => { const { clientWidth: W, clientHeight: H } = stage.current!, f = Math.min(W / w, H / h); return { W, H, pw: w * f, ph: h * f }; };
  const place = (x: number, y: number, zoom: number, glide = false) => {
    const { W, H, pw, ph } = size(), z = clamp(zoom, 1, Math.max(4, (2 * w) / pw)), mx = Math.max(0, (pw * z - W) / 2), my = Math.max(0, (ph * z - H) / 2), s = img.current!.style;
    v.current = { x: clamp(x, -mx, mx), y: clamp(y, -my, my), z };
    s.transition = glide ? 'transform 0.28s var(--lb-ease)' : 'none';
    s.transform = `translate(${v.current.x}px, ${v.current.y}px) scale(${z})`;
  };
  /** The point under the finger or the mouse stays where it is. */
  const zoomAt = (k: number, px = 0, py = 0, glide = false) => { const { x, y, z } = v.current, most = Math.max(4, (2 * w) / size().pw), r = clamp(z * k, 1, most) / z; place(px - (px - x) * r, py - (py - y) * r, z * r, glide); };
  const at = (e: { clientX: number; clientY: number }) => { const r = stage.current!.getBoundingClientRect(); return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 }; };

  useEffect(() => { const d = box.current!; if (open && !d.open) d.showModal(); else if (!open && d.open) d.close(); }, [open]);
  useEffect(() => {
    if (!open) return;
    const el = stage.current!, wheel = (e: WheelEvent) => { e.preventDefault(); const p = at(e); zoomAt(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0016)), p.x, p.y); };
    down.current.clear(); place(0, 0, 1);
    el.addEventListener('wheel', wheel, { passive: false });
    const ro = new ResizeObserver(() => place(v.current.x, v.current.y, v.current.z)); ro.observe(el); // a phone that is turned
    return () => { el.removeEventListener('wheel', wheel); ro.disconnect(); };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const move = (e: React.PointerEvent) => {
    const p = at(e), was = down.current.get(e.pointerId); if (!was) return;
    const o = [...down.current].find(([id]) => id !== e.pointerId)?.[1];
    if (!moved.current && !o && Math.hypot(p.x - was.x, p.y - was.y) < 6) return;
    moved.current = true;
    const { x, y, z } = v.current, half = o ? 2 : 1; // two fingers: each one moves it half the way
    place(x + (p.x - was.x) / half, y + (p.y - was.y) / half, z);
    if (o) zoomAt(Math.hypot(p.x - o.x, p.y - o.y) / (Math.hypot(was.x - o.x, was.y - o.y) || 1), (p.x + o.x) / 2, (p.y + o.y) / 2);
    down.current.set(e.pointerId, p);
  };
  const lift = (e: React.PointerEvent) => { down.current.delete(e.pointerId); };
  const click = (e: React.MouseEvent) => {
    if (moved.current) return;
    const p = at(e), { pw, ph } = size(), { x, y, z } = v.current, l = last.current;
    if (Math.abs(p.x - x) > (pw * z) / 2 || Math.abs(p.y - y) > (ph * z) / 2) return close();
    const twice = e.timeStamp - l.t < 340 && Math.hypot(p.x - l.x, p.y - l.y) < 30;
    last.current = twice ? { t: -1e4, x: 0, y: 0 } : { t: e.timeStamp, ...p };
    if (twice) { if (z > 1.05) place(0, 0, 1, true); else zoomAt(2.5, p.x, p.y, true); }
  };
  const key = (e: React.KeyboardEvent) => {
    const { x, y, z } = v.current, go: Record<string, () => void> = {
      ArrowLeft: () => place(x + 80, y, z, true), ArrowRight: () => place(x - 80, y, z, true), ArrowUp: () => place(x, y + 80, z, true), ArrowDown: () => place(x, y - 80, z, true),
      '+': () => zoomAt(1.6, 0, 0, true), '=': () => zoomAt(1.6, 0, 0, true), '-': () => zoomAt(1 / 1.6, 0, 0, true), 0: () => place(0, 0, 1, true),
    };
    if (go[e.key] && !e.ctrlKey && !e.metaKey) { e.preventDefault(); go[e.key](); }
  };

  return (
    <dialog ref={box} className="aa-view is-zoom" aria-label={alt} onCancel={e => { e.preventDefault(); close(); }} onKeyDown={key}>
      {open && <>
        <div ref={stage} className="aa-view-z" onPointerDown={e => { if (e.button > 0) return; e.currentTarget.setPointerCapture(e.pointerId); if (!down.current.size) moved.current = false; down.current.set(e.pointerId, at(e)); }} onPointerMove={move} onPointerUp={lift} onPointerCancel={lift} onClick={click}>
          <img ref={img} src={withBase(src)} alt={alt} draggable={false} />
        </div>
        <p><b>{alt}</b><small>Zoom in, then drag to look around</small></p>
        <div className="aa-zoom" role="group" aria-label="Zoom">
          <button type="button" aria-label="Zoom in" onClick={() => zoomAt(1.8, 0, 0, true)}><Icon n="plus" /></button><button type="button" aria-label="Zoom out" onClick={() => zoomAt(1 / 1.8, 0, 0, true)}><Icon n="minus" /></button>
          <button type="button" aria-label="Show the whole picture" onClick={() => place(0, 0, 1, true)}><Icon n="fit" /></button>
        </div>
      </>}
      <button type="button" className="aa-x" aria-label="Close" onClick={close}><Icon n="x" /></button>
    </dialog>
  );
}
