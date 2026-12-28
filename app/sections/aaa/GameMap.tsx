// The map: the maker's own picture with pins on it, drawn on one canvas so it stays quick with hundreds of them.
// Drag, wheel, pinch, double tap and the arrow keys move it. Kinds switch on and off with a count each; a tick says
// "found it" and is kept on the device under the pin's id (the save check has the same ticks). ?pin=<id> opens one pin,
// ?kind=<id> shows one kind alone.
import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { useBackClose } from '~/shell/useBackClose';
import { Missable } from './Missable';
import { Shot, useShot } from './Shot';
import { useTicks } from './store';
import { Fold, forgetScroll, Icon, isCalm, Key, matches, None, Search, Seg, to, useEdges } from './ui';
import { Peek, VideoAt, type Clip } from './VideoAt';

export interface MapSheet { id: string; name: string; /** The picture, up to 4096 wide. */ src: string; /** The same at about 1024 wide: shown at once, and on its own until somebody zooms in. */ small?: string; /** Size of `src` in pixels. */ w: number; h: number; credit: string; href?: string; /** The colour around the picture. */ sea?: string; /** Opens filling the box, as near to this point as the edges allow, and not as the whole picture with bars around it. For pictures that are small on a phone. */ fill?: { x: number; y: number }; /** Names written over the picture. The fourth value marks a small place: its name comes when you zoom in. */ names?: readonly (readonly [name: string, x: number, y: number, small?: number])[]; /** The id of the sheet this is another look of (streets for satellite): it shows the same pins. */ as?: string }
export interface MapKind { id: string; name: string; /** A filled path in a 24 by 24 box. */ d: string; /** The pin's colour; the icon on it is white. */ color: string; /** Switched on when the page opens. */ on?: boolean; /** One line under the list: what they are for. */ about?: string; /** The address of a small colored picture of it, used in place of the white icon in the list and on the pins. */ icon?: string; /** A video that shows what one looks like: its preview stands over the list. */ look?: Clip }
export interface MapPin {
  id: string; kind: string; /** Its sheet; the first one when left out. */ sheet?: string; /** 0 to 1 from the left and from the top of the picture. */ x: number; y: number;
  name: string; /** How to get there. */ how: ReactNode; /** What you get. */ gets?: ReactNode; /** The story progress it needs. */ needs?: ReactNode;
  /** The part of the game it is in. With it, a long list under the map folds into one group for each part. Keep the pins of one part together. */ area?: string;
  /** Extra words the search finds it by. */ also?: string; video?: Clip; shot?: string; /** Its own small picture on its pin and its card, in place of its kind's. */ pic?: string; /** A page that says more. */ more?: readonly [name: string, href: string]; lose?: { title: string; before?: string };
}
export const mapLink = (game: string, pin: string) => `/${game}/map?pin=${encodeURIComponent(pin)}`;

type View = { x: number; y: number; z: number }; // z = screen px per picture px, x/y = where the picture's corner is
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const big = (n: number) => n.toLocaleString('en-US');
const paths = new Map<string, Path2D>();
const small = new Map<string, HTMLCanvasElement | null>(); // the colored pictures for the pins, each drawn once
const picture = (src: string, again: () => void) => {
  if (!small.has(src)) {
    small.set(src, null); const i = new Image();
    i.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 72; const s = 72 / Math.max(i.naturalWidth, i.naturalHeight), w = i.naturalWidth * s, h = i.naturalHeight * s; c.getContext('2d')!.drawImage(i, (72 - w) / 2, (72 - h) / 2, w, h); small.set(src, c); again(); };
    i.src = withBase(src);
  }
  return small.get(src);
};
const path = (d: string) => { let p = paths.get(d); if (!p) paths.set(d, (p = new Path2D(d))); return p; };

