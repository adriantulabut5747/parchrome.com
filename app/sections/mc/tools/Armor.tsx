// /minecraft/tools/armor: leather in any colour. The dyes to craft it with (leather.ts, in a worker), or a /give command a
// piece, on a 3D player wearing the set. 3D: skinview3d from jsDelivr, as on Skin Lookup, with the game's leather armor
// layers (entity/equipment/humanoid*) tinted and painted onto Steve's outer layer. Styles: bench.css, armor.css.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { Ready } from '../Ready';
import { OUTFITS } from './designs';
import { AnyColor, Bench, Craft, Fold, Group, Match, Seg, Select, Switch, TARGETS, useWorker } from '../Bench';
import { CopyBtn } from '../parts';
import { u } from '../core';
import { player3d, type Viewer } from '../player3d';
import * as D from '../dyes';
import type { Mix } from './leather';
import './armor.css';

const COLS = D.LIST.map(d => d.tex);
interface Piece { id: string; name: string; short: string; base: string; over: string }
const piece = (id: string, name: string, short: string, base = id): Piece => ({ id, name, short, base, over: id + '_overlay' });
const TUNIC = piece('leather_chestplate', 'Leather Tunic', 'Tunic', 'leather_chestplate_base');
const PIECES: Piece[] = [
  piece('leather_helmet', 'Leather Cap', 'Cap', 'leather_helmet_base'), TUNIC,
  piece('leather_leggings', 'Leather Pants', 'Pants', 'leather_leggings_base'), piece('leather_boots', 'Leather Boots', 'Boots', 'leather_boots_base'),
  piece('leather_horse_armor', 'Leather Horse Armor', 'Horse Armor'), piece('wolf_armor', 'Wolf Armor', 'Wolf Armor'),
];
const LEATHER = 0xa06540; // undyed
const VERS = [[2, '1.21.5+'], [1, '1.20.5 – 1.21.4'], [0, '1.13 – 1.20.4']] as const;
const itemSrc = (n: string) => '/minecrafticons/items/' + n + '.png';
const dyeSrc = (id: string) => '/minecrafticons/dyes/' + id + '_dye.png';
const sq = (t: string) => "'" + t.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";

interface Extra { name: string; lore: string; unb: boolean }
/** The /give command of one piece, in the syntax of the picked version. */
function give(p: Piece, color: number, ver: number, to: string, x: Extra) {
  const name = x.name.trim(), lore = x.lore.split('\n').map(l => l.trim()).filter(Boolean);
  const text = (t: string) => JSON.stringify({ text: t, italic: false });
  if (ver === 0) {
    const disp = ['color:' + color];
    if (name) disp.push('Name:' + sq(text(name)));
    if (lore.length) disp.push('Lore:[' + lore.map(l => sq(text(l))).join(',') + ']');
    return `/give ${to} minecraft:${p.id}{display:{${disp.join(',')}}${x.unb ? ',Unbreakable:1b' : ''}}`;
  }
  const say = ver === 2 ? text : (t: string) => sq(text(t)); // 1.21.5 takes the text as it is, older ones in quotes
  const c = [ver === 2 ? 'dyed_color=' + color : `dyed_color={rgb:${color}}`];
  if (x.unb) c.push('unbreakable={}');
  if (name) c.push('custom_name=' + say(name));
  if (lore.length) c.push('lore=[' + lore.map(say).join(',') + ']');
  return `/give ${to} minecraft:${p.id}[${c.join(',')}]`;
}

interface Recipe extends Mix { de: number }
/** The closest mix for each number of dyes; more dyes only earn a row if the match goes up by 2% or more. */
function rank(best: Mix[][], target: number): Recipe[] {
  const keep: Recipe[] = [];
  let top = -2;
  for (const list of best) {
    const r = list.map(x => ({ ...x, de: D.de(x.color, target) })).sort((a, b) => a.de - b.de)[0];
    if (r && D.match(r.color, target) >= top + 2) { keep.push(r); top = D.match(r.color, target); }
  }
  return keep;
}

