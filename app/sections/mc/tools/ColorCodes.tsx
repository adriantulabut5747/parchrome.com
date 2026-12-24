// /minecraft/tools/color-codes: every Java colour and format code, drawn with the game's font
// (font.ts), and a writer that turns "&c" text into § text, the § form for server.properties,
// MiniMessage for Paper servers, and a tellraw JSON component. Shadows follow the game: the text
// colour x 0.25, 1 px down-right.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { Bench, Command, Group, Seg, Select } from '../Bench';
import { CopyBtn } from '../parts';
import { reducedMotion, u } from '../core';
import * as F from '../font';
import './makers.css';

const STY: [string, string, string | null][] = [['l', 'Bold', 'bold'], ['o', 'Italic', 'italic'], ['n', 'Underline', 'underlined'], ['m', 'Strike', 'strikethrough'], ['k', 'Magic', 'obfuscated'], ['r', 'Reset', null]];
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
type Out = 'section' | 'escaped' | 'amp' | 'mini' | 'json';
const OUTS: [Out, string, (t: string) => string][] = [
  ['section', 'Signs, books and items (§)', toSection], ['amp', 'Server plugins (&)', t => t], ['escaped', 'server.properties', toEscaped], ['mini', 'MiniMessage (Paper)', toMini], ['json', 'Tellraw (JSON)', toJson],
];
type Look = 'chat' | 'item' | 'light';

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
/** A code written in its own colour or style; the two darkest get a light plate, as nobody could read them on the dark one. */
function drawTile(cv: HTMLCanvasElement, k: string, sign: string) {
  const text = sign + k, runs: F.Run[] = F.CODES[k] ? [{ text, color: F.CODES[k][1] }] : [{ text, bold: k === 'l', italic: k === 'o', underlined: k === 'n', strikethrough: k === 'm', obfuscated: k === 'k' }];
  const x = sized(cv, 48, 48);
  if (k === '0' || k === '1') { x.fillStyle = '#9a9ea6'; x.fillRect(0, 0, 48, 48); }
  F.draw(x, runs, Math.round((48 - F.width(runs) * 3) / 2), 12, { scale: 3 });
}

