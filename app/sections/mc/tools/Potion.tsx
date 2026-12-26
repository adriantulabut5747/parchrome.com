// /minecraft/tools/potion: pick effects, get a potion, an arrow, a cloud or the effects alone.
//   items   /give, in the syntax of the picked version
//             2 = 1.21.5 and newer  potion[potion_contents={custom_effects:[..]},custom_name={..}]
//             1 = 1.20.5 to 1.21.4  same potion_contents, text as quoted JSON
//             0 = 1.14 to 1.20.4    potion{CustomPotionEffects:[{Id:1b,id:"minecraft:speed",..}]}
//                 (Id = number up to 1.20.1, id = name from 1.20.2; both are written so the one
//                 command works across the whole range)
//             3 = Bedrock, which has no custom potion: only the effects
//   effect  /effect lines, one per effect (no item)
//   cloud   /summon area_effect_cloud
// FX was read from the 26.3 game files (MobEffects + lang/en_us.json); Bedrock names from Mojang's
// bedrock-samples command metadata. The bottle colour is the game's own mix (PotionContents): each
// visible effect's colour weighted by its level; no visible effect = water blue 385dc6.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnyColor, Bench, Command, Fold, Group, Seg, Select, Switch } from '../Bench';
import { itemPic, u } from '../core';
import * as D from '../dyes';
import type { Run } from '../font';
import { ToolPage } from '../Hero';
import { Notes, Ready } from '../Ready';
import { BREWS } from './designs';
import { NumBox } from '../parts';
import { COLORS, GiveTo, linesOf, NameFields, Tip } from './makers';
import './potion.css';

