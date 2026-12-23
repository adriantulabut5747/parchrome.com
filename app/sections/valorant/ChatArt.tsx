// /valorant/chat-art: the chat art maker (Dec 22 2026 redesign; styles: crosshairs.css for the bench, tools.css).
// The drawing sits in a chat box over a map. Type, Draw and Picture all fill the same grid; the line to paste is under it.
// The address holds ?a=<share code>, the device keeps up to 30 drawings (vl-chatart-saved). One model object holds the
// drawing and the page draws again on request; the canvases are painted straight from it after each draw.
import { useEffect, useLayoutEffect, useReducer, useRef, type ReactNode, type PointerEvent } from 'react';
import { Banner } from './Banner';
import { Icon, Seg, useToast } from './Bench';
import {
  CELL, DEF_W, GLYPHS, LIGHT, MAKER, MAX_ROWS, MAX_W, MIN_W, NAMES, banner, blank, decode, encode, fill, fit, line, loadGallery, paint, paintCards, rowsOf, setBg, setRows, setWidth, store,
  type Art, type Piece,
} from './chatArtLib';
import { u, vars } from './format';
import { Section } from './Section';

const KEY = 'vl-chatart-saved';
const MAX = 30;
export const PASTE = 'In a match press Enter for chat, then paste and send.';
export const FAIL = 'Copy failed. Your browser blocked it, so try again or use another browser.';
type Tool = 'paint' | 'erase' | 'fill';
type Tab = 'type' | 'draw' | 'pic';
interface Saved { name: string; a: string }
const model = () => ({
  art: banner('GG', DEF_W, LIGHT, 0, 2)!.art,
  word: 'GG',
  size: 2,
  tab: 'type' as Tab,
  tool: 'paint' as Tool,
  brush: 0,
  shades: 4,
  invert: false,
  img: null as HTMLImageElement | null,
  undo: [] as string[],
  run: '', // typing and sliding are one Undo step each: which one is going on, and the drawing it started from
  from: null as Art | null,
  last: null as [number, number] | null,
  urlTimer: 0,
  saved: [] as Saved[],
  mine: false,
  ready: undefined as Piece[] | null | undefined, // undefined = loading, null = failed
});

/** Riot doesn't say how many blocks fit a chat row, so the player measures it: blocks in tens, light and dark in turn. */
const RULER = ('█'.repeat(10) + '░'.repeat(10)).repeat(3).slice(0, 50);
/** "Put it in chat", the same on the maker and the gallery. */
export function HowChat({ press, copy, done }: { press: ReactNode } & Pick<ReturnType<typeof useToast>, 'copy' | 'done'>) {
  return (
    <Section id="caHowTitle" title="Put it in chat" last jett="Copy, open chat, paste, send. Do it in the buy phase, not while I'm entering site.">
      <ol className="ct-steps">
        <li>{press}</li>
        <li>In a match, press <b>Enter</b> for team chat, or <b>Shift + Enter</b> for all chat.</li>
        <li>Paste with <b>Ctrl + V</b> and send. Chat breaks the line into rows, and the rows stack into the drawing.</li>
      </ol>
      <div className="xc-check">
        <p><b>Rows come out slanted?</b> We haven't confirmed how many blocks fit one row of Valorant's chat, so 26 is our best guess. Send the test line, count the blocks in its first row (the shade changes every 10), then set <b>Row length</b> in the maker to that number.</p>
        <button type="button" className={'xl-link' + (done === 'ruler' ? ' is-done' : '')} onClick={() => copy(RULER, 'ruler', 'Test line copied. Paste it in chat and count the first row.', FAIL)}>{done === 'ruler' ? 'Copied' : 'Copy test line'}</button>
      </div>
    </Section>
  );
}

