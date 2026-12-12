// /valorant/crosshairs: the crosshair maker. Ported from valorant-crosshairs.js (Oct 30 2026).
// The stage (left) draws the code on a texture or map shot; the panel (right) edits the primary
// crosshair the way the game's Crosshair tab does. The address holds ?c=<code>, the device keeps
// the background (vl-xh-bg) and up to 48 saved crosshairs (vl-xh-saved).
//
// Like the roulette, the page keeps one model object and draws again on request: the canvases
// are painted straight from it, and the panel's rows are drawn from a copy taken when the panel
// is redrawn (a toggle, a colour, a tab, a load), so a slider being dragged keeps its place and
// its twin box is set by hand, as on the old page.
import { Fragment, memo, useEffect, useLayoutEffect, useReducer, useRef } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { u, vars } from './format';
import { JettSays, Section } from './Section';
import {
  BGS, COLORS, COPY_FAIL, build, carries, clone, colorOf, copyText, dpr, drawBg, drawCards, drawCross, drawIcon, ok, on, parse, rank, savedBg, store, val, whenPictureLoads,
} from './crosshair';
import type { Bg, Cross } from './crosshair';

// Parchrome's own starters (made in this maker, nobody's settings)
const STARTERS: Array<[string, string]> = [
  ['Default', '0'],
  ['Small cross', '0;P;h;0;0l;4;0o;2;0a;1;0f;0;1b;0'],
  ['Cyan cross', '0;P;c;5;h;0;0l;4;0o;2;0a;1;0f;0;1b;0'],
  ['Dot', '0;P;c;5;h;0;d;1;z;4;0b;0;1b;0'],
  ['Plus and dot', '0;P;c;1;o;1;d;1;0l;3;0o;3;0a;1;0f;0;1b;0'],
  ['Wide gap', '0;P;o;1;0l;5;0o;6;0a;1;0f;0;1b;0'],
  ['Pink plus', '0;P;c;8;u;FF66CCFF;h;0;0l;3;0o;1;0a;1;0f;0;1b;0'],
  ['Two rings', '0;P;c;4;h;0;f;0;0l;3;0o;2;0a;1;0f;0;1l;2;1o;6;1a;0.5;1m;0;1f;0'],
];

type Row =
  | { head: string }
  | { color: true }
  | { tog: string; label: string; when?: string[] }
  | { num: string; label: string; min: number; max: number; step: number; when?: string[] };
type NumRow = Extract<Row, { num: string }>;

const ROWS_LINE = (p: string, name: string): Row[] => [
  { tog: p + 'b', label: 'Show ' + name },
  { num: p + 'a', label: 'Opacity', min: 0, max: 1, step: 0.01, when: [p + 'b'] },
  { num: p + 'l', label: 'Length', min: 0, max: 20, step: 1, when: [p + 'b'] },
  { tog: p + 'g', label: 'Separate vertical length', when: [p + 'b'] },
  { num: p + 'v', label: 'Vertical length', min: 0, max: 20, step: 1, when: [p + 'b', p + 'g'] },
  { num: p + 't', label: 'Thickness', min: 0, max: 10, step: 1, when: [p + 'b'] },
  { num: p + 'o', label: 'Offset', min: 0, max: 20, step: 1, when: [p + 'b'] },
  { head: 'Error' },
  { tog: p + 'm', label: 'Movement error', when: [p + 'b'] },
  { tog: p + 'f', label: 'Firing error', when: [p + 'b'] },
];
const TABS: Array<[string, Row[]]> = [
  [
    'Crosshair',
    [
      { color: true },
      { head: 'Outlines' },
      { tog: 'h', label: 'Outlines' },
      { num: 'o', label: 'Opacity', min: 0, max: 1, step: 0.01, when: ['h'] },
      { num: 't', label: 'Thickness', min: 1, max: 6, step: 1, when: ['h'] },
      { head: 'Center dot' },
      { tog: 'd', label: 'Center dot' },
      { num: 'a', label: 'Opacity', min: 0, max: 1, step: 0.01, when: ['d'] },
      { num: 'z', label: 'Thickness', min: 1, max: 6, step: 1, when: ['d'] },
      { head: 'Firing' },
      { tog: 'f', label: 'Fade with firing error' },
    ],
  ],
  ['Inner lines', ROWS_LINE('0', 'inner lines')],
  ['Outer lines', ROWS_LINE('1', 'outer lines')],
];