type Cat = 'B' | 'H' | 'N';
interface Fx { id: string; name: string; cat: Cat; color: string; num: number; v: number; since: string; br: string; inst: boolean }
// [id, name, good/bad/neutral, colour, old number id, oldest version group, first version, Bedrock name ('' = none), instant]
const FX: Fx[] = ([
  ['speed', 'Speed', 'B', '33ebff', 1, 0, '', 'speed', 0], ['slowness', 'Slowness', 'H', '8bafe0', 2, 0, '', 'slowness', 0],
  ['haste', 'Haste', 'B', 'd9c043', 3, 0, '', 'haste', 0], ['mining_fatigue', 'Mining Fatigue', 'H', '4a4217', 4, 0, '', 'mining_fatigue', 0],
  ['strength', 'Strength', 'B', 'ffc700', 5, 0, '', 'strength', 0], ['instant_health', 'Instant Health', 'B', 'f82423', 6, 0, '', 'instant_health', 1],
  ['instant_damage', 'Instant Damage', 'H', 'a9656a', 7, 0, '', 'instant_damage', 1], ['jump_boost', 'Jump Boost', 'B', 'fdff84', 8, 0, '', 'jump_boost', 0],
  ['nausea', 'Nausea', 'H', '551d4a', 9, 0, '', 'nausea', 0], ['regeneration', 'Regeneration', 'B', 'cd5cab', 10, 0, '', 'regeneration', 0],
  ['resistance', 'Resistance', 'B', '9146f0', 11, 0, '', 'resistance', 0], ['fire_resistance', 'Fire Resistance', 'B', 'ff9900', 12, 0, '', 'fire_resistance', 0],
  ['water_breathing', 'Water Breathing', 'B', '98dac0', 13, 0, '', 'water_breathing', 0], ['invisibility', 'Invisibility', 'B', 'f6f6f6', 14, 0, '', 'invisibility', 0],
  ['blindness', 'Blindness', 'H', '1f1f23', 15, 0, '', 'blindness', 0], ['night_vision', 'Night Vision', 'B', 'c2ff66', 16, 0, '', 'night_vision', 0],
  ['hunger', 'Hunger', 'H', '587653', 17, 0, '', 'hunger', 0], ['weakness', 'Weakness', 'H', '484d48', 18, 0, '', 'weakness', 0],
  ['poison', 'Poison', 'H', '87a363', 19, 0, '', 'poison', 0], ['wither', 'Wither', 'H', '736156', 20, 0, '', 'wither', 0],
  ['health_boost', 'Health Boost', 'B', 'f87d23', 21, 0, '', 'health_boost', 0], ['absorption', 'Absorption', 'B', '2552a5', 22, 0, '', 'absorption', 0],
  ['saturation', 'Saturation', 'B', 'f82423', 23, 0, '', 'saturation', 1], ['glowing', 'Glowing', 'N', '94a061', 24, 0, '', '', 0],
  ['levitation', 'Levitation', 'H', 'ceffff', 25, 0, '', 'levitation', 0], ['luck', 'Luck', 'B', '59c106', 26, 0, '', '', 0],
  ['unluck', 'Bad Luck', 'H', 'c0a44d', 27, 0, '', '', 0], ['slow_falling', 'Slow Falling', 'B', 'f3cfb9', 28, 0, '', 'slow_falling', 0],
  ['conduit_power', 'Conduit Power', 'B', '1dc2d1', 29, 0, '', 'conduit_power', 0], ['dolphins_grace', "Dolphin's Grace", 'B', '88a3be', 30, 0, '', '', 0],
  ['bad_omen', 'Bad Omen', 'N', '0b6138', 31, 0, '', 'bad_omen', 0], ['hero_of_the_village', 'Hero of the Village', 'B', '44ff44', 32, 0, '', 'village_hero', 0],
  ['darkness', 'Darkness', 'H', '292721', 33, 0, '1.19', 'darkness', 0], ['trial_omen', 'Trial Omen', 'N', '16a6a6', 34, 1, '1.21', 'trial_omen', 0],
  ['raid_omen', 'Raid Omen', 'N', 'de4058', 35, 1, '1.21', 'raid_omen', 0], ['wind_charged', 'Wind Charged', 'H', 'bdc9ff', 36, 1, '1.21', 'wind_charged', 0],
  ['weaving', 'Weaving', 'H', '78695a', 37, 1, '1.21', 'weaving', 0], ['oozing', 'Oozing', 'H', '99ffa3', 38, 1, '1.21', 'oozing', 0],
  ['infested', 'Infested', 'H', '8c9b8c', 39, 1, '1.21', 'infested', 0], ['breath_of_the_nautilus', 'Breath of the Nautilus', 'B', '00ffee', 40, 2, '1.21.11', 'breath_of_the_nautilus', 0],
  ['freezing', 'Freezing', 'H', '8fc3ee', 41, 2, '26.4', '', 0], // its colour is read off the effect's icon
] as [string, string, Cat, string, number, number, string, string, number][]).map(e => ({ id: e[0], name: e[1], cat: e[2], color: e[3], num: e[4], v: e[5], since: e[6], br: e[7], inst: !!e[8] }));
const BY_CAT: [Cat, string][] = [['B', 'Good'], ['H', 'Bad'], ['N', 'Neutral']];
const BEDROCK = 3;
const shownIn = (ver: number) => FX.filter(e => (ver === BEDROCK ? e.br : e.v <= ver));
interface Type { id: string; name: string; base: string; tint: string; empty: string; scale: number }
const TYPES: Type[] = [
  { id: 'potion', name: 'Potion', base: 'potion_bottle', tint: 'potion_overlay', empty: 'Uncraftable Potion', scale: 1 },
  { id: 'splash_potion', name: 'Splash', base: 'splash_potion', tint: 'potion_overlay', empty: 'Splash Uncraftable Potion', scale: 1 },
  { id: 'lingering_potion', name: 'Lingering', base: 'lingering_potion', tint: 'potion_overlay', empty: 'Lingering Uncraftable Potion', scale: 0.25 },
  { id: 'tipped_arrow', name: 'Arrow', base: 'tipped_arrow_base', tint: 'tipped_arrow_head', empty: 'Uncraftable Tipped Arrow', scale: 0.125 },
];
const typeOf = (id: string) => TYPES.find(t => t.id === id);
const MAKES: [string, string, string][] = [ // [id, name, what it does]
  ['potion', 'Potion', 'Whoever drinks it gets the effects.'], ['splash_potion', 'Splash', 'Throw it: everyone near where it breaks gets the effects.'],
  ['lingering_potion', 'Lingering', 'Leaves a cloud. Its effects last a quarter of the time you set.'], ['tipped_arrow', 'Arrow', 'Whoever it hits gets the effects, for an eighth of the time you set.'],
  ['effect', 'Effect', 'No item: the effects start right away.'], ['cloud', 'Cloud', 'A cloud on the ground. Whoever stands in it gets the effects.'],
];
const VERS = [[2, '1.21.5 and newer'], [1, '1.20.5 to 1.21.4'], [0, '1.14 to 1.20.4'], [BEDROCK, 'Bedrock']] as const;
const ROMAN = ['', 'I', 'II', 'III', 'IV'];
const POTENCY = ['', 'II', 'III', 'IV', 'V', 'VI']; // lang/en_us.json potion.potency.0-5
const WATER = '385dc6';
const INF = -1;

