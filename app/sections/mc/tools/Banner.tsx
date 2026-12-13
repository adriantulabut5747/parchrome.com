// /minecraft/tools/banner. Base colour + up to 16 pattern layers (the loom stops at 6; Java draws 16
// from a command), as a banner or a shield. Writes the /give command, the survival loom steps, a share
// link (#hash) and a watermarked PNG.
//   ver 2 = 1.21.5 and newer  white_banner[custom_name={"text":..},banner_patterns=[{pattern:cross,color:red}]]
//   ver 1 = 1.20.5 - 1.21.4   same patterns; custom_name/lore are JSON in quotes: custom_name='{"text":..}'
//   ver 0 = 1.16 - 1.20.4     white_banner{display:{Name:'..'},BlockEntityTag:{Patterns:[{Pattern:"cr",Color:14}]}}
// By default a pattern click ADDS a layer; picking a layer in the list switches to editing that layer
// (sel) until Done. Pattern list, names and which ones need a pattern item: 26.3 game files.
// Art: /minecrafticons/banner-sprite.png, one 20px column per tile in PATS order after the cloth and the
// base mask; row 0 = banner face (20x40), row 40 = shield face (12x22). Each tile is greyscale and tinted
// like the game does: texel x dye.
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { CopyBtn } from '../parts';
import { u } from '../core';

