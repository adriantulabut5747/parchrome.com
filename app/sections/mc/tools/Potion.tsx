// /minecraft/tools/potion: the effect picker and four kinds of command.
//   give    /give with the potion item, in the syntax of the picked version
//             2 = 1.21.5 and newer  potion[potion_contents={custom_effects:[..]},custom_name={..}]
//             1 = 1.20.5 to 1.21.4  same potion_contents, text as quoted JSON
//             0 = 1.14 to 1.20.4    potion{CustomPotionEffects:[{Id:1b,id:"minecraft:speed",..}]}
//                 (Id = number up to 1.20.1, id = name from 1.20.2; both are written so the one
//                 command works across the whole range)
//   java    /effect give lines, one per effect (no item)
//   bedrock /effect lines with Bedrock's names (Bedrock has no custom potion /give)
//   cloud   /summon area_effect_cloud: the effects, radius, time and a particle colour of its own
// FX was read from the 26.3 game files (MobEffects + lang/en_us.json); Bedrock names from Mojang's
// bedrock-samples command metadata. The bottle colour is the game's own mix (PotionContents): each
// visible effect's colour weighted by its level; no visible effect = water blue 385dc6.
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { CopyBtn, NumBox } from '../parts';
import { u } from '../core';
import * as D from '../dyes';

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
] as [string, string, Cat, string, number, number, string, string, number][]).map(e => ({ id: e[0], name: e[1], cat: e[2], color: e[3], num: e[4], v: e[5], since: e[6], br: e[7], inst: !!e[8] }));
const BY_ID = new Map(FX.map(e => [e.id, e]));
const CATS: [Cat, string][] = [['B', 'Good'], ['H', 'Bad'], ['N', 'Neutral']];
const CAT_NAME = { B: 'Good', H: 'Bad', N: 'Neutral' };
interface Type { id: string; name: string; base: string; tint: string; empty: string; scale: number }
const TYPES: Type[] = [
  { id: 'potion', name: 'Potion', base: 'potion_bottle', tint: 'potion_overlay', empty: 'Uncraftable Potion', scale: 1 },
  { id: 'splash_potion', name: 'Splash', base: 'splash_potion', tint: 'potion_overlay', empty: 'Splash Uncraftable Potion', scale: 1 },
  { id: 'lingering_potion', name: 'Lingering', base: 'lingering_potion', tint: 'potion_overlay', empty: 'Lingering Uncraftable Potion', scale: 0.25 },
  { id: 'tipped_arrow', name: 'Tipped Arrow', base: 'tipped_arrow_base', tint: 'tipped_arrow_head', empty: 'Uncraftable Tipped Arrow', scale: 0.125 },
];
const typeOf = (id: string) => TYPES.find(t => t.id === id)!;
const POTENCY = ['', 'II', 'III', 'IV', 'V', 'VI']; // lang/en_us.json potion.potency.0-5
const WATER = '385dc6';
const INF = -1;
const COLORS: Record<string, string> = {
  white: 'ffffff', gray: 'aaaaaa', dark_gray: '555555', black: '000000', red: 'ff5555', dark_red: 'aa0000', gold: 'ffaa00', yellow: 'ffff55',
  green: '55ff55', dark_green: '00aa00', aqua: '55ffff', dark_aqua: '00aaaa', blue: '5555ff', dark_blue: '0000aa', light_purple: 'ff55ff', dark_purple: 'aa00aa',
};
const QUICK = [30, 90, 180, 480]; // 0:30 1:30 3:00 8:00, the vanilla brew lengths
const X_ICON = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>;

const lvlName = (n: number) => (n === 1 ? 'I' : POTENCY[n - 1] || String(n));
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
const rgbF = (hx: string) => { const n = parseInt(hx, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => +(v / 255).toFixed(3) + 'f').join(','); };

interface FxOn { lvl: number; sec: number; inf: boolean }
type Out = 'give' | 'java' | 'bedrock' | 'cloud';
interface S {
  ver: number; out: Out; type: string; fx: Record<string, FxOn>; order: string[]; cat: string; parts: string; icon: boolean;
  color: string; ncolor: string; pcolor: string; find: string; name: string; lore: string; count: string; target: string; radius: string; cloudSec: string;
}