/** m:ss for the time box; keeps a .5 when a brew has one (Regeneration II = 0:22.5). */
function mmss(sec: number) {
  const m = Math.floor(sec / 60), x = Math.round((sec - m * 60) * 100) / 100;
  return m + ':' + (x < 10 ? '0' : '') + x;
}
function parseTime(v: string) {
  v = String(v).trim();
  if (!v) return NaN;
  if (v.indexOf(':') < 0) return parseFloat(v);
  const p = v.split(':').map(parseFloat);
  return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1];
}
/** Ticks as the tooltip shows them (StringUtil.formatTickDuration). */
function clock(t: number) {
  if (t === INF) return '∞';
  const sec = Math.floor(t / 20), h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, x = sec % 60;
  const mm = (h ? ('0' + m).slice(-2) : m) + ':' + ('0' + x).slice(-2);
  return h ? h + ':' + mm : mm;
}
/** [[colour hex, level], ..] -> the game's blend. */
function mixOf(list: [string, number][]) {
  let r = 0, g = 0, b = 0, w = 0;
  for (const [hx, n] of list) { const c = parseInt(hx, 16); r += n * ((c >> 16) & 255); g += n * ((c >> 8) & 255); b += n * (c & 255); w += n; }
  if (!w) return WATER;
  return [r, g, b].map(x => ('0' + Math.floor(x / w).toString(16)).slice(-2)).join('');
}
const sq = (t: string) => "'" + t.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const sbyte = (n: number) => (n > 127 ? n - 256 : n) + 'b';

interface FxOn { lvl: number; sec: number; inf: boolean }
interface S {
  ver: number; make: string; fx: Record<string, FxOn>; order: string[]; parts: string; icon: boolean; color: string;
  name: string; ncolor: string; lore: string; count: number; target: string; radius: number; cloudSec: number;
}

