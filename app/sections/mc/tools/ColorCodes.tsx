// /minecraft/tools/color-codes: every Java colour and format code, drawn with the game's font
// (font.ts), and a writer that turns "&c" text into § text, the § form for server.properties,
// MiniMessage for Paper servers, and a tellraw JSON component. Shadows follow the game: the text
// colour x 0.25, 1 px down-right.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { CopyBtn } from '../parts';
import { reducedMotion } from '../core';
import * as F from '../font';

const STY: [string, string, string | null][] = [['l', 'Bold', 'bold'], ['o', 'Italic', 'italic'], ['n', 'Underline', 'underlined'], ['m', 'Strikethrough', 'strikethrough'], ['k', 'Magic', 'obfuscated'], ['r', 'Reset', null]];
const NICE: Record<string, string> = { black: 'Black', dark_blue: 'Dark Blue', dark_green: 'Dark Green', dark_aqua: 'Dark Aqua', dark_red: 'Dark Red', dark_purple: 'Dark Purple', gold: 'Gold', gray: 'Gray', dark_gray: 'Dark Gray', blue: 'Blue', green: 'Green', aqua: 'Aqua', red: 'Red', light_purple: 'Light Purple', yellow: 'Yellow', white: 'White' };
const START = '&6&lParchrome &r&7| &aSurvival &bWorld\n&eJoin the &c&nevent&r &eat &k!!&r &fspawn';
const nameOf = (hex?: string) => Object.keys(F.NAMED).find(k => F.NAMED[k] === hex);