/** A piece's inventory icon in a colour: base texture x colour, the overlay untinted on top. */
function Icon({ p, color }: { p: Piece; color: number }) {
  const cv = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const a = D.img(itemSrc(p.base)), b = D.img(itemSrc(p.over));
    const paint = () => {
      const x = cv.current?.getContext('2d');
      if (!x || !D.ready(a)) return;
      D.tint(x, a, color, 16, 16);
      if (D.ready(b)) x.drawImage(b, 0, 0);
    };
    paint();
    a.addEventListener('load', paint);
    b.addEventListener('load', paint);
    return () => { a.removeEventListener('load', paint); b.removeEventListener('load', paint); };
  }, [p, color]);
  return <canvas ref={cv} width={16} height={16} aria-hidden="true" />;
}

// ---- the 3D player ----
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
function paintSkin(skin: HTMLCanvasElement, color: number) {
  const T = Object.fromEntries(Object.entries(TEX).map(([k, v]) => [k, D.img(v)])) as Record<keyof typeof TEX, HTMLImageElement>;
  if (!Object.values(T).every(D.ready)) return false;
  const x = skin.getContext('2d')!;
  x.clearRect(0, 0, 64, 64);
  x.drawImage(T.steve, 0, 0);
  // Steve's own outer layer is cleared so only armor sits there
  for (const r of [[32, 0, 32, 16], [16, 32, 24, 16], [40, 32, 16, 16], [48, 48, 16, 16], [0, 32, 16, 16], [0, 48, 16, 16]]) x.clearRect(r[0], r[1], r[2], r[3]);
  const L1 = layerCanvas(T.l1, T.l1o, color), L2 = layerCanvas(T.l2, T.l2o, color);
  x.drawImage(L2, 16, 16, 24, 16, 16, 32, 24, 16);
  x.drawImage(L2, 0, 16, 16, 16, 0, 32, 16, 16);
  mirrorLimb(x, L2, 0, 16, 0, 48);
  x.drawImage(L1, 16, 16, 24, 16, 16, 32, 24, 16);
  x.drawImage(L1, 40, 16, 16, 16, 40, 32, 16, 16);
  mirrorLimb(x, L1, 40, 16, 48, 48);
  x.drawImage(L1, 0, 16, 16, 16, 0, 32, 16, 16);
  mirrorLimb(x, L1, 0, 16, 0, 48);
  x.drawImage(L1, 0, 0, 32, 16, 32, 0, 32, 16);
  return true;
}