/** Everything the page shows that comes from the state: the command, its notes, the colours and the tooltip. */
function build(s: S) {
  const picked = shownIn(s.ver).filter(e => s.fx[e.id]).sort((a, b) => s.order.indexOf(a.id) - s.order.indexOf(b.id));
  const to = s.target.replace(/\s+/g, '') || '@p';
  const ticks = (e: Fx) => { const f = s.fx[e.id]; return e.inst ? 1 : f.inf ? INF : Math.max(1, Math.round(f.sec * 20)); };
  const hex = s.color || (s.parts === 'none' ? WATER : mixOf(picked.map(e => [e.color, s.fx[e.id].lvl])));
  const effOld = (e: Fx) => {
    const t = ticks(e), o = ['Id:' + e.num + 'b', 'id:"minecraft:' + e.id + '"'];
    if (s.fx[e.id].lvl > 1) o.push('Amplifier:' + sbyte(s.fx[e.id].lvl - 1));
    o.push('Duration:' + (t === INF ? 2147483647 : t));
    if (s.parts === 'faint') o.push('Ambient:1b');
    if (s.parts === 'none') o.push('ShowParticles:0b');
    if (!s.icon) o.push('ShowIcon:0b');
    return '{' + o.join(',') + '}';
  };
  const contents = () => {
    const pc: string[] = [];
    if (s.color) pc.push('custom_color:' + parseInt(s.color, 16));
    if (picked.length) pc.push('custom_effects:[' + picked.map(e => {
      const o = ['id:"minecraft:' + e.id + '"'];
      if (s.fx[e.id].lvl > 1) o.push('amplifier:' + (s.fx[e.id].lvl - 1));
      o.push('duration:' + ticks(e));
      if (s.parts === 'faint') o.push('ambient:true');
      if (s.parts === 'none') o.push('show_particles:false');
      if (!s.icon) o.push('show_icon:false');
      return '{' + o.join(',') + '}';
    }).join(',') + ']');
    return pc;
  };
  // A summoned area_effect_cloud gives its effects to whatever stands in it.
  const cloudCmd = () => {
    const r = Math.min(32, Math.max(0.5, s.radius)), sec = Math.max(1, s.cloudSec);
    const d = ['Radius:' + r + 'f', 'Duration:' + Math.min(2147483647, Math.round(sec * 20))];
    if (s.ver === 0) {
      if (picked.length) d.push('Effects:[' + picked.map(effOld).join(',') + ']');
      if (s.color) d.push('Color:' + parseInt(s.color, 16));
    } else {
      const pc = contents();
      if (pc.length) d.push('potion_contents:{' + pc.join(',') + '}');
    }
    return '/summon minecraft:area_effect_cloud ~ ~ ~ {' + d.join(',') + '}';
  };
  const name = s.name.trim();
  const lore = linesOf(s.lore);
  const giveCmd = () => {
    const nameObj: { text: string; italic: boolean; color?: string } = { text: name, italic: false };
    if (s.ncolor) nameObj.color = s.ncolor;
    const loreObj = lore.map(l => JSON.stringify({ text: l, italic: false }));
    let item: string;
    if (s.ver === 0) {
      const parts: string[] = [];
      if (picked.length) parts.push('CustomPotionEffects:[' + picked.map(effOld).join(',') + ']');
      if (s.color) parts.push('CustomPotionColor:' + parseInt(s.color, 16));
      const disp: string[] = [];
      if (name) disp.push('Name:' + sq(JSON.stringify(nameObj)));
      if (lore.length) disp.push('Lore:[' + loreObj.map(sq).join(',') + ']');
      if (disp.length) parts.push('display:{' + disp.join(',') + '}');
      item = 'minecraft:' + s.make + (parts.length ? '{' + parts.join(',') + '}' : '');
    } else {
      const pc = contents(), comps: string[] = [];
      if (pc.length) comps.push('potion_contents={' + pc.join(',') + '}');
      if (name) comps.push('custom_name=' + (s.ver === 2 ? JSON.stringify(nameObj) : sq(JSON.stringify(nameObj))));
      if (lore.length) comps.push('lore=[' + (s.ver === 2 ? loreObj : loreObj.map(sq)).join(',') + ']');
      item = 'minecraft:' + s.make + (comps.length ? '[' + comps.join(',') + ']' : '');
    }
    return '/give ' + to + ' ' + item + (s.count > 1 ? ' ' + s.count : '');
  };
  const effectSecs = (e: Fx, max: number) => { const f = s.fx[e.id]; return e.inst ? '1' : f.inf ? (max ? String(max) : 'infinite') : String(Math.max(1, Math.round(f.sec))); };
  // Java: /effect give <targets> <effect> [seconds|infinite] [amplifier] [hideParticles]. "infinite"
  // arrived in 1.19.4, so the 1.14 group uses the 1000000 second cap.
  const javaCmd = () => picked.map(e => '/effect give ' + to + ' minecraft:' + e.id + ' ' + effectSecs(e, s.ver === 0 ? 1000000 : 0) + ' ' + (s.fx[e.id].lvl - 1) + (s.parts === 'none' ? ' true' : ''));
  // Bedrock: /effect <player> <effect> <seconds|infinite> [amplifier] [hideParticles]
  const bedrockCmd = () => picked.map(e => '/effect ' + to + ' ' + e.br + ' ' + effectSecs(e, 0) + ' ' + (s.fx[e.id].lvl - 1) + (s.parts === 'none' ? ' true' : ''));
  const out = s.make === 'cloud' ? cloudCmd() : s.make !== 'effect' ? giveCmd() : s.ver === BEDROCK ? bedrockCmd() : javaCmd();
  return { picked, hex, out, ticks };
}