/** Everything the page shows that comes from the state: the command, its notes, the colours and the tooltip. */
function build(s: S) {
  const type = typeOf(s.type);
  const picked = s.order.map(id => BY_ID.get(id)!).filter(e => e && s.fx[e.id] && e.v <= s.ver);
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
  // A summoned area_effect_cloud gives its effects to whatever stands in it. Its swirls are entity_effect
  // particles: custom_particle (1.21.5+) / Particle (1.20.5+) take any colour; before 1.20.5, Color did.
  const cloudCmd = () => {
    const r = Math.min(32, Math.max(0.5, +s.radius || 3)), sec = Math.max(1, +s.cloudSec || 30);
    const d = ['Radius:' + r + 'f', 'Duration:' + Math.min(2147483647, Math.round(sec * 20))];
    if (s.ver === 0) {
      if (picked.length) d.push('Effects:[' + picked.map(effOld).join(',') + ']');
      if (s.pcolor || s.color) d.push('Color:' + parseInt(s.pcolor || s.color, 16));
    } else {
      const pc = contents();
      if (pc.length) d.push('potion_contents:{' + pc.join(',') + '}');
      if (s.pcolor) d.push((s.ver === 2 ? 'custom_particle' : 'Particle') + ':{type:"minecraft:entity_effect",color:[' + rgbF(s.pcolor) + ',1f]}');
    }
    return '/summon minecraft:area_effect_cloud ~ ~ ~ {' + d.join(',') + '}';
  };
  const name = s.name.trim();
  const lore = s.lore.split('\n').map(l => l.trim()).filter(Boolean);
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
      item = 'minecraft:' + s.type + (parts.length ? '{' + parts.join(',') + '}' : '');
    } else {
      const pc = contents(), comps: string[] = [];
      if (pc.length) comps.push('potion_contents={' + pc.join(',') + '}');
      if (name) comps.push('custom_name=' + (s.ver === 2 ? JSON.stringify(nameObj) : sq(JSON.stringify(nameObj))));
      if (lore.length) comps.push('lore=[' + (s.ver === 2 ? loreObj : loreObj.map(sq)).join(',') + ']');
      item = 'minecraft:' + s.type + (comps.length ? '[' + comps.join(',') + ']' : '');
    }
    const n = Math.min(64, Math.max(1, parseInt(s.count, 10) || 1));
    return '/give ' + s.target + ' ' + item + (n > 1 ? ' ' + n : '');
  };
  const effectSecs = (e: Fx, max: number) => { const f = s.fx[e.id]; return e.inst ? '1' : f.inf ? (max ? String(max) : 'infinite') : String(Math.max(1, Math.round(f.sec))); };
  // Java: /effect give <targets> <effect> [seconds|infinite] [amplifier] [hideParticles]. "infinite"
  // arrived in 1.19.4, so the 1.14 group uses the 1000000 second cap.
  const javaCmd = () => picked.map(e => '/effect give ' + s.target + ' minecraft:' + e.id + ' ' + effectSecs(e, s.ver === 0 ? 1000000 : 0) + ' ' + (s.fx[e.id].lvl - 1) + (s.parts === 'none' ? ' true' : '')).join('\n');
  // Bedrock: /effect <player> <effect> <seconds|infinite> [amplifier] [hideParticles]
  const bedrockCmd = () => picked.filter(e => e.br).map(e => '/effect ' + s.target + ' ' + e.br + ' ' + effectSecs(e, 0) + ' ' + (s.fx[e.id].lvl - 1) + (s.parts === 'none' ? ' true' : '')).join('\n');
  const out = s.out === 'give' ? giveCmd() : s.out === 'cloud' ? cloudCmd() : s.out === 'java' ? javaCmd() : bedrockCmd();

  // the tooltip (PotionContents.addPotionTooltip)
  const tipLine = (e: Fx) => {
    const amp = s.fx[e.id].lvl - 1;
    let txt = e.name + (amp ? ' ' + (POTENCY[amp] || 'potion.potency.' + amp) : '');
    if (!e.inst) { const t = ticks(e); txt += ' (' + clock(t === INF ? INF : Math.floor(t * type.scale)) + ')'; }
    return { cls: e.cat === 'H' ? 'is-curse' : 'is-unb', txt };
  };

  const notes: string[] = [];
  if (s.out === 'give' && type.scale < 1) notes.push(type.id === 'tipped_arrow' ? 'An arrow passes on 1/8 of each time, so the tooltip shows the shorter time.' : 'A lingering cloud passes on 1/4 of each time, so the tooltip shows the shorter time.');
  if (s.out === 'give' && s.parts === 'none' && !s.color && picked.length) notes.push('With particles off the game mixes no colour, so the bottle stays water blue. Pick a colour to change it.');
  if (s.out === 'give' && /splash|lingering/.test(s.type) && picked.length) notes.push('Its splash' + (s.type === 'lingering_potion' ? ' and cloud' : '') + ' use the bottle colour. For particles in a colour of their own, make an Effect cloud.');
  if (s.out === 'cloud') notes.push('Players and mobs standing in the cloud get its effects until it runs out.');
  if (s.out === 'cloud' && s.pcolor && s.ver === 0) notes.push('Before 1.20.5 the cloud has one colour, so the particle colour is used for it.');
  if (s.out === 'give' && !name && picked.length) notes.push('Without a name the game calls it ' + type.empty + '.');
  if (s.out === 'give' && picked.some(e => s.fx[e.id].lvl > 6)) notes.push('The game has no numeral above VI, so higher levels show as potion.potency.N in the tooltip.');
  if ((s.out === 'java' || s.out === 'bedrock') && picked.length) notes.push("Run each line on its own, or put one in each command block. /effect can't make particles faint or hide the icon.");
  if (s.out === 'bedrock') {
    const skip = picked.filter(e => !e.br);
    if (skip.length) notes.push(skip.map(e => e.name).join(', ') + ' ' + (skip.length > 1 ? 'are' : 'is') + ' Java only, so ' + (skip.length > 1 ? 'they are' : 'it is') + ' left out.');
  }
  if (s.out === 'java' && s.ver === 0 && picked.some(e => s.fx[e.id].inf)) notes.push('Infinite is written as 1000000 seconds here, because the word "infinite" only works from 1.19.4.');

  return { type, picked, hex, out, name, tip: picked.map(tipLine), notes };
}