// "Inside the code": names for every key we can name; the rest say "kept as is"
const NAMES: Record<string, string> = {
  c: 'Colour', u: 'Custom colour', h: 'Outlines', t: 'Outline thickness', o: 'Outline opacity',
  d: 'Center dot', z: 'Center dot thickness', a: 'Center dot opacity', f: 'Fade with firing error',
};
const LNAMES: Record<string, string> = {
  b: 'Show', t: 'Thickness', l: 'Length', v: 'Vertical length', g: 'Separate vertical length',
  o: 'Offset', a: 'Opacity', m: 'Movement error', f: 'Firing error',
};
const SNAMES: Record<string, string> = { c: 'Dot colour', s: 'Dot size', o: 'Dot opacity', t: 'Custom dot colour' };
const TOGS = new Set(['h', 'd', 'f', '0b', '0g', '0m', '0f', '1b', '1g', '1m', '1f']);

// the game writes opacities with up to 3 decimals; whole numbers stay whole
const fmt = (v: number, step: number) => (step < 1 ? String(Math.round(v * 1000) / 1000) : String(Math.round(v)));
const rowOf = (k: string) => TABS.flatMap(t => t[1]).find((r): r is NumRow => 'num' in r && r.num === k);
const fillOf = (v: number, r: NumRow) => ((v - r.min) / (r.max - r.min)) * 100;
const dot = (hex: string) => <i className="xh-dot" style={vars({ '--c': '#' + hex })} />;

interface Saved { n: string; c: string }
interface Model {
  x: Cross;
  tab: number;
  zoom: number;
  zoomTag: string;
  test: string;
  testTag: string;
  err: { move: number; fire: number };
  bg: Bg;
  bgGroup: Bg['group'];
  saved: Saved[];
  panel: { x: Cross; tab: number; gen: number };
  msg: string;
  bad: boolean;
  patch: string | null;
  flash: Record<string, string>;
  raf: number;
  urlTimer: number;
}
function model(): Model {
  const x = parse('0');
  return {
    x, tab: 0, zoom: 2, zoomTag: '2x zoom', test: 'still', testTag: '', err: { move: 0, fire: 0 },
    bg: BGS[0], bgGroup: BGS[0].group, saved: [], panel: { x: clone(x), tab: 0, gen: 0 },
    msg: '', bad: false, patch: null, flash: {}, raf: 0, urlTimer: 0,
  };
}

// ?c=<code> with its semicolons left readable (they're legal in a query)
const linkTo = (code: string, hash?: boolean) => location.pathname + (code === '0' ? '' : '?c=' + code) + (hash ? location.hash : '');