/** An item picture: the tinted liquid or head under the item texture, like the game's layers. */
function Bottle({ type, hex }: { type: Type; hex: string }) {
  const cv = useRef<HTMLCanvasElement>(null), src = [type.tint, type.base].map(n => '/minecrafticons/items/' + n + '.png');
  const paint = () => {
    const [a, b] = src.map(p => D.img(p)), x = cv.current?.getContext('2d', { willReadFrequently: true });
    if (!x || !D.ready(a) || !D.ready(b)) return;
    x.canvas.width = x.canvas.height = 16;
    D.tint(x, a, parseInt(hex, 16), 16, 16);
    x.drawImage(b, 0, 0);
  };
  const now = useRef(paint);
  now.current = paint;
  useLayoutEffect(paint, [type, hex]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { for (const p of src) D.img(p, () => now.current()); }, [type]); // eslint-disable-line react-hooks/exhaustive-deps
  return <canvas ref={cv} width={16} height={16} aria-hidden="true" />;
}
/** A cloud: the game's swirls in the potion's colour, lying flat like the real one. */
function Swirls({ hex }: { hex: string }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const paint = () => {
    const x = cv.current?.getContext('2d'), n = parseInt(hex, 16);
    if (!x) return;
    x.canvas.width = 64; x.canvas.height = 64;
    x.fillStyle = '#' + hex; x.globalAlpha = 0.28;
    x.beginPath(); x.ellipse(32, 38, 30, 13, 0, 0, Math.PI * 2); x.fill();
    const tinted = Array.from({ length: 8 }, (_, i) => {
      const im = D.img('/minecrafticons/particles/effect_' + i + '.png'), c = document.createElement('canvas');
      if (!D.ready(im)) return null;
      c.width = im.naturalWidth; c.height = im.naturalHeight;
      D.tint(c.getContext('2d', { willReadFrequently: true })!, im, n, c.width, c.height);
      return c;
    });
    x.globalAlpha = 0.95;
    for (let i = 0; i < 34; i++) { // spread evenly by the golden angle, so it looks the same every time
      const r = Math.sqrt((i + 0.5) / 34), a = i * 2.4, c = tinted[i * 5 % 8];
      if (c) x.drawImage(c, Math.round(28 + Math.cos(a) * r * 27), Math.round(33 + Math.sin(a) * r * 12 - i % 4 * 4), 8, 8);
    }
  };
  const now = useRef(paint);
  now.current = paint;
  useLayoutEffect(paint, [hex]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { for (let i = 0; i < 8; i++) D.img('/minecrafticons/particles/effect_' + i + '.png', () => now.current()); }, []);
  return <canvas ref={cv} width={64} height={64} aria-hidden="true" />;
}
const icon = (id: string) => (id === 'freezing' ? itemPic('effect-freezing') : u('/minecrafticons/effects/' + id + '.png'));
/** The box the page scrolls in. */
const scroller = (el: Element) => { let e = el.parentElement; while (e && !(e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; return e ?? document.scrollingElement!; };

export function Potion() {
  const [s, setS] = useState<S>({
    ver: 2, make: 'potion', fx: { speed: { lvl: 2, sec: 180, inf: false } }, order: ['speed'], parts: 'normal', icon: true, color: '',
    name: '', ncolor: '', lore: '', count: 1, target: '@p', radius: 3, cloudSec: 30,
  });
  const set = (p: Partial<S>) => setS(x => ({ ...x, ...p }));
  const { picked, hex, out, ticks } = build(s);
  const type = typeOf(s.make);
  const stage = useRef<HTMLDivElement>(null);

  // a row more or less above the effects would move them: the tile that was tapped stays where it is
  const held = useRef<{ el: HTMLElement; top: number } | null>(null);
  useLayoutEffect(() => {
    const h = held.current, moved = h && h.el.isConnected ? h.el.getBoundingClientRect().top - h.top : 0;
    held.current = null;
    if (moved) scroller(h!.el).scrollTop += moved;
  });
  const toggle = (id: string, el?: HTMLElement) => {
    if (el) held.current = { el, top: el.getBoundingClientRect().top };
    setS(x => {
      const fx = { ...x.fx };
      if (fx[id]) { delete fx[id]; return { ...x, fx, order: x.order.filter(o => o !== id) }; }
      fx[id] = { lvl: 1, sec: 180, inf: false };
      return { ...x, fx, order: [...x.order, id] };
    });
  };
  const setFx = (id: string, p: Partial<FxOn>) => setS(x => ({ ...x, fx: { ...x.fx, [id]: { ...x.fx[id], ...p } } }));
  // Bedrock only takes the effects, and /effect can't make particles faint or hide the icon
  const pickMake = (make: string) => setS(x => ({ ...x, make, ver: make !== 'effect' && x.ver === BEDROCK ? 2 : x.ver }));
  const pickVer = (ver: number) => setS(x => ({ ...x, ver, make: ver === BEDROCK ? 'effect' : x.make }));

  // the tooltip (PotionContents.addPotionTooltip)
  const lines: Run[][] = picked.map(e => {
    const amp = s.fx[e.id].lvl - 1, t = ticks(e);
    const time = e.inst ? '' : ' (' + clock(t === INF ? INF : Math.floor(t * (type?.scale ?? 1))) + ')';
    return [{ text: e.name + (amp ? ' ' + (POTENCY[amp] || 'potion.potency.' + amp) : '') + time, color: e.cat === 'H' ? 'ff5555' : '5555ff' }];
  });
  if (type) {
    lines.unshift([{ text: s.name.trim() || type.empty, color: COLORS[s.ncolor] || 'ffffff' }]);
    if (!picked.length) lines.push([{ text: 'No Effects', color: 'aaaaaa' }]);
    lines.push(...linesOf(s.lore).map(text => [{ text, color: COLORS.dark_purple }]));
  } else if (!picked.length) lines.push([{ text: 'No Effects', color: 'aaaaaa' }]);

  return (
    <ToolPage title="Potion Generator" intro="Pick the effects, set their level and time, then copy the command.">
      <Bench label="Potion maker" className="mb--pin ptn" left={<>
        <div className="mb-stage mk-show ptn-stage" ref={stage} style={{ '--wall': `url(${u('/minecrafticons/blocks/nether_bricks.png')})` } as React.CSSProperties}>
          <div className="mk-item">{type ? <Bottle type={type} hex={hex} /> : s.make === 'cloud' ? <Swirls hex={hex} /> : <img src={icon(picked[0]?.id ?? 'speed')} alt="" />}</div>
          <Tip stage={stage} lines={lines} />
        </div>
        <Command text={out.length ? out : ''} bad={out.length ? undefined : 'Pick an effect to get a command.'}>
          <div className="mk-opts">
            <Select label="Game version" value={s.ver} items={VERS} pick={v => pickVer(+v)} />
            {s.make !== 'cloud' && <GiveTo value={s.target} set={target => set({ target })} />}
            {type && <label className="mb-field"><span>How many</span><NumBox min="1" max="64" value={s.count} onCommit={v => set({ count: Math.min(64, Math.max(1, parseInt(v, 10) || 1)) })} /></label>}
          </div>
        </Command>
      </>}>
        <Group title="Make">
          <div className="mb-tiles ptn-make" style={{ '--cols': 3 } as React.CSSProperties}>
            {MAKES.map(([id, name]) => {
              const t = typeOf(id);
              return <button key={id} type="button" className="mb-tile" data-make={id} aria-pressed={s.make === id} onClick={() => pickMake(id)}>{t ? <Bottle type={t} hex={hex} /> : id === 'cloud' ? <Swirls hex={hex} /> : <img src={icon('speed')} alt="" />}<span>{name}</span></button>;
            })}
          </div>
          <p className="mb-hint">{s.ver === BEDROCK ? 'Bedrock has no command for your own potion, so this gives the effects.' : MAKES.find(m => m[0] === s.make)![2]}</p>
        </Group>
        <Group title="Effects" acts={picked.length > 1 && <button type="button" onClick={() => set({ fx: {}, order: [] })}>Remove all</button>}>
          {picked.length > 0 && <ul className="ptn-rows">
            <li className="ptn-cols" aria-hidden="true"><span>Level</span><span>Time</span></li>
            {picked.map(e => {
              const f = s.fx[e.id];
              return (
                <li key={e.id} data-fx={e.id}>
                  <img src={icon(e.id)} alt="" /><b>{e.name}</b>
                  <NumBox className="mb-num" min="1" max="255" aria-label={e.name + ' level, 1 to 255'} value={f.lvl} onCommit={v => setFx(e.id, { lvl: Math.min(255, Math.max(1, parseInt(v, 10) || 1)) })} />
                  {e.inst ? <small>Once</small> : <span className="ptn-time">
                    <NumBox className="mb-num" type="text" inputMode="text" aria-label={e.name + ' time, minutes and seconds'} value={f.inf ? '' : mmss(f.sec)} placeholder={f.inf ? 'Forever' : 'm:ss'}
                      onCommit={v => { const t = parseTime(v); if (t > 0) setFx(e.id, { sec: Math.min(1000000, Math.max(0.05, t)), inf: false }); }} />
                    <button type="button" aria-pressed={f.inf} aria-label="Forever" title="Forever" onClick={() => setFx(e.id, { inf: !f.inf })}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12c-2-2.7-3.6-4-5.4-4a4 4 0 0 0 0 8c1.8 0 3.4-1.3 5.4-4s3.6-4 5.4-4a4 4 0 0 1 0 8c-1.8 0-3.4-1.3-5.4-4z" /></svg></button>
                  </span>}
                  <button type="button" className="ptn-x" aria-label={'Remove ' + e.name} title="Remove" onClick={() => toggle(e.id)}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
                </li>
              );
            })}
          </ul>}
          {type && picked.some(e => s.fx[e.id].lvl > 6) && <p className="mb-hint">The game has no numeral above VI, so its tooltip shows “potion.potency” instead.</p>}
          {BY_CAT.map(([c, label]) => (
            <div key={c} className="ptn-cat" role="group" aria-label={label + ' effects'}>
              <h3>{label}</h3>
              <div className="mb-tiles">
                {shownIn(s.ver).filter(e => e.cat === c).map(e => <button key={e.id} type="button" className="mb-tile" data-add={e.id} aria-pressed={!!s.fx[e.id]} onClick={ev => toggle(e.id, ev.currentTarget)}><img src={icon(e.id)} alt="" loading="lazy" /><span>{e.name}</span></button>)}
              </div>
            </div>
          ))}
        </Group>
        {s.make === 'cloud' && <Group title="Cloud">
          <div className="mb-pair">
            <label className="mb-field"><span>Radius in blocks</span><NumBox min="0.5" max="32" step="0.5" value={s.radius} onCommit={v => set({ radius: Math.min(32, Math.max(0.5, +v || 3)) })} /></label>
            <label className="mb-field"><span>Stays for, in seconds</span><NumBox min="1" value={s.cloudSec} onCommit={v => set({ cloudSec: Math.max(1, +v || 30) })} /></label>
          </div>
        </Group>}
        {s.make !== 'effect' && <Group title="Colour" note={s.color ? null : 'Mixed from the effects'} acts={s.color && <button type="button" onClick={() => set({ color: '' })}>Use the effects’ colour</button>}>
          <AnyColor value={parseInt(hex, 16)} pick={n => set({ color: D.hex(n).slice(1) })} />
          {s.parts === 'none' && !s.color && picked.length > 0 && <p className="mb-hint">With particles off the game mixes no colour, so it stays water blue. Pick one to change it.</p>}
        </Group>}
        <div>
          {type && <Fold title="Name and lore">
            <NameFields name={s.name} setName={name => set({ name })} color={s.ncolor} setColor={ncolor => set({ ncolor })} lore={s.lore} setLore={lore => set({ lore })} eg={['Potion of Power', 'Brewed in the Nether']} />
          </Fold>}
          <Fold title="Particles">
            <Seg label="Particles" items={s.make === 'effect' ? [['normal', 'Shown'], ['none', 'Hidden']] : [['normal', 'Shown'], ['faint', 'Faint'], ['none', 'Hidden']]} value={s.make === 'effect' && s.parts === 'faint' ? 'normal' : s.parts} pick={parts => set({ parts })} />
            {s.make !== 'effect' && <Switch label="Show the effect’s icon on screen" on={s.icon} set={on => set({ icon: on })} />}
          </Fold>
        </div>
      </Bench>
      <Ready id="ptn-brew" title="Brew it in survival" row cols={[2, 2, 1]} say="First put Nether Wart in a Water Bottle. That Awkward Potion is what nearly all of these start from, with Blaze Powder as the fuel. Pick one to open it above." list={BREWS.map(([name, id, from, item, does, sec, long, strong]) => {
        const e = FX.find(x => x.id === id)!;
        return {
          name, say: <>{does}<span>{item}{from && ' in ' + from}</span><span className="ptn-times">{sec > 0 && <i>{mmss(sec)}</i>}{long ? <i><img src={itemPic('redstone')} alt="With Redstone" />{mmss(long)}</i> : null}{strong && <i><img src={itemPic('glowstone_dust')} alt="With Glowstone Dust" />{'level ' + ROMAN[strong[0]]}{strong[1] ? ', ' + mmss(Math.floor(strong[1])) : ''}</i>}</span></>,
          pic: <span className="ptn-brew"><img src={itemPic(item.toLowerCase().replace(/ /g, '_').replace("'s", ''))} alt="" /><Bottle type={TYPES[0]} hex={name === 'Turtle Master' ? '8d82e6' : e.color} /></span>,
          load: () => {
            const more: [string, number][] = name === 'Turtle Master' ? [['slowness', 4], ['resistance', 3]] : [[id, 1]];
            setS(x => ({ ...x, make: 'potion', ver: x.ver === BEDROCK ? 2 : Math.max(x.ver, e.v), color: '', order: more.map(m => m[0]), fx: Object.fromEntries(more.map(([k, lvl]) => [k, { lvl, sec: sec || 180, inf: false }])) }));
          },
        };
      })} />
      <Notes id="ptn-more" title="Change a potion" say="Put one of these in the stand after the potion is made." list={[
        [itemPic('redstone'), 'Redstone', 'Makes it last longer. It can’t be longer and stronger at once.'],
        [itemPic('glowstone_dust'), 'Glowstone Dust', 'Makes it level II, for a shorter time.'],
        [itemPic('gunpowder'), 'Gunpowder', 'Makes a splash potion to throw.'],
        [itemPic('dragon_breath'), 'Dragon’s Breath', 'Turns a splash potion into one that leaves a cloud.'],
        [itemPic('fermented_spider_eye'), 'Fermented Spider Eye', 'Turns the effect around: Speed becomes Slowness, Healing becomes Harming.'],
        [itemPic('arrow'), 'Arrows', 'Eight arrows around a lingering potion, in a crafting table, make eight tipped arrows.'],
      ]} />
    </ToolPage>
  );
}
