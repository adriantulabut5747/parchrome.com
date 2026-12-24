// /minecraft/tools/banner. Base colour + up to 16 pattern layers (the loom stops at 6; Java draws 16
// from a command), as a banner or a shield. Writes the /give command, the survival loom steps, a share
// link (#hash) and a watermarked PNG.
//   ver 2 = 1.21.5 and newer  white_banner[custom_name={"text":..},banner_patterns=[{pattern:cross,color:red}]]
//   ver 1 = 1.20.5 - 1.21.4   same patterns; custom_name/lore are JSON in quotes: custom_name='{"text":..}'
//   ver 0 = 1.16 - 1.20.4     white_banner{display:{Name:'..'},BlockEntityTag:{Patterns:[{Pattern:"cr",Color:14}]}}
// One thing is picked at a time (sel): the cloth, a layer, or the empty place after the last one. The colours and the
// patterns change what's picked; a pattern on the empty place (or on the cloth) adds a layer, and picks it.
// Pattern list, names and which ones need a pattern item: 26.3 game files. Styles: bench.css, banner.css.
// Art: /minecrafticons/banner-sprite.png, one 20px column per tile in PATS order after the cloth and the
// base mask; row 0 = banner face (20x40), row 40 = shield face (12x22). Each tile is greyscale and tinted
// like the game does: texel x dye.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { Ready } from '../Ready';
import { Bench, Command, Craft, Fold, Group, Seg, Select, TARGETS } from '../Bench';
import { copyText, u } from '../core';
import './banner.css';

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
/** sel: -1 = the cloth, 0.. = a layer, layers.length = the empty place. pick = the colour for the next layer, once one is chosen. */
interface S { ver: number; shield: boolean; base: string; layers: Layer[]; sel: number; pick: string }
const VERS = [[2, '1.21.5+'], [1, '1.20.5 – 1.21.4'], [0, '1.16 – 1.20.4']] as const;
const design = (i: number) => ({ base: STARTERS[i][1], layers: STARTERS[i][2].map(([p, c]) => ({ p, c })) });