export function Crosshairs() {
  const mRef = useRef<Model | null>(null);
  if (!mRef.current) mRef.current = model();
  const m = mRef.current;
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  const stageRef = useRef<HTMLDivElement>(null);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const icoRef = useRef<HTMLCanvasElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);
  const startersRef = useRef<HTMLDivElement>(null);
  const savedRef = useRef<HTMLDivElement>(null);
  const pasteRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const timers = useRef<Record<string, number>>({});
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- drawing ---- */
  function drawStage() {
    const cv = cvRef.current;
    if (!cv) return;
    const W = cv.width;
    const H = cv.height;
    if (!W) return;
    // 1x = real size: one game pixel per screen pixel and the map at a 1080p screen's scale,
    // so the box shows the middle of your monitor; 2x-8x magnify both
    const k = dpr() * m.zoom;
    const ctx = cv.getContext('2d')!;
    drawBg(ctx, m.bg, W, H, 1080 * k, k);
    drawCross(ctx, m.x, Math.floor(W / 2), Math.floor(H / 2), k, m.err);
  }
  const allCards = () => {
    drawCards(startersRef.current, m.bg);
    drawCards(savedRef.current, m.bg);
  };
  const drawAll = () => {
    drawStage();
    allCards();
  };

  // walk = the lines push out and bob; spray = they kick out per shot and settle back
  function loop(t: number) {
    const s = t / 1000;
    if (m.test === 'walk') m.err = { move: 0.85 + 0.15 * Math.sin(s * 9), fire: 0 };
    else if (m.test === 'spray') m.err = { move: 0, fire: Math.min(1, 0.35 + 0.65 * (1 - ((s * 10) % 1))) };
    drawStage();
    m.raf = m.test !== 'still' && !still() ? requestAnimationFrame(loop) : 0;
  }
  function setTest(v: string) {
    m.test = v;
    cancelAnimationFrame(m.raf);
    m.err = v === 'walk' ? { move: 1, fire: 0 } : v === 'spray' ? { move: 0, fire: 1 } : { move: 0, fire: 0 };
    m.testTag = v === 'walk' ? 'Walking' : 'Spraying';
    redraw();
    if (v !== 'still' && !still()) m.raf = requestAnimationFrame(loop);
    else drawStage();
  }
  function setZoom(z: number) {
    m.zoom = z;
    m.zoomTag = z === 1 ? 'Real size' : z + 'x zoom';
    redraw();
    drawStage();
  }

  /* ---- panel and code ---- */
  function renderRows() {
    m.panel = { x: clone(m.x), tab: m.tab, gen: m.panel.gen + 1 };
  }
  function changed(redrawPanel: boolean) {
    if (redrawPanel) renderRows();
    redraw();
    drawStage();
    if (icoRef.current) drawIcon(icoRef.current, m.x);
    // the address always holds the crosshair: reload keeps it, Link shares it
    clearTimeout(m.urlTimer);
    m.urlTimer = window.setTimeout(() => history.replaceState(history.state, '', linkTo(build(m.x), true)), 250);
  }
  function say(msg: string, bad?: boolean) {
    m.msg = msg;
    m.bad = !!bad;
    redraw();
  }
  function copy(text: string, id: string, done = 'Copied') {
    copyText(
      text,
      () => {
        m.flash = { ...m.flash, [id]: done };
        redraw();
        clearTimeout(timers.current[id]);
        timers.current[id] = window.setTimeout(() => {
          m.flash = { ...m.flash };
          delete m.flash[id];
          redraw();
        }, 1400);
      },
      () => say(COPY_FAIL, true),
    );
  }
  const flashed = (id: string, label: string) => m.flash[id] ?? label;
  const doneClass = (id: string, cls: string) => (m.flash[id] ? cls + ' is-done' : cls);
  function load(code: string, from?: string) {
    try {
      m.x = parse(code);
    } catch (e) {
      say((e as Error).message, true);
      return false;
    }
    changed(true);
    say(from ? from + ' loaded.' : '');
    return true;
  }

  function onRowsInput(e: FormEvent<HTMLDivElement>) {
    const el = e.target as HTMLInputElement;
    if (el.id === 'xhPick') {
      setCustom(el.value.slice(1));
      return;
    }
    if (el.id === 'xhHex') {
      const h = el.value.replace(/[^0-9a-f]/gi, '');
      if (h.length === 6) setCustom(h);
      return;
    }
    const k = el.dataset.k;
    const r = k && rowOf(k);
    if (!k || !r) return;
    let v = parseFloat(el.value);
    if (isNaN(v)) return;
    v = Math.max(r.min, Math.min(r.max, v));
    m.x.P[k] = fmt(v, r.step);
    // keep the twin control (slider <-> number) in step without redrawing the panel
    el.closest('.xh-row')!
      .querySelectorAll<HTMLInputElement>('[data-k]')
      .forEach(t => {
        if (t !== el) t.value = String(v);
        if (t.type === 'range') t.style.setProperty('--fill', fillOf(v, r) + '%');
      });
    changed(false);
  }
  function onRowsClick(e: React.MouseEvent<HTMLDivElement>) {
    const t0 = e.target as Element;
    const sw = t0.closest<HTMLElement>('[data-color]');
    if (sw) {
      m.x.P.c = sw.dataset.color!;
      changed(true);
      return;
    }
    const t = t0.closest<HTMLButtonElement>('.xh-tog');
    if (!t) return;
    const k = t.dataset.k!;
    m.x.P[k] = on(m.x, k) ? '0' : '1';
    // first time the vertical length is split off, start it at the current length
    if (/^[01]g$/.test(k) && m.x.P[k] === '1' && m.x.P[k[0] + 'v'] === undefined) m.x.P[k[0] + 'v'] = fmt(val(m.x, k[0] + 'l'), 1);
    changed(true);
  }
  // a hand-picked colour: the swatches and boxes are set in place (the rows don't draw again
  // until the panel is redrawn, so these stay), as on the old page
  function setCustom(hex: string) {
    m.x.P.c = '8';
    m.x.P.u = hex.toUpperCase() + 'FF';
    const rows = rowsRef.current!;
    const lab = rows.querySelector<HTMLElement>('.xh-sw--custom');
    if (lab) lab.style.setProperty('--c', '#' + hex);
    rows.querySelectorAll('.xh-sw').forEach(s => s.setAttribute('aria-pressed', String(s === lab)));
    const pick = rows.querySelector<HTMLInputElement>('#xhPick');
    const box = rows.querySelector<HTMLInputElement>('#xhHex');
    if (pick && document.activeElement !== pick) pick.value = '#' + hex.toLowerCase();
    if (box && document.activeElement !== box) box.value = hex.toUpperCase();
    changed(false);
  }

  /* ---- backgrounds ---- */
  function setBg(id: string) {
    m.bg = BGS.find(b => b.id === id) || m.bg;
    store.set('vl-xh-bg', m.bg.id);
    redraw();
    drawAll();
  }

  /* ---- starters and saved ---- */
  function setSaved(list: Saved[]) {
    m.saved = list;
    store.set('vl-xh-saved', list);
    redraw();
  }
  function loadCard(name: string, code: string) {
    if (load(code, name)) document.getElementById('xhTitle')?.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'start' });
  }
  function save(e: FormEvent) {
    e.preventDefault();
    const box = nameRef.current!;
    const name = box.value.trim().slice(0, 24) || 'Crosshair ' + (m.saved.length + 1);
    const code = build(m.x);
    const list = m.saved.filter(s => s.n.toLowerCase() !== name.toLowerCase());
    list.unshift({ n: name, c: code });
    box.value = '';
    setSaved(list.slice(0, 48));
  }
  function paste(e: FormEvent) {
    e.preventDefault();
    const box = pasteRef.current!;
    const v = box.value.trim();
    if (!v) {
      say('Paste a code first.', true);
      return;
    }
    if (load(v, 'Your code')) box.value = '';
  }
  function picture() {
    const cv = cvRef.current;
    cv?.toBlob(b => {
      if (!b) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = 'valorant-crosshair-' + m.bg.id + '.png';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    });
  }

  // the saved cards draw once they're on the page
  useLayoutEffect(() => drawCards(savedRef.current, m.bg), [m.saved]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ---- go ---- */
  useEffect(() => {
    let live = true;
    const q = new URLSearchParams(location.search).get('c');
    if (q && ok(q)) m.x = parse(q);
    m.bg = savedBg();
    m.bgGroup = m.bg.group;
    m.saved = store
      .get<Saved[]>('vl-xh-saved', [])
      .filter(s => s && typeof s.n === 'string' && ok(s.c))
      .slice(0, 48);
    whenPictureLoads(drawAll);
    const stage = stageRef.current!;
    const cv = cvRef.current!;
    const fit = () => {
      const r = stage.getBoundingClientRect();
      cv.width = Math.round(r.width * dpr());
      cv.height = Math.round(r.height * dpr());
      drawStage();
    };
    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    // card canvases are sized by CSS: draw again once the layout has settled
    const cards = new ResizeObserver(allCards);
    cards.observe(startersRef.current!);
    // the live patch, from the daily weapons feed (scripts/valorant-feed.mjs)
    fetch(u('/valorant-weapons.json'))
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        if (!live || !d || !d.patch) return;
        m.patch = d.patch.branch;
        redraw();
      })
      .catch(() => {});
    setBg(m.bg.id);
    changed(true);
    const flashes = timers.current;
    return () => {
      live = false;
      ro.disconnect();
      cards.disconnect();
      whenPictureLoads(null);
      cancelAnimationFrame(m.raf);
      clearTimeout(m.urlTimer);
      Object.values(flashes).forEach(clearTimeout);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const code = build(m.x);
  const extra = [m.x.A.length && 'ADS', m.x.S.length && 'Sniper'].filter(Boolean);
  const card = (name: string, cd: string, i: number, mine: boolean) => {
    const id = (mine ? 'm' : 's') + i;
    return (
      <article className="xh-card" key={id + cd + name}>
        <button type="button" className="xh-card-pic" data-load={i} data-mine={mine ? 1 : ''} aria-label={`Load ${name} into the maker`} onClick={() => loadCard(name, cd)}>
          <canvas data-code={cd} />
        </button>
        <div className="xh-card-txt"><b>{name}</b><code>{cd}</code></div>
        <div className="xh-card-keys">
          <button type="button" className={doneClass(id, 'xh-key')} data-copy={i} data-mine={mine ? 1 : ''} onClick={() => copy(cd, id)}>{flashed(id, 'Copy')}</button>
          <button type="button" className="xh-key" data-load={i} data-mine={mine ? 1 : ''} onClick={() => loadCard(name, cd)}>Edit</button>
          {mine && (
            <button type="button" className="xh-key xh-key--x" data-del={i} aria-label={`Delete ${name}`} onClick={() => setSaved(m.saved.filter((_, j) => j !== i))}>×</button>
          )}
        </div>
      </article>
    );
  };

  return (
    <>
      <header className="cb" aria-labelledby="cbTitle">
        <span className="cb-art" aria-hidden="true" />{' '}
        {/* the well draws YOUR crosshair, live */}
        <span className="cb-ico" aria-hidden="true"><canvas id="cbIco" ref={icoRef} width="104" height="104" /></span>{' '}
        <div className="cb-copy">
          <p className="cb-kicker">Valorant</p>
          <h1 className="cb-title" id="cbTitle">Crosshair Maker</h1>
          <p className="cb-text">Make a crosshair on real map shots, test it, then copy the code into the game.</p>
          <div className="cb-strip">
            <span className="cb-fact"><small>Backgrounds</small><b id="cbBgCount">{BGS.length}</b><em>Textures and maps</em></span>{' '}
            <span className="cb-fact"><small>Saved</small><b id="cbSaved">{m.saved.length}</b><em>On this device</em></span>{' '}
            <span className="cb-fact" id="cbPatch" hidden={!m.patch}><small>Patch</small><b>{m.patch}</b><em>Live game version</em></span>
          </div>
        </div>
      </header>
      <section className="ct-sec xh" aria-labelledby="xhTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="xhTitle">Crosshair maker</h2>
          <JettSays>Pick a wall or crate under the preview, shape your crosshair, then copy the code into the game. Keep it small: big ones are for people who miss!</JettSays>
        </header>
        <div className="xh-grid">
          <div className="xh-left">
            <div className={m.bg.id === 'flat-light' ? 'xh-stage is-light' : 'xh-stage'} id="xhStage" ref={stageRef}>
              <canvas id="xhCanvas" ref={cvRef} aria-label="Crosshair preview" />{' '}
              <span className="xh-hud xh-hud--tl" id="xhMapName">{m.bg.name}</span>{' '}
              <span className="xh-hud xh-hud--tr" id="xhZoomTag">{m.zoomTag}</span>{' '}
              <span className="xh-hud xh-hud--bl" id="xhTestTag" hidden={m.test === 'still'}>{m.testTag}</span>
            </div>
            <div className="xh-tools">
              <div className="gs-seg xh-seg" id="xhZoom" role="group" aria-label="Zoom">
                {[1, 2, 4, 8].map((z, i) => (
                  <Fragment key={z}>
                    {i > 0 && ' '}
                    <button type="button" data-zoom={z} aria-pressed={m.zoom === z} title={z === 1 ? 'Real size on a 1080p screen' : undefined} onClick={() => setZoom(z)}>{z}x</button>
                  </Fragment>
                ))}
              </div>
              <div className="gs-seg xh-seg" id="xhTest" role="group" aria-label="Test it">
                {[['still', 'Still'], ['walk', 'Walk'], ['spray', 'Spray']].map(([v, label], i) => (
                  <Fragment key={v}>
                    {i > 0 && ' '}
                    <button type="button" data-test={v} aria-pressed={m.test === v} onClick={() => setTest(v)}>{label}</button>
                  </Fragment>
                ))}
              </div>
            </div>
            <div className="xh-bgbox">
              <div className="xh-bghead">
                <span>Background</span>{' '}
                <div className="gs-seg xh-seg xh-bgtabs" id="xhBgTabs" role="group" aria-label="Background type">
                  {([['tex', 'Textures'], ['map', 'Maps']] as const).map(([g, label], i) => (
                    <Fragment key={g}>
                      {i > 0 && ' '}
                      <button type="button" data-group={g} aria-pressed={m.bgGroup === g} onClick={() => { if (m.bgGroup !== g) { m.bgGroup = g; redraw(); } }}>{label}</button>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div className="xh-bgs" id="xhBgs" role="radiogroup" aria-label="Background">
                {BGS.filter(b => b.group === m.bgGroup).map(b => (
                  <button key={b.id} type="button" className="xh-bg" role="radio" data-bg={b.id} aria-checked={b === m.bg} style={b.flat ? vars({ '--flat': b.flat }) : undefined} onClick={() => setBg(b.id)}>
                    {b.flat ? <span className="xh-bg-pic xh-bg-pic--flat" /> : <span className="xh-bg-pic"><img src={b.tile} alt="" width={240} height={135} decoding="async" /></span>}
                    <b>{b.name}</b>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="xh-panel">
            <div className="gs-seg xh-tabs" id="xhTabs" role="tablist" aria-label="Crosshair parts">
              {TABS.map((t, i) => (
                <button key={t[0]} type="button" role="tab" data-tab={i} aria-pressed={i === m.tab} onClick={() => { m.tab = i; renderRows(); redraw(); }}>{t[0]}</button>
              ))}
            </div>
            <div className="xh-rows" id="xhRows" ref={rowsRef} onInput={onRowsInput} onClick={onRowsClick}>
              <Rows key={m.panel.gen} panel={m.panel} />
            </div>
            <div className="xh-dock">
              <div className="xh-dock-head">
                <span>Profile code</span>
                <small id="xhExtra" hidden={!extra.length}>{extra.length ? '+ ' + extra.join(' and ') + ' settings kept' : ''}</small>
              </div>{' '}
              <output className="xh-code" id="xhCode" htmlFor="xhRows">{code}</output>{' '}
              <button type="button" className={doneClass('copy', 'ct-key xh-copy')} id="xhCopy" onClick={() => copy(code, 'copy')}>{flashed('copy', 'Copy code')}</button>{' '}
              <div className="xh-keys">
                <button type="button" className={doneClass('share', 'xh-key')} id="xhShare" title="Copy a link to this crosshair" onClick={() => copy(location.origin + linkTo(code), 'share', 'Link copied')}>{flashed('share', 'Link')}</button>{' '}
                <button type="button" className="xh-key" id="xhPng" title="Download the preview as a picture" onClick={picture}>Picture</button>{' '}
                <button type="button" className="xh-key" id="xhReset" title="Back to the game's default" onClick={() => load('0', 'The default crosshair')}>Reset</button>
              </div>
              <form className="xh-import" id="xhImport" autoComplete="off" onSubmit={paste}>
                <label className="xh-sr" htmlFor="xhPaste">Paste a crosshair code</label>{' '}
                <input className="xh-paste" id="xhPaste" ref={pasteRef} type="text" placeholder="Paste any crosshair code" spellCheck="false" maxLength={600} />{' '}
                <button type="submit" className="xh-key">Load</button>
              </form>
              <p className={m.bad ? 'xh-msg is-bad' : 'xh-msg'} id="xhMsg" role="status">{m.msg}</p>
            </div>
          </div>
        </div>
      </section>
      <Section id="xhStartTitle" title="Starter crosshairs" jett="Tap one to load it into the maker, then tweak it until it feels right. Can't decide? Take the dot. That's what I'd do.">
        <div className="xh-cards" id="xhStarters" ref={startersRef}>{STARTERS.map((s, i) => card(s[0], s[1], i, false))}</div>
      </Section>
      <Section id="xhSaveTitle" title="Your crosshairs" jett="Give your crosshair a name and save it here to load it later. It stays on this device only, so no clearing it mid-match.">
        <form className="xh-saveform" id="xhSaveForm" autoComplete="off" onSubmit={save}>
          <label className="xh-sr" htmlFor="xhName">Name this crosshair</label>{' '}
          <input className="xh-paste" id="xhName" ref={nameRef} type="text" placeholder="Name this crosshair" maxLength={24} spellCheck="false" />{' '}
          <button type="submit" className="ct-key">Save</button>
        </form>
        <div className="xh-cards" id="xhSaved" ref={savedRef}>
          {m.saved.length ? m.saved.map((s, i) => card(s.n, s.c, i, true)) : <p className="xh-empty">Nothing saved yet. Make a crosshair, give it a name above and press Save.</p>}
        </div>
      </Section>
      <Section id="xhReadTitle" title="Inside the code" jett="Every setting in your code, in plain words. Paste a pro's code into the maker and see exactly how it's built. No secrets from me!">
        <Read x={m.x} />
      </Section>
      <Section id="xhHowTitle" title="Put it in your game" last jett="Three steps and it's in your game. Faster than my dash? Nothing is, but this comes close.">
        <ol className="ct-steps">
          <li>Press <b>Copy code</b> under the maker, or <b>Copy</b> on any starter or saved crosshair.</li>
          <li>In Valorant, open <b>Settings</b>, go to the <b>Crosshair</b> tab and pick the profile you want to replace.</li>
          <li>Press <b>Import Profile Code</b> next to the profile name, paste the code and import it. A pasted pro code keeps its ADS and Sniper parts too.</li>
        </ol>
      </Section>
    </>
  );
}

/** The panel's rows, drawn from the copy taken when the panel was last redrawn. */
const Rows = memo(function Rows({ panel }: { panel: Model['panel'] }) {
  const x = panel.x;
  return (
    <>
      {TABS[panel.tab][1].map((r, i) => {
        if ('head' in r) return <p key={i} className="xh-head">{r.head}</p>;
        if ('color' in r) {
          const c = val(x, 'c');
          const custom = /^[0-9A-Fa-f]{6}/.test(x.P.u || '') ? x.P.u.slice(0, 6) : 'FF4655';
          return (
            <div key={i} className="xh-row xh-row--color">
              <span className="xh-lab">Colour</span>
              <div className="xh-swatches">
                {COLORS.map((cc, j) => (
                  <button key={j} type="button" className="xh-sw" style={vars({ '--c': '#' + cc[1] })} data-color={j} aria-pressed={c === j} title={cc[0]}><span className="xh-sr">{cc[0]}</span></button>
                ))}
                <label className="xh-sw xh-sw--custom" style={vars({ '--c': '#' + custom })} aria-pressed={c === 8} title="Custom colour">
                  <input type="color" id="xhPick" defaultValue={'#' + custom.toLowerCase()} />
                  <span className="xh-sr">Custom colour</span>
                </label>
                <input className="xh-hex" id="xhHex" type="text" defaultValue={(c === 8 ? custom : colorOf(x).slice(1)).toUpperCase()} maxLength={6} spellCheck="false" aria-label="Custom colour hex" />
              </div>
            </div>
          );
        }
        const off = (r.when || []).some(k => !on(x, k));
        if ('tog' in r) {
          return (
            <div key={i} className={'xh-row' + (off ? ' is-off' : '')}>
              <span className="xh-lab" id={'xl-' + r.tog}>{r.label}</span>
              <button type="button" className="xh-tog" role="switch" data-k={r.tog} aria-checked={on(x, r.tog)} aria-labelledby={'xl-' + r.tog} disabled={off}><i /></button>
            </div>
          );
        }
        const v = val(x, r.num);
        const fill = Math.max(0, Math.min(100, fillOf(v, r)));
        return (
          <div key={i} className={'xh-row xh-row--num' + (off ? ' is-off' : '')}>
            <label className="xh-lab" htmlFor={'xr-' + r.num}>{r.label}</label>
            <input className="xh-range" type="range" id={'xr-' + r.num} data-k={r.num} min={r.min} max={r.max} step={r.step} defaultValue={v} style={vars({ '--fill': fill + '%' })} disabled={off} />
            <input className="xh-num" type="number" data-k={r.num} min={r.min} max={r.max} step={r.step} defaultValue={v} aria-label={r.label} disabled={off} />
          </div>
        );
      })}
    </>
  );
});

/* ---- inside the code ---- */
function words(k: string, v: string, sec: string): ReactNode {
  const n = parseFloat(v);
  if (sec === 'P' && TOGS.has(k)) return n === 1 ? 'On' : 'Off';
  if (k === 'c' && sec !== 'G' && COLORS[n]) return <>{dot(COLORS[n][1])}{COLORS[n][0]}</>;
  if (k === 'c' && n === 8 && sec !== 'G') return 'Custom';
  if ((sec === 'P' && k === 'u') || (sec === 'S' && k === 't')) return <>{dot(v.slice(0, 6))}{'#' + v.slice(0, 6).toUpperCase()}</>;
  return v;
}
const Li = ({ k, v, name, sec }: { k: string; v: string; name?: string; sec: string }) => (
  <li className={name ? undefined : 'is-unk'}><code>{k}</code><span>{name || 'Not documented, kept as is'}</span><b>{words(k, v, sec)}</b></li>
);
function Read({ x }: { x: Cross }) {
  const P = Object.keys(x.P).filter(k => carries(x.P, k)).sort((a, b) => rank(a) - rank(b));
  const groups: Array<[string, ReactNode[]]> = [];
  const top = P.filter(k => !/^[01]/.test(k));
  if (top.length) groups.push(['Crosshair', top.map(k => <Li key={k} k={k} v={x.P[k]} name={NAMES[k]} sec="P" />)]);
  [['0', 'Inner lines'], ['1', 'Outer lines']].forEach(([p, title]) => {
    const ks = P.filter(k => k[0] === p);
    if (ks.length) groups.push([title, ks.map(k => <Li key={k} k={k} v={x.P[k]} name={LNAMES[k.slice(1)]} sec="P" />)]);
  });
  const list = (kv: Array<[string, string]>, names: Record<string, string>, sec: string) => kv.map(([k, v], i) => <Li key={i} k={k} v={v} name={names[k]} sec={sec} />);
  if (x.A.length) groups.push(['Aim down sights', list(x.A, {}, 'A')]);
  if (x.S.length) groups.push(['Sniper dot', list(x.S, SNAMES, 'S')]);
  if (x.G.length) groups.push(['General', list(x.G, {}, 'G')]);
  return (
    <div className="xh-read" id="xhRead">
      {groups.length ? (
        groups.map(([t, rows]) => <div key={t} className="xh-read-box"><h3>{t}</h3><ul>{rows}</ul></div>)
      ) : (
        <p className="xh-empty">This is code <code>0</code>: the game's default crosshair. Change anything in the maker and every setting it writes shows up here.</p>
      )}
    </div>
  );
}
