// /minecraft/tools/armor: dyed leather (and wolf armor) as /give commands, a dye recipe finder
// (leather.ts, in a worker) and a 3D player wearing the set. 3D: skinview3d from jsDelivr, as on
// Skin Lookup, with the game's leather armor layers (entity/equipment/humanoid*) tinted and painted
// onto Steve's outer layer. When the viewer can't load, the stage goes flat.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { CopyBtn } from '../parts';
import { reducedMotion, u } from '../core';
import * as D from '../dyes';
import { find, type Mix } from './leather';

const COLS = D.LIST.map(d => d.tex);
interface Piece { id: string; item: string; name: string; icon: string; over: string; v?: number }
const PIECES: Piece[] = [
  { id: 'helmet', item: 'leather_helmet', name: 'Leather Cap', icon: 'leather_helmet_base', over: 'leather_helmet_overlay' },
  { id: 'chestplate', item: 'leather_chestplate', name: 'Leather Tunic', icon: 'leather_chestplate_base', over: 'leather_chestplate_overlay' },
  { id: 'leggings', item: 'leather_leggings', name: 'Leather Pants', icon: 'leather_leggings_base', over: 'leather_leggings_overlay' },
  { id: 'boots', item: 'leather_boots', name: 'Leather Boots', icon: 'leather_boots_base', over: 'leather_boots_overlay' },
  { id: 'horse', item: 'leather_horse_armor', name: 'Leather Horse Armor', icon: 'leather_horse_armor', over: 'leather_horse_armor_overlay' },
  { id: 'wolf', item: 'wolf_armor', name: 'Wolf Armor', icon: 'wolf_armor', over: 'wolf_armor_overlay', v: 1 },
];
const COLORS: Record<string, string> = {
  white: 'ffffff', gray: 'aaaaaa', dark_gray: '555555', black: '000000', red: 'ff5555', dark_red: 'aa0000', gold: 'ffaa00', yellow: 'ffff55',
  green: '55ff55', dark_green: '00aa00', aqua: '55ffff', dark_aqua: '00aaaa', blue: '5555ff', dark_blue: '0000aa', light_purple: 'ff55ff', dark_purple: 'aa00aa',
};
const VERS: [number, string][] = [[2, '1.21.5+'], [1, '1.20.5 – 1.21.4'], [0, '1.13 – 1.20.4']];
const itemSrc = (n: string) => '/minecrafticons/items/' + n + '.png';
const dyeSrc = (id: string) => '/minecrafticons/dyes/' + id + '_dye.png';
const sq = (t: string) => "'" + t.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";

interface Recipe extends Mix { de: number }
interface S {
  color: number; ver: number; on: Record<string, boolean>; ncolor: string; hexT: string; pickerT: string;
  name: string; lore: string; unb: boolean; hide: boolean; count: string; target: string;
}
interface Give { name: string; lore: string; unb: boolean; hide: boolean; count: string; target: string }

function giveLines(s: S, color: number, ver: number, g: Give) {
  const name = g.name.trim(), lore = g.lore.split('\n').map(l => l.trim()).filter(Boolean);
  const n = Math.min(64, Math.max(1, parseInt(g.count, 10) || 1));
  const nameObj: { text: string; italic: boolean; color?: string } = { text: name, italic: false };
  if (s.ncolor) nameObj.color = s.ncolor;
  const loreObj = lore.map(l => JSON.stringify({ text: l, italic: false }));
  return PIECES.filter(p => s.on[p.id] && (p.v || 0) <= ver).map(p => {
    let item: string;
    if (ver === 0) {
      const disp = ['color:' + color];
      if (name) disp.push('Name:' + sq(JSON.stringify(nameObj)));
      if (lore.length) disp.push('Lore:[' + loreObj.map(sq).join(',') + ']');
      const parts = ['display:{' + disp.join(',') + '}'];
      if (g.unb) parts.push('Unbreakable:1b');
      if (g.hide) parts.push('HideFlags:' + (64 + (g.unb ? 4 : 0)));
      item = 'minecraft:' + p.item + '{' + parts.join(',') + '}';
    } else {
      const c: string[] = [];
      if (ver === 2) {
        c.push('dyed_color=' + color);
        if (g.unb) c.push('unbreakable={}');
        if (g.hide) c.push('tooltip_display={hidden_components:["minecraft:dyed_color"' + (g.unb ? ',"minecraft:unbreakable"' : '') + ']}');
      } else {
        c.push('dyed_color={rgb:' + color + (g.hide ? ',show_in_tooltip:false' : '') + '}');
        if (g.unb) c.push('unbreakable={' + (g.hide ? 'show_in_tooltip:false' : '') + '}');
      }
      if (name) c.push('custom_name=' + (ver === 2 ? JSON.stringify(nameObj) : sq(JSON.stringify(nameObj))));
      if (lore.length) c.push('lore=[' + (ver === 2 ? loreObj : loreObj.map(sq)).join(',') + ']');
      item = 'minecraft:' + p.item + '[' + c.join(',') + ']';
    }
    return '/give ' + g.target + ' ' + item + (n > 1 ? ' ' + n : '');
  });
}