// [id, name, pattern item ('' = none), old NBT code, 1 = needs 1.21]
interface Pat { id: string; name: string; item: string; code: string; v: number; tile: number }
const PATS: Pat[] = ([
  ['square_bottom_left', 'Base Dexter Canton', '', 'bl'], ['square_bottom_right', 'Base Sinister Canton', '', 'br'],
  ['square_top_left', 'Chief Dexter Canton', '', 'tl'], ['square_top_right', 'Chief Sinister Canton', '', 'tr'],
  ['stripe_bottom', 'Base', '', 'bs'], ['stripe_top', 'Chief', '', 'ts'], ['stripe_left', 'Pale Dexter', '', 'ls'],
  ['stripe_right', 'Pale Sinister', '', 'rs'], ['stripe_center', 'Pale', '', 'cs'], ['stripe_middle', 'Fess', '', 'ms'],
  ['stripe_downright', 'Bend', '', 'drs'], ['stripe_downleft', 'Bend Sinister', '', 'dls'], ['small_stripes', 'Paly', '', 'ss'],
  ['cross', 'Saltire', '', 'cr'], ['straight_cross', 'Cross', '', 'sc'], ['triangle_bottom', 'Chevron', '', 'bt'],
  ['triangle_top', 'Inverted Chevron', '', 'tt'], ['triangles_bottom', 'Base Indented', '', 'bts'],
  ['triangles_top', 'Chief Indented', '', 'tts'], ['diagonal_left', 'Per Bend Sinister', '', 'ld'],
  ['diagonal_up_right', 'Per Bend Sinister Inverted', '', 'rd'], ['diagonal_up_left', 'Per Bend Inverted', '', 'lud'],
  ['diagonal_right', 'Per Bend', '', 'rud'], ['circle', 'Roundel', '', 'mc'], ['rhombus', 'Lozenge', '', 'mr'],
  ['half_vertical', 'Per Pale', '', 'vh'], ['half_horizontal', 'Per Fess', '', 'hh'],
  ['half_vertical_right', 'Per Pale Inverted', '', 'vhr'], ['half_horizontal_bottom', 'Per Fess Inverted', '', 'hhb'],
  ['border', 'Bordure', '', 'bo'], ['gradient', 'Gradient', '', 'gra'], ['gradient_up', 'Base Gradient', '', 'gru'],
  ['flower', 'Flower Charge', 'Flower Charge', 'flo'], ['creeper', 'Creeper Charge', 'Creeper Charge', 'cre'],
  ['skull', 'Skull Charge', 'Skull Charge', 'sku'], ['mojang', 'Thing', 'Thing', 'moj'], ['globe', 'Globe', 'Globe', 'glb'],
  ['piglin', 'Snout', 'Snout', 'pig'], ['flow', 'Flow', 'Flow', '', 1], ['guster', 'Guster', 'Guster', '', 1],
  ['bricks', 'Field Masoned', 'Field Masoned', 'bri'], ['curly_border', 'Bordure Indented', 'Bordure Indented', 'cbo'],
] as [string, string, string, string, number?][]).map((p, i) => ({ id: p[0], name: p[1], item: p[2], code: p[3], v: p[4] || 0, tile: i + 2 }));
const BY: Record<string, Pat> = Object.fromEntries(PATS.map(p => [p.id, p]));
// Item file names for the pattern items (minecrafticons/items/<x>_banner_pattern.png).
const ITEM_FILE: Record<string, string> = { bricks: 'field_masoned', curly_border: 'bordure_indented' };
// Dye order = the game's dye ids (old NBT "Color" numbers); hex = the dye's tint colour.
const DYES: [string, string][] = [
  ['white', 'f9fffe'], ['orange', 'f9801d'], ['magenta', 'c74ebd'], ['light_blue', '3ab3da'],
  ['yellow', 'fed83d'], ['lime', '80c71f'], ['pink', 'f38baa'], ['gray', '474f52'],
  ['light_gray', '9d9d97'], ['cyan', '169c9c'], ['purple', '8932b8'], ['blue', '3c44aa'],
  ['brown', '835432'], ['green', '5e7c16'], ['red', 'b02e26'], ['black', '1d1d21'],
];
const HEX: Record<string, string> = Object.fromEntries(DYES);
const MAX = 16, LOOM = 6;
const STARTERS: [string, string, [string, string][]][] = [
  ['Japan', 'white', [['circle', 'red']]],
  ['Ukraine', 'yellow', [['half_horizontal', 'blue']]],
  ['Germany', 'red', [['stripe_top', 'black'], ['stripe_bottom', 'yellow']]],
  ['Creeper', 'lime', [['creeper', 'black']]],
  ['Pirate', 'black', [['skull', 'white']]],
  ['Mountain', 'orange', [['gradient', 'magenta'], ['gradient_up', 'yellow'], ['triangle_bottom', 'black']]],
  ['Ocean', 'blue', [['gradient_up', 'cyan'], ['flow', 'light_blue'], ['triangles_bottom', 'cyan']]],
  ['Globe', 'light_blue', [['globe', 'green'], ['gradient', 'white'], ['border', 'blue']]],
];
const DARK = ['gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black'];
const nice = (c: string) => c.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
const text = (t: string) => JSON.stringify({ text: t, italic: false }); // renamed items are italic by default
const sq = (t: string) => "'" + t.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const dyeId = (c: string) => DYES.map(d => d[0]).indexOf(c);
const icon = (name: string) => <img src={u('/minecrafticons/items/' + name + '.png')} alt="" />;
interface Layer { p: string; c: string }
interface S { ver: number; shield: boolean; base: string; layers: Layer[]; sel: number; pick: string; fresh: number }