export function ChatArt() {
  const mRef = useRef<ReturnType<typeof model> | null>(null);
  const m = (mRef.current ??= model());
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  const { toast, say, copy, done } = useToast();
  const bench = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null);
  const cards = useRef<HTMLDivElement>(null), swatches = useRef<HTMLDivElement>(null);
  const { art } = m;

  const draw = () => {
    const box = stage.current!;
    paint(cv.current!, m.art, Math.min(32, fit(m.art, box.clientWidth - 40, box.clientHeight - 40)), { grid: true });
  };
  useLayoutEffect(draw);
  useLayoutEffect(() => paintCards(cards.current), [m.mine, m.saved, m.ready]);

  /* ---- the drawing: every change can be undone ---- */
  const snap = () => {
    m.run = '';
    m.undo.push(encode(m.art));
    if (m.undo.length > 60) m.undo.shift();
  };
  const during = (k: string) => {
    if (m.run !== k) {
      snap();
      m.run = k;
      m.from = m.art;
    }
    return m.from!;
  };
  function set(a: Art) {
    m.art = a;
    redraw();
    clearTimeout(m.urlTimer);
    m.urlTimer = window.setTimeout(() => history.replaceState(history.state, '', u(MAKER) + '?a=' + encode(m.art)), 250);
  }
  const back = () => {
    const a = decode(m.undo.pop());
    m.run = '';
    if (a) set(a);
  };
  const load = (a: Art, name: string) => {
    snap();
    set(a);
    say({ text: `${name} is loaded.`, undo: back });
    bench.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  };

  /* ---- drawing on the grid: a stroke goes through every cell it crosses ---- */
  const cellAt = (e: PointerEvent): [number, number] | null => {
    const r = cv.current!.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * m.art.w), y = Math.floor(((e.clientY - r.top) / r.height) * rowsOf(m.art));
    return x >= 0 && y >= 0 && x < m.art.w && y < rowsOf(m.art) ? [x, y] : null;
  };
  const put = (x: number, y: number) => { m.art.g[y * m.art.w + x] = m.tool === 'erase' ? m.art.bg : m.brush; };
  const down = (e: PointerEvent) => {
    const c = cellAt(e);
    if (!c) return;
    e.preventDefault();
    snap();
    m.art = { ...m.art, g: m.art.g.slice() }; // the drawing a run started from stays as it was
    if (m.tool === 'fill') {
      fill(m.art, c[0], c[1], m.brush);
      return set(m.art);
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    m.last = c;
    put(c[0], c[1]);
    draw();
  };
  const move = (e: PointerEvent) => {
    const last = m.last, c = last && cellAt(e);
    if (!last || !c) return;
    const n = Math.max(Math.abs(c[0] - last[0]), Math.abs(c[1] - last[1]));
    for (let i = 1; i <= n; i++) put(Math.round(last[0] + ((c[0] - last[0]) * i) / n), Math.round(last[1] + ((c[1] - last[1]) * i) / n));
    m.last = c;
    if (n) draw();
  };
  const up = () => {
    if (!m.last) return;
    m.last = null;
    set(m.art);
  };

  /* ---- Type: the word draws itself as you type ---- */
  const ink = art.bg === 0 ? LIGHT : 0; // letters on a white background are drawn dark
  // a word Big would break in two is drawn small instead
  const letters = (word: string, size: number) => {
    const b = banner(word, m.art.w, m.art.bg, ink, size);
    return size === 2 && b?.split ? { ...banner(word, m.art.w, m.art.bg, ink, 1)!, shrunk: true } : b && { ...b, shrunk: false };
  };
  const type = (word: string, size: number) => {
    m.word = word;
    m.size = size;
    if (!word.trim() && m.run !== 'type') return redraw(); // an empty box never wipes a drawing that wasn't typed
    during('type');
    set(letters(word, size)?.art ?? blank(m.art.w, 5, m.art.bg));
  };
  const perLine = Math.floor((art.w + m.size) / (4 * m.size));
  const typed = letters(m.word, m.size);
  const hint = /[^a-z0-9!?.:\- ]/i.test(m.word) ? 'Only letters, numbers and ! ? . : - can be drawn.' : typed?.cut ? 'Only 3 lines fit, so the rest is left out.'
    : typed?.split ? 'That word is too long for one line, so it breaks.' : typed?.shrunk ? 'Drawn small, so the whole word fits on a line.' : `About ${perLine} letters fit a line, 3 lines at most.`;

  /* ---- Picture: brightness becomes the four shades (or two); the picture never leaves the device ---- */
  const picture = () => {
    const img = m.img;
    if (!img) return redraw();
    const w = m.art.w, rows = Math.max(1, Math.min(MAX_ROWS, Math.round((w * img.naturalHeight) / img.naturalWidth / CELL)));
    const c = Object.assign(document.createElement('canvas'), { width: w, height: rows }).getContext('2d')!;
    c.drawImage(img, 0, 0, w, rows);
    const d = c.getImageData(0, 0, w, rows).data;
    const lum = Array.from({ length: w * rows }, (_, i) => ((0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) * d[i * 4 + 3]) / 255);
    const lo = Math.min(...lum), hi = Math.max(...lum), ramp = m.shades === 4 ? [LIGHT, 2, 1, 0] : [LIGHT, 0];
    during('pic');
    set({ w, bg: LIGHT, g: lum.map(v => {
      const t = hi > lo ? (v - lo) / (hi - lo) : 0;
      return ramp[Math.min(ramp.length - 1, Math.floor((m.invert ? 1 - t : t) * ramp.length))];
    }) });
  };
  const file = (f?: File) => {
    if (!f) return;
    const i = new Image();
    i.onload = () => {
      m.img = i;
      m.run = '';
      picture();
      URL.revokeObjectURL(i.src);
    };
    i.onerror = () => { URL.revokeObjectURL(i.src); say({ text: "That file isn't a picture this browser can open.", bad: true }); };
    i.src = URL.createObjectURL(f);
  };

  /* ---- your drawings, on this device ---- */
  const keep = (list: Saved[]) => { m.saved = list; store.set(KEY, list); redraw(); };
  const code = encode(art);
  const isSaved = m.saved.some(s => s.a === code);
  const save = () => {
    if (isSaved) return say({ text: 'This drawing is already saved.' });
    if (m.saved.length >= MAX) return say({ text: `You have ${MAX} saved drawings. Delete one first.`, bad: true });
    keep([{ name: `My art ${m.saved.length + 1}`, a: code }, ...m.saved]);
    m.mine = true;
    say({ text: 'Saved on this device. Find it below, where you can name it.' });
  };

  useEffect(() => {
    let live = true;
    const a = decode(new URLSearchParams(location.search).get('a'));
    if (a) {
      m.art = a;
      m.word = '';
    }
    m.saved = store.get<Saved[]>(KEY, []).filter(s => s && typeof s.name === 'string' && decode(s.a));
    swatches.current!.querySelectorAll('canvas').forEach(c => paint(c, { w: 1, bg: 3, g: [+c.dataset.g!] }, 12));
    redraw();
    loadGallery()
      .then(d => { m.ready = d.art.slice().sort(() => Math.random() - 0.5).slice(0, 7); })
      .catch(() => { m.ready = null; })
      .then(() => live && redraw());
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !(e.target as Element).matches('input:not([type="range"]), textarea')) {
        e.preventDefault();
        back();
      }
    };
    addEventListener('keydown', key);
    const ro = new ResizeObserver(() => { draw(); paintCards(cards.current); });
    ro.observe(stage.current!);
    return () => {
      live = false;
      ro.disconnect();
      removeEventListener('keydown', key);
      clearTimeout(m.urlTimer);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const swatch = (i: number, on: boolean, pick: () => void) => (
    <button key={i} type="button" className="xc-sw" aria-pressed={on} aria-label={NAMES[i]} title={NAMES[i]} onClick={pick}><canvas data-g={i} /></button>
  );
  const slide = (label: string, small: string, value: number, min: number, max: number, go: (v: number) => void) => (
    <label className="xm-row xc-slide">
      <span>{label}<small>{small}</small></span>
      <input type="range" min={min} max={max} value={value} style={vars({ '--fill': ((value - min) / (max - min)) * 100 + '%' })} onChange={e => go(+e.target.value)} />
      <output>{value}</output>
    </label>
  );
  const pane = (tab: Tab) => ({ className: 'xc-pane', hidden: m.tab !== tab });

  return (
    <>
      <Banner agent="raze" color="#742e1e" title="Chat Art Maker">Type a word, draw or drop in a picture, then paste it in chat.</Banner>

      <div className="xm">
        <div className="xm-bench xc-bench" ref={bench}>
          <section className="xm-view" aria-label="Your drawing">
            <div className="xm-stage xc-stage" ref={stage} style={vars({ '--map': `url('${u('/images/valorant/maps/ascent.webp')}')` })}>
              <canvas ref={cv} role="img" aria-label="Your drawing in the chat box. Press and drag to draw" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
            </div>
            <div className="xc-tools">
              <Seg label="Tool" cls="xt-seg" items={[['paint', 'Paint'], ['erase', 'Erase'], ['fill', 'Fill']] as const} value={m.tool} pick={t => { m.tool = t; redraw(); }} />
              <div className="xm-keys">
                <button type="button" aria-label="Undo" disabled={!m.undo.length} onClick={back}><Icon name="undo" /><span>Undo</span></button>
                <button type="button" aria-label="Clear the drawing" onClick={() => { snap(); set(blank(art.w, rowsOf(art), art.bg)); say({ text: 'Drawing cleared.', undo: back }); }}><Icon name="bin" /><span>Clear</span></button>
              </div>
            </div>
            <div className="xm-code">
              <div className="xm-codebox"><span>Chat line<small>{art.g.length} characters</small></span><output className="xc-line">{line(art)}</output></div>
              <button type="button" className={'xm-copy' + (done === 'art' ? ' is-done' : '')} onClick={() => copy(line(art), 'art', 'Copied. ' + PASTE, FAIL)}>{done === 'art' ? 'Copied' : 'Copy art'}</button>
            </div>
          </section>

          <section className="xm-panel" aria-label="Make the drawing">
            <Seg label="Make it by" cls="xm-parts xc-tabs" items={[['type', 'Type'], ['draw', 'Draw'], ['pic', 'Picture']] as const} value={m.tab} pick={t => { m.tab = t; redraw(); }} />
            <div {...pane('type')}>
              <label className="xt-h" htmlFor="xcWord">Your word</label>
              <input id="xcWord" className="xc-word" type="text" placeholder="GG" maxLength={30} spellCheck="false" autoComplete="off" aria-describedby="xcHint" value={m.word} onChange={e => type(e.target.value, m.size)} />
              <p className="xc-hint" id="xcHint">{hint}</p>
              <h3 className="xt-h">Letter size</h3>
              <Seg label="Letter size" cls="xt-seg" items={[[2, 'Big'], [1, 'Small']] as const} value={m.size} pick={s => type(m.word, s)} />
            </div>
            <div {...pane('draw')} ref={swatches}>
              <h3 className="xt-h">Brush<small>{NAMES[m.brush]}</small></h3>
              <div className="xc-sws" role="group" aria-label="Brush">{[0, 1, 2, 3, 8, 4, 5, 6, 7].map(i => swatch(i, i === m.brush, () => { m.brush = i; if (m.tool === 'erase') m.tool = 'paint'; redraw(); }))}</div>
              <h3 className="xt-h">Background<small>It can't be empty in chat</small></h3>
              <div className="xc-sws" role="group" aria-label="Background">{[3, 2, 1, 0].map(i => swatch(i, i === art.bg, () => { if (i !== art.bg) { snap(); set(setBg(art, i)); } }))}</div>
            </div>
            <div {...pane('pic')}>
              <h3 className="xt-h">Your picture</h3>
              <label className="xl-link xc-file">{m.img ? 'Choose another picture' : 'Choose a picture'}<input type="file" accept="image/*" onChange={e => { file(e.target.files?.[0]); e.target.value = ''; }} /></label>
              <p className="xc-hint">It stays on your device. Simple shapes on a plain background work best.</p>
              <div className="xm-row xc-shades"><span>Shades</span><Seg label="Shades" cls="xt-seg" items={[[2, '2'], [4, '4']] as const} value={m.shades} pick={s => { m.shades = s; picture(); }} /></div>
              <label className="xm-row xm-row--sw"><span>Swap light and dark</span><input type="checkbox" role="switch" checked={m.invert} onChange={() => { m.invert = !m.invert; picture(); }} /></label>
            </div>
            <div className="xe-more">
              {slide('Rows', 'How tall it is', rowsOf(art), 1, MAX_ROWS, v => set(setRows(during('rows'), v)))}
              {slide('Row length', 'Change if slanted', art.w, MIN_W, MAX_W, v => set(setWidth(during('w'), v)))}
            </div>
            <div className="xm-keys xt-keys2">
              <button type="button" onClick={save}><Icon name="save" />{isSaved ? 'Saved' : 'Save'}</button>
              <button type="button" className={done === 'link' ? 'is-done' : undefined} onClick={() => copy(location.origin + u(MAKER) + '?a=' + code, 'link', 'Link copied. It opens this drawing here.', FAIL)}><Icon name="link" />{done === 'link' ? 'Copied' : 'Share'}</button>
            </div>
          </section>
        </div>
      </div>

      <section className="ct-sec xm-starts" aria-labelledby="xcStarts">
        <div className="xm-bar">
          <h2 className="ct-title" id="xcStarts">{m.mine ? 'Your drawings' : 'Start from one of these'}</h2>
          <Seg label="Which drawings" items={[['ready', 'Ready-made'], ['mine', 'Saved' + (m.saved.length ? ' ' + m.saved.length : '')]] as const} value={m.mine ? 'mine' : 'ready'} pick={v => { m.mine = v === 'mine'; redraw(); }} />
        </div>
        <div className="xm-cards xc-cards" ref={cards}>
          {m.mine && m.saved.map((s, i) => (
            <div className="xm-card" key={s.name + s.a}>
              <button type="button" className="xm-pic" aria-label={`Load ${s.name}`} aria-pressed={s.a === code} onClick={() => load(decode(s.a)!, s.name)}><canvas data-a={s.a} /></button>
              <input defaultValue={s.name} maxLength={24} spellCheck="false" aria-label={`Name of ${s.name}`} onKeyDown={e => e.key === 'Enter' && e.currentTarget.blur()}
                onBlur={e => { const n = e.target.value.trim(); if (n && n !== s.name) keep(m.saved.map((o, j) => (j === i ? { ...o, name: n } : o))); else e.target.value = s.name; }} />
              <button type="button" className="xm-del" aria-label={`Delete ${s.name}`} onClick={() => { const all = m.saved; keep(all.filter((_, j) => j !== i)); say({ text: `${s.name} deleted.`, undo: () => keep(all) }); }}><Icon name="x" /></button>
            </div>
          ))}
          {m.mine && !m.saved.length && <p className="xm-none">Nothing saved yet. Press <b>Save</b> to keep the drawing you're making on this device.</p>}
          {!m.mine && (m.ready === undefined ? Array.from({ length: 7 }, (_, i) => <div className="xm-card" key={i} aria-hidden="true"><span className="xm-pic" /><b>&nbsp;</b></div>) : m.ready?.map(p => (
            <div className="xm-card" key={p.id}>
              <button type="button" className="xm-pic" aria-label={`Load ${p.name}`} aria-pressed={encode(p.a) === code} onClick={() => load(p.a, p.name)}><canvas data-a={encode(p.a)} /></button>
              <b aria-hidden="true">{p.name}</b>
            </div>
          )))}
          {!m.mine && <a className="xm-card xm-more" href={u('/valorant/chat-art-gallery')}><span className="xm-pic"><Icon name="next" /></span><b>See them all</b></a>}
        </div>
      </section>

      {toast}

      <HowChat press={<>Press <b>Copy art</b> under your drawing.</>} copy={copy} done={done} />
    </>
  );
}
