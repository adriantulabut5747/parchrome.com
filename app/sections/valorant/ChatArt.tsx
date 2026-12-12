// /valorant/chat-art: the chat art maker. Ported from valorant-chatart.js (Oct 30 2026).
// Grid (left) + chat preview; the panel (right) = Draw / Text / Picture + the line. The address
// holds ?a=<share code>, the device keeps up to 30 drawings (vl-chatart-saved). Like the crosshair
// maker, one model object holds the drawing and the page draws again on request; the canvases are
// painted straight from it after each draw.
import { Fragment, useEffect, useLayoutEffect, useReducer, useRef } from 'react';
import type { FormEvent, PointerEvent as RPointerEvent, ReactNode } from 'react';
import { copyText } from './crosshair';
import {
  CELL, COPY_FAIL, DEF_W, GLYPHS, LIGHT, MAKER, MAX_ROWS, MAX_W, MIN_W, NAMES, banner, blank, chars, decode, encode, fill, fit, line, loadGallery, paint, paintCards, rowsOf, setRows, setWidth, store,
} from './chatart';
import type { Art, Piece } from './chatart';
import { useFlash } from './flash';
import { u } from './format';
import { JettSays, Section } from './Section';

const KEY = 'vl-chatart-saved';
interface Saved { name: string; a: string }
interface Model {
  art: Art;
  brush: number;
  tool: string;
  size: number;
  shades: number;
  invert: boolean;
  img: HTMLImageElement | null;
  undo: string[];
  tab: string;
  bgShown: number; // the pressed "Empty cells" swatch, set where the old page set it
  msg: string;
  bad: boolean;
  saved: Saved[];
  teaser: Piece[] | null | undefined; // undefined = loading, null = failed
  last: [number, number] | null;
  urlTimer: number;
}
function model(): Model {
  const art = banner('GG', DEF_W, LIGHT, 0, 2)!.art;
  return {
    art, brush: 0, tool: 'paint', size: 2, shades: 4, invert: false, img: null, undo: [], tab: 'draw', bgShown: art.bg,
    msg: '', bad: false, saved: [], teaser: undefined, last: null, urlTimer: 0,
  };
}

/** A card: the drawing in a well, name, line under it, keys. */
export function Card({ name, sub, a, children }: { name: string; sub: string; a: Art; children: ReactNode }) {
  return (
    <article className="ca-card">
      <div className="ca-card-pic"><canvas data-a={encode(a)} role="img" aria-label={name} /></div>
      <div className="ca-card-txt"><b>{name}</b><small>{sub}</small></div>
      <div className="ca-card-keys">{children}</div>
    </article>
  );
}

/** The four segment groups: one pressed button each. */
function Seg({ id, cls = 'gs-seg', label, attr, items, value, pick }: { id: string; cls?: string; label: string; attr: string; items: Array<[string, string]>; value: string; pick: (v: string) => void }) {
  return (
    <div className={cls} id={id} role="group" aria-label={label}>
      {items.map(([v, text], i) => (
        <Fragment key={v}>
          {i > 0 && ' '}
          <button type="button" {...{ [attr]: v }} aria-pressed={v === value} onClick={() => pick(v)}>{text}</button>
        </Fragment>
      ))}
    </div>
  );
}