/** One effect in "Your potion": its level and time. */
function MineRow({ e, f, set }: { e: Fx; f: FxOn; set: (p: Partial<FxOn>) => void }) {
  return (
    <li className={'pt-mine-row is-' + e.cat} data-fx={e.id}>
      <span className="pt-slot pt-slot--icon" aria-hidden="true"><img src={u('/minecrafticons/effects/' + e.id + '.png')} alt="" /></span>
      <div className="pt-mine-name"><b>{e.name}{' '}<em>{lvlName(f.lvl)}</em></b><small>{CAT_NAME[e.cat] + (e.since ? ' · ' + e.since + '+' : '')}</small></div>
      <div className="pt-ctl">
        <div className="pt-step" role="group" aria-label={e.name + ' level'}>
          <button type="button" data-step="-1" aria-label="Lower level" disabled={f.lvl <= 1} onClick={() => set({ lvl: Math.max(1, f.lvl - 1) })}>−</button>
          <NumBox className="pt-input" min="1" max="255" data-k="lvl" aria-label={e.name + ' level, 1 to 255'} value={f.lvl} onCommit={v => set({ lvl: Math.min(255, Math.max(1, parseInt(v, 10) || 1)) })} />
          <button type="button" data-step="1" aria-label="Raise level" disabled={f.lvl >= 255} onClick={() => set({ lvl: Math.min(255, f.lvl + 1) })}>+</button>
        </div>
        {e.inst ? <span className="pt-instant">Instant, happens once</span> : (
          <div className="pt-time">
            <NumBox className="pt-input pt-time-in" type="text" inputMode="decimal" value={f.inf ? '' : mmss(f.sec)} placeholder={f.inf ? '∞' : 'm:ss'} data-k="sec" aria-label={e.name + ' time, minutes and seconds'} disabled={f.inf}
              onCommit={v => { const t = parseTime(v); set(t > 0 ? { sec: Math.min(1000000, Math.max(0.05, t)) } : {}); }} />
            <div className="pt-quick">
              {QUICK.map(q => <button key={q} type="button" data-q={q} aria-pressed={!f.inf && f.sec === q} onClick={() => set({ inf: false, sec: q })}>{mmss(q)}</button>)}
              <button type="button" data-q="inf" aria-pressed={f.inf} aria-label="Infinite" onClick={() => set({ inf: !f.inf })}>∞</button>
            </div>
          </div>
        )}
      </div>
      <button type="button" className="pt-remove" data-remove="" aria-label={'Remove ' + e.name} onClick={() => set({ lvl: 0 })}>{X_ICON}</button>
    </li>
  );
}

