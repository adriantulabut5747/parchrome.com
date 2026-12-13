// /minecraft/tools/sign. Read from the 26.3 game files:
// - text colour: plain text is the dye's text colour x 0.4; glow ink text is the full colour with an
//   outline in that darker colour (black glow ink: a #F0EBCC outline) (AbstractSignRenderer.getDarkColor)
// - lines: 4, at most 90 px wide on a sign and 60 px on a hanging sign, 10 px apart
// - dye text colours: DyeColor textColor (white ffffff ... light gray d3d3d3)
// - 26.3 signs carry allow_op_features; click commands need it set
// Board art: the sign texture's front face (24 x 12 at 2,2) and the hanging sign edit-screen texture.
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { CopyBtn } from '../parts';
import { u } from '../core';
import * as F from '../font';
import * as T from '../text';
import { img, ready } from '../dyes';
import { useWidth } from './ColorCodes';

// [id, name, oldest version tab it shows on, since]
const WOODS: [string, string, number, string?][] = [
  ['oak', 'Oak', 0], ['spruce', 'Spruce', 0], ['birch', 'Birch', 0], ['jungle', 'Jungle', 0], ['acacia', 'Acacia', 0], ['dark_oak', 'Dark Oak', 0],
  ['crimson', 'Crimson', 0, '1.16'], ['warped', 'Warped', 0, '1.16'], ['mangrove', 'Mangrove', 0, '1.19'], ['cherry', 'Cherry', 1], ['bamboo', 'Bamboo', 1],
  ['pale_oak', 'Pale Oak', 2, '1.21.4'], ['poplar', 'Poplar', 3, 'newest'],
];
// [id, name, text colour] from DyeColor
const DYES: [string, string, string][] = [['black', 'Black', '000000'], ['white', 'White', 'ffffff'], ['orange', 'Orange', 'ff681f'], ['magenta', 'Magenta', 'ff00ff'], ['light_blue', 'Light Blue', '9ac0cd'],
  ['yellow', 'Yellow', 'ffff00'], ['lime', 'Lime', 'bfff00'], ['pink', 'Pink', 'ff69b4'], ['gray', 'Gray', '808080'], ['light_gray', 'Light Gray', 'd3d3d3'], ['cyan', 'Cyan', '00ffff'],
  ['purple', 'Purple', 'a020f0'], ['blue', 'Blue', '0000ff'], ['brown', 'Brown', '8b4513'], ['green', 'Green', '00ff00'], ['red', 'Red', 'ff0000']];
const ROT = ['S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW', 'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE'];
interface Line { text: string; bold: boolean; italic: boolean; cmd: string }
interface Side { lines: Line[]; color: string; glow: boolean }
type Out = 'give' | 'place' | 'data';
interface S { wood: string; hanging: boolean; wall: boolean; rot: number; facing: string; at: 'front' | 'back'; ver: number; out: Out; waxed: boolean; back: boolean; front: Side; backSide: Side }
const L = (text = '', bold = false): Line => ({ text, bold, italic: false, cmd: '' });
const START: S = {
  wood: 'oak', hanging: false, wall: false, rot: 8, facing: 'north', at: 'front', ver: 3, out: 'give', waxed: false, back: false,
  front: { lines: [L('Welcome to'), L('Parchrome', true), L('Spawn is'), L('this way')], color: 'orange', glow: false },
  backSide: { lines: [L(), L('Come back soon'), L(), L()], color: 'black', glow: false },
};
const dye = (id: string) => DYES.find(d => d[0] === id)!;
const q = (t: string) => JSON.stringify(t);
const sq = (t: string) => "'" + t.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const lw = (l: Line) => F.width([{ text: l.text, bold: l.bold }]);