export function ChatArt() {
  const mRef = useRef<Model | null>(null);
  if (!mRef.current) mRef.current = model();
  const m = mRef.current;
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  const { flash, label, cls } = useFlash();
  const stageRef = useRef<HTMLDivElement>(null);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const prevRef = useRef<HTMLCanvasElement>(null);
  const prevBoxRef = useRef<HTMLDivElement>(null);
  const icoRef = useRef<HTMLCanvasElement>(null);
  const wRef = useRef<HTMLInputElement>(null);
  const textRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const savedRef = useRef<HTMLDivElement>(null);
  const teaserRef = useRef<HTMLDivElement>(null);
  const sws = useRef<HTMLDivElement>(null);

  // the grid, the chat preview and the banner well, painted after every draw
  useLayoutEffect(() => {
    const art = m.art;
    const cw = Math.max(6, Math.min(32, fit(art, stageRef.current!.clientWidth - 24, Math.min(560, innerHeight * 0.62))));
    paint(cvRef.current!, art, cw, { ground: '#0b0c0e', grid: true });
    paint(prevRef.current!, art, Math.max(3, Math.min(7, fit(art, prevBoxRef.current!.clientWidth - 28, 400))));
    paint(icoRef.current!, art, fit(art, 92, 92));
    wRef.current!.value = String(art.w);
  });
  // the cards paint once they're on the page
  useLayoutEffect(() => paintCards(savedRef.current), [m.saved]); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => paintCards(teaserRef.current), [m.teaser]); // eslint-disable-line react-hooks/exhaustive-deps

  const say = (t: string, bad?: boolean) => {
    m.msg = t || '';
    m.bad = !!bad;
    redraw();
  };
  const copy = (text: string, id: string, done?: string) => copyText(text, () => flash(id, done), () => say(COPY_FAIL, true));
  const snap = () => {
    m.undo.push(encode(m.art));
    if (m.undo.length > 60) m.undo.shift();
  };
  function changed() {
    redraw();
    clearTimeout(m.urlTimer);
    m.urlTimer = window.setTimeout(() => history.replaceState(history.state, '', u(MAKER) + '?a=' + encode(m.art)), 250);
  }
  function load(a: Art, from?: string) {
    snap();
    m.art = a;
    changed();
    say(from ? from + ' loaded.' : '');
  }
  const toTitle = () => document.getElementById('caTitle')?.scrollIntoView({ behavior: 'smooth' });
  const back = () => {
    if (m.undo.length) {
      const a = decode(m.undo.pop());
      if (a) m.art = a;
      changed();
    }
  };

  /* drawing on the grid: paint / erase / fill, a stroke draws through every cell it crosses */
  const cellAt = (e: RPointerEvent<HTMLCanvasElement>): [number, number] | null => {
    const r = cvRef.current!.getBoundingClientRect();
    const a = m.art;
    const x = Math.floor(((e.clientX - r.left) / r.width) * a.w);
    const y = Math.floor(((e.clientY - r.top) / r.height) * rowsOf(a));
    return x >= 0 && y >= 0 && x < a.w && y < rowsOf(a) ? [x, y] : null;
  };
  const put = (x: number, y: number) => {
    m.art.g[y * m.art.w + x] = m.tool === 'erase' ? m.art.bg : m.brush;
  };
  function down(e: RPointerEvent<HTMLCanvasElement>) {
    const c = cellAt(e);
    if (!c) return;
    e.preventDefault();
    snap();
    if (m.tool === 'fill') {
      fill(m.art, c[0], c[1], m.brush);
      changed();
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    m.last = c;
    put(c[0], c[1]);
    redraw();
  }
  function move(e: RPointerEvent<HTMLCanvasElement>) {
    const last = m.last;
    if (!last) return;
    const c = cellAt(e);
    if (!c) return;
    const n = Math.max(Math.abs(c[0] - last[0]), Math.abs(c[1] - last[1]));
    for (let i = 1; i <= n; i++) put(Math.round(last[0] + ((c[0] - last[0]) * i) / n), Math.round(last[1] + ((c[1] - last[1]) * i) / n));
    m.last = c;
    if (n) redraw();
  }
  const stop = () => {
    if (m.last) {
      m.last = null;
      changed();
    }
  };

  /* the panel */
  function pickBg(nb: number) {
    if (nb === m.art.bg) return;
    snap();
    const a = m.art;
    m.art = { w: a.w, bg: nb, g: a.g.map(v => (v === a.bg ? nb : v)) };
    m.bgShown = nb;
    changed();
  }
  function pickBrush(i: number) {
    m.brush = i;
    if (m.tool === 'erase') m.tool = 'paint';
    redraw();
  }
  const rows = (n: number) => {
    const r = rowsOf(m.art);
    if (n < 0 ? r > 1 : r < MAX_ROWS) {
      snap();
      m.art = setRows(m.art, r + n);
      changed();
    }
  };
  function clear() {
    snap();
    m.art = blank(m.art.w, rowsOf(m.art), m.art.bg);
    changed();
    say('Grid cleared. Undo brings it back.');
  }
  // Text: a banner in the brush glyph
  function text(e: FormEvent) {
    e.preventDefault();
    const b = banner(textRef.current!.value, m.art.w, m.art.bg, m.brush, m.size);
    if (!b) {
      say('Type a word first: letters, numbers and ! ? . : - only.', true);
      return;
    }
    load(b.art);
    say(b.cut ? 'Only 3 lines fit: the rest was left out.' : 'Banner made. Draw on it or copy it.', b.cut);
  }
  // Picture: brightness -> the four shades (or full + light), the picture never leaves the device
  function picture() {
    const img = m.img!;
    const w = m.art.w;
    const rws = Math.max(1, Math.min(MAX_ROWS, Math.round((w * img.naturalHeight) / img.naturalWidth / CELL)));
    const c = document.createElement('canvas');
    c.width = w;
    c.height = rws;
    const x = c.getContext('2d')!;
    x.drawImage(img, 0, 0, w, rws);
    const d = x.getImageData(0, 0, w, rws).data;
    const lum: number[] = [];
    for (let i = 0; i < d.length; i += 4) lum.push(((0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) * d[i + 3]) / 255);
    const lo = Math.min(...lum);
    const hi = Math.max(...lum);
    const ramp = m.shades === 4 ? [LIGHT, 2, 1, 0] : [LIGHT, 0];
    snap();
    m.art = {
      w,
      bg: LIGHT,
      g: lum.map(v => {
        let t = hi > lo ? (v - lo) / (hi - lo) : 0;
        if (m.invert) t = 1 - t;
        return ramp[Math.min(ramp.length - 1, Math.floor(t * ramp.length))];
      }),
    };
    m.bgShown = LIGHT;
    changed();
  }
  function file() {
    const f = fileRef.current!.files?.[0];
    if (!f) return;
    const i = new Image();
    i.onload = () => {
      m.img = i;
      picture();
      say('Picture turned into chat art. Try 2 shades for bolder lines.');
      URL.revokeObjectURL(i.src);
    };
    i.onerror = () => say("That file isn't a picture this browser can open.", true);
    i.src = URL.createObjectURL(f);
  }

  /* your art: saved on this device */
  function setSaved(list: Saved[]) {
    m.saved = list;
    store.set(KEY, list);
    redraw();
  }
  function save(e: FormEvent) {
    e.preventDefault();
    const box = nameRef.current!;
    const name = box.value.trim().slice(0, 24) || 'My art ' + (m.saved.length + 1);
    const list = [{ name, a: encode(m.art) }, ...m.saved].slice(0, 30);
    box.value = '';
    setSaved(list);
  }

  /* go */
  useEffect(() => {
    let live = true;
    const a = decode(new URLSearchParams(location.search).get('a'));
    if (a) {
      m.art = a;
      m.bgShown = a.bg;
    }
    m.saved = store.get<Saved[]>(KEY, []).filter(s => s && typeof s.name === 'string' && decode(s.a));
    sws.current!.closest('.ca-panel')!.querySelectorAll<HTMLCanvasElement>('.ca-sw canvas').forEach(c => paint(c, { w: 1, bg: 3, g: [+c.dataset.g!] }, 14));
    redraw();
    // from the gallery: 4 random pieces, Edit loads in place
    loadGallery()
      .then(d => {
        if (!live) return;
        m.teaser = d.art.slice().sort(() => Math.random() - 0.5).slice(0, 4);
        redraw();
      })
      .catch(() => {
        if (!live) return;
        m.teaser = null;
        redraw();
      });
    const wBox = wRef.current!;
    const width = () => {
      const w = Math.max(MIN_W, Math.min(MAX_W, Math.round(+wBox.value) || DEF_W));
      if (w === m.art.w) {
        wBox.value = String(w);
        return;
      }
      snap();
      m.art = setWidth(m.art, w);
      changed();
    };
    wBox.addEventListener('change', width);
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !/^(INPUT|TEXTAREA)$/.test((e.target as Element).tagName)) {
        e.preventDefault();
        back();
      }
    };
    addEventListener('keydown', key);
    // phones fire resize when the address bar moves: only a new width paints again
    let lastW = innerWidth;
    let t = 0;
    const resize = () => {
      if (innerWidth === lastW) return;
      lastW = innerWidth;
      clearTimeout(t);
      t = window.setTimeout(() => {
        paintCards(document);
        redraw();
      }, 150);
    };
    addEventListener('resize', resize);
    return () => {
      live = false;
      wBox.removeEventListener('change', width);
      removeEventListener('keydown', key);
      removeEventListener('resize', resize);
      clearTimeout(t);
      clearTimeout(m.urlTimer);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const art = m.art;
  const sw = (i: number, attr: string, pressed: boolean, pick: (i: number) => void) => (
    <button key={i} type="button" className="ca-sw" {...{ [attr]: i }} aria-pressed={pressed} title={`${NAMES[i]} ${GLYPHS[i]}`} onClick={() => pick(i)}>
      <canvas data-g={i} />
    </button>
  );

  return (
    <>
      <header className="cb" aria-labelledby="cbTitle">
        <span className="cb-art" aria-hidden="true" />{' '}
        {/* the well draws YOUR drawing, live */}
        <span className="cb-ico" aria-hidden="true"><canvas id="cbIco" ref={icoRef} /></span>{' '}
        <div className="cb-copy">
          <p className="cb-kicker">Valorant</p>
          <h1 className="cb-title" id="cbTitle">Chat Art Maker</h1>
          <p className="cb-text">Draw on the grid, type a banner or drop in a picture, then paste the line into chat.</p>
          <div className="cb-strip">
            <span className="cb-fact"><small>Width</small><b id="cbW">{art.w}</b><em>Unverified in game</em></span>{' '}
            <span className="cb-fact"><small>Characters</small><b id="cbLen">{art.g.length}</b><em>In your drawing</em></span>{' '}
            <span className="cb-fact"><small>Saved</small><b id="cbSaved">{m.saved.length}</b><em>On this device</em></span>
          </div>
        </div>
      </header>
      <section className="ct-sec" aria-labelledby="caTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="caTitle">Chat art maker</h2>
          <JettSays>Draw on the grid or type a word, then copy the line and paste it in chat. Make it pretty, I'll be too fast to read it anyway!</JettSays>
        </header>
        <div className="ca-grid">
          <div className="ca-left">
            <div className="ca-stage" id="caStage" ref={stageRef}>
              <canvas id="caCanvas" ref={cvRef} aria-label="Drawing grid: press and drag to draw" onPointerDown={down} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} />
            </div>
            <div className="ca-tools">
              <Seg id="caTool" label="Tool" attr="data-tool" items={[['paint', 'Paint'], ['erase', 'Erase'], ['fill', 'Fill']]} value={m.tool} pick={t => { m.tool = t; redraw(); }} />
              <div className="ca-tools-keys">
                <button type="button" className="ca-key" id="caUndo" title="Undo (Ctrl + Z)" disabled={!m.undo.length} onClick={back}>Undo</button>{' '}
                <button type="button" className="ca-key" id="caClear" onClick={clear}>Clear</button>
              </div>
            </div>
            <div className="ca-chat" id="caPreviewBox" ref={prevBoxRef}>
              <div className="ca-chat-head">
                <span>Chat preview</span>
                <small>A new row every <span id="caWrap">{art.w}</span> characters</small>
              </div>
              <div className="ca-chat-box"><canvas id="caPreview" ref={prevRef} role="img" aria-label="Your drawing in the chat box" /></div>
            </div>
          </div>
          <div className="ca-panel">
            <Seg id="caTabs" cls="gs-seg ca-tabs" label="Make it by" attr="data-tab" items={[['draw', 'Draw'], ['text', 'Text'], ['pic', 'Picture']]} value={m.tab} pick={t => { m.tab = t; redraw(); }} />
            <div className="ca-pane" data-pane="draw" hidden={m.tab !== 'draw'}>
              <div className="ca-row">
                <span className="ca-lab">Brush</span>
                <div className="ca-sws" id="caBrush" role="group" aria-label="Brush" ref={sws}>{GLYPHS.map((_, i) => sw(i, 'data-brush', i === m.brush, pickBrush))}</div>
              </div>
              <div className="ca-row">
                <span className="ca-lab">Empty cells</span>
                <div className="ca-sws" id="caBg" role="group" aria-label="Empty cells">{[3, 2, 1, 0].map(i => sw(i, 'data-bg', i === m.bgShown, pickBg))}</div>
                <p className="ca-hint">Chat can drop spaces, so empty cells are drawn with a shade too.</p>
              </div>
              <div className="ca-row">
                <label className="ca-lab" htmlFor="caW">Width<em>Unverified</em></label>
                <input className="ca-num" id="caW" ref={wRef} type="number" min="12" max="40" step="1" defaultValue="26" />{' '}
                <p className="ca-hint">If the rows come out slanted in game, change this until they line up.</p>
              </div>
              <div className="ca-row">
                <span className="ca-lab">Rows</span>{' '}
                <div className="ca-step">
                  <button type="button" className="ca-key" id="caRowsLess" aria-label="One row less" onClick={() => rows(-1)}>−</button>
                  <output id="caRows">{rowsOf(art)}</output>
                  <button type="button" className="ca-key" id="caRowsMore" aria-label="One row more" onClick={() => rows(1)}>+</button>
                </div>
              </div>
            </div>
            <div className="ca-pane" data-pane="text" hidden={m.tab !== 'text'}>
              <div className="ca-row">
                <form className="ca-form" id="caText" autoComplete="off" onSubmit={text}>
                  <label className="ca-sr" htmlFor="caTextIn">Word or short line</label>{' '}
                  <input className="ca-in" id="caTextIn" ref={textRef} type="text" placeholder="Type a word, like GG" maxLength={30} spellCheck="false" />{' '}
                  <button type="submit" className="ca-key">Make</button>
                </form>
                <p className="ca-hint">Drawn in your brush from the Draw tab. Letters, numbers and ! ? . : - only. It replaces the grid; Undo brings it back.</p>
              </div>
              <div className="ca-row">
                <span className="ca-lab">Letter size</span>{' '}
                <Seg id="caSize" label="Letter size" attr="data-size" items={[['1', 'Small'], ['2', 'Big']]} value={String(m.size)} pick={s => { m.size = +s; redraw(); }} />
                <p className="ca-hint">Big fits 3 letters a line, Small fits 6.</p>
              </div>
            </div>
            <div className="ca-pane" data-pane="pic" hidden={m.tab !== 'pic'}>
              <div className="ca-row">
                <span className="ca-lab">Picture</span>{' '}
                <label className="ca-key ca-file">Choose a picture<input id="caFile" ref={fileRef} type="file" accept="image/*" onChange={file} /></label>{' '}
                <p className="ca-hint">It stays on your device. Simple shapes on a plain background work best.</p>
              </div>
              <div className="ca-row">
                <span className="ca-lab">Shades</span>{' '}
                <Seg id="caShades" label="Shades" attr="data-shades" items={[['2', '2'], ['4', '4']]} value={String(m.shades)} pick={s => { m.shades = +s; redraw(); if (m.img) picture(); }} />
              </div>
              <div className="ca-row">
                <span className="ca-lab" id="caInvertLab">Swap light and dark</span>{' '}
                <button type="button" className="ca-tog" id="caInvert" role="switch" aria-checked={m.invert} aria-labelledby="caInvertLab" onClick={() => { m.invert = !m.invert; redraw(); if (m.img) picture(); }}><i /></button>
              </div>
            </div>
            <div className="ca-dock">
              <div className="ca-dock-head">
                <span>Chat line</span>
                <small id="caLen">{chars(art)}</small>
              </div>{' '}
              <output className="ca-line" id="caLine">{line(art)}</output>{' '}
              <button type="button" className={cls('copy', 'ct-key ca-copy')} id="caCopy" onClick={() => copy(line(m.art), 'copy')}>{label('copy', 'Copy art')}</button>{' '}
              <button type="button" className={cls('share', 'ca-key')} id="caShare" title="Copy a link to this drawing" onClick={() => copy(location.origin + u(MAKER) + '?a=' + encode(m.art), 'share', 'Link copied')}>{label('share', 'Copy link')}</button>{' '}
              <p className={m.bad ? 'ca-msg is-bad' : 'ca-msg'} id="caMsg" role="status">{m.msg}</p>
            </div>
          </div>
        </div>
      </section>
      <Section id="caSaveTitle" title="Your art" jett="Name your drawing and save it to load it again later. It stays on this device only, so don't go clearing it mid-match.">
        <form className="ca-saveform" id="caSaveForm" autoComplete="off" onSubmit={save}>
          <label className="ca-sr" htmlFor="caName">Name this drawing</label>{' '}
          <input className="ca-in" id="caName" ref={nameRef} type="text" placeholder="Name this drawing" maxLength={24} spellCheck="false" />{' '}
          <button type="submit" className="ca-key">Save</button>
        </form>
        <div className="ca-cards" id="caSaved" ref={savedRef}>
          {m.saved.length ? (
            m.saved.map((s, i) => {
              const a = decode(s.a)!;
              return (
                <Card key={i + s.a + s.name} name={s.name} sub={chars(a)} a={a}>
                  <button type="button" className="ca-key" data-load={i} onClick={() => { load(decode(s.a)!, s.name); toTitle(); }}>Load</button>
                  <button type="button" className={cls('s' + i, 'ca-key')} data-copy={i} onClick={() => copy(line(a), 's' + i)}>{label('s' + i, 'Copy')}</button>
                  <button type="button" className="ca-key ca-key--x" data-del={i} aria-label={`Delete ${s.name}`} onClick={() => setSaved(m.saved.filter(x => x !== s))}>×</button>
                </Card>
              );
            })
          ) : (
            <p className="ca-empty">Nothing saved yet. Name your drawing above and press Save.</p>
          )}
        </div>
      </Section>
      <section className="ct-sec" id="caTeaserSec" aria-labelledby="caTeaserTitle" hidden={m.teaser === null}>
        <header className="ct-head">
          <h2 className="ct-title" id="caTeaserTitle">From the gallery</h2>
          <JettSays>Copy one of these as it is, or press Edit to change it in the maker. Taking a shortcut? Smart. I like you.</JettSays>
        </header>
        <div className="ca-cards" id="caTeaser" ref={teaserRef}>
          {m.teaser?.map((p, i) => (
            <Card key={p.id} name={p.name} sub={p.cat} a={p.a}>
              <button type="button" className={cls('t' + i, 'ca-key')} data-copy={i} onClick={() => copy(line(p.a), 't' + i)}>{label('t' + i, 'Copy')}</button>
              <button type="button" className="ca-key" data-edit={i} onClick={() => { load(setWidth(p.a, m.art.w), p.name); toTitle(); }}>Edit</button>
            </Card>
          ))}
        </div>
        <div className="ca-more"><a className="ca-key" href={u('/valorant/chat-art-gallery')}>See the whole gallery</a></div>
      </section>
      <Section id="caHowTitle" title="Put it in chat" last jett="Copy, open chat, paste, send. Do it in the buy phase, not while I'm entering site.">
        <ol className="ct-steps">
          <li>Press <b>Copy art</b> under the maker, or <b>Copy</b> on any gallery card.</li>
          <li>In a match, press <b>Enter</b> to open team chat, or <b>Shift + Enter</b> for all chat.</li>
          <li>Paste with <b>Ctrl + V</b> and send. Chat breaks the line into rows, and the rows stack into your drawing.</li>
        </ol>
        <p className="ct-note"><b>Unverified</b>The 26 width hasn't been checked in game yet. If the rows come out slanted, change Width in the Draw tab until they line up.</p>
      </Section>
    </>
  );
}