const img = (name: string) => D.img('/minecrafticons/items/' + name + '.png');
/** An item picture: the tinted liquid or head under the item texture, like the game's layers. */
function paint(cv: HTMLCanvasElement, t: Type, hex: string) {
  const a = img(t.tint), b = img(t.base);
  if (!D.ready(a) || !b.complete) return;
  const x = cv.getContext('2d')!;
  cv.width = 16; cv.height = 16;
  D.tint(x, a, parseInt(hex, 16), 16, 16);
  x.drawImage(b, 0, 0);
}

export function Potion() {
  const [s, setS] = useState<S>({
    ver: 2, out: 'give', type: 'potion', fx: {}, order: [], cat: '', parts: 'normal', icon: true, color: '', ncolor: '', pcolor: '',
    find: '', name: '', lore: '', count: '1', target: '@p', radius: '3', cloudSec: '30',
  });
  const set = (p: Partial<S> | ((s: S) => Partial<S>)) => setS(x => ({ ...x, ...(typeof p === 'function' ? p(x) : p) }));
  const b = build(s);
  const canvases = useRef<Record<string, HTMLCanvasElement | null>>({});
  const big = useRef<HTMLCanvasElement>(null);
  const hexNow = useRef(b.hex);
  hexNow.current = b.hex;
  const typeNow = useRef(s.type);
  typeNow.current = s.type;
  const paintAll = () => {
    for (const t of TYPES) { const cv = canvases.current[t.id]; if (cv) paint(cv, t, hexNow.current); }
    if (big.current) paint(big.current, typeOf(typeNow.current), hexNow.current);
  };
  useLayoutEffect(paintAll);
  useEffect(() => { for (const t of TYPES) { D.img('/minecrafticons/items/' + t.base + '.png', paintAll); D.img('/minecrafticons/items/' + t.tint + '.png', paintAll); } }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = (id: string) => set(x => {
    const fx = { ...x.fx };
    if (fx[id]) { delete fx[id]; return { fx, order: x.order.filter(o => o !== id) }; }
    fx[id] = { lvl: 1, sec: 180, inf: false };
    return { fx, order: [...x.order, id] };
  });
  const setFx = (id: string, p: Partial<FxOn>) => (p.lvl === 0 ? toggle(id) : set(x => ({ fx: { ...x.fx, [id]: { ...x.fx[id], ...p } } })));
  const setOut = (out: Out) => set(x => ({ out, parts: out !== 'give' && out !== 'cloud' && x.parts === 'faint' ? 'normal' : x.parts }));
  const setVer = (ver: number) => set(x => {
    const fx = { ...x.fx };
    for (const e of FX) if (e.v > ver) delete fx[e.id];
    return { ver, fx, order: x.order.filter(id => BY_ID.get(id)!.v <= ver) };
  });
  // data-give-only: the potion item only, unless it also has data-cloud. data-cloud-only / data-no-cloud: the cloud.
  const giveOnly = s.out !== 'give', giveCloud = !(s.out === 'give' || s.out === 'cloud'), cloudOnly = s.out !== 'cloud';

  const q = s.find.trim().toLowerCase();
  const groups = CATS.filter(c => !s.cat || s.cat === c[0]).map(([c, label]) => ({ c, label, list: FX.filter(e => e.cat === c && e.v <= s.ver && (!q || e.name.toLowerCase().indexOf(q) > -1)) })).filter(g => g.list.length);
  const lines = b.out ? b.out.split('\n') : [];
  const longest = Math.max(0, ...lines.map(l => l.length));
  const loreLines = s.lore.split('\n').filter(l => l.trim());

  return (
    <ToolPage title="Potion" sub="Generator.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Potion maker">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Brew the{' '}<em>potion.</em></h3>
                <p className="mch-sec-sub">Add effects from the slots, set their level and time, then copy the command on the right.</p>
              </div>
            </header>
            <div className="pt-make" id="ptOut" role="group" aria-label="What to make">
              {([['give', 'Potion item', 'A /give command for a potion or arrow'], ['java', 'Effects only', 'Java /effect lines, no item'], ['bedrock', 'Bedrock', 'Bedrock /effect lines'], ['cloud', 'Effect cloud', 'A cloud with its own particle colour']] as [Out, string, string][]).map(([o, t, d], i) => (
                <Fragment key={o}>{i ? ' ' : null}<button type="button" className="pt-mode" data-out={o} aria-pressed={s.out === o} onClick={() => setOut(o)}><b>{t}</b><span>{d}</span></button></Fragment>
              ))}
            </div>
            <div className="mct-gen pt-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel" data-give-only="" hidden={giveOnly}>
                  <h4 className="pt-h">Item</h4>
                  <div className="pt-slots pt-types" id="ptType" role="group" aria-label="Item">
                    {TYPES.map(t => <button key={t.id} type="button" className="pt-slot pt-slot--item" data-type={t.id} aria-pressed={t.id === s.type} onClick={() => set({ type: t.id })}><canvas data-paint={t.id} width={16} height={16} aria-hidden="true" ref={el => { canvases.current[t.id] = el; }} /><span>{t.name}</span></button>)}
                  </div>
                </div>
                <div className="pt-panel pt-mine">
                  <div className="pt-head">
                    <h4 className="pt-h">Your potion{' '}<span className="pt-count-badge" id="ptPicked">{b.picked.length || ''}</span></h4>{' '}
                    <button type="button" className="pt-link" id="ptClear" hidden={!b.picked.length} onClick={() => set({ fx: {}, order: [] })}>Remove all</button>
                  </div>
                  <ul className="pt-picked" id="ptMine">
                    {b.picked.length ? b.picked.map(e => <MineRow key={e.id} e={e} f={s.fx[e.id]} set={p => setFx(e.id, p)} />) : (
                      <li className="pt-empty"><span className="pt-slot pt-slot--icon" aria-hidden="true"><img src={u('/minecrafticons/items/potion_bottle.png')} alt="" /></span><div><b>No effects yet</b><small>Click an effect below to add it.</small></div></li>
                    )}
                  </ul>
                </div>
                <div className="pt-panel">
                  <div className="pt-head">
                    <h4 className="pt-h">Add effects</h4>
                    <div className="pt-filter" id="ptCat" role="group" aria-label="Show">
                      {[['', 'All'], ['B', 'Good'], ['H', 'Bad'], ['N', 'Neutral']].map(([c, l]) => <button key={c} type="button" data-cat={c} aria-pressed={s.cat === c} onClick={() => set({ cat: c })}>{l}</button>)}
                    </div>
                  </div>{' '}
                  <label className="pt-search">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
                    <input id="ptFind" type="search" placeholder="Search 40 effects" autoComplete="off" spellCheck="false" aria-label="Search effects" value={s.find} onChange={e => set({ find: e.target.value })} />
                  </label>{' '}
                  <div className="pt-browse" id="ptList">
                    {groups.length ? groups.map(g => (
                      <div key={g.c} className="pt-group">
                        <h5 className="pt-group-h">{g.label}{' '}<span>{g.list.length}</span></h5>
                        <div className="pt-slots pt-grid">
                          {g.list.map(e => (
                            <button key={e.id} type="button" className="pt-slot pt-slot--fx" data-add={e.id} aria-pressed={!!s.fx[e.id]} onClick={() => toggle(e.id)}>
                              {e.since && e.v === s.ver ? <em className="pt-since">{e.since}+</em> : null}
                              <img src={u('/minecrafticons/effects/' + e.id + '.png')} alt="" /><span>{e.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )) : <p className="pt-nofind">No effect matches “{q}”.</p>}
                  </div>
                </div>
                <div className="pt-panel" data-cloud-only="" hidden={cloudOnly}>
                  <h4 className="pt-h">Cloud</h4>
                  <div className="pt-cloud">
                    <label className="pt-mini">Radius, blocks{' '}<input className="pt-input" id="ptRadius" type="number" min="0.5" max="32" step="0.5" value={s.radius} onChange={e => set({ radius: e.target.value })} /></label>{' '}
                    <label className="pt-mini">Stays for, seconds{' '}<input className="pt-input" id="ptCloudSec" type="number" min="1" step="1" value={s.cloudSec} onChange={e => set({ cloudSec: e.target.value })} /></label>
                  </div>
                </div>
                <div className="pt-panel pt-two">
                  <div className="pt-field">
                    <h4 className="pt-h">Particles</h4>
                    <div className="pt-seg" id="ptParts" role="group" aria-label="Particles">
                      <button type="button" data-parts="normal" aria-pressed={s.parts === 'normal'} onClick={() => set({ parts: 'normal' })}>Normal</button>
                      <button type="button" data-parts="faint" aria-pressed={s.parts === 'faint'} data-give-only="" data-cloud="" hidden={giveCloud} onClick={() => set({ parts: 'faint' })}>Faint</button>
                      <button type="button" data-parts="none" aria-pressed={s.parts === 'none'} onClick={() => set({ parts: 'none' })}>None</button>
                    </div>{' '}
                    <label className="pt-toggle" data-give-only="" data-cloud="" hidden={giveCloud}><input type="checkbox" id="ptIcon" checked={s.icon} onChange={e => set({ icon: e.target.checked })} /><span />Show the effect icon on screen</label>{' '}
                    <div className="pt-colour" data-cloud-only="" hidden={cloudOnly}>
                      <label className="pt-toggle"><input type="checkbox" id="ptPAuto" checked={!s.pcolor} onChange={e => set({ pcolor: e.target.checked ? '' : b.hex })} /><span />Particles match the potion colour</label>{' '}
                      <label className="pt-pick"><input type="color" id="ptPColor" value={'#' + (s.pcolor || b.hex)} aria-label="Pick a particle colour" onChange={e => set({ pcolor: e.target.value.slice(1) })} /><code id="ptPHex">{'#' + (s.pcolor || b.hex)}</code></label>
                    </div>
                  </div>
                  <div className="pt-field" data-give-only="" data-cloud="" hidden={giveCloud}>
                    <h4 className="pt-h">Colour</h4>
                    <div className="pt-colour">
                      <label className="pt-toggle"><input type="checkbox" id="ptAuto" checked={!s.color} onChange={e => set({ color: e.target.checked ? '' : b.hex })} /><span />Mixed from the effects</label>{' '}
                      <label className="pt-pick"><input type="color" id="ptColor" value={'#' + b.hex} aria-label="Pick a potion colour" onChange={e => set({ color: e.target.value.slice(1) })} /><code id="ptHex">{'#' + b.hex}</code></label>
                    </div>
                  </div>
                </div>
                <div className="pt-panel" data-give-only="" hidden={giveOnly}>
                  <h4 className="pt-h">Name and lore{' '}<span className="pt-opt">optional</span></h4>
                  <div className="pt-text">
                    <label className="pt-lbl" htmlFor="ptName">Name</label>{' '}
                    <input className="pt-input" id="ptName" type="text" maxLength={50} placeholder="Potion of Power" autoComplete="off" spellCheck="false" value={s.name} onChange={e => set({ name: e.target.value })} />{' '}
                    <div className="pt-swatches" id="ptNameColor" role="group" aria-label="Name colour">
                      <button type="button" className="pt-sw pt-sw--none" data-ncolor="" aria-pressed={s.ncolor === ''} aria-label="White, the default" onClick={() => set({ ncolor: '' })}>Aa</button>
                      {Object.keys(COLORS).map(c => <button key={c} type="button" className="pt-sw" data-ncolor={c} aria-pressed={s.ncolor === c} aria-label={c.replace('_', ' ')} title={c.replace('_', ' ')} style={{ background: '#' + COLORS[c] }} onClick={() => set({ ncolor: c })} />)}
                    </div>{' '}
                    <label className="pt-lbl" htmlFor="ptLore">Lore, one line per row</label>{' '}
                    {/* uncontrolled, as on the old page: the typed lines stay out of the markup */}
                    <textarea className="pt-input" id="ptLore" rows={2} placeholder="Brewed in the Nether" spellCheck="false" onChange={e => set({ lore: e.target.value })} />
                  </div>
                </div>
              </div>
              <aside className="mct-out pt-out" aria-label="Result">
                <div className="pt-stage" data-give-only="" hidden={giveOnly}>
                  <canvas className="pt-big" data-paint={s.type} width={16} height={16} aria-hidden="true" ref={big} />
                  <div className="mct-tip pt-tip" id="ptTip" aria-hidden="true">
                    <div>
                      <b style={{ color: '#' + (COLORS[s.ncolor] || 'ffffff') }}>{b.name || b.type.empty}</b>
                      {b.tip.length ? b.tip.map((t, i) => <span key={i} className={t.cls}>{t.txt}</span>) : <span className="pt-none">No Effects</span>}
                      {loreLines.map((l, i) => <span key={'l' + i} className="is-lore">{l.trim()}</span>)}
                    </div>
                  </div>
                </div>
                <div className="pt-cmd">
                  <div className="pt-cmd-head">
                    <div className="pt-ver" id="ptVer" role="group" aria-label="Game version" hidden={s.out === 'bedrock'}>
                      {([[2, '1.21.5+'], [1, '1.20.5 – 1.21.4'], [0, '1.14 – 1.20.4']] as [number, string][]).map(([v, l]) => <button key={v} type="button" data-ver={v} aria-pressed={s.ver === v} onClick={() => setVer(v)}>{l}</button>)}
                    </div>{' '}
                    <span className="pt-ver-k" id="ptVerK" hidden={s.out !== 'bedrock'}>Bedrock 1.21.40+</span>
                  </div>
                  <div className="mch-term mct-term pt-term">
                    <code className={'mct-code' + (b.out ? '' : ' is-empty')} id="ptCmd">{b.out || (b.picked.length ? 'None of these effects exist on Bedrock.' : 'Add an effect to get a command.')}</code>{' '}
                    <div className="mct-term-foot">
                      <span className="mct-meta" id="ptMeta" role="status" aria-live="polite">
                        {!b.out ? '' : s.out === 'give' || s.out === 'cloud' ? b.out.length + ' characters' : lines.length + (lines.length === 1 ? ' command' : ' commands')}
                        {b.out && longest > 256 ? <>{' '}<span className="mch-term-flags"><em className="is-block">Command block only</em></span></> : null}
                      </span>{' '}
                      <CopyBtn className="pt-copy" id="ptCopy" text={b.out} disabled={!b.out} aria-label="Copy the command" />
                    </div>
                  </div>
                  <div className="pt-send">
                    <label className="pt-mini" data-give-only="" hidden={giveOnly}>How many{' '}<input className="pt-input" id="ptCount" type="number" min="1" max="64" value={s.count} onChange={e => set({ count: e.target.value })} /></label>{' '}
                    <label className="pt-mini" data-no-cloud="" hidden={s.out === 'cloud'}>Give to{' '}
                      <select className="pt-input" id="ptTarget" value={s.target} onChange={e => set({ target: e.target.value })}>
                        <option value="@p">@p, nearest player</option>
                        <option value="@s">@s, yourself</option>
                        <option value="@a">@a, everyone</option>
                        <option value="@r">@r, a random player</option>
                      </select>
                    </label>
                  </div>
                </div>
                <ul className="pt-notes" id="ptNote">{b.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