function lineSnbt(l: Line) {
  const o: string[] = [];
  if (l.bold) o.push('bold:true');
  if (l.italic) o.push('italic:true');
  if (l.cmd) o.push('click_event:{action:"run_command",command:' + q(l.cmd.replace(/^\//, '')) + '}');
  return o.length ? '{text:' + q(l.text) + ',' + o.join(',') + '}' : q(l.text);
}
function lineJson(l: Line) {
  if (!l.bold && !l.italic && !l.cmd) return q(l.text);
  const o: Record<string, unknown> = { text: l.text };
  if (l.bold) o.bold = true;
  if (l.italic) o.italic = true;
  if (l.cmd) o.clickEvent = { action: 'run_command', value: T.slash(l.cmd) };
  return JSON.stringify(o);
}
function command(s: S, tgt: string, pos: string[]) {
  const sideNbt = (sd: Side) => {
    const msgs = s.ver === 3 ? sd.lines.map(lineSnbt).join(',') : sd.lines.map(l => sq(lineJson(l))).join(',');
    const o = ['messages:[' + msgs + ']'];
    if (sd.color !== 'black') o.push('color:"' + sd.color + '"');
    if (sd.glow) o.push('has_glowing_text:' + (s.ver === 3 ? 'true' : '1b'));
    return '{' + o.join(',') + '}';
  };
  const f = s.front, b = s.backSide, any = (sd: Side) => sd.lines.some(l => l.cmd);
  let d: string;
  if (s.ver === 0) { // 1.14-1.19: Text1-4, front only
    const o0 = f.lines.map((l, i) => 'Text' + (i + 1) + ':' + sq(lineJson(l)));
    if (f.color !== 'black') o0.push('Color:"' + f.color + '"');
    if (f.glow) o0.push('GlowingText:1b');
    d = o0.join(',');
  } else {
    const o = ['front_text:' + sideNbt(f)];
    if (s.back && b.lines.some(l => l.text)) o.push('back_text:' + sideNbt(b));
    if (s.waxed) o.push('is_waxed:' + (s.ver === 3 ? 'true' : '1b'));
    if (s.ver === 3 && (any(f) || any(b))) o.push('allow_op_features:true');
    d = o.join(',');
  }
  if (s.out === 'give') {
    const item = s.wood + (s.hanging ? '_hanging_sign' : '_sign');
    if (s.ver >= 2) return '/give ' + tgt + ' minecraft:' + item + '[block_entity_data={id:"minecraft:' + (s.hanging ? 'hanging_sign' : 'sign') + '",' + d + '}]';
    return '/give ' + tgt + ' minecraft:' + item + '{BlockEntityTag:{' + d + '}}';
  }
  const p = pos.map(v => v.trim() || '~').join(' ');
  if (s.out === 'data') return '/data merge block ' + p + ' {' + d + '}';
  const block = s.hanging ? s.wood + (s.wall ? '_wall_hanging_sign' : '_hanging_sign') : s.wood + (s.wall ? '_wall_sign' : '_sign');
  return '/setblock ' + p + ' minecraft:' + block + (s.wall ? '[facing=' + s.facing + ']' : '[rotation=' + s.rot + ']') + '{' + d + '}';
}

export function Sign() {
  const [s, setS] = useState<S>(START);
  const [tgt, setTgt] = useState('@p');
  const [pos, setPos] = useState(['', '', '']);
  const [fontIn, setFontIn] = useState(F.ready());
  const frontCv = useRef<HTMLCanvasElement>(null);
  const backCv = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const set = (p: Partial<S>) => setS(x => ({ ...x, ...p }));
  const key = s.at === 'front' ? 'front' : 'backSide';
  const sd = s[key];
  const setSide = (fn: (sd: Side) => Side) => setS(x => { const k = x.at === 'front' ? 'front' : 'backSide'; return { ...x, [k]: fn(x[k]) }; });
  const setLine = (i: number, p: Partial<Line>) => setSide(v => ({ ...v, lines: v.lines.map((l, k) => (k === i ? { ...l, ...p } : l)) }));
  const maxW = s.hanging ? 60 : 90;

  const drawSide = (cv: HTMLCanvasElement, side: Side) => {
    const hang = s.hanging, W = (cv.parentNode as HTMLElement).clientWidth || 380;
    const tex = img(hang ? '/minecrafticons/signs/' + s.wood + '_hanging_gui.png' : '/minecrafticons/signs/' + s.wood + '.png');
    if (!ready(tex)) tex.addEventListener('load', () => drawRef.current(), { once: true });
    const f = W >= 380 ? 4 : 3; // font pixel size
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let bw: number, bh: number, H: number;
    if (hang) { bw = 16 * 4.5 * f / 1.5; bh = bw; H = bh; } else { bw = 90 * f; bh = 45 * f; H = bh + (s.wall ? 0 : 52 * f); }
    cv.width = Math.round(bw * dpr); cv.height = Math.round(H * dpr); cv.style.width = bw + 'px'; cv.style.height = H + 'px';
    const x = cv.getContext('2d')!;
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.imageSmoothingEnabled = false;
    x.clearRect(0, 0, bw, H);
    if (!tex.naturalWidth) return;
    let cy: number;
    if (hang) { x.drawImage(tex, 0, 0, 16, 16, 0, 0, bw, bh); cy = bh * 0.69; }
    else {
      if (!s.wall) x.drawImage(tex, 28, 0, 2, 14, bw / 2 - 3.75 * f, bh, 7.5 * f, 52 * f); // the post
      x.drawImage(tex, 2, 2, 24, 12, 0, 0, bw, bh);
      cy = bh / 2;
    }
    const main = dye(side.color)[2];
    const dark = side.glow && side.color === 'black' ? 'f0ebcc' : F.shade(main, 0.4);
    const lh = hang ? 9 : 10, fs = hang ? f * 0.9 : f;
    side.lines.forEach((ln, i) => {
      if (!ln.text) return;
      const runs = [{ text: ln.text, bold: ln.bold, italic: ln.italic, color: side.glow ? main : dark }];
      const w = F.width(runs), over = w > maxW;
      const px = Math.round(bw / 2 - Math.min(w, maxW) * fs / 2), py = Math.round(cy + (i * lh - lh * 2) * fs);
      x.save();
      x.beginPath(); x.rect(bw / 2 - maxW * fs / 2, py - fs, maxW * fs, 10 * fs); x.clip();
      if (side.glow) for (const o of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        F.draw(x, [{ text: ln.text, bold: ln.bold, italic: ln.italic, color: dark }], px + o[0] * fs, py + o[1] * fs, { scale: fs, shadow: false });
      }
      F.draw(x, runs, px, py, { scale: fs, shadow: false });
      x.restore();
      if (over) { x.fillStyle = '#e86a6a'; x.fillRect(bw / 2 + maxW * fs / 2 - 2, py, 3, 8 * fs); }
    });
  };
  const draw = () => {
    drawSide(frontCv.current!, s.front);
    drawSide(backCv.current!, s.backSide);
  };
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useLayoutEffect(draw);
  useEffect(() => { F.load(() => setFontIn(true)); }, []);
  useWidth(stage, draw);

  const out = command(s, tgt, pos);
  const notes: string[] = [];
  if (s.ver === 0) notes.push('1.14 to 1.19 signs have one side, and click commands need 1.20 or newer in this tool.');
  if (s.front.lines.concat(s.backSide.lines).some(l => lw(l) > maxW)) notes.push('A red mark means the line is wider than the sign, so the game cuts it there.');
  if (s.ver === 3 && /allow_op_features/.test(out)) notes.push('Click commands run as the player who clicks, with command block rights. From 26.3 they also need allow_op_features, which is added for you.');
  notes.push('Bedrock has no sign text commands: type the text on the sign, with § codes for colour.');
  const flipped = s.at === 'back' && s.back;
  const seg = <V extends string | number>(cur: V, v: V) => cur === v;
  const setVer = (v: number) => setS(x => {
    const y = { ...x, ver: v };
    if (WOODS.find(w => w[0] === y.wood)![2] > v) y.wood = 'oak';
    if (v < 1) { y.hanging = false; y.back = false; y.at = 'front'; }
    return y;
  });

  return (
    <ToolPage title="Sign" sub="Maker.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Sign generator">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Write the{' '}<em>sign.</em></h3>
                <p className="mch-sec-sub">Four lines a side, in the colours a dye gives. The sign on the right is drawn the way the game draws it.</p>
              </div>
            </header>
            <div className="mct-gen pt-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel">
                  <div className="pt-head">
                    <h4 className="pt-h">Wood</h4>
                    <div className="pt-filter" id="sgnKind" role="group" aria-label="Kind" data-v1="" hidden={s.ver === 0}>
                      <button type="button" data-kind="sign" aria-pressed={!s.hanging} onClick={() => set({ hanging: false })}>Sign</button>
                      <button type="button" data-kind="hanging" aria-pressed={s.hanging} onClick={() => set({ hanging: true })}>Hanging sign</button>
                    </div>
                  </div>
                  <div className="pt-slots sgn-woods" id="sgnWood" role="group" aria-label="Wood">
                    {WOODS.filter(w => w[2] <= s.ver).map(w => (
                      <button key={w[0]} type="button" className="pt-slot sgn-wood" data-wood={w[0]} aria-pressed={s.wood === w[0]} onClick={() => set({ wood: w[0] })}>
                        <img src={u('/minecrafticons/items/' + w[0] + (s.hanging ? '_hanging_sign' : '_sign') + '.png')} alt="" /><span>{w[1]}</span>{w[3] ? <em className="pt-since">{w[3] + '+'}</em> : null}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="pt-panel">
                  <div className="pt-head">
                    <h4 className="pt-h">Lines</h4>
                    <div className="pt-filter" id="sgnSideTabs" role="group" aria-label="Side" hidden={!s.back || s.ver === 0}>
                      <button type="button" data-side="front" aria-pressed={s.at === 'front'} onClick={() => set({ at: 'front' })}>Front</button>
                      <button type="button" data-side="back" aria-pressed={s.at === 'back'} onClick={() => set({ at: 'back' })}>Back</button>
                    </div>
                  </div>
                  <ol className="sgn-lines" id="sgnLines">
                    {fontIn ? sd.lines.map((l, i) => {
                      const w = lw(l);
                      return (
                        <li key={i} className={'sgn-line' + (w > maxW ? ' is-over' : '')}>
                          <span className="sgn-n">{i + 1}</span>
                          <input className="pt-input" data-line={i} data-k="text" value={l.text} maxLength={50} spellCheck="false" aria-label={'Line ' + (i + 1)} onChange={e => setLine(i, { text: e.target.value })} />
                          <button type="button" className="txe-st txe-st--bold" data-line={i} data-k="bold" aria-pressed={l.bold} aria-label="Bold" onClick={() => setLine(i, { bold: !l.bold })}>B</button>
                          <button type="button" className="txe-st txe-st--italic" data-line={i} data-k="italic" aria-pressed={l.italic} aria-label="Italic" onClick={() => setLine(i, { italic: !l.italic })}>I</button>
                          <span className="sgn-w"><b>{w}</b>{'/' + maxW}</span>
                          <input className="pt-input sgn-cmd" data-line={i} data-k="cmd" value={l.cmd} placeholder="Click runs a command (optional)" spellCheck="false" aria-label={'Command for line ' + (i + 1)} disabled={s.ver === 0} onChange={e => setLine(i, { cmd: e.target.value })} />
                        </li>
                      );
                    }) : null}
                  </ol>{' '}
                  <label className="pt-toggle" data-v1="" hidden={s.ver === 0}>
                    <input type="checkbox" id="sgnBackOn" checked={s.back} onChange={e => { const on = e.target.checked; setS(x => ({ ...x, back: on, at: on ? x.at : 'front' })); }} />
                    <span />
                    Write on the back too
                  </label>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Dye and ink{' '}<span className="pt-opt">for this side</span></h4>
                  <div className="pt-slots bcn-row" id="sgnDye" role="group" aria-label="Text colour">
                    {DYES.map(d => <button key={d[0]} type="button" className="pt-slot bcn-glass" data-dye={d[0]} title={d[1] + ' dye'} aria-label={d[1] + ' dye'} aria-pressed={fontIn ? d[0] === sd.color : undefined} onClick={() => setSide(v => ({ ...v, color: d[0] }))}><img src={u('/minecrafticons/dyes/' + d[0] + '_dye.png')} alt="" /></button>)}
                  </div>
                  <div className="pt-slots fwk-fx fwk-fx--2">
                    <button type="button" className="pt-slot pt-slot--item" id="sgnGlow" aria-pressed={sd.glow} onClick={() => setSide(v => ({ ...v, glow: !v.glow }))}>
                      <img src={u('/minecrafticons/items/glow_ink_sac.png')} alt="" /><span>Glow ink</span>
                    </button>{' '}
                    <button type="button" className="pt-slot pt-slot--item" id="sgnWax" aria-pressed={s.waxed} data-v1="" hidden={s.ver === 0} onClick={() => set({ waxed: !s.waxed })}>
                      <img src={u('/minecrafticons/items/honeycomb.png')} alt="" /><span>Waxed, can't edit</span>
                    </button>
                  </div>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Placing it</h4>
                  <div className="pt-seg" id="sgnMount" role="group" aria-label="Where it hangs">
                    <button type="button" data-mount="stand" aria-pressed={!s.wall} onClick={() => set({ wall: false })}>On the ground</button>
                    <button type="button" data-mount="wall" aria-pressed={s.wall} onClick={() => set({ wall: true })}>On a wall</button>
                  </div>
                  <div className="cir-size" id="sgnRotWrap" hidden={s.wall || s.out !== 'place'}>
                    <label className="pt-lbl" htmlFor="sgnRot">Faces{' '}<b id="sgnRotV">{ROT[s.rot] + ' (' + s.rot + ')'}</b></label>{' '}
                    <input type="range" className="cir-layer" id="sgnRot" min="0" max="15" value={s.rot} onChange={e => set({ rot: +e.target.value })} />
                  </div>
                  <div className="pt-seg" id="sgnFace" role="group" aria-label="Wall facing" hidden={!s.wall || s.out !== 'place'}>
                    {['north', 'east', 'south', 'west'].map(f => <button key={f} type="button" data-face={f} aria-pressed={seg(s.facing, f)} onClick={() => set({ facing: f })}>{f[0].toUpperCase() + f.slice(1)}</button>)}
                  </div>
                </div>
              </div>
              <aside className="mct-out pt-out" aria-label="Result">
                <div className="sgn-stage" ref={stage}>
                  <span className="bcn-out-k" id="sgnFlipK">{flipped ? 'Back' : 'Front'}</span>{' '}
                  <div className={'sgn-card' + (s.hanging ? ' is-hanging' : '') + (s.at === 'back' && s.back && s.ver > 0 ? ' is-flipped' : '')} id="sgnCard" title="Click to turn it round"
                    onClick={() => { if (!s.back || s.ver === 0) return; set({ at: s.at === 'front' ? 'back' : 'front' }); }}>
                    <div className="sgn-face sgn-face--front"><canvas id="sgnFront" aria-label="Front of the sign" ref={frontCv} /></div>
                    <div className="sgn-face sgn-face--back"><canvas id="sgnBack" aria-label="Back of the sign" ref={backCv} /></div>
                  </div>
                </div>
                <div className="pt-cmd">
                  <div className="pt-cmd-head fwk-heads">
                    <div className="pt-ver" id="sgnOut" role="group" aria-label="Command">
                      {([['give', 'Give the sign'], ['place', 'Place it'], ['data', 'Change a sign']] as [Out, string][]).map(([v, l]) => <button key={v} type="button" data-out={v} aria-pressed={s.out === v} onClick={() => set({ out: v })}>{l}</button>)}
                    </div>
                    <div className="pt-ver" id="sgnVer" role="group" aria-label="Game version">
                      {([[3, '1.21.5+'], [2, '1.20.5 – 1.21.4'], [1, '1.20 – 1.20.4'], [0, '1.14 – 1.19']] as [number, string][]).map(([v, l]) => <button key={v} type="button" data-ver={v} aria-pressed={s.ver === v} onClick={() => setVer(v)}>{l}</button>)}
                    </div>
                  </div>
                  <div className="bcn-pos" id="sgnPos" hidden={s.out === 'give'}>
                    <span className="pt-lbl">At</span>
                    {(['X', 'Y', 'Z'] as const).map((a, i) => <Fragment key={a}>{' '}<input className="pt-input" id={'sgn' + a} type="text" placeholder={a} aria-label={a} autoComplete="off" value={pos[i]} onChange={e => { const v = e.target.value; setPos(p => p.map((o, k) => (k === i ? v : o))); }} /></Fragment>)}
                  </div>
                  <div className="mch-term mct-term pt-term">
                    <code className="mct-code" id="sgnCmd">{fontIn ? out : ''}</code>{' '}
                    <div className="mct-term-foot">
                      <span className="mct-meta" id="sgnMeta" role="status" aria-live="polite">
                        {fontIn ? <>{out.length + ' characters'}{out.length > 256 ? <>{' '}<span className="mch-term-flags"><em className="is-block">Command block only</em></span></> : null}</> : null}
                      </span>{' '}
                      <CopyBtn className="pt-copy" id="sgnCopy" text={fontIn ? out : ''} aria-label="Copy the command" />
                    </div>
                  </div>
                  <div className="pt-send" id="sgnSend" hidden={s.out !== 'give'}>
                    <label className="pt-mini">Give to{' '}
                      <select className="pt-input" id="sgnTarget" value={tgt} onChange={e => setTgt(e.target.value)}>
                        <option value="@p">@p, nearest player</option>
                        <option value="@s">@s, yourself</option>
                        <option value="@a">@a, everyone</option>
                      </select>
                    </label>
                  </div>
                </div>
                <ul className="pt-notes" id="sgnNotes">{fontIn ? notes.map((n, i) => <li key={i}>{n}</li>) : null}</ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