export function GameMap({ sheets, kinds, pins, most }: { sheets: readonly MapSheet[]; kinds: readonly MapKind[]; pins: readonly MapPin[]; /** How many rows a long list under the map shows before "Show all". */ most?: number }) {
  const t = useTicks();
  const [sheetId, setSheet] = useState(sheets[0].id), sheet = sheets.find(s => s.id === sheetId)!, place0 = sheet.as ?? sheet.id;
  const [on, setOn] = useState(() => new Set(kinds.filter(k => k.on).map(k => k.id)));
  const [hide, setHide] = useState(false), [q, setQ] = useState(''), [picked, setPicked] = useState(''), [full, setFull] = useState(false);
  const [list, setList] = useState(() => kinds.find(k => k.on)?.id ?? kinds[0].id);
  const kindOf = useMemo(() => Object.fromEntries(kinds.map(k => [k.id, k])), [kinds]);
  const text = useMemo(() => new Map(pins.map(p => [p.id, [p.name, kindOf[p.kind]?.name, p.also, typeof p.how === 'string' ? p.how : ''].join(' ')])), [pins, kindOf]);
  const onSheet = (p: MapPin) => (p.sheet ?? sheets[0].id) === place0;
  const asked = q.trim(), found = asked ? pins.filter(p => matches(text.get(p.id)!, asked)) : [], here = found.filter(onSheet).length;
  const shown = (asked ? found.filter(onSheet) : pins.filter(p => onSheet(p) && on.has(p.kind))).filter(p => !hide || !t.has(p.id) || p.id === picked);
  const pin = pins.find(p => p.id === picked);

  const wrap = useRef<HTMLDivElement>(null), legend = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), tip = useRef<HTMLSpanElement>(null);
  const view = useRef<View>({ x: 0, y: 0, z: 0 }), size = useRef({ w: 0, h: 0 }), img = useRef<{ now?: HTMLImageElement; big?: boolean }>({});
  const frame = useRef(0), glide = useRef(0);
  const fit = () => Math.min(size.current.w / sheet.w, size.current.h / sheet.h);
  const far = () => Math.max(fit() * 1.5, 2);
  const cover = () => Math.max(size.current.w / sheet.w, size.current.h / sheet.h);
  // up to here the small picture is sharp enough
  const soft = (f: number) => (live.current.sheet.fill ? Math.max(f * 1.35, cover() * 1.1) : f * 1.35);
  const start = (): View => { const { w, h } = size.current, a = sheet.fill, z = a ? cover() : fit(); return a ? { z, x: w / 2 - a.x * sheet.w * z, y: h / 2 - a.y * sheet.h * z } : { z, x: 0, y: 0 }; };

  // ---- drawing: only when something changed ----
  const live = useRef({ shown, picked, has: t.has, kindOf, sheet });
  live.current = { shown, picked, has: t.has, kindOf, sheet };
  const radius = () => clamp(5 + (view.current.z / fit() - 1) * 2.4, 5, 13);
  const redraw = useRef(() => {}), family = useRef('');
  const paint = useCallback(() => {
    frame.current = 0;
    const c = canvas.current, g = c?.getContext('2d'), { w, h } = size.current;
    if (!c || !g || !w) return;
    const { shown, picked, has, kindOf, sheet } = live.current, v = view.current, dpr = c.width / w, pic = img.current.now;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = sheet.sea ?? '#0d0e11'; g.fillRect(0, 0, w, h);
    if (pic) { g.imageSmoothingQuality = 'high'; g.drawImage(pic, v.x, v.y, sheet.w * v.z, sheet.h * v.z); }
    const near = v.z / fit();
    const r = radius(), names = () => {
      if (!sheet.names) return;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(0,0,0,.82)'; g.lineWidth = 4;
      for (const [name, x, y, small] of sheet.names) {
        if (small ? near < 2.4 : w < 560 && near < 1.5) continue; // no room for them yet
        g.font = `600 ${small ? 12 : clamp(10 + near * 2, 12, 17)}px ${family.current ||= getComputedStyle(c).fontFamily}`; g.fillStyle = small ? '#d3d6dd' : '#fff';
        const X = v.x + x * sheet.w * v.z, Y = v.y + y * sheet.h * v.z; g.strokeText(name, X, Y); g.fillText(name, X, Y);
      }
    };
    if (r >= 8.5) names(); // over the pins while those are only dots, under them once they show a picture
    const draw = (p: MapPin, big: boolean) => {
      const x = v.x + p.x * sheet.w * v.z, y = v.y + p.y * sheet.h * v.z, R = (big ? Math.max(r + 5, 15) : r) * (kindOf[p.kind].icon && r >= 8.5 ? 1.2 : 1);
      if (x < -30 || y < -30 || x > w + 30 || y > h + 30) return;
      const k = kindOf[p.kind], done = has(p.id);
      g.globalAlpha = done && !big ? 0.5 : 1;
      g.beginPath(); g.arc(x, y, R + 2, 0, 7); g.fillStyle = big ? '#fff' : '#060708'; g.fill();
      g.beginPath(); g.arc(x, y, R, 0, 7); g.fillStyle = done ? '#3a3d46' : k.color; g.fill();
      const src = p.pic ?? k.icon, face = R >= 8.5 && !done && src ? picture(src, () => redraw.current()) : null;
      if (face) { g.beginPath(); g.arc(x, y, R - 2.5, 0, 7); g.fillStyle = '#1d2027'; g.fill(); g.drawImage(face, x - R * 0.68, y - R * 0.68, R * 1.36, R * 1.36); }
      else if (R >= 8.5) { const s = (R * 1.24) / 24; g.save(); g.translate(x - 12 * s, y - 12 * s); g.scale(s, s); g.fillStyle = '#fff'; g.fill(path(k.d)); g.restore(); }
      if (done && R >= 7) { g.beginPath(); g.arc(x + R * 0.78, y - R * 0.78, 5, 0, 7); g.fillStyle = '#2f7d55'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x + R * 0.78 - 2.2, y - R * 0.78); g.lineTo(x + R * 0.78 - 0.5, y - R * 0.78 + 1.8); g.lineTo(x + R * 0.78 + 2.4, y - R * 0.78 - 1.8); g.stroke(); }
      g.globalAlpha = 1;
    };
    for (const p of shown) if (p.id !== picked) draw(p, false);
    if (r < 8.5) names();
    const top = shown.find(p => p.id === picked); if (top) draw(top, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- reads live.current
  const dirty = useCallback(() => { frame.current ||= requestAnimationFrame(paint); }, [paint]);
  redraw.current = dirty;
  useEffect(dirty); // any new state
  useEffect(() => () => { cancelAnimationFrame(frame.current); cancelAnimationFrame(glide.current); frame.current = 0; }, []);

  // ---- where the picture is ----
  const place = useCallback((v: View) => {
    const { w, h } = size.current, s = live.current.sheet, f = Math.min(w / s.w, h / s.h);
    const z = clamp(v.z, f, Math.max(f * 1.5, 2)), W = s.w * z, H = s.h * z;
    // smaller than the box: in the middle. Larger: never past its own edge.
    // On a phone the card covers the foot, so a picked place near the bottom edge may go further up.
    const more = live.current.picked && innerWidth <= 700 ? h * 0.6 : 0;
    view.current = { z, x: W <= w ? (w - W) / 2 : clamp(v.x, w - W, 0), y: H <= h ? (h - H) / 2 : clamp(v.y, h - H - more, 0) };
    if (tip.current) tip.current.hidden = true;
    if (!img.current.big && z > soft(f)) loadBig();
    dirty();
  }, [dirty]); // eslint-disable-line react-hooks/exhaustive-deps
  const zoomAt = (k: number, px: number, py: number) => { const v = view.current, z = clamp(v.z * k, fit(), far()), r = z / v.z; place({ z, x: px - (px - v.x) * r, y: py - (py - v.y) * r }); };
  const flyTo = (to: View) => {
    cancelAnimationFrame(glide.current);
    if (isCalm()) return place(to);
    const a = { ...view.current }; let t0 = 0; // the first frame's own time: a slow phone can hand out an older one than performance.now()
    const go = (now: number) => { t0 ||= now; const k = clamp((now - t0) / 380, 0, 1), e = 1 - (1 - k) ** 3; place({ x: a.x + (to.x - a.x) * e, y: a.y + (to.y - a.y) * e, z: a.z * (to.z / a.z) ** e }); if (k < 1) glide.current = requestAnimationFrame(go); };
    glide.current = requestAnimationFrame(go);
  };
  const zoomBy = (k: number) => { const { w, h } = size.current, v = view.current, z = clamp(v.z * k, fit(), far()), r = z / v.z; flyTo({ z, x: w / 2 - (w / 2 - v.x) * r, y: h / 2 - (h / 2 - v.y) * r }); };
  const center = (p: MapPin) => {
    const { w, h } = size.current, s = live.current.sheet, z = clamp(Math.max(view.current.z, fit() * 3.2), fit(), far());
    // the card lies over the foot of the map on a phone and its right side anywhere else
    const side = innerWidth > 700, cx = side ? (w - 340) / 2 : w / 2, cy = side ? h / 2 : h * 0.2;
    flyTo({ z, x: cx - p.x * s.w * z, y: cy - p.y * s.h * z });
  };

  // ---- pictures: the small one first, the large one on the first zoom ----
  const load = (src: string, big: boolean, last?: boolean) => {
    const i = new Image(), at = sheet.id;
    const ready = () => { if (live.current.sheet.id === at && (big || !img.current.big)) { img.current = { now: i, big }; dirty(); } };
    if (!last) i.onerror = () => setTimeout(() => load(src, big, true), 1500); // lost on the way: ask once more
    i.onload = ready; i.src = withBase(src); if (i.complete && i.naturalWidth) ready();
  };
  const loading = useRef(''), spot = useRef('');
  const loadBig = () => { if (loading.current === sheet.id) return; loading.current = sheet.id; load(sheet.src, true); };
  useLayoutEffect(() => {
    const box = wrap.current!, c = canvas.current!;
    // another look of the same sheet stays where you were
    const same = spot.current === place0, z = view.current.z; spot.current = place0;
    img.current = { now: same ? img.current.now : undefined }; loading.current = ''; if (!same) view.current = { x: 0, y: 0, z: 0 };
    if (sheet.small && !(same && z > soft(fit()))) load(sheet.small, false); else loadBig();
    const fitBox = () => {
      const w = box.clientWidth, h = box.clientHeight, dpr = Math.min(2, devicePixelRatio || 1), old = size.current, was = view.current;
      if (!w || !h) return;
      const f0 = old.w ? Math.min(old.w / sheet.w, old.h / sheet.h) : 0, mid = old.w && was.z ? { x: (old.w / 2 - was.x) / was.z, y: (old.h / 2 - was.y) / was.z } : null;
      size.current = { w, h }; c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      // a `fill` sheet that filled the old box fills the new one too (a phone that is turned, full screen)
      const full = mid && sheet.fill && was.z >= Math.max(old.w / sheet.w, old.h / sheet.h) * 0.999 ? cover() : 0;
      const z = mid ? Math.max((was.z / f0) * fit(), full) : 0;
      place(mid ? { z, x: w / 2 - mid.x * z, y: h / 2 - mid.y * z } : start());
    };
    fitBox();
    const ro = new ResizeObserver(fitBox); ro.observe(box);
    return () => ro.disconnect();
  }, [sheetId]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---- fingers, mouse, wheel, keys ----
  const hit = (px: number, py: number, slack: number) => {
    const v = view.current, s = live.current.sheet; let best: MapPin | undefined, d = radius() + slack;
    for (const p of live.current.shown) { const e = Math.hypot(v.x + p.x * s.w * v.z - px, v.y + p.y * s.h * v.z - py); if (e < d) { d = e; best = p; } }
    return best;
  };
  const down = useRef(new Map<number, { x: number; y: number }>()), moved = useRef(false), lastTap = useRef({ t: 0, x: 0, y: 0 });
  const at = (e: { clientX: number; clientY: number }) => { const r = canvas.current!.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const onDown = (e: React.PointerEvent) => {
    if (e.button > 0) return;
    cancelAnimationFrame(glide.current); canvas.current!.setPointerCapture(e.pointerId);
    down.current.set(e.pointerId, at(e)); if (down.current.size === 1) moved.current = false;
  };
  const onMove = (e: React.PointerEvent) => {
    const p = at(e), was = down.current.get(e.pointerId);
    if (!was) { // the mouse passing over
      if (e.pointerType !== 'mouse' || !tip.current) return;
      const over = hit(p.x, p.y, 4), el = tip.current; canvas.current!.style.cursor = over ? 'pointer' : ''; el.hidden = !over;
      if (over) { const v = view.current; el.textContent = over.name; el.style.transform = `translate(${Math.round(v.x + over.x * sheet.w * v.z)}px, ${Math.round(v.y + over.y * sheet.h * v.z - radius() - 8)}px) translate(-50%, -100%)`; }
      return;
    }
    const others = [...down.current].filter(([id]) => id !== e.pointerId);
    if (!moved.current && !others.length && Math.hypot(p.x - was.x, p.y - was.y) < 6) return;
    moved.current = true;
    if (others.length) { const o = others[0][1], a = Math.hypot(was.x - o.x, was.y - o.y) || 1, b = Math.hypot(p.x - o.x, p.y - o.y), mx = (p.x + o.x) / 2, my = (p.y + o.y) / 2; const v = view.current; view.current = { ...v, x: v.x + (p.x - was.x) / 2, y: v.y + (p.y - was.y) / 2 }; zoomAt(b / a, mx, my); }
    else { const v = view.current; place({ z: v.z, x: v.x + p.x - was.x, y: v.y + p.y - was.y }); }
    down.current.set(e.pointerId, p);
  };
  const onUp = (e: React.PointerEvent) => {
    if (!down.current.delete(e.pointerId) || moved.current || down.current.size) return;
    const p = at(e), over = hit(p.x, p.y, e.pointerType === 'mouse' ? 4 : 14), last = lastTap.current;
    if (over) { choose(over.id === picked ? '' : over.id); return; }
    if (e.timeStamp - last.t < 320 && Math.hypot(p.x - last.x, p.y - last.y) < 30) { lastTap.current = { t: 0, x: 0, y: 0 }; const v = view.current, z = clamp(v.z * 2, fit(), far()), r = z / v.z; flyTo({ z, x: p.x - (p.x - v.x) * r, y: p.y - (p.y - v.y) * r }); return; }
    lastTap.current = { t: e.timeStamp, ...p }; if (picked) choose('');
  };
  useEffect(() => {
    const c = canvas.current!;
    const wheel = (e: WheelEvent) => { e.preventDefault(); cancelAnimationFrame(glide.current); const p = at(e); zoomAt(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0016)), p.x, p.y); };
    c.addEventListener('wheel', wheel, { passive: false });
    return () => c.removeEventListener('wheel', wheel);
  }, [sheetId]); // eslint-disable-line react-hooks/exhaustive-deps
  const onKey = (e: React.KeyboardEvent) => {
    const v = view.current, go: Record<string, () => void> = {
      ArrowLeft: () => place({ ...v, x: v.x + 60 }), ArrowRight: () => place({ ...v, x: v.x - 60 }), ArrowUp: () => place({ ...v, y: v.y + 60 }), ArrowDown: () => place({ ...v, y: v.y - 60 }),
      '+': () => zoomBy(1.6), '=': () => zoomBy(1.6), '-': () => zoomBy(1 / 1.6), Escape: () => choose(''),
    };
    if (go[e.key]) { e.preventDefault(); go[e.key](); }
  };

  // ---- one pin ----
  const wanted = useRef('');
  const choose = (id: string, scroll = false) => {
    setPicked(id); live.current.picked = id;
    const p = pins.find(x => x.id === id);
    const u = new URL(location.href); if (id) u.searchParams.set('pin', id); else u.searchParams.delete('pin'); history.replaceState(history.state, '', u);
    if (!p) return;
    setOn(s => (s.has(p.kind) ? s : new Set([...s, p.kind]))); setList(p.kind);
    const other = !onSheet(p);
    if (other) { wanted.current = id; setSheet(p.sheet ?? sheets[0].id); } else center(p);
    if (scroll) wrap.current!.scrollIntoView({ block: 'center', behavior: isCalm() ? 'auto' : 'smooth' });
  };
  useEffect(() => { const p = pins.find(x => x.id === wanted.current); wanted.current = ''; if (p) center(p); }, [sheetId]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { // the address says what to open
    const go = () => {
      const s = new URLSearchParams(location.search), id = s.get('pin'), k = s.get('kind');
      if (k && kindOf[k]) { setOn(new Set([k])); setList(k); const first = pins.find(p => p.kind === k); if (first?.sheet) setSheet(first.sheet); }
      const one = pins.find(p => p.id === id); if (one) choose(one.id);
      return one?.kind ?? (k && kindOf[k] ? k : '');
    };
    // a link to a place lands on the map, not on the banner above it, with its kind in sight in the row of kinds
    const kind = go();
    if (kind) { forgetScroll(); requestAnimationFrame(() => {
      const row = legend.current, el = row?.children[kinds.findIndex(k => k.id === kind)];
      if (el) { const a = row!.getBoundingClientRect(), b = el.getBoundingClientRect(); row!.scrollBy(b.left - a.left - (a.width - b.width) / 2, b.top - a.top - (a.height - b.height) / 2); }
      wrap.current?.scrollIntoView({ block: 'center' });
    }); }
    addEventListener('popstate', go); return () => removeEventListener('popstate', go);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEdges(legend, kinds.length); // on phones the kinds are a row to swipe

  // ---- the whole screen: the same box in the browser's top layer ----
  const stage = useRef<HTMLDivElement>(null);
  useBackClose(full, () => setFull(false));
  // Escape closes the open place first, then the full screen. Caught before the map's own keys, so one press does one thing.
  useEffect(() => {
    if (!full) return;
    const esc = (e: KeyboardEvent) => { if (e.key !== 'Escape') return; e.preventDefault(); e.stopPropagation(); if (live.current.picked) { choose(''); canvas.current!.focus({ preventScroll: true }); } else setFull(false); };
    addEventListener('keydown', esc, true); return () => removeEventListener('keydown', esc, true);
  }, [full]); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { const el = stage.current!; if (!full) return; try { el.showPopover(); } catch { /* it still covers the page */ } document.documentElement.classList.add('no-scroll'); return () => { document.documentElement.classList.remove('no-scroll'); }; }, [full]);

  // what you look for is on another map: open that one. An open place that doesn't fit the search closes
  useEffect(() => { if (asked && picked && !found.some(p => p.id === picked)) choose(''); if (found.length && !here) setSheet(found[0].sheet ?? sheets[0].id); }, [asked]); // eslint-disable-line react-hooks/exhaustive-deps

  const flip = (k: string) => { setQ(''); setOn(s => { const n = new Set(s); if (n.has(k)) n.delete(k); else { n.add(k); setList(k); } return n; }); };
  const counts = useMemo(() => Object.fromEntries(kinds.map(k => { const ids = pins.filter(p => p.kind === k.id).map(p => p.id); return [k.id, ids]; })), [kinds, pins]);
  const total = pins.length, done = t.count(pins.map(p => p.id));

  return (
    <div className="aa-map">
      <div className="aa-tools">
        <Search what={big(total) + ' places'} value={q} set={setQ} />
        {sheets.length > 1 && <Seg label="Map" items={sheets.map(s => [s.id, s.name] as const)} value={sheetId} pick={id => { if ((sheets.find(s => s.id === id)!.as ?? id) !== place0) setPicked(''); setSheet(id); }} />}
      </div>
      <div className="aa-map-row">
        <div className="aa-kinds">
          <div ref={legend} className="aa-kinds-l" role="group" aria-label="What to show">
            {kinds.map(k => <button key={k.id} type="button" aria-pressed={!asked && on.has(k.id)} onClick={() => flip(k.id)}>{k.icon ? <i className="is-pic" style={{ '--k': k.color } as React.CSSProperties}><img src={withBase(k.icon)} alt="" width="48" height="48" loading="lazy" decoding="async" /></i> : <i style={{ background: k.color }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={k.d} /></svg></i>}<span>{k.name}</span><small>{t.count(counts[k.id])}/{counts[k.id].length}</small></button>)}
          </div>
          <div className="aa-kinds-a">
            <button type="button" className="aa-link" onClick={() => { setQ(''); setOn(on.size === kinds.length ? new Set() : new Set(kinds.map(k => k.id))); }}>{on.size === kinds.length ? 'Hide all' : 'Show all'}</button>
            <button type="button" className="aa-link" aria-pressed={hide} onClick={() => setHide(!hide)}>{hide ? 'Show found' : 'Hide found'}</button>
          </div>
        </div>
        <div ref={stage} className={'aa-stage' + (full ? ' is-full' : '')} popover={full ? 'manual' : undefined}>
          <div ref={wrap} className="aa-stage-in">
            <canvas ref={canvas} tabIndex={0} role="img" aria-label={`${sheet.name}: ${shown.length} places shown. Arrow keys move the map, plus and minus zoom. The same places are listed under it.`}
              onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={e => { down.current.delete(e.pointerId); }} onPointerLeave={() => { if (tip.current) tip.current.hidden = true; }} onKeyDown={onKey} />
            <span ref={tip} className="aa-tip" hidden />
            <div className="aa-zoom" role="group" aria-label="Zoom">
              <button type="button" aria-label="Zoom in" onClick={() => zoomBy(1.8)}><Icon n="plus" /></button><button type="button" aria-label="Zoom out" onClick={() => zoomBy(1 / 1.8)}><Icon n="minus" /></button>
              <button type="button" aria-label="Show the whole map" onClick={() => flyTo({ x: 0, y: 0, z: fit() })}><Icon n="fit" /></button>
              <button type="button" aria-label={full ? 'Leave full screen' : 'Full screen'} onClick={() => setFull(!full)}><Icon n={full ? 'x' : 'full'} /></button>
            </div>
            {asked && <p className="aa-stage-say" role="status">{!found.length ? 'No place fits that' : here === found.length ? `${big(here)} of ${big(total)} places` : `${here} here, ${found.length - here} on ${sheets.length > 2 ? 'the other maps' : 'the other map'}`}</p>}
            {!asked && !on.size && <p className="aa-stage-say">Pick what to show</p>}
            {pin && onSheet(pin) && <PinCard key={pin.id} p={pin} k={kindOf[pin.kind]} done={t.has(pin.id)} toggle={() => t.toggle(pin.id)} close={() => choose('')} />}
          </div>
        </div>
      </div>
      <p className="aa-credit"><span>Map: {sheet.href ? <a {...to(sheet.href)}>{sheet.credit}<Icon n="ext" /></a> : sheet.credit}</span><span>{big(done)} of {big(total)} found</span></p>
      <div className="aa-pins">
        {asked ? <h3>Places that fit “{asked}”</h3> : <Seg label="List" items={kinds.map(k => [k.id, k.name] as const)} value={list} pick={setList} />}
        {!asked && (kindOf[list].look ? <div className="aa-box aa-look"><Peek key={list} clip={kindOf[list].look} /><div><h3>{kindOf[list].name}</h3><p>{kindOf[list].about}</p></div></div>
          : kindOf[list].about && <p className="aa-note">{kindOf[list].about}</p>)}
        <PinList key={asked ? '' : list} most={most} pins={asked ? found : pins.filter(p => p.kind === list)} group={!asked} kindOf={kindOf} picked={picked} show={id => choose(id, true)} />
        {asked && !found.length && <None clear={() => setQ('')}>No place on the map fits that.</None>}
      </div>
    </div>
  );
}

const More = ({ p }: { p: MapPin }) => <>
  {p.lose && <Missable title={p.lose.title} before={p.lose.before} />}
  <p>{p.how}</p>
  {(p.gets || p.needs) && <dl>{p.gets && <div><dt>You get</dt><dd>{p.gets}</dd></div>}{p.needs && <div><dt>You need</dt><dd>{p.needs}</dd></div>}</dl>}
  {p.more && <a className="aa-link" {...to(p.more[1])}>{p.more[0]}<Icon n="go" /></a>}
</>;

function PinCard({ p, k, done, toggle, close }: { p: MapPin; k: MapKind; done: boolean; toggle: () => void; close: () => void }) {
  const [watch, setWatch] = useState(false), shot = useShot()(p.shot), inside = useRef<HTMLDivElement>(null);
  useEffect(() => { if (watch) inside.current!.scrollTop = 1e4; }, [watch]);  // on a phone the player opens below the words
  return (
    <div className="aa-box aa-pin" role="region" aria-label={p.name}>
      <button type="button" className="aa-x" aria-label="Close" onClick={close}><Icon n="x" /></button>
      <div className="aa-pin-in" ref={inside}>
        {(p.pic ?? k.icon) && <img className="aa-pin-i" src={withBase((p.pic ?? k.icon)!)} alt="" width="48" height="48" decoding="async" />}<small style={{ color: 'var(--lb-ivory)' }}>{k.name}</small><h3>{p.name}</h3>
        {shot && <Shot name={p.shot!} alt={p.name} />}
        <More p={p} />
        {p.video && (watch ? <VideoAt {...p.video} auto /> : <div className="aa-pin-v"><VideoAt {...p.video} /></div>)}
      </div>
      <div className="aa-pin-k"><Key red={!done} icon="check" pressed={done} onClick={toggle}>{done ? 'Found' : 'Found it'}</Key>{p.video && !watch && <Key className="aa-pin-w" onClick={() => setWatch(true)}>Watch the spot</Key>}</div>
    </div>
  );
}

const PinList = memo(function PinList({ pins, picked, group, kindOf, show, most = Infinity }: { pins: readonly MapPin[]; most?: number; picked: string; /** One kind, under its parts. Off in a search, where each row says what it is. */ group: boolean; kindOf: Record<string, MapKind>; show: (id: string) => void }) {
  const t = useTicks(), [all, setAll] = useState(false);
  const row = (p: MapPin) => (
    <li key={p.id} className={(t.has(p.id) ? 'is-done' : '') + (picked === p.id ? ' is-on' : '')}>
      <button type="button" className="aa-tick" aria-pressed={t.has(p.id)} aria-label={'Found: ' + p.name} onClick={() => t.toggle(p.id)}><Icon n="check" /></button>
      <details><summary><span><b>{p.name}</b>{!group && <small>{kindOf[p.kind].name}{p.area && ', ' + p.area}</small>}</span><Icon n="chev" className="aa-chev" /></summary><div className="aa-pin-more"><More p={p} />{p.video && <VideoAt {...p.video} />}</div></details>
      <button type="button" className="aa-go" aria-label={'Show on the map: ' + p.name} onClick={() => show(p.id)}><Icon n="pin" /></button>
    </li>
  );
  const parts = [...new Set(pins.map(p => p.area))];
  if (!group || pins.length < 20 || parts.length < 2 || !parts[0]) return <><ul className="aa-list">{(all || pins.length < most + 5 ? pins : pins.slice(0, most)).map(row)}</ul>{!all && pins.length >= most + 5 && <Key className="aa-more-k" onClick={() => setAll(true)}>Show all {pins.length}</Key>}</>;
  return (
    <div className="aa-parts">
      {parts.map((a, i) => { const own = pins.filter(p => p.area === a); return <Fold key={a} title={a} end={<span className="aa-part-n">{t.count(own.map(p => p.id))}/{own.length}</span>} open={!i}><ul className="aa-list">{own.map(row)}</ul></Fold>; })}
    </div>
  );
});