// ---- drawing ----
let sprite: HTMLImageElement | null = null;
const cache: Record<string, HTMLCanvasElement> = {};
/** One tile in one dye colour, as a canvas: texel x dye, alpha kept. */
function tile(n: number, color: string, shield: boolean) {
  const key = n + '|' + color + '|' + shield;
  if (cache[key]) return cache[key];
  const w = shield ? 12 : 20, h = shield ? 22 : 40, c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d')!;
  x.drawImage(sprite!, n * 20, shield ? 40 : 0, w, h, 0, 0, w, h);
  if (color) {
    const d = x.getImageData(0, 0, w, h), px = d.data, hx = HEX[color];
    const r = parseInt(hx.slice(0, 2), 16), g = parseInt(hx.slice(2, 4), 16), b = parseInt(hx.slice(4), 16);
    for (let i = 0; i < px.length; i += 4) { px[i] = px[i] * r / 255; px[i + 1] = px[i + 1] * g / 255; px[i + 2] = px[i + 2] * b / 255; }
    x.putImageData(d, 0, 0);
  }
  return (cache[key] = c);
}
/** Cloth, base colour, then each layer bottom to top: the game's order. */
function paint(canvas: HTMLCanvasElement, base: string, layers: Layer[], shield: boolean) {
  const w = shield ? 12 : 20, h = shield ? 22 : 40;
  canvas.width = w; canvas.height = h;
  const x = canvas.getContext('2d')!;
  x.drawImage(tile(0, '', shield), 0, 0);
  x.drawImage(tile(1, base, shield), 0, 0);
  for (const l of layers) x.drawImage(tile(BY[l.p].tile, l.c, shield), 0, 0);
  return canvas;
}
function Paint({ base, layers, shield, ...rest }: { base: string; layers: Layer[]; shield: boolean } & React.CanvasHTMLAttributes<HTMLCanvasElement> & Record<`data-${string}`, string>) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { paint(ref.current!, base, layers, shield); });
  return <canvas ref={ref} {...rest} />;
}