// ---- the 3D player ----
type Viewer = { loadSkin(c: HTMLCanvasElement, o: object): void; setSize(w: number, h: number): void; zoom: number; fov: number; autoRotate: boolean; autoRotateSpeed: number; animation: { paused: boolean } | null; controls: { enableZoom: boolean }; playerObject: { rotation: { y: number } } };
declare global { interface Window { skinview3d?: { SkinViewer: new (o: object) => Viewer; IdleAnimation: new () => { paused: boolean } } } }
const TEX = {
  steve: '/minecrafticons/entity/steve.png',
  l1: '/minecrafticons/entity/leather_humanoid.png', l1o: '/minecrafticons/entity/leather_humanoid_overlay.png',
  l2: '/minecrafticons/entity/leather_leggings_layer.png', l2o: '/minecrafticons/entity/leather_leggings_layer_overlay.png',
};
/** One armor layer (64x32) tinted, with its overlay. */
function layerCanvas(im: HTMLImageElement, over: HTMLImageElement, color: number) {
  const c = document.createElement('canvas'); c.width = 64; c.height = 32;
  const x = c.getContext('2d')!;
  D.tint(x, im, color, 64, 32);
  x.drawImage(over, 0, 0);
  return c;
}
/** A limb (16x16 block) mirrored the way the game mirrors left limbs: each face flipped, and the outer and inner side faces swapped. */
function mirrorLimb(x: CanvasRenderingContext2D, src: HTMLCanvasElement, sx: number, sy: number, dx: number, dy: number) {
  for (const f of [[4, 0, 4, 4, 4], [8, 0, 4, 4, 8], [0, 4, 4, 12, 8], [4, 4, 4, 12, 4], [8, 4, 4, 12, 0], [12, 4, 4, 12, 12]]) {
    x.save();
    x.translate(dx + f[4] + f[2], dy + f[1]);
    x.scale(-1, 1);
    x.drawImage(src, sx + f[0], sy + f[1], f[2], f[3], 0, 0, f[2], f[3]);
    x.restore();
  }
}
function paintSkin(skin: HTMLCanvasElement, color: number, on: Record<string, boolean>) {
  const T = Object.fromEntries(Object.entries(TEX).map(([k, v]) => [k, D.img(v)])) as Record<keyof typeof TEX, HTMLImageElement>;
  if (!Object.values(T).every(D.ready)) return false;
  const x = skin.getContext('2d')!;
  x.clearRect(0, 0, 64, 64);
  x.drawImage(T.steve, 0, 0);
  // Steve's own outer layer is cleared so only armor sits there
  for (const r of [[32, 0, 32, 16], [16, 32, 24, 16], [40, 32, 16, 16], [48, 48, 16, 16], [0, 32, 16, 16], [0, 48, 16, 16]]) x.clearRect(r[0], r[1], r[2], r[3]);
  const L1 = layerCanvas(T.l1, T.l1o, color), L2 = layerCanvas(T.l2, T.l2o, color);
  if (on.leggings) {
    x.drawImage(L2, 16, 16, 24, 16, 16, 32, 24, 16);
    x.drawImage(L2, 0, 16, 16, 16, 0, 32, 16, 16);
    mirrorLimb(x, L2, 0, 16, 0, 48);
  }
  if (on.chestplate) {
    x.drawImage(L1, 16, 16, 24, 16, 16, 32, 24, 16);
    x.drawImage(L1, 40, 16, 16, 16, 40, 32, 16, 16);
    mirrorLimb(x, L1, 40, 16, 48, 48);
  }
  if (on.boots) {
    x.drawImage(L1, 0, 16, 16, 16, 0, 32, 16, 16);
    mirrorLimb(x, L1, 0, 16, 0, 48);
  }
  if (on.helmet) x.drawImage(L1, 0, 0, 32, 16, 32, 0, 32, 16);
  return true;
}

