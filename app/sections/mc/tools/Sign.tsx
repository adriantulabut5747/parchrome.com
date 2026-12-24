// /minecraft/tools/sign. Read from the 26.3 game files:
// - text colour: plain text is the dye's text colour x 0.4; glow ink text is the full colour with an
//   outline in that darker colour (black glow ink: a #F0EBCC outline) (AbstractSignRenderer.getDarkColor)
// - lines: 4, at most 90 px wide on a sign (10 px apart) and 60 px on a hanging sign (9 px apart)
// - dye text colours: DyeColor textColor (white ffffff ... light gray d3d3d3)
// - a click runs the commands of every line, so one a side is enough: it goes on the first line
// - 26.3 signs carry allow_op_features; click commands need it set
// Board art: the sign texture's front face (24 x 12 at 2,2) and the hanging sign edit-screen texture (4.5 px a texel).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Bench, Command, Group, Seg, Select, Switch } from '../Bench';
import { u } from '../core';
import { img, ready } from '../dyes';
import * as F from '../font';
import { ToolPage } from '../Hero';
import { Pixels, Ready } from '../Ready';
import { SIGNS } from './designs';
import * as T from '../text';
import { sized, useWidth } from './ColorCodes';
import { GiveTo } from './makers';
import './sign.css';

// [id, name, oldest version it is offered for]
const WOODS: [string, string, number][] = [
  ['oak', 'Oak', 0], ['spruce', 'Spruce', 0], ['birch', 'Birch', 0], ['jungle', 'Jungle', 0], ['acacia', 'Acacia', 0], ['dark_oak', 'Dark Oak', 0], ['crimson', 'Crimson', 0],
  ['warped', 'Warped', 0], ['mangrove', 'Mangrove', 0], ['cherry', 'Cherry', 1], ['bamboo', 'Bamboo', 1], ['pale_oak', 'Pale Oak', 2], ['poplar', 'Poplar', 3],
];
// [id, name, text colour] from DyeColor
const DYES: [string, string, string][] = [['black', 'Black', '000000'], ['white', 'White', 'ffffff'], ['orange', 'Orange', 'ff681f'], ['magenta', 'Magenta', 'ff00ff'], ['light_blue', 'Light Blue', '9ac0cd'],
  ['yellow', 'Yellow', 'ffff00'], ['lime', 'Lime', 'bfff00'], ['pink', 'Pink', 'ff69b4'], ['gray', 'Gray', '808080'], ['light_gray', 'Light Gray', 'd3d3d3'], ['cyan', 'Cyan', '00ffff'],
  ['purple', 'Purple', 'a020f0'], ['blue', 'Blue', '0000ff'], ['brown', 'Brown', '8b4513'], ['green', 'Green', '00ff00'], ['red', 'Red', 'ff0000']];
const dye = (id: string) => DYES.find(d => d[0] === id)!;
const VERS = [[3, '1.21.5 and newer'], [2, '1.20.5 to 1.21.4'], [1, '1.20 to 1.20.4'], [0, '1.14 to 1.19']] as const;
const FACES = [[8, 'North'], [10, 'North-east'], [12, 'East'], [14, 'South-east'], [0, 'South'], [2, 'South-west'], [4, 'West'], [6, 'North-west']] as const;
const WALLS = [['north', 'North'], ['east', 'East'], ['south', 'South'], ['west', 'West']] as const;

interface Line { text: string; bold: boolean; italic: boolean }
interface Side { lines: Line[]; color: string; glow: boolean; cmd: string }
type Out = 'give' | 'place' | 'data';
interface S { wood: string; hanging: boolean; wall: boolean; rot: number; facing: string; at: 'front' | 'back'; ver: number; out: Out; waxed: boolean; front: Side; back: Side }
const L = (text = '', bold = false): Line => ({ text, bold, italic: false });
const START: S = {
  wood: 'oak', hanging: false, wall: false, rot: 8, facing: 'north', at: 'front', ver: 3, out: 'give', waxed: false,
  front: { lines: [L('Welcome to'), L('Parchrome', true), L('Spawn is'), L('this way')], color: 'black', glow: false, cmd: '' },
  back: { lines: [L(), L(), L(), L()], color: 'black', glow: false, cmd: '' },
};
const q = (t: string) => JSON.stringify(t);
const sq = (t: string) => "'" + t.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";