export function Banner() {
  const [s, setS] = useState<S>({ ver: 2, shield: false, base: 'white', layers: [], sel: -1, pick: '', fresh: -1 });
  const [name0, setName] = useState('');
  const [lore0, setLore] = useState('');
  const [tgt, setTgt] = useState('@p');
  const [ready, setReady] = useState(false);
  const [linkSaid, setLinkSaid] = useState<string | null>(null);
  const loreRef = useRef<HTMLTextAreaElement>(null);
  const big = useRef<HTMLCanvasElement>(null);
  const mini = useRef<HTMLCanvasElement>(null);
  /** A change to the design; the "just added" mark goes unless the change sets it. */
  const upd = (fn: (x: S) => Partial<S>) => setS(x => ({ ...x, fresh: -1, ...fn(x) }));
  const ok = (p: Pat, ver = s.ver) => p.v <= ver;

  // ---- start: read a shared design from the address, then load the art ----
  useEffect(() => {
    const q: Record<string, string> = {};
    for (const kv of location.hash.slice(1).split('&')) { const p = kv.split('='); if (p[0]) q[p[0]] = decodeURIComponent(p[1] || ''); }
    const st: S = { ver: 2, shield: false, base: 'white', layers: [], sel: -1, pick: '', fresh: -1 };
    if (q.v === '0' || q.v === '1') st.ver = +q.v;
    st.shield = q.shield === '1';
    if (q.name) setName(q.name.slice(0, 50));
    if (q.lore) { loreRef.current!.value = q.lore; setLore(q.lore); }
    if (HEX[q.base]) st.base = q.base;
    if (q.l) st.layers = q.l.split(',').map(x => { const p = x.split('.'); return { p: p[0], c: p[1] }; }).filter(l => BY[l.p] && HEX[l.c] && BY[l.p].v <= st.ver).slice(0, MAX);
    setS(st);
    if (!sprite) { sprite = new Image(); sprite.src = u('/minecrafticons/banner-sprite.png?v=20261013'); }
    if (sprite.complete && sprite.naturalWidth) setReady(true);
    else sprite.addEventListener('load', () => setReady(true), { once: true });
  }, []);

  const name = name0.trim();
  const lore = lore0.split('\n').map(l => l.trim()).filter(Boolean);
  const defaultName = s.shield ? 'Shield' : nice(s.base) + ' Banner';
  const command = () => {
    const item = s.shield ? 'shield' : s.base + '_banner';
    if (s.ver === 0) {
      const top: string[] = [], bet: string[] = [], disp: string[] = [];
      if (name) disp.push('Name:' + sq(text(name)));
      if (lore.length) disp.push('Lore:[' + lore.map(l => sq(text(l))).join(',') + ']');
      if (disp.length) top.push('display:{' + disp.join(',') + '}');
      if (s.shield) bet.push('Base:' + dyeId(s.base));
      if (s.layers.length) bet.push('Patterns:[' + s.layers.map(l => '{Pattern:"' + BY[l.p].code + '",Color:' + dyeId(l.c) + '}').join(',') + ']');
      if (bet.length) top.push('BlockEntityTag:{' + bet.join(',') + '}');
      return '/give ' + tgt + ' ' + item + (top.length ? '{' + top.join(',') + '}' : '');
    }
    const comp: string[] = [];
    // 1.21.5 made text components SNBT; 1.20.5 - 1.21.4 wants the JSON as a quoted string.
    const txt = s.ver === 2 ? text : (x: string) => sq(text(x));
    if (name) comp.push('custom_name=' + txt(name));
    if (lore.length) comp.push('lore=[' + lore.map(txt).join(',') + ']');
    if (s.shield) comp.push('base_color=' + s.base);
    if (s.layers.length) comp.push('banner_patterns=[' + s.layers.map(l => '{pattern:' + l.p + ',color:' + l.c + '}').join(',') + ']');
    return '/give ' + tgt + ' ' + item + (comp.length ? '[' + comp.join(',') + ']' : '');
  };
  const cmd = ready ? command() : '';
  // the share link: the design in the address
  useEffect(() => {
    if (!ready) return;
    const h = 'v=' + s.ver + (s.shield ? '&shield=1' : '') + '&base=' + s.base +
      (s.layers.length ? '&l=' + s.layers.map(l => l.p + '.' + l.c).join(',') : '') +
      (name ? '&name=' + encodeURIComponent(name) : '') +
      (lore.length ? '&lore=' + encodeURIComponent(lore.join('\n')) : '');
    history.replaceState(history.state, '', '#' + h);
  });
  useLayoutEffect(() => {
    if (!ready) return;
    paint(big.current!, s.base, s.layers, s.shield);
    paint(mini.current!, s.base, s.layers, s.shield); // phones: rides in the docked command bar
  });

  const notes: string[] = [];
  const same = s.layers.map((l, i) => (l.c === s.base ? i + 1 : 0)).filter(Boolean);
  if (same.length) notes.push('Layer ' + same.join(', ') + " is the same colour as the base, so it doesn't show.");
  if (s.layers.length > LOOM) notes.push("Banners with more than 6 layers only come from commands. A crafting table won't copy them, and the tooltip lists the first 6.");
  if (s.layers.some(l => l.p === 'bricks' || l.p === 'curly_border')) notes.push('Field Masoned and Bordure Indented can only be made in a loom from 1.21.2.');
  if (s.ver === 1 && s.layers.some(l => BY[l.p].v)) notes.push('Flow and Guster need 1.21 or newer.');

  const cur = s.layers[s.sel];
  const full = !cur && s.layers.length >= MAX;
  // New layers default to white on a dark base, black on a light one, until a colour is picked.
  const color = cur ? cur.c : s.pick || (DARK.indexOf(s.base) > -1 ? 'white' : 'black');
  const n = s.layers.length;
  const swatches = (cur0: string, onPick: (c: string) => void) => DYES.map(d => <button key={d[0]} type="button" className="mct-sw" data-color={d[0]} aria-pressed={d[0] === cur0} title={nice(d[0])} aria-label={nice(d[0])} style={{ background: '#' + d[1] }} onClick={() => onPick(d[0])} />);
  const dot = (c: string) => <i className="bn-dot" style={{ background: '#' + HEX[c] }} />;
  // Add mode: each pattern click stacks a new layer and stays in add mode. Edit mode: the click changes
  // the layer being edited.
  const pickPattern = (p: string) => setS(x => {
    if (x.layers[x.sel]) return { ...x, fresh: -1, layers: x.layers.map((l, i) => (i === x.sel ? { ...l, p } : l)) };
    if (x.layers.length < MAX) return { ...x, layers: [...x.layers, { p, c: color }], fresh: x.layers.length };
    return x;
  });
  const tiles = (list: Pat[]) => list.filter(p => ok(p)).map(p => (
    <button key={p.id} type="button" className="bn-pat" data-p={p.id} disabled={full} aria-pressed={!!cur && cur.p === p.id} title={p.name + (p.item ? ': needs the ' + p.item + ' Banner Pattern' : '')} onClick={() => pickPattern(p.id)}>
      <Paint base={s.base} layers={[{ p: p.id, c: color }]} shield={s.shield} /><span>{p.name}</span>
    </button>
  ));
  const layerAct = (i: number, a: string) => upd(x => {
    const L = x.layers.slice();
    let sel = x.sel;
    if (a === 'del') {
      L.splice(i, 1);
      if (sel === i) sel = -1;
      else if (sel > i) sel--;
    } else {
      // Moving keeps the editor on the same layer, wherever it lands.
      const j = a === 'up' ? i - 1 : i + 1; // up = earlier in the list = drawn sooner
      [L[i], L[j]] = [L[j], L[i]];
      if (sel === i) sel = j;
      else if (sel === j) sel = i;
    }
    return { layers: L, sel };
  });
  // PNG: the design at 16x, pixel-sharp, with the Parchrome watermark across the bottom.
  const png = () => {
    const src = paint(document.createElement('canvas'), s.base, s.layers, s.shield);
    const k = 16, c = document.createElement('canvas');
    c.width = src.width * k; c.height = src.height * k;
    const x = c.getContext('2d')!;
    x.imageSmoothingEnabled = false;
    x.drawImage(src, 0, 0, c.width, c.height);
    const size = Math.round(c.width / 10);
    x.font = '700 ' + size + 'px Orbitron, sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'alphabetic';
    x.lineWidth = Math.max(2, size / 6);
    x.strokeStyle = 'rgba(0, 0, 0, 0.55)';
    x.fillStyle = 'rgba(255, 255, 255, 0.8)';
    x.strokeText('PARCHROME', c.width / 2, c.height - size);
    x.fillText('PARCHROME', c.width / 2, c.height - size);
    const a = document.createElement('a');
    a.download = s.base + (s.shield ? '-shield' : '-banner') + '-parchrome.png';
    a.href = c.toDataURL('image/png');
    a.click();
  };
  const linkTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const copyLink = () => (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(() => {
    setLinkSaid('Link copied');
    clearTimeout(linkTimer.current);
    linkTimer.current = setTimeout(() => setLinkSaid(null), 1600);
  }, () => {});

  return (
    <ToolPage title="Banner" sub="Editor.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Banner maker">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Design the{' '}<em>banner.</em></h3>
                <p className="mch-sec-sub">Pick a base colour, stack up to 16 patterns, then copy the command or follow the loom steps. Start from a ready design if you like.</p>
              </div>
            </header>
            <div className="bn-starters" id="bnStarters" role="group" aria-label="Starter designs">
              {ready ? STARTERS.map((d, i) => (
                <button key={i} type="button" className="bn-starter" data-starter={i} onClick={() => upd(x => ({ base: d[1], layers: d[2].filter(l => ok(BY[l[0]], x.ver)).map(l => ({ p: l[0], c: l[1] })), sel: -1 }))}>
                  <Paint base={d[1]} layers={d[2].map(l => ({ p: l[0], c: l[1] }))} shield={false} /><span>{d[0]}</span>
                </button>
              )) : null}
            </div>
            <div className="mct-gen">
              <div className="mct-build">
                <div className="mct-field">
                  <h4 className="mct-label">Game version</h4>
                  <div className="mch-chips" id="bnVer" role="group" aria-label="Game version">
                    {([[2, '1.21.5 and newer'], [1, '1.20.5 – 1.21.4'], [0, '1.16 – 1.20.4']] as [number, string][]).map(([v, l], i) => <Fragment key={v}>{i ? ' ' : null}<button type="button" className="mch-chip" data-ver={v} aria-pressed={s.ver === v}
                      onClick={() => upd(x => { const layers = x.layers.filter(ly => BY[ly.p].v <= v); return { ver: v, layers, sel: Math.min(x.sel, layers.length - 1) }; })}>{l}</button></Fragment>)}
                  </div>
                </div>
                <div className="mct-field bn-row2">
                  <div>
                    <h4 className="mct-label">Make a</h4>
                    <div className="mch-chips" id="bnKind" role="group" aria-label="Banner or shield">
                      <button type="button" className="mch-chip" data-kind="banner" aria-pressed={!s.shield} onClick={() => upd(() => ({ shield: false }))}>Banner</button>{' '}
                      <button type="button" className="mch-chip" data-kind="shield" aria-pressed={s.shield} onClick={() => upd(() => ({ shield: true }))}>Shield</button>
                    </div>
                  </div>
                  <div>
                    <h4 className="mct-label">Base colour{' '}<span id="bnBaseName">{ready ? nice(s.base) : ''}</span></h4>
                    <div className="mct-colors bn-sw" id="bnBase" role="group" aria-label="Base colour">{swatches(s.base, c => upd(() => ({ base: c })))}</div>
                  </div>
                </div>
                <div className="mct-field">
                  <div className="mct-label-row">
                    <h4 className="mct-label">Layers{' '}<span id="bnCount">{ready ? n + ' / ' + MAX : ''}</span></h4>{' '}
                    <button type="button" className="mct-link" id="bnClear" hidden={ready && !n} onClick={() => upd(() => ({ layers: [], sel: -1 }))}>Remove all</button>
                  </div>
                  <p className="bn-help">Drawn top to bottom, so each new layer lands at the end and covers the ones above it. Click a layer to change it.</p>
                  <ol className="bn-layers" id="bnLayers" aria-label="Layers, in drawing order">
                    {ready ? <>
                      <li className="bn-layer bn-layer--base"><span className="bn-layer-pick"><Paint data-thumb="base" base={s.base} layers={[]} shield={s.shield} /><span className="bn-layer-n" /><span className="bn-layer-txt"><b>Base colour</b><span>{dot(s.base)}{nice(s.base) + ', set above'}</span></span></span></li>
                      {n ? null : <li className="bn-empty">No layers yet. Pick a colour and a pattern below to add the first one.</li>}
                      {s.layers.map((l, i) => {
                        const p = BY[l.p], tags = i >= LOOM || p.item;
                        return (
                          <li key={i} className={'bn-layer' + (i === s.sel ? ' is-sel' : '') + (i === s.fresh ? ' is-new' : '')} data-i={i}>
                            <button type="button" className="bn-layer-pick" aria-pressed={i === s.sel} aria-label={'Layer ' + (i + 1) + ': ' + nice(l.c) + ' ' + p.name + (i === s.sel ? ', editing' : ', click to change')} onClick={() => upd(x => ({ sel: x.sel === i ? -1 : i }))}>
                              <Paint data-thumb={String(i)} base={s.base} layers={[l]} shield={s.shield} /><span className="bn-layer-n">{i + 1}</span>
                              <span className="bn-layer-txt"><b>{p.name}</b><span>{dot(l.c)}{nice(l.c)}</span>{tags ? <span className="mch-term-flags">{i >= LOOM ? <em className="is-block">Command only</em> : null}{p.item ? <em className="is-item">Pattern item</em> : null}</span> : null}</span>
                              {i === s.sel ? <span className="bn-layer-state">Editing</span> : null}
                            </button>
                            <span className="bn-layer-acts">
                              <button type="button" data-act="up" aria-label="Move layer up" disabled={i === 0} onClick={() => layerAct(i, 'up')}><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>
                              <button type="button" data-act="down" aria-label="Move layer down" disabled={i === n - 1} onClick={() => layerAct(i, 'down')}><svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6" /></svg></button>
                              <button type="button" data-act="del" aria-label="Remove layer" onClick={() => layerAct(i, 'del')}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
                            </span>
                          </li>
                        );
                      })}
                    </> : null}
                  </ol>
                  <div className={'bn-editor' + (ready && cur ? ' is-edit' : '') + (ready && full ? ' is-full' : '')} id="bnEditor">
                    <div className="bn-editor-head">
                      <div>
                        <h5 id="bnEdTitle">{ready && cur ? 'Editing layer ' + (s.sel + 1) : 'Add a layer'}</h5>
                        <p id="bnEdSub">{!ready ? 'Pick a colour, then click a pattern. Each click adds a new layer on top.' : cur ? 'Colour and pattern changes apply to this layer. Click Done to go back to adding.' : full ? MAX + ' layers is the most the game draws. Remove one to add another.' : 'Pick a colour, then click a pattern. Each click adds a new layer at the end of the list.'}</p>
                      </div>{' '}
                      <button type="button" className="mch-copy bn-done" id="bnDone" hidden={!(ready && cur)} onClick={() => upd(() => ({ sel: -1 }))}><span>Done</span></button>
                    </div>
                    <h6 className="bn-sublabel">Colour{' '}<span id="bnColorName">{ready ? nice(color) : ''}</span></h6>
                    <div className="mct-colors bn-sw" id="bnColor" role="group" aria-label="Layer colour">
                      {ready ? swatches(color, c => upd(x => (x.layers[x.sel] ? { layers: x.layers.map((l, i) => (i === x.sel ? { ...l, c } : l)) } : { pick: c }))) : null}
                    </div>
                    <h6 className="bn-sublabel">Loom patterns</h6>
                    <div className="bn-grid" id="bnGrid" role="group" aria-label="Loom patterns">{ready ? tiles(PATS.filter(p => !p.item)) : null}</div>
                    <h6 className="bn-sublabel">Need a banner pattern item{' '}<span>Put the item in the loom too. You keep it.</span></h6>
                    <div className="bn-grid" id="bnGridItem" role="group" aria-label="Patterns that need a banner pattern item">{ready ? tiles(PATS.filter(p => p.item)) : null}</div>
                  </div>
                </div>
                <div className="mct-field">
                  <h4 className="mct-label">Item</h4>
                  <div className="bn-meta">
                    <label className="bn-field" htmlFor="bnName">
                      <span className="bn-field-label">Item name{' '}<span>optional</span></span>{' '}
                      <input className="mct-input" id="bnName" type="text" maxLength={50} placeholder="Clan Flag" autoComplete="off" spellCheck="false" value={name0} onChange={e => setName(e.target.value)} />{' '}
                      <span className="bn-hint">Shows instead of the default name, like{' '}<span id="bnDefName">{defaultName}</span>.</span>
                    </label>{' '}
                    <label className="bn-field" htmlFor="bnLore">
                      <span className="bn-field-label">Lore{' '}<span>optional, one line each</span></span>{' '}
                      <textarea className="mct-input" id="bnLore" rows={2} placeholder="Hoist it high" spellCheck="false" defaultValue="" ref={loreRef} onChange={e => setLore(e.target.value)} />{' '}
                      <span className="bn-hint">Purple lines under the name in the tooltip.</span>
                    </label>{' '}
                    <label className="bn-field" htmlFor="bnTarget">
                      <span className="bn-field-label">Give to</span>{' '}
                      <select className="mct-input" id="bnTarget" value={tgt} onChange={e => setTgt(e.target.value)}>
                        <option value="@p">@p, the nearest player</option>
                        <option value="@s">@s, yourself</option>
                        <option value="@a">@a, every player</option>
                        <option value="@r">@r, a random player</option>
                      </select>
                    </label>
                  </div>
                </div>
              </div>
              <aside className="mct-out" aria-label="Result">
                <div className="bn-stage">
                  <canvas className={'bn-canvas' + (s.shield ? ' is-shield' : '')} id="bnCanvas" role="img" aria-label="Banner preview" ref={big} />
                  <div className="bn-tip" id="bnTip" aria-label="In-game tooltip">
                    {ready ? <>
                      <b className={name ? undefined : 'is-default'}>{name || defaultName}</b>
                      {s.layers.slice(0, LOOM).map((l, i) => <span key={i}>{nice(l.c) + ' ' + BY[l.p].name}</span>)}
                      {lore.map((l, i) => <span key={'l' + i} className="is-lore">{l}</span>)}
                    </> : null}
                  </div>
                  <div className="bn-acts">
                    <button type="button" className="mch-copy" id="bnPng" onClick={png}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg><span>Save PNG</span></button>{' '}
                    <button type="button" className={'mch-copy' + (linkSaid ? ' is-done' : '')} id="bnLink" onClick={copyLink}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg><span>{linkSaid || 'Copy link'}</span></button>
                  </div>
                </div>
                <div className="mch-term mct-term">
                  <code className="mct-code" id="bnCmd">{cmd}</code>{' '}
                  <div className="mct-term-foot">
                    <canvas className="bn-mini" id="bnMini" aria-hidden="true" ref={mini} />{' '}
                    <span className="mct-meta" id="bnMeta" role="status" aria-live="polite">{ready ? <>{cmd.length + ' characters'}{cmd.length > 256 ? <>{' '}<span className="mch-term-flags"><em className="is-block">Command block only</em></span></> : null}</> : null}</span>{' '}
                    <CopyBtn id="bnCopy" text={cmd} aria-label="Copy the command" />
                  </div>
                </div>
                <p className="mct-note" id="bnNote">{ready ? notes.join(' ') : ''}</p>
              </aside>
            </div>
          </section>
        </div>
      </div>
      {/* Survival: the loom steps for the current design. */}
      <div className="mch-ch mch-ch--play" id="ch-survival" role="region" aria-label="Make it in survival">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-survival" aria-labelledby="mc-survival-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-survival-t">Make it in{' '}<em>survival.</em></h3>
                <p className="mch-sec-sub">One loom step per layer, bottom layer first. To wash off the top layer, use the banner on a cauldron of water.</p>
              </div>
            </header>
            <ol className="bn-steps" id="bnSteps">
              {ready ? <>
                <li>{icon(s.base + '_wool')}{icon('stick')}<p><b>{'Craft a ' + nice(s.base) + ' Banner.'}</b>{' 6 ' + nice(s.base) + ' Wool across the top two rows of a crafting table, 1 Stick in the bottom middle.'}</p></li>
                {s.layers.slice(0, LOOM).map((l, i) => {
                  const p = BY[l.p];
                  return (
                    <li key={i}>{icon('loom')}{icon(l.c + '_dye')}{p.item ? icon((ITEM_FILE[p.id] || p.id) + '_banner_pattern') : null}<Paint data-step={String(i)} base={s.base} layers={s.layers.slice(0, i + 1)} shield={false} />
                      <p><b>{'Loom, layer ' + (i + 1) + ':'}</b>{' the banner + ' + nice(l.c) + ' Dye' + (p.item ? ' + the ' + p.item + ' Banner Pattern (you keep it)' : '') + ', then pick '}<b>{p.name}</b>.</p></li>
                  );
                })}
                {n > LOOM ? <li className="is-stop"><p><b>{'Layers ' + (LOOM + 1) + '–' + n + ' are command only.'}</b> A loom stops at 6 layers. Use the /give command above for the full design.</p></li> : null}
                {s.shield ? <li>{icon('crafting_table')}<p><b>Put it on a shield:</b> the finished banner + a Shield anywhere in a crafting grid. The banner is used up; the shield keeps its durability and enchantments.</p></li> : null}
              </> : null}
            </ol>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