/** Redraws when the element's size changes. */
export function useWidth(el: React.RefObject<HTMLElement | null>, fn: () => void) {
  const f = useRef(fn);
  f.current = fn;
  useEffect(() => {
    if (!('ResizeObserver' in window)) return;
    let w = '';
    const ro = new ResizeObserver(() => { const b = el.current, nw = b && b.clientWidth + 'x' + b.clientHeight; if (nw && nw !== w) { // null: it also fires once as the page is left
      w = nw; requestAnimationFrame(() => f.current()); } });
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
  const [out, setOut] = useState<Out>('section');
  const [look, setLook] = useState<Look>('chat');
  const [as, setAs] = useState<'&' | '§' | 'name' | 'hex'>('&');
  const sign = as === '§' ? '§' : '&';
  const [fontIn, setFontIn] = useState(F.ready());
  const input = useRef<HTMLTextAreaElement>(null);
  const preview = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tiles = useRef<Record<string, HTMLCanvasElement | null>>({});
  const hex = useRef<HTMLInputElement>(null);
  const lines = text.split('\n').slice(0, 6);
  const runs = lines.map(l => F.parse(l, { color: look === 'light' ? '404040' : 'ffffff' }));

  // The plate behind the text is the stylesheet's (mk-line--chat, --item, --light); the text wraps like chat does.
  const drawPreview = () => {
    const cv = preview.current!, room = stage.current!.clientWidth - 64;
    if (!F.ready()) return;
    // big when every line fits at that size, or one step smaller before a line has to wrap
    const s = runs.every(r => F.width(r) * 3 <= room) ? 3 : 2, rows = runs.flatMap(r => (r.length ? F.wrap(r, Math.floor(room / s)) : [[]]));
    const x = sized(cv, Math.max(1, ...rows.map(r => F.width(r) * s)) + s, rows.length * 10 * s - s);
    rows.forEach((r, i) => F.draw(x, r, 0, i * 10 * s, { scale: s, shadow: look !== 'light' }));
  };
  const drawTiles = () => { for (const k in tiles.current) { const cv = tiles.current[k]; if (cv) drawTile(cv, k, sign); } };
  useLayoutEffect(drawPreview);
  useEffect(() => { F.load(() => { setFontIn(true); drawTiles(); }); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { if (F.ready()) drawTiles(); }, [sign]); // eslint-disable-line react-hooks/exhaustive-deps
  useWidth(stage, drawPreview);
  useObfuscated(fontIn && runs.some(F.hasObf), drawPreview);
  useObfuscated(fontIn, () => { const cv = tiles.current.k; if (cv) drawTile(cv, 'k', sign); });

  const insert = (code: string) => {
    const el = input.current!, a = el.selectionStart, b = el.selectionEnd, v = el.value;
    // a selection gets the code before it and &r after, so only it changes
    if (b > a && code !== '&r') { el.value = v.slice(0, a) + code + v.slice(a, b) + '&r' + v.slice(b); el.selectionStart = el.selectionEnd = b + code.length + 2; }
    else { el.value = v.slice(0, a) + code + v.slice(b); el.selectionStart = el.selectionEnd = a + code.length; }
    el.focus({ preventScroll: true });
    setText(el.value);
  };
  const ins = useRef(insert);
  ins.current = insert;
  useEffect(() => {
    // the colour box adds its colour once one is picked: the browser's change event, not every move
    const el = hex.current!, done = () => ins.current('&' + el.value);
    el.addEventListener('change', done);
    return () => el.removeEventListener('change', done);
  }, []);

  // Styles have no hex and Reset has no name: those keep giving the code.
  const code = (k: string, label: string, name: string | null, hx?: string) => {
    const text = (as === 'name' && name) || (as === 'hex' && hx && '#' + hx) || sign + k;
    return (
      <li key={k}>
        <canvas ref={el => { tiles.current[k] = el; }} aria-hidden="true" />
        <b>{label}</b>
        <CopyBtn className="mk-take" data-code={k} text={text} label={text === sign + k && hx ? '#' + hx : text} aria-label={'Copy ' + text + ', ' + label} />
      </li>
    );
  };

  return (
    <ToolPage title="Colour Codes" intro="Write in Minecraft's colours and see it in the game's font, or copy a single code below.">
      <Bench label="Colour writer" className="mb--pin" left={<>
        <div className={'mb-stage mk-text is-' + look} ref={stage} style={{ '--wall': `url(${u('/minecrafticons/blocks/oak_planks.png')})` } as React.CSSProperties}>
          <div className="mk-line"><canvas id="ccPreview" ref={preview} role="img" aria-label={'Preview: ' + runs.map(l => l.map(r => r.text).join('')).join(', ')} /></div>
          <div className="mk-look"><Seg label="Show it as" items={[['chat', 'Chat'], ['item', 'Item'], ['light', 'Sign']] as const} value={look} pick={setLook} /></div>
        </div>
        <Command id="ccOut" copyId="ccCopy" label="Ready to paste" text={OUTS.find(o => o[0] === out)![2](text)}>
          <Select label="Where it goes" value={out} items={OUTS.map(o => [o[0], o[1]] as const)} pick={v => setOut(v as Out)} />
        </Command>
      </>}>
        <Group title="Your text">
          {/* uncontrolled: the writer's own text stays in the box, and codes go in at the cursor */}
          <label className="mb-field"><textarea id="ccInput" className="mk-write" rows={4} spellCheck={false} aria-label="Text with & codes" placeholder="Type here" defaultValue={START} ref={input} onChange={e => setText(e.target.value)} /></label>
        </Group>
        <Group title="Colours" acts={<label className="mk-own"><input type="color" id="ccHex" defaultValue="#ff8800" ref={hex} />Any colour</label>}>
          <div className="mb-sws" id="ccQuick">
            {Object.keys(F.CODES).map(k => <button key={k} type="button" className="mb-sw" data-ins={'&' + k} title={'&' + k + ' ' + NICE[F.CODES[k][0]]} aria-label={'Add &' + k + ', ' + NICE[F.CODES[k][0]]} style={{ '--c': '#' + F.CODES[k][1] } as React.CSSProperties} onClick={() => insert('&' + k)} />)}
          </div>
          <div className="mk-styles">
            {STY.map(([k, label]) => <button key={k} type="button" className="mb-key" data-ins={'&' + k} data-style={k} title={'&' + k} onClick={() => insert('&' + k)}>{label}</button>)}
          </div>
          <p className="mb-hint">Select some words first to change only those. Your own colours need Java 1.16 and a server plugin.</p>
        </Group>
      </Bench>
      <section className="mb-more mk-codes" aria-labelledby="cc-all">
        <div className="mk-more-head"><h2 className="ct-title" id="cc-all">Copy one code</h2><div className="mb"><Seg label="What a click copies" items={[['&', '&'], ['§', '§'], ['name', 'Name'], ['hex', 'Hex']] as const} value={as} pick={setAs} /></div></div>
        <ul>{Object.keys(F.CODES).map(k => code(k, NICE[F.CODES[k][0]], F.CODES[k][0], F.CODES[k][1]))}</ul>
        <h3>Styles</h3>
        <ul>{STY.map(([k, label, prop]) => code(k, label, prop))}</ul>
        <p>A colour switches styles off, so put it first: {'&c&l'} is bold red, {'&l&c'} is only red.</p>
      </section>
    </ToolPage>
  );
}