/** Steve in the four pieces, on the game's own model; flat icons if the viewer can't load. */
function Steve({ color }: { color: number }) {
  const [state, setState] = useState<'wait' | 'on' | 'flat'>('wait');
  const cv = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<Viewer | null>(null);
  const skin = useRef<HTMLCanvasElement | null>(null);
  const now = useRef(color);
  now.current = color;
  const dress = () => {
    if (!viewer.current) return;
    skin.current ??= Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
    if (paintSkin(skin.current, now.current)) { viewer.current.loadSkin(skin.current, { model: 'default' }); setState('on'); }
  };
  useLayoutEffect(dress, [color]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    for (const v of Object.values(TEX)) D.img(v, dress);
    const stop = player3d(cv.current!, 0.82, v => { viewer.current = v; dress(); }, () => setState('flat'));
    return () => { stop(); viewer.current = null; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="mb-stage ar-stage" data-state={state} style={{ '--wall': `url(${u('/minecrafticons/blocks/stone_bricks.png')})` } as React.CSSProperties}>
      <canvas ref={cv} role="img" aria-label="Steve in the dyed armor. Drag to turn him." />
      {state === 'flat' && <div className="ar-flat">{PIECES.slice(0, 4).map(p => <Icon key={p.id} p={p} color={color} />)}</div>}
    </div>
  );
}

export function Armor() {
  const [want, setWant] = useState(0x3c8527);
  const [how, setHow] = useState<'dye' | 'give'>('dye');
  const [at, setAt] = useState<number | null>(null); // which recipe shows; the closest until one is picked
  const [ver, setVer] = useState(2);
  const [to, setTo] = useState('@p');
  const [x, setX] = useState<Extra>({ name: '', lore: '', unb: false });
  const { found, busy, failed } = useWorker<object, { target: number; best: Mix[][] }>(() => new Worker(new URL('./armor.worker.ts', import.meta.url), { type: 'module' }), { cols: COLS, target: want });
  const recipes = useMemo(() => (found ? rank(found.best, found.target) : []), [found]);
  const pick = recipes[at ?? recipes.length - 1] ?? recipes[recipes.length - 1];
  const color = (n: number) => { setWant(n); setAt(null); };
  const dyes = pick ? pick.dyes.flatMap((n, i) => (n ? [{ dye: D.LIST[i], n }] : [])) : [];
  const list = dyes.map(d => d.n + ' ' + d.dye.name).join(', ');
  const pieces = PIECES.filter(p => ver || p.id !== 'wolf_armor'); // dyed wolf armor came with 1.20.5
  const cmds = pieces.map(p => give(p, want, ver, to, x));

  return (
    <ToolPage title="Armor Colour" intro="Pick a colour and get the dyes for it, or a command.">
      <Bench label="Armor colour" className="mb--pin ar" left={<Steve color={how === 'dye' && pick && !busy ? pick.color : want} />}>
        <Group title="Colour you want">
          <div className="mb-sws">
            {D.LIST.map(d => <button key={d.id} type="button" className="mb-sw" style={{ '--c': D.hex(d.tex) } as React.CSSProperties} title={d.name} aria-label={d.name} aria-pressed={d.tex === want} onClick={() => color(d.tex)} />)}
          </div>
          <AnyColor value={want} pick={color} />
        </Group>
        <Seg label="How to get it" value={how} items={[['dye', 'Craft it'], ['give', 'Use a command']]} pick={setHow} />
        {how === 'dye' ? <>
          {failed ? <p className="mb-warn">The search didn’t start. Reload the page to try again.</p> : <Group title="Dyes to use">
            <ol className="mb-picks ar-picks" aria-busy={busy}>
              {recipes.map((r, i) => (
                <li key={r.n}><button type="button" className="mb-pick" aria-pressed={r === pick} onClick={() => setAt(i)}>{r.n + (r.n === 1 ? ' dye' : ' dyes')}<Match want={found!.target} get={r.color} /></button></li>
              ))}
            </ol>
            {pick && <div className="ar-craft">
              <Craft label={'Crafting table: a leather piece and ' + list + ' dye'} slots={[<Icon key="p" p={TUNIC} color={LEATHER} />, ...dyes.flatMap(d => Array.from({ length: d.n }, (_, i) => <img key={d.dye.id + i} src={u(dyeSrc(d.dye.id))} alt="" />))]} />
              <div>
                <ul>{dyes.map(d => <li key={d.dye.id}><b>{d.n}</b> {d.dye.name} Dye</li>)}</ul>
                <p className="mb-hint">Any leather piece, in any slot. On Bedrock, dye it in a cauldron.</p>
              </div>
            </div>}
          </Group>}
        </> : <Group title="Copy a piece">
          <div className="mb-tiles ar-give" style={{ '--cols': 3 } as React.CSSProperties}>
            {pieces.map((p, i) => <CopyBtn key={p.id} className="mb-tile" text={cmds[i]} icon={<Icon p={p} color={want} />} label={p.short} aria-label={`Copy the command for ${p.name}`} />)}
          </div>
          {cmds.some(c => c.length > 256) && <p className="mb-warn">Too long for the chat box. Paste it into a command block.</p>}
          <div className="mb-opts">
            <Select label="Game version" value={ver} items={VERS} pick={v => setVer(+v)} />
            <Select label="Give it to" value={to} items={TARGETS} pick={setTo} />
            <Fold title="Name and extras">
              <label className="mb-field"><span>Name</span><input type="text" maxLength={50} placeholder="Forest Ranger" autoComplete="off" spellCheck={false} value={x.name} onChange={e => setX({ ...x, name: e.target.value })} /></label>
              <label className="mb-field"><span>Lore, one line each</span><textarea rows={2} placeholder="Worn by the wolves" spellCheck={false} value={x.lore} onChange={e => setX({ ...x, lore: e.target.value })} /></label>
              <Switch label="Unbreakable" on={x.unb} set={unb => setX({ ...x, unb })} />
            </Fold>
          </div>
        </Group>}
      </Bench>
      <Ready id="ar-ready" title="Ready colours" say="Pick one to see it on Steve, with its dyes." cols={[4, 4, 2]} list={OUTFITS.map(([name, n]) => ({
        name, pic: <span className="ar-set">{PIECES.slice(0, 4).map(p => <Icon key={p.id} p={p} color={n} />)}</span>, load: () => color(n),
      }))} />
    </ToolPage>
  );
}