// ---- conversions ----
const toSection = (t: string) => t.replace(/&(#[0-9a-f]{6}|[0-9a-fk-or])/gi, (_, c: string) => (c[0] === '#' ? '§x' + c.slice(1).split('').map(d => '§' + d).join('') : '§' + c)).replace(/&&/g, '&');
const toEscaped = (t: string) => toSection(t).replace(/§/g, '\\u00A7');
function toMini(t: string) {
  return F.parse(t).map(r => {
    const name = nameOf(r.color);
    let tags = '<reset>' + (name ? '<' + name + '>' : '<#' + r.color + '>');
    if (r.bold) tags += '<bold>';
    if (r.italic) tags += '<italic>';
    if (r.underlined) tags += '<underlined>';
    if (r.strikethrough) tags += '<strikethrough>';
    if (r.obfuscated) tags += '<obfuscated>';
    return tags + r.text.replace(/</g, '\\<');
  }).join('').replace(/^<reset>/, '').replace(/<reset><white>$/, '');
}
function toJson(t: string) {
  const parts = F.parse(t).map(r => {
    const o: Record<string, unknown> = { text: r.text }, name = nameOf(r.color);
    if (r.color !== 'ffffff') o.color = name || '#' + r.color;
    for (const k of ['bold', 'italic', 'underlined', 'strikethrough', 'obfuscated'] as const) if (r[k]) o[k] = true;
    return o;
  });
  return JSON.stringify(parts.length === 1 ? parts[0] : [''].concat(parts as never[]));
}
const OUTS: Record<string, { k: string; f: (t: string) => string; label: string }> = {
  section: { k: 'Chat, signs and books', f: toSection, label: '§' },
  escaped: { k: 'server.properties (MOTD)', f: toEscaped, label: '§' },
  amp: { k: 'Plugins (& codes)', f: t => t, label: '&' },
  mini: { k: 'MiniMessage (Paper)', f: toMini, label: 'MiniMessage' },
  json: { k: 'tellraw JSON', f: toJson, label: 'JSON' },
};

// ---- drawing ----
/** Sizes a canvas for the screen's pixel density and returns its context, in CSS pixels. */
export function sized(cv: HTMLCanvasElement, w: number, h: number) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  cv.style.width = w + 'px'; cv.style.height = h + 'px';
  const x = cv.getContext('2d')!;
  x.setTransform(dpr, 0, 0, dpr, 0, 0);
  x.imageSmoothingEnabled = false;
  return x;
}
function drawTile(cv: HTMLCanvasElement, k: string) {
  const runs: F.Run[] = F.CODES[k] ? [{ text: 'Aa Bb', color: F.CODES[k][1] }]
    : [{ text: 'Aa Bb', color: 'ffffff', bold: k === 'l', italic: k === 'o', underlined: k === 'n', strikethrough: k === 'm', obfuscated: k === 'k' }];
  const w = cv.clientWidth || 140, x = sized(cv, w, 44);
  x.clearRect(0, 0, w, 44);
  if (k === '0' || k === '1') { x.fillStyle = '#9a9ea6'; x.fillRect(0, 0, w, 44); }
  F.draw(x, runs, Math.round((w - F.width(runs) * 3) / 2), 9, { scale: 3 });
}
const BGS: Record<string, (x: CanvasRenderingContext2D, w: number, h: number) => void> = {
  chat: (x, w, h) => { x.fillStyle = '#2c3a24'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(0,0,0,0.5)'; x.fillRect(0, 0, w, h); },
  item: (x, w, h) => { x.fillStyle = 'rgba(16,0,16,0.94)'; x.fillRect(0, 0, w, h); x.strokeStyle = '#25015b'; x.lineWidth = 4; x.strokeRect(2, 2, w - 4, h - 4); },
  light: (x, w, h) => { x.fillStyle = '#c6c6c6'; x.fillRect(0, 0, w, h); },
};

/** Redraws when the element's width changes (height follows the canvas, so it is ignored). */
export function useWidth(el: React.RefObject<HTMLElement | null>, fn: () => void) {
  const f = useRef(fn);
  f.current = fn;
  useEffect(() => {
    if (!('ResizeObserver' in window)) return;
    let w = 0;
    const ro = new ResizeObserver(() => { const nw = el.current!.clientWidth; if (nw !== w) { w = nw; requestAnimationFrame(() => f.current()); } });
    ro.observe(el.current!);
    return () => ro.disconnect();
  }, [el]);
}

/** Draws again every few frames while `on`, for obfuscated text. */
export function useObfuscated(on: boolean, redraw: () => void) {
  const f = useRef(redraw);
  f.current = redraw;
  useEffect(() => {
    if (!on || reducedMotion()) return;
    let raf = 0, t: ReturnType<typeof setTimeout>;
    const tick = () => { raf = requestAnimationFrame(() => { t = setTimeout(() => { f.current(); tick(); }, 50); }); };
    tick();
    return () => { cancelAnimationFrame(raf); clearTimeout(t); };
  }, [on]);
}

export function ColorCodes() {
  const [text, setText] = useState(START);
  const [out, setOut] = useState('section');
  const [bg, setBg] = useState('chat');
  const [fontIn, setFontIn] = useState(F.ready());
  const input = useRef<HTMLTextAreaElement>(null);
  const preview = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const tiles = useRef<Record<string, HTMLCanvasElement | null>>({});
  const hex = useRef<HTMLInputElement>(null);
  const result = OUTS[out].f(text);
  const lines = text.split('\n').slice(0, 6);
  const runs = lines.map(l => F.parse(l, { color: bg === 'light' ? '404040' : 'ffffff' }));

  const drawPreview = () => {
    const cv = preview.current!, w = (cv.parentNode as HTMLElement).clientWidth;
    const sc = w < 420 ? 2 : 3, lh = 10 * sc, h = Math.max(1, lines.length) * lh + 28;
    const x = sized(cv, w, h);
    BGS[bg](x, w, h);
    runs.forEach((r, i) => F.draw(x, r, 14, 14 + i * lh, { scale: sc, shadow: bg !== 'light' }));
  };
  const drawTiles = () => { for (const k in tiles.current) { const cv = tiles.current[k]; if (cv) drawTile(cv, k); } };
  useLayoutEffect(drawPreview);
  useEffect(() => { F.load(() => { setFontIn(true); drawTiles(); }); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useWidth(wrap, () => { drawPreview(); drawTiles(); });
  useObfuscated(fontIn && runs.some(F.hasObf), drawPreview);

  const insert = (code: string) => {
    const el = input.current!, a = el.selectionStart, b = el.selectionEnd, v = el.value;
    // a selection gets the code before it and &r after, so only it changes
    if (b > a && code !== '&r') { el.value = v.slice(0, a) + code + v.slice(a, b) + '&r' + v.slice(b); el.selectionStart = el.selectionEnd = b + code.length + 2; }
    else { el.value = v.slice(0, a) + code + v.slice(b); el.selectionStart = el.selectionEnd = a + code.length; }
    el.focus();
    setText(el.value);
  };
  const ins = useRef(insert);
  ins.current = insert;
  useEffect(() => {
    // the hex box adds its colour once one is picked: the browser's change event, not every move
    const el = hex.current!, done = () => ins.current('&' + el.value);
    el.addEventListener('change', done);
    return () => el.removeEventListener('change', done);
  }, []);
  const use = (code: string, scroll?: boolean) => { insert(code); if (scroll) input.current!.scrollIntoView({ block: 'center' }); };

  return (
    <ToolPage title="Colour" sub="Codes.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Colour codes">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Write in{' '}<em>colour.</em></h3>
                <p className="mch-sec-sub">Type with & codes and see it in the game's own font. Every code is below, ready to copy.</p>
              </div>
            </header>
            <div className="mct-gen pt-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel">
                  <h4 className="pt-h">Your text</h4>
                  <div className="cc-quick" id="ccQuick" role="group" aria-label="Insert a code">
                    {Object.keys(F.CODES).map(k => <button key={k} type="button" className="cc-q" data-ins={'&' + k} title={'&' + k + ' ' + NICE[F.CODES[k][0]]} aria-label={'Insert &' + k + ', ' + NICE[F.CODES[k][0]]} style={{ '--c': '#' + F.CODES[k][1] } as React.CSSProperties} onClick={() => use('&' + k)} />)}
                    {STY.map(st => <button key={st[0]} type="button" className="cc-q cc-q--st" data-ins={'&' + st[0]} title={'&' + st[0] + ' ' + st[1]} onClick={() => use('&' + st[0])}>{st[0]}</button>)}
                    <label className="cc-q cc-q--hex" title="Hex colour, &#RRGGBB (1.16+ with plugins)"><input type="color" id="ccHex" defaultValue="#ff8800" aria-label="Insert a hex colour" ref={hex} />#</label>
                  </div>{' '}
                  {/* uncontrolled: the writer's own text stays in the box, and codes go in at the cursor */}
                  <textarea className="pt-input cc-input" id="ccInput" rows={3} spellCheck="false" aria-label="Text with & codes" defaultValue={START} ref={input} onChange={e => setText(e.target.value)} />{' '}
                  <p className="crd-hint">Select some text and pick a colour to colour only that part. Type{' '}<code>&&</code>{' '}for a plain &.</p>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Colours</h4>
                  <ul className="cc-grid" id="ccColors">
                    {Object.keys(F.CODES).map(k => {
                      const [n, hx] = F.CODES[k];
                      return (
                        <li key={k} className="cc-tile">
                          <canvas data-tile={k} aria-hidden="true" ref={el => { tiles.current[k] = el; }} />
                          <div className="cc-meta"><b>{NICE[n]}</b><span><code>&{k}</code><code>#{hx}</code></span><small>Shadow #{F.shade(hx, 0.25)}</small></div>
                          <div className="cc-copy">
                            <CopyBtn text={'&' + k} label={'&' + k} aria-label={'Copy &' + k} />
                            <CopyBtn text={'§' + k} label={'§' + k} aria-label={'Copy §' + k} />
                            <CopyBtn text={n} label={n} aria-label={'Copy the name ' + n} />
                          </div>
                          <button type="button" className="cc-use" data-ins={'&' + k} aria-label={'Add &' + k + ' to the writer'} onClick={() => use('&' + k, true)} />
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Formats</h4>
                  <ul className="cc-grid" id="ccStyles">
                    {STY.map(([k, label, prop]) => (
                      <li key={k} className="cc-tile cc-tile--style">
                        {prop ? <canvas data-tile={k} aria-hidden="true" ref={el => { tiles.current[k] = el; }} /> : <div className="cc-reset">Back to plain</div>}
                        <div className="cc-meta"><b>{label}</b><span><code>&{k}</code></span><small>{k === 'r' ? 'Clears colour and styles' : k === 'k' ? 'Letters keep changing' : 'Stays on until a colour or &r'}</small></div>
                        <div className="cc-copy">
                          <CopyBtn text={'&' + k} label={'&' + k} aria-label={'Copy &' + k} />
                          <CopyBtn text={'§' + k} label={'§' + k} aria-label={'Copy §' + k} />
                        </div>
                        <button type="button" className="cc-use" data-ins={'&' + k} aria-label={'Add &' + k + ' to the writer'} onClick={() => use('&' + k, true)} />
                      </li>
                    ))}
                  </ul>
                  <p className="crd-hint">A colour code switches the formats off, so put the colour first:{' '}<code>&c&l</code>{' '}is bold red,{' '}<code>&l&c</code>{' '}is plain red.</p>
                </div>
              </div>
              <aside className="mct-out pt-out" aria-label="Result">
                <div className="cc-stage">
                  <div className="pt-seg cc-bg" id="ccBg" role="group" aria-label="Background">
                    {[['chat', 'Chat'], ['item', 'Item name'], ['light', 'Light']].map(([v, l]) => <button key={v} type="button" data-bg={v} aria-pressed={bg === v} onClick={() => setBg(v)}>{l}</button>)}
                  </div>
                  <div className="cc-canvas" ref={wrap}><canvas id="ccPreview" aria-label="Your text in the game's font" ref={preview} /></div>
                </div>
                <div className="pt-cmd">
                  <div className="pt-cmd-head">
                    <div className="pt-ver cc-outs" id="ccOutSeg" role="group" aria-label="Format">
                      {Object.keys(OUTS).map(k => <button key={k} type="button" data-out={k} aria-pressed={out === k} onClick={() => setOut(k)}>{OUTS[k].label}</button>)}
                    </div>
                  </div>
                  <div className="mch-term mct-term pt-term">
                    <code className="mct-code" id="ccOut">{result}</code>{' '}
                    <div className="mct-term-foot">
                      <span className="mct-meta" id="ccOutK">{OUTS[out].k}</span>{' '}
                      <CopyBtn className="pt-copy" id="ccCopy" text={result} aria-label="Copy the text" />
                    </div>
                  </div>
                </div>
                <ul className="pt-notes">
                  <li>§ codes work in signs, books, item names and server messages. You can't type them in normal chat.</li>
                  <li>Hex colours (<code>&#ff8800</code>) need Java 1.16+ and a server plugin. Vanilla only knows the 16 colours.</li>
                  <li>Bedrock has the same 16 colours plus some of its own, and no underline or strikethrough.</li>
                </ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