export function Armor() {
  const start = 0x3c8527;
  const [s, setS] = useState<S>({
    color: start, ver: 2, on: { helmet: true, chestplate: true, leggings: true, boots: true }, ncolor: '', hexT: D.hex(start), pickerT: D.hex(start),
    name: '', lore: '', unb: false, hide: false, count: '1', target: '@p',
  });
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [flat, setFlat] = useState(false);
  const set = (p: Partial<S> | ((s: S) => Partial<S>)) => setS(x => ({ ...x, ...(typeof p === 'function' ? p(x) : p) }));
  const job = useRef(0);
  const worker = useRef<Worker | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cv3d = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<Viewer | null>(null);
  const skin = useRef<HTMLCanvasElement | null>(null);
  const icons = useRef<Record<string, HTMLCanvasElement | null>>({});
  const now = useRef(s);
  now.current = s;

  // ---- the recipe finder, in a worker ----
  const findRecipes = (target: number) => {
    const me = ++job.current;
    setBusy(true);
    setStatus('Trying 735,000 dye mixes…');
    const done = (list: Mix[]) => {
      if (me !== job.current) return;
      const seen = new Set<number>();
      const top = list.map(r => ({ ...r, de: D.de(r.color, target) }))
        .sort((a, b) => a.de - b.de || a.n - b.n)
        .filter(r => (seen.has(r.color) ? false : (seen.add(r.color), true)))
        .slice(0, 5);
      setRecipes(top);
      setBusy(false);
      setStatus(top.length ? 'Put the armor and the dyes in a crafting table. Two steps = craft, then dye the result again.' : '');
    };
    if (window.Worker) {
      worker.current?.terminate();
      const w = (worker.current = new Worker(new URL('./armor.worker.ts', import.meta.url), { type: 'module' }));
      w.onmessage = e => done(e.data);
      w.postMessage({ cols: COLS, target });
    } else setTimeout(() => done(find(COLS, target, D.near)), 20);
  };
  useEffect(() => { findRecipes(s.color); return () => worker.current?.terminate(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const setColor = (n: number | null, from?: 'hex' | 'picker') => {
    if (n == null) return;
    set(x => ({ color: n, hexT: from === 'hex' ? x.hexT : D.hex(n), pickerT: from === 'picker' ? x.pickerT : D.hex(n) }));
    findRecipes(n);
  };

  // ---- tinted item icons: base texture x colour, overlay on top untinted ----
  const paintIcons = () => {
    for (const p of PIECES) {
      const cv = icons.current[p.id], a = D.img(itemSrc(p.icon)), b = D.img(itemSrc(p.over));
      if (!cv || !D.ready(a)) continue;
      const x = cv.getContext('2d')!;
      cv.width = 16; cv.height = 16;
      D.tint(x, a, now.current.color, 16, 16);
      if (D.ready(b)) x.drawImage(b, 0, 0);
    }
  };
  const refresh3d = () => {
    if (!viewer.current) return;
    skin.current ??= Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
    if (paintSkin(skin.current, now.current.color, now.current.on)) viewer.current.loadSkin(skin.current, { model: 'default' });
  };
  useLayoutEffect(() => { paintIcons(); refresh3d(); });
  useEffect(() => {
    for (const p of PIECES) { D.img(itemSrc(p.icon), paintIcons); D.img(itemSrc(p.over), paintIcons); }
    for (const v of Object.values(TEX)) D.img(v, refresh3d);
    // the 3D viewer: loaded once the stage is near the screen
    const cv = cv3d.current!, st = stage.current!;
    let ro: ResizeObserver | null = null, gone = false;
    const boot = () => {
      const sc = document.createElement('script');
      sc.src = 'https://cdn.jsdelivr.net/npm/skinview3d@3.1.0/bundles/skinview3d.bundle.js';
      sc.onload = () => {
        if (gone) return;
        try {
          const sv = window.skinview3d!, reduced = reducedMotion();
          const v = (viewer.current = new sv.SkinViewer({ canvas: cv, width: st.clientWidth, height: st.clientHeight }));
          v.zoom = 0.86;
          v.fov = 40;
          v.controls.enableZoom = false;
          cv.style.touchAction = 'pan-y';
          v.animation = new sv.IdleAnimation();
          v.animation.paused = reduced;
          v.autoRotate = !reduced;
          v.autoRotateSpeed = 0.6;
          v.playerObject.rotation.y = -0.45;
          // a drag stops the turning, so the angle you pick stays
          cv.addEventListener('pointerdown', () => { v.autoRotate = false; });
          refresh3d();
          ro = new ResizeObserver(() => v.setSize(st.clientWidth, st.clientHeight));
          ro.observe(st);
        } catch { setFlat(true); }
      };
      sc.onerror = () => setFlat(true);
      document.head.appendChild(sc);
    };
    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(en => { if (en[0].isIntersecting) { io!.disconnect(); boot(); } }, { rootMargin: '600px 0px' });
      io.observe(cv);
    } else boot();
    return () => { gone = true; io?.disconnect(); ro?.disconnect(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const lines = giveLines(s, s.color, s.ver, s), out = lines.join('\n');
  const longest = Math.max(0, ...lines.map(l => l.length));
  const shown = PIECES.filter(p => s.on[p.id] && (p.v || 0) <= s.ver);
  const first = shown[0] || PIECES[1];
  const loreLines = s.lore.split('\n').filter(l => l.trim());

  return (
    <ToolPage title="Armor" sub="Colour.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Armor colour generator">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Dye the{' '}<em>leather.</em></h3>
                <p className="mch-sec-sub">Any colour as a command, or the closest dye recipe for survival.</p>
              </div>
            </header>
            <div className="mct-gen pt-gen arm-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel">
                  <h4 className="pt-h">Colour</h4>
                  <div className="bcn-target">
                    <label className="bcn-pick"><input type="color" id="armPicker" value={s.pickerT} aria-label="Pick the armor colour" onChange={e => { const v = e.target.value; set({ pickerT: v }); setColor(D.parse(v), 'picker'); }} /></label>{' '}
                    <div className="bcn-hexf">
                      <label className="pt-lbl" htmlFor="armHex">Hex code</label>{' '}
                      <input className="pt-input" id="armHex" type="text" maxLength={7} spellCheck="false" autoComplete="off" value={s.hexT} onChange={e => { const v = e.target.value; set({ hexT: v }); setColor(D.parse(v), 'hex'); }} />
                    </div>
                  </div>{' '}
                  <span className="pt-lbl">Or one dye</span>{' '}
                  <div className="pt-slots bcn-row" id="armDyes" role="group" aria-label="Dye colours">
                    {D.LIST.map(d => <button key={d.id} type="button" className="pt-slot arm-dye-slot" data-dye={d.id} title={d.name + ' dye'} aria-label={`${d.name} dye (${D.hex(d.tex)})`} onClick={() => setColor(d.tex)}><img src={u(dyeSrc(d.id))} alt="" /></button>)}
                  </div>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Pieces</h4>
                  <div className="pt-slots arm-pieces" id="armPieces" role="group" aria-label="Pieces to give">
                    {PIECES.map(p => (
                      <button key={p.id} type="button" className="pt-slot pt-slot--item" data-pick={p.id} aria-pressed={!!s.on[p.id]} hidden={(p.v || 0) > s.ver} onClick={() => set(x => ({ on: { ...x.on, [p.id]: !x.on[p.id] } }))}>
                        <canvas data-piece={p.id} width={16} height={16} aria-hidden="true" ref={el => { icons.current[p.id] = el; }} /><span>{p.name.replace('Leather ', '')}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Dye it in survival</h4>
                  <p className="bcn-status" id="armRecipeStatus" role="status" aria-live="polite">{status}</p>
                  <ol className="bcn-results arm-recipes" id="armRecipes" aria-busy={busy ? 'true' : undefined}>
                    {recipes.map((r, i) => (
                      <li key={i}><button type="button" className="arm-recipe" data-recipe={i} aria-label={`Use this recipe, ${D.match(r.color, s.color)} percent match`} onClick={() => setColor(r.color)}>
                        <span className="arm-recipe-steps">
                          {r.steps.map((c, k) => (
                            <span key={k} className="arm-step">
                              {k ? <i aria-hidden="true">then</i> : null}
                              {c.map((n, j) => (n ? <span key={j} className="arm-dye"><img src={u(dyeSrc(D.LIST[j].id))} alt="" />{n > 1 ? <b>×{n}</b> : null}<em className="arm-sr">{n} {D.LIST[j].name} dye</em></span> : null))}
                            </span>
                          ))}
                        </span>
                        <span className="bcn-res-sw" style={{ background: D.hex(r.color) }} />
                        <span className="bcn-res-m"><b>{D.match(r.color, s.color)}%</b><small>{D.hex(r.color)}</small></span>
                      </button></li>
                    ))}
                  </ol>
                  <p className="crd-hint">Click a recipe to use its exact colour, so the command and the craft match.</p>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Name and lore{' '}<span className="pt-opt">optional</span></h4>
                  <div className="pt-text">
                    <label className="pt-lbl" htmlFor="armName">Name</label>{' '}
                    <input className="pt-input" id="armName" type="text" maxLength={50} placeholder="Forest Ranger" autoComplete="off" spellCheck="false" value={s.name} onChange={e => set({ name: e.target.value })} />{' '}
                    <div className="pt-swatches" id="armNameColor" role="group" aria-label="Name colour">
                      <button type="button" className="pt-sw pt-sw--none" data-ncolor="" aria-pressed={s.ncolor === ''} aria-label="White, the default" onClick={() => set({ ncolor: '' })}>Aa</button>
                      {Object.keys(COLORS).map(c => <button key={c} type="button" className="pt-sw" data-ncolor={c} aria-pressed={s.ncolor === c} aria-label={c.replace('_', ' ')} title={c.replace('_', ' ')} style={{ background: '#' + COLORS[c] }} onClick={() => set({ ncolor: c })} />)}
                    </div>{' '}
                    <label className="pt-lbl" htmlFor="armLore">Lore, one line per row</label>{' '}
                    {/* uncontrolled, as on the old page: the typed lines stay out of the markup */}
                    <textarea className="pt-input" id="armLore" rows={2} placeholder="Worn by the wolves" spellCheck="false" onChange={e => set({ lore: e.target.value })} />
                  </div>{' '}
                  <label className="pt-toggle"><input type="checkbox" id="armUnb" checked={s.unb} onChange={e => set({ unb: e.target.checked })} /><span />Unbreakable</label>{' '}
                  <label className="pt-toggle"><input type="checkbox" id="armHide" checked={s.hide} onChange={e => set({ hide: e.target.checked })} /><span />Hide the "Dyed" line</label>
                </div>
              </div>
              <aside className="mct-out pt-out arm-out" aria-label="Result">
                <div className={'arm-stage' + (flat ? ' is-flat' : '')} id="armStage" ref={stage}>
                  <canvas id="armCanvas" aria-label="3D player wearing the armor. Drag to turn." ref={cv3d} />{' '}
                  <span className="mch-skin-tip">Drag to turn</span>{' '}
                  <div className="arm-chip"><span className="arm-sw" id="armSw" style={{ background: D.hex(s.color) }} /><code id="armHexOut">{D.hex(s.color) + ' · ' + s.color}</code></div>
                  <div className="mct-tip pt-tip arm-tip" id="armTip" aria-hidden="true">
                    <div>
                      <b style={{ fontWeight: 400, color: '#' + (COLORS[s.ncolor] || 'ffffff') }}>{s.name.trim() || first.name}</b>
                      {!s.hide ? <span className="arm-tip-dyed">Dyed</span> : null}
                      {loreLines.map((l, i) => <span key={i} className="is-lore">{l.trim()}</span>)}
                      {s.unb && !s.hide ? <span className="is-unb">Unbreakable</span> : null}
                    </div>
                  </div>
                </div>
                <div className="pt-cmd">
                  <div className="pt-cmd-head">
                    <div className="pt-ver" id="armVer" role="group" aria-label="Game version">
                      {VERS.map(([v, l]) => <button key={v} type="button" data-ver={v} aria-pressed={s.ver === v} onClick={() => set({ ver: v })}>{l}</button>)}
                    </div>
                  </div>
                  <div className="mch-term mct-term pt-term">
                    <code className="mct-code" id="armCmd">{out || 'Pick at least one piece.'}</code>{' '}
                    <div className="mct-term-foot">
                      <span className="mct-meta" id="armMeta" role="status" aria-live="polite">{lines.length + (lines.length === 1 ? ' command' : ' commands')}{longest > 256 ? <>{' '}<span className="mch-term-flags"><em className="is-block">Command block only</em></span></> : null}</span>{' '}
                      <CopyBtn className="pt-copy" id="armCopy" text={out} disabled={!out} aria-label="Copy the commands" />
                    </div>
                  </div>
                  <div className="pt-send">
                    <label className="pt-mini">How many{' '}<input className="pt-input" id="armCount" type="number" min="1" max="64" value={s.count} onChange={e => set({ count: e.target.value })} /></label>{' '}
                    <label className="pt-mini">Give to{' '}
                      <select className="pt-input" id="armTarget" value={s.target} onChange={e => set({ target: e.target.value })}>
                        <option value="@p">@p, nearest player</option>
                        <option value="@s">@s, yourself</option>
                        <option value="@a">@a, everyone</option>
                        <option value="@r">@r, a random player</option>
                      </select>
                    </label>
                  </div>
                </div>
                <ul className="pt-notes">
                  <li>One line per piece. Paste them one at a time, or one per command block.</li>
                  <li>Bedrock has no colour command: dye the armor in a cauldron of dyed water.</li>
                </ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