// ---- drawing ----
let sprite: HTMLImageElement | null = null;
const cache: Record<string, HTMLCanvasElement> = {};
/** One tile in one dye colour, as a canvas: texel x dye, alpha kept. */
function tile(n: number, color: string, shield: boolean) {
  const key = n + '|' + color + '|' + shield;
  if (cache[key]) return cache[key];
  const w = shield ? 12 : 20, h = shield ? 22 : 40, c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true })!; // its pixels are read back: 42 tiles a colour, slow from the graphics card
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
function Paint({ base, layers, shield = false }: { base: string; layers: Layer[]; shield?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = JSON.stringify([base, layers, shield]);
  useLayoutEffect(() => { paint(ref.current!, base, layers, shield); }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return <canvas ref={ref} className="bx-cloth" data-shield={shield || undefined} aria-hidden="true" />;
}

export function Banner() {
  const [s, setS] = useState<S>({ ver: 2, shield: false, ...design(5), sel: 3, pick: '' });
  const [name0, setName] = useState('');
  const [lore0, setLore] = useState('');
  const [tgt, setTgt] = useState('@p');
  const [ready, setReady] = useState(false);
  const [linked, setLinked] = useState(false);
  const set = (p: Partial<S>) => setS(x => ({ ...x, ...p }));

  // ---- start: read a shared design from the address, then load the art ----
  useEffect(() => {
    const q = new URLSearchParams(location.hash.slice(1));
    if (HEX[q.get('base') || '']) {
      const ver = q.get('v') === '0' ? 0 : q.get('v') === '1' ? 1 : 2;
      const layers = (q.get('l') || '').split(',').map(x => { const [p, c] = x.split('.'); return { p, c }; }).filter(l => BY[l.p] && HEX[l.c] && BY[l.p].v <= ver).slice(0, MAX);
      setS({ ver, shield: q.get('shield') === '1', base: q.get('base')!, layers, sel: layers.length, pick: '' });
      setName((q.get('name') || '').slice(0, 50));
      setLore(q.get('lore') || '');
    }
    if (!sprite) { sprite = new Image(); sprite.src = u('/minecrafticons/banner-sprite.png?v=20261013'); }
    if (sprite.complete && sprite.naturalWidth) setReady(true);
    else sprite.addEventListener('load', () => setReady(true), { once: true });
  }, []);

  const name = name0.trim();
  const lore = lore0.split('\n').map(l => l.trim()).filter(Boolean);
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
  const cmd = command();
  // the share link: the design in the address
  useEffect(() => {
    if (!ready) return;
    const h = 'v=' + s.ver + (s.shield ? '&shield=1' : '') + '&base=' + s.base +
      (s.layers.length ? '&l=' + s.layers.map(l => l.p + '.' + l.c).join(',') : '') +
      (name ? '&name=' + encodeURIComponent(name) : '') +
      (lore.length ? '&lore=' + encodeURIComponent(lore.join('\n')) : '');
    history.replaceState(history.state, '', '#' + h);
  });
  const share = () => copyText(location.href).then(() => { setLinked(true); setTimeout(() => setLinked(false), 1600); }, () => {});

  const n = s.layers.length, cur = s.layers[s.sel] as Layer | undefined, cloth = s.sel < 0, full = n >= MAX;
  // a new layer is white on a dark cloth and black on a light one, until a colour is chosen for it
  const next = s.pick || (DARK.includes(s.base) ? 'white' : 'black');
  const color = cloth ? s.base : cur ? cur.c : next;
  const swap = (p: Partial<Layer>) => set({ layers: s.layers.map((l, i) => (i === s.sel ? { ...l, ...p } : l)) });
  const setColor = (c: string) => { if (cloth) set({ base: c }); else { set({ pick: c }); if (cur) swap({ c }); } };
  const setPattern = (p: string) => { if (cur) swap({ p }); else if (!full) set({ layers: [...s.layers, { p, c: next }], sel: n }); };
  const move = (by: number) => {
    const layers = s.layers.slice(), j = s.sel + by;
    [layers[s.sel], layers[j]] = [layers[j], layers[s.sel]];
    set({ layers, sel: j });
  };
  const remove = () => { const layers = s.layers.filter((_, i) => i !== s.sel); set({ layers, sel: Math.min(s.sel, layers.length) }); };
  const what = cloth ? 'cloth' : cur ? 'layer ' + (s.sel + 1) : 'next layer';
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
  const act = (label: string, d: string, on: () => void, off: boolean) => <button type="button" title={label} aria-label={label} disabled={off} onClick={on}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg></button>;

  return (
    <ToolPage title="Banner Editor" intro="Stack patterns on a banner or a shield. Take it as a command, or make it step by step in a loom.">
      <Bench label="Banner editor" className="mb--pin bx" left={<>
        <div className="mb-stage" style={{ '--wall': `url(${u('/minecrafticons/blocks/spruce_planks.png')})` } as React.CSSProperties}>
          <div className="bx-big" role="img" aria-label={`${nice(s.base)} ${s.shield ? 'shield' : 'banner'}: ${s.layers.map(l => nice(l.c) + ' ' + BY[l.p].name).join(', ') || 'no patterns'}`}>{ready && <Paint base={s.base} layers={s.layers} shield={s.shield} />}</div>
          <div className="bx-kind"><Seg label="Banner or shield" value={+s.shield} items={[[0, 'Banner'], [1, 'Shield']]} pick={v => set({ shield: !!v })} /></div>
        </div>
        <Command text={cmd}>
          <Select label="Game version" value={s.ver} items={VERS} pick={v => { const layers = s.layers.filter(l => BY[l.p].v <= +v); set({ ver: +v, layers, sel: Math.min(s.sel, layers.length) }); }} />
          <Select label="Give it to" value={tgt} items={TARGETS} pick={setTgt} />
          <Fold title="Name and lore">
            <label className="mb-field"><span>Name</span><input type="text" maxLength={50} placeholder="Clan Flag" autoComplete="off" spellCheck={false} value={name0} onChange={e => setName(e.target.value)} /></label>
            <label className="mb-field"><span>Lore, one line each</span><textarea rows={2} placeholder="Hoist it high" spellCheck={false} value={lore0} onChange={e => setLore(e.target.value)} /></label>
          </Fold>
          <div className="bx-keys">
            <button type="button" className="mb-key" disabled={!n} onClick={() => set({ layers: [], sel: 0, pick: '' })}>Start over</button>
            <button type="button" className="mb-key" onClick={png}>Save picture</button>
            <button type="button" className={'mb-key' + (linked ? ' is-done' : '')} onClick={share}>{linked ? 'Copied' : 'Copy link'}</button>
          </div>
        </Command>
      </>}>
        <Group title="Layers" note={cloth ? 'Cloth' : cur ? BY[cur.p].name : 'New layer'} acts={<>
          {act('Move back', 'M19 12H5M11 6l-6 6 6 6', () => move(-1), !cur || s.sel === 0)}
          {act('Move forward', 'M5 12h14M13 6l6 6-6 6', () => move(1), !cur || s.sel === n - 1)}
          {act('Remove', 'M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13', remove, !cur)}
        </>}>
          <div className="bx-layers">
            <button type="button" aria-label="Cloth" title="Cloth" aria-pressed={cloth} onClick={() => set({ sel: -1 })}>{ready && <Paint base={s.base} layers={[]} shield={s.shield} />}</button>
            {ready && s.layers.map((l, i) => <button key={i} type="button" aria-label={`Layer ${i + 1}: ${nice(l.c)} ${BY[l.p].name}`} title={BY[l.p].name} aria-pressed={i === s.sel} onClick={() => set({ sel: i })}><Paint base={s.base} layers={[l]} shield={s.shield} /></button>)}
            {!full && <button type="button" className="bx-new" aria-label="New layer" title="New layer" aria-pressed={s.sel === n} onClick={() => set({ sel: n })}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button>}
          </div>
          {n > LOOM && <p className="mb-warn">A loom stops at {LOOM} layers. The rest only come with the command.</p>}
        </Group>
        <Group title={'Colour of the ' + what} note={nice(color)}>
          <div className="mb-sws">
            {DYES.map(([c, hex]) => <button key={c} type="button" className="mb-sw" style={{ '--c': '#' + hex } as React.CSSProperties} title={nice(c)} aria-label={nice(c)} aria-pressed={c === color} onClick={() => setColor(c)} />)}
          </div>
        </Group>
        <Group title={cur ? 'Pattern of ' + what : 'Add a pattern'} note={cur ? BY[cur.p].name + (BY[cur.p].item ? ', needs its banner pattern item' : '') : full ? 'that’s the most, ' + MAX : undefined}>
          <div className="bx-pats">
            {ready && PATS.filter(p => p.v <= s.ver).map(p => <button key={p.id} type="button" title={p.name} aria-label={p.name} aria-pressed={cur?.p === p.id} disabled={!cur && full} onClick={() => setPattern(p.id)}><Paint base={s.base} layers={[{ p: p.id, c: cloth ? next : color }]} shield={s.shield} /></button>)}
          </div>
        </Group>
      </Bench>

      <section className="mb-more" aria-labelledby="bx-make">
        <h2 className="ct-title" id="bx-make">Make it in survival</h2>
        <p>One loom step for each layer, in this order.</p>
        <ol className="bx-steps">
          <li>
            <Craft label={`Crafting table: 6 ${nice(s.base)} Wool in the top two rows, a stick at the bottom`} slots={[...Array.from({ length: 6 }, (_, i) => <span key={i}>{icon(s.base + '_wool')}</span>), null, icon('stick')]} />
            <p><b>{nice(s.base)} Banner</b>6 {nice(s.base)} Wool and a stick, in a crafting table</p>
          </li>
          {s.layers.slice(0, LOOM).map((l, i) => {
            const p = BY[l.p];
            return (
              <li key={i}>
                <span className="bx-loom"><i className="mb-slot">{icon(l.c + '_dye')}</i>{p.item && <i className="mb-slot">{icon((ITEM_FILE[p.id] || p.id) + '_banner_pattern')}</i>}<svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>{ready && <Paint base={s.base} layers={s.layers.slice(0, i + 1)} />}</span>
                <p><b>{p.name}</b>{nice(l.c)} Dye{p.item && ' and the ' + p.item + ' Banner Pattern, which you keep'}</p>
              </li>
            );
          })}
          {s.shield && <li><Craft label="Crafting table: the banner and a shield" slots={[ready && <Paint base={s.base} layers={s.layers.slice(0, LOOM)} />, icon('shield')]} /><p><b>Shield</b>The banner and a shield, in a crafting table</p></li>}
        </ol>
      </section>

      <Ready id="bx-ready" cols={[8, 4, 2]} list={STARTERS.map((d, i) => ({
        name: d[0], pic: ready && <span className="bx-ready"><Paint {...design(i)} /></span>,
        load: () => { const x = design(i), layers = x.layers.filter(l => BY[l.p].v <= s.ver); set({ base: x.base, layers, sel: layers.length, pick: '' }); },
      }))} />
    </ToolPage>
  );
}