function lineSnbt(l: Line, cmd: string) {
  const o: string[] = [];
  if (l.bold) o.push('bold:true');
  if (l.italic) o.push('italic:true');
  if (cmd) o.push('click_event:{action:"run_command",command:' + q(cmd.replace(/^\//, '')) + '}');
  return o.length ? '{text:' + q(l.text) + ',' + o.join(',') + '}' : q(l.text);
}
function lineJson(l: Line, cmd: string) {
  if (!l.bold && !l.italic && !cmd) return q(l.text);
  const o: Record<string, unknown> = { text: l.text };
  if (l.bold) o.bold = true;
  if (l.italic) o.italic = true;
  if (cmd) o.clickEvent = { action: 'run_command', value: T.slash(cmd) };
  return JSON.stringify(o);
}
function command(s: S, tgt: string, pos: string[]) {
  const used = (sd: Side) => !!sd.cmd.trim() || sd.lines.some(l => l.text);
  const sideNbt = (sd: Side) => {
    const cmd = (i: number) => (i ? '' : sd.cmd.trim());
    const o = ['messages:[' + sd.lines.map((l, i) => (s.ver === 3 ? lineSnbt(l, cmd(i)) : sq(lineJson(l, cmd(i))))).join(',') + ']'];
    if (sd.color !== 'black') o.push('color:"' + sd.color + '"');
    if (sd.glow) o.push('has_glowing_text:' + (s.ver === 3 ? 'true' : '1b'));
    return '{' + o.join(',') + '}';
  };
  const f = s.front, b = s.back;
  let d: string;
  if (s.ver === 0) { // 1.14-1.19: Text1-4, front only
    const o0 = f.lines.map((l, i) => 'Text' + (i + 1) + ':' + sq(lineJson(l, '')));
    if (f.color !== 'black') o0.push('Color:"' + f.color + '"');
    if (f.glow) o0.push('GlowingText:1b');
    d = o0.join(',');
  } else {
    const o = ['front_text:' + sideNbt(f)];
    if (used(b)) o.push('back_text:' + sideNbt(b));
    if (s.waxed) o.push('is_waxed:' + (s.ver === 3 ? 'true' : '1b'));
    if (s.ver === 3 && (f.cmd.trim() || b.cmd.trim())) o.push('allow_op_features:true');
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
const tex = (s: S) => '/minecrafticons/signs/' + s.wood + (s.hanging ? '_hanging_gui.png' : '.png');

/** The four lines on the board, f screen pixels a font pixel. */
function letters(x: CanvasRenderingContext2D, side: Side, hanging: boolean, f: number) {
  const [bw, bh] = hanging ? [72, 72] : [90, 45], room = hanging ? 60 : 90;
  const main = dye(side.color)[2], dark = side.glow && side.color === 'black' ? 'f0ebcc' : F.shade(main, 0.4), lh = hanging ? 9 : 10, cy = hanging ? bh * 0.6875 : bh / 2;
  x.beginPath(); x.rect((bw - room) / 2 * f, 0, room * f, bh * f); x.clip(); // the game cuts a longer line
  side.lines.forEach((l, i) => {
    const left = Math.round(bw / 2 - Math.min(F.width([l]), room) / 2) * f, y = Math.round(cy + (i - 2) * lh + 1) * f;
    if (side.glow) for (const o of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]]) F.draw(x, [{ ...l, color: dark }], left + o[0] * f, y + o[1] * f, { scale: f, shadow: false });
    F.draw(x, [{ ...l, color: side.glow ? main : dark }], left, y, { scale: f, shadow: false });
  });
}
export function Sign() {
  const [s, setS] = useState<S>(START);
  const [tgt, setTgt] = useState('@p');
  const [pos, setPos] = useState(['', '', '']);
  const [, setFontIn] = useState(F.ready());
  const cv = useRef<HTMLCanvasElement>(null), stage = useRef<HTMLDivElement>(null);
  const set = (p: Partial<S>) => setS(x => ({ ...x, ...p }));
  const side = s[s.at], setSide = (p: Partial<Side>) => setS(x => ({ ...x, [x.at]: { ...x[x.at], ...p } }));
  const setLine = (i: number, p: Partial<Line>) => setSide({ lines: side.lines.map((l, k) => (k === i ? { ...l, ...p } : l)) });
  const room = s.hanging ? 60 : 90, wide = side.lines.flatMap((l, i) => (F.width([l]) > room ? [i + 1] : []));
  const pickVer = (ver: number) => setS(x => ({ ...x, ver, ...(WOODS.find(w => w[0] === x.wood)![2] > ver ? { wood: 'oak' } : {}), ...(ver ? {} : { hanging: false, at: 'front', waxed: false }) }));

  const draw = () => {
    const c = cv.current, box = stage.current, im = img(tex(s));
    if (!c || !box || !ready(im) || !F.ready()) return;
    const W = box.clientWidth, H = box.clientHeight, post = !s.hanging && !(s.out === 'place' && s.wall);
    const [bw, bh] = s.hanging ? [72, 72] : [90, 45], tall = bh + (post ? 24 : 0); // in the font's pixels
    const f = Math.max(2, Math.min(8, Math.floor(Math.min((W - 24) / bw, (H - 32) / tall)))); // screen pixels a font pixel
    const x = sized(c, bw * f, (post ? H / f / 2 + tall / 2 : tall) * f);
    if (s.hanging) x.drawImage(im, 0, 0, 16, 16, 0, 0, bw * f, bh * f);
    else {
      if (post) x.drawImage(im, 28, 0, 2, 14, (bw / 2 - 3.75) * f, bh * f, 7.5 * f, 52.5 * f); // runs on into the ground
      x.drawImage(im, 2, 2, 24, 12, 0, 0, bw * f, bh * f);
    }
    c.style.top = Math.round((H - tall * f) / 2) + 'px';
    letters(x, side, s.hanging, f);
  };
  const now = useRef(draw);
  now.current = draw;
  useLayoutEffect(draw);
  useEffect(() => { F.load(() => setFontIn(true)); }, []);
  useEffect(() => { img(tex(s), () => now.current()); }, [s.wood, s.hanging]); // eslint-disable-line react-hooks/exhaustive-deps
  useWidth(stage, draw);

  return (
    <ToolPage title="Sign Maker" intro="Write on both sides, pick the wood and the dye, then copy the command.">
      <Bench label="Sign maker" className="mb--pin sn" left={<>
        <div className="mb-stage sn-stage" ref={stage}>
          <canvas key={s.at} ref={cv} role="img" aria-label={`The ${s.at} of the sign: ` + side.lines.map(l => l.text).filter(Boolean).join(', ')} />
        </div>
        <Command text={command(s, tgt.replace(/\s+/g, '') || '@p', pos)}>
          <div className="mk-opts">
            <Select label="The command" value={s.out} items={[['give', 'Gives the sign'], ['place', 'Places it'], ['data', 'Changes a sign']]} pick={v => set({ out: v as Out })} />
            <Select label="Game version" value={s.ver} items={VERS} pick={v => pickVer(+v)} />
            {s.out === 'give' ? <GiveTo value={tgt} set={setTgt} /> : <div className="mb-field sn-pos"><span>Position, empty = where you stand</span><div>
              {['X', 'Y', 'Z'].map((a, i) => <input key={a} type="text" inputMode="text" autoComplete="off" placeholder={a} aria-label={a} value={pos[i]} onChange={e => { const v = e.target.value; setPos(p => p.map((o, k) => (k === i ? v : o))); }} />)}
            </div></div>}
            {s.out === 'place' && <>
              <Select label={s.hanging ? 'Hangs' : 'Stands'} value={s.wall ? 'wall' : 'free'} items={[['free', s.hanging ? 'Under a block' : 'On the ground'], ['wall', 'On a wall']]} pick={v => set({ wall: v === 'wall' })} />
              {s.wall ? <Select label="Faces" value={s.facing} items={WALLS} pick={facing => set({ facing })} /> : <Select label="Faces" value={s.rot} items={FACES} pick={v => set({ rot: +v })} />}
            </>}
          </div>
        </Command>
      </>}>
        <Group title="Text">
          {s.ver > 0 && <div className="sn-side"><Seg label="Side" items={[['front', 'Front'], ['back', 'Back']]} value={s.at} pick={at => set({ at })} /></div>}
          <ol className="sn-lines">
            {side.lines.map((l, i) => (
              <li key={i} data-wide={wide.includes(i + 1) || undefined}>
                <input type="text" value={l.text} maxLength={50} spellCheck={false} autoComplete="off" placeholder={'Line ' + (i + 1)} aria-label={'Line ' + (i + 1)} onChange={e => setLine(i, { text: e.target.value })} />
                <button type="button" className="sn-b" aria-pressed={l.bold} aria-label={'Line ' + (i + 1) + ' bold'} title="Bold" onClick={() => setLine(i, { bold: !l.bold })}>B</button>
                <button type="button" className="sn-i" aria-pressed={l.italic} aria-label={'Line ' + (i + 1) + ' italic'} title="Italic" onClick={() => setLine(i, { italic: !l.italic })}>I</button>
              </li>
            ))}
          </ol>
          {wide.length > 0 && <p className="mb-warn" role="status">{wide.length > 1 ? `Lines ${wide.join(' and ')} are` : `Line ${wide[0]} is`} too wide for the sign, so the game cuts the end off.</p>}
          {s.ver > 0 && <label className="mb-field sn-cmd"><span>Command when this side is clicked</span><input type="text" spellCheck={false} autoComplete="off" placeholder="/tp @s 0 64 0" value={side.cmd} onChange={e => setSide({ cmd: e.target.value })} /></label>}
        </Group>
        <Group title="Colour" note={dye(side.color)[1]}>
          <div className="mk-chest sn-dyes">
            {DYES.map(d => <button key={d[0]} type="button" className="mk-cell" data-dye={d[0]} title={d[1]} aria-label={d[1] + ' dye'} aria-pressed={d[0] === side.color} onClick={() => setSide({ color: d[0] })}><img src={u('/minecrafticons/dyes/' + d[0] + '_dye.png')} alt="" /></button>)}
          </div>
          <Switch label="Glow ink" note="Bright letters with an outline" on={side.glow} set={glow => setSide({ glow })} />
        </Group>
        <Group title="Sign" note={WOODS.find(w => w[0] === s.wood)![1]}>
          {s.ver > 0 && <div className="sn-side"><Seg label="Kind of sign" items={[[0, 'Sign'], [1, 'Hanging sign']]} value={+s.hanging} pick={v => set({ hanging: !!v })} /></div>}
          <div className="mk-chest mk-chest--row">
            {WOODS.filter(w => w[2] <= s.ver).map(w => <button key={w[0]} type="button" className="mk-cell" data-wood={w[0]} title={w[1]} aria-label={w[1]} aria-pressed={s.wood === w[0]} onClick={() => set({ wood: w[0] })}><img src={u('/minecrafticons/items/' + w[0] + (s.hanging ? '_hanging_sign' : '_sign') + '.png')} alt="" /></button>)}
            {Array.from({ length: 14 - WOODS.filter(w => w[2] <= s.ver).length }, (_, i) => <span key={i} className="mk-cell" />)}
          </div>
          {s.ver > 0 && <Switch label="Waxed" note="Players can’t change the text" on={s.waxed} set={waxed => set({ waxed })} />}
        </Group>
      </Bench>
      <Ready id="sn-ready" title="Ready signs" say="Pick one and change the words." cols={[4, 4, 2]} list={SIGNS.map(d => {
        const front: Side = { lines: d.lines.map((t, i) => L(t, i === d.bold)), color: d.color, glow: !!d.glow, cmd: '' }, pic = '/minecrafticons/signs/' + d.wood + '.png';
        return {
          name: d.name, load: () => setS(x => ({ ...x, wood: d.wood, hanging: false, at: 'front', ver: Math.max(x.ver, WOODS.find(w => w[0] === d.wood)![2]), front, back: START.back })),
          pic: <Pixels w={90} h={45} most={3} src={[pic]} draw={x => { const im = img(pic); if (ready(im)) x.drawImage(im, 2, 2, 24, 12, 0, 0, 90, 45); letters(x, front, false, 1); }} />,
        };
      })} />
    </ToolPage>
  );
}
