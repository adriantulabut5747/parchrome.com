// /minecraft/tools/selector: the @e[...] part of a command, chosen in plain words, over a crowd that shows who it catches.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Bench, Command, Fold, Group, Range, Seg, Select, Stepper, Switch } from '../Bench';
import { itemPic, nice, u } from '../core';
import { ToolPage } from '../Hero';
import { Ready } from '../Ready';
import { caught, EMPTY, selector, type Ask, type Body } from './pick';
import './makers.css';
import './selector.css';

const WHO = [['e', 'Mobs and things'], ['a', 'All players'], ['p', 'Nearest player'], ['r', 'Random player'], ['s', 'Yourself']] as const;
const MOBS = 'allay armadillo axolotl bat bee blaze bogged breeze camel camel_husk cat cave_spider chicken cod copper_golem cow creaking creeper dolphin donkey drowned elder_guardian ender_dragon enderman endermite evoker fox frog ghast glow_squid goat guardian happy_ghast hoglin horse husk iron_golem llama magma_cube mooshroom mule nautilus ocelot panda parched parrot phantom pig piglin piglin_brute pillager polar_bear pufferfish rabbit ravager salmon sheep shulker silverfish skeleton skeleton_horse slime sniffer snow_golem spider squid stray strider sulfur_cube tadpole trader_llama tropical_fish turtle vex villager vindicator wandering_trader warden witch wither wither_skeleton wolf zoglin zombie zombie_horse zombie_nautilus zombie_villager zombified_piglin'.split(' ');
const THINGS: Record<string, [string, string]> = { item: ['Dropped items', 'diamond'], experience_orb: ['XP orbs', 'experience_bottle'], arrow: ['Arrows', 'arrow'], armor_stand: ['Armor stands', 'armor_stand'], item_frame: ['Item frames', 'item_frame'], minecart: ['Minecarts', 'minecart'], oak_boat: ['Oak boats', 'oak_boat'], tnt: ['Lit TNT', 'tnt'], player: ['Players', 'player_head'] };
const picOf = (id: string) => (THINGS[id] ? itemPic(THINGS[id][1]) : u(`/minecrafticons/eggs/${id}.png`));
const many = (id: string) => THINGS[id]?.[0].toLowerCase() ?? (/(cod|salmon|fish|sheep|squid|axolotl)$/.test(id) ? nice(id).toLowerCase() : /(man)$/.test(id) ? nice(id).toLowerCase().replace(/man$/, 'men') : /wolf$/.test(id) ? 'wolves' : nice(id).toLowerCase().replace(/(s|x|ch)$/, '$1e') + 's');

/** What to do with them: a whole command around the selector. */
const USES: [string, string, (t: string) => string][] = [
  ['', 'Nothing, only the selector', t => t],
  ['glow', 'Make them glow, to see who it picks', t => `/effect give ${t} minecraft:glowing 10`],
  ['kill', 'Remove them', t => `/kill ${t}`],
  ['here', 'Bring them to you', t => `/tp ${t} @s`],
  ['count', 'Count them', t => `/execute if entity ${t}`],
  ['tag', 'Give them a tag', t => `/tag ${t} add picked`],
  ['say', 'Run something at each of them', t => `/execute at ${t} run particle minecraft:heart ~ ~2 ~`],
];

// the crowd: a few of what a night outside has, spread by the golden angle so that no two stand on each other
const PACK = ['zombie', 'player', 'cow', 'zombie', 'creeper', 'item', 'pig', 'skeleton', 'zombie', 'player', 'sheep', 'villager', 'creeper', 'zombie', 'cow', 'skeleton', 'player', 'zombie', 'pig', 'item', 'creeper', 'sheep', 'villager', 'player', 'zombie', 'skeleton'];
function crowd(type: string): Body[] {
  const l = [...PACK];
  if (type && !l.includes(type)) for (const i of [0, 3, 6, 10, 14, 17, 21, 24]) l[i] = type;
  return [{ id: 'player', x: 0, z: 0, you: true }, ...l.map((id, i) => { const r = 5.5 + 34 * Math.sqrt((i + 0.6) / l.length), a = i * 2.39996 + 0.7; return { id, x: Math.cos(a) * r, z: Math.sin(a) * r }; })];
}

/** One click fills the whole tool: [name, what it does, picture, what's asked, the command around it]. */
const READY: [string, string, string, Partial<Ask>, string][] = [
  ['Clear dropped items', 'Everything lying on the ground', 'item', { type: 'item', max: 0 }, 'kill'],
  ['Clear all but players', 'Within 50 blocks. It takes pets and item frames too', 'player', { type: 'player', not: true, max: 50 }, 'kill'],
  ['Find the nearest creeper', 'It glows through walls', 'creeper', { type: 'creeper', max: 0, limit: 1 }, 'glow'],
  ['Count the villagers', 'Within 64 blocks, for a trading hall', 'villager', { type: 'villager', max: 64 }, 'count'],
  ['Bring the wolves', 'Within 100 blocks, wild ones too', 'wolf', { type: 'wolf', max: 100 }, 'here'],
  ['Pick a winner', 'One player at random, lit up', 'player', { who: 'r', max: 0 }, 'glow'],
  ['Players in Creative', 'All of them, anywhere', 'player', { who: 'a', max: 0, mode: 'creative' }, ''],
  ['New players', 'Everyone up to level 5', 'player', { who: 'a', max: 0, lvMax: '5' }, 'tag'],
];

export function Selector() {
  const [s, setS] = useState<Ask>(EMPTY);
  const [use, setUse] = useState('');
  const [seed, setSeed] = useState(1);
  const set = (p: Partial<Ask>) => setS(x => ({ ...x, ...p }));
  const players = s.who !== 'e', groupy = s.who === 'e' || s.who === 'a';
  const all = useMemo(() => crowd(players ? '' : s.type), [players, s.type]);
  const got = caught(s, all, seed), text = USES.find(x => x[0] === use)![2](selector(s));
  const hidden = [s.name.trim() && 'name', s.tag.trim() && 'tag', s.team.trim() && 'team', players && s.mode && 'game mode', players && (s.lvMin || s.lvMax) && 'level', Object.values(s.box).some(v => v.trim()) && 'box'].filter(Boolean) as string[];

  return (
    <ToolPage title="Target Selector" intro="Say who a command should hit, and copy the @ part that does it.">
      <Bench label="Target selector" className="mb--pin ts" left={<>
        <Crowd all={all} got={got} min={s.min} max={s.max} />
        <Command text={text} label={use ? 'Command' : 'Selector'} copyId="ts-copy">
          <Select label="Make it a command" value={use} pick={setUse} items={USES.map(([k, n]) => [k, n] as const)} />
        </Command>
      </>}>
        <Group title="Who">
          <div className="ts-who">{WHO.map(([k, n]) => <button key={k} type="button" className="mb-tile" aria-pressed={s.who === k} onClick={() => set({ who: k, limit: 0 })}><b>@{k}</b><span>{n}</span></button>)}</div>
        </Group>
        {!players && (
          <Group title="Which ones" note={s.type ? (s.not ? 'Everything but ' : '') + (s.not ? many(s.type) : nice(many(s.type))) : 'Everything'}>
            <Select label="Type" value={s.type} pick={type => set({ type })} items={[['', 'Everything'], ...Object.entries(THINGS).map(([k, v]) => [k, v[0]] as const), ...MOBS.map(m => [m, nice(m)] as const)]} />
            <Switch label="Everything but these" note="Handy to clear a place and keep the players" on={s.not} set={not => set({ not })} />
          </Group>
        )}
        {s.who !== 's' && <>
          <Group title="How far">
            <Range label="Within" say={s.max ? s.max + (s.max === 1 ? ' block' : ' blocks') : 'any distance'} value={s.max} max={200} set={max => set({ max, min: max ? Math.min(s.min, max) : s.min })} />
            <Range label="But not closer than" say={s.min ? s.min + (s.min === 1 ? ' block' : ' blocks') : 'no limit'} value={s.min} max={s.max || 200} set={min => set({ min })} />
          </Group>
          <Group title="How many">
            <div className="mb-switch"><span>{s.limit ? `At most ${s.limit}` : groupy ? 'All of them' : 'One'}</span><Stepper label="How many at most" value={s.limit} max={64} set={limit => set({ limit })} /></div>
            {groupy && <Seg<Ask['sort'] | ''> label="Which ones first" value={s.limit ? s.sort : ''} pick={v => { const sort = v || 'nearest'; set({ sort, limit: s.limit || 1 }); if (sort === 'random') setSeed(n => n + 1); }} items={[['nearest', 'Nearest'], ['furthest', 'Furthest'], ['random', 'Random']] as const} />}
          </Group>
        </>}
        <Fold title={'More rules' + (hidden.length ? ': ' + hidden.join(', ') : '')}>
          {players && <Select label="Game mode" value={s.mode} pick={mode => set({ mode })} items={[['', 'Any'], ['survival', 'Survival'], ['creative', 'Creative'], ['adventure', 'Adventure'], ['spectator', 'Spectator'], ['!creative', 'Not Creative'], ['!spectator', 'Not Spectator']]} />}
          {players && <div className="mb-pair"><Text label="Level from" value={s.lvMin} set={lvMin => set({ lvMin })} /><Text label="Level up to" value={s.lvMax} set={lvMax => set({ lvMax })} /></div>}
          <Text label="Name" value={s.name} hold="Bob" set={name => set({ name })} />
          <div className="mb-pair"><Text label="Tag" value={s.tag} hold="boss" set={tag => set({ tag })} /><Text label="Team" value={s.team} hold="red" set={team => set({ team })} /></div>
          <p className="mb-hint">Start with ! to leave them out: !boss is everyone without that tag.</p>
          <div className="ts-box">
            {(['x', 'y', 'z'] as const).map(k => <Text key={k} label={'Corner ' + k.toUpperCase()} value={s.box[k]} set={v => set({ box: { ...s.box, [k]: v } })} />)}
            {(['dx', 'dy', 'dz'] as const).map((k, i) => <Text key={k} label={['Width', 'Height', 'Depth'][i]} value={s.box[k]} set={v => set({ box: { ...s.box, [k]: v } })} />)}
          </div>
          <p className="mb-hint">The box starts at that corner. With only the corner, distance counts from there and not from you.</p>
        </Fold>
      </Bench>
      <Ready id="ts-ready" title="Ready selectors" say="Pick one and change what you need." cols={[2, 2, 1]} row list={READY.map(([name, say, pic, ask, use]) => ({
        name, say, pic: <img src={picOf(pic)} alt="" />, load: () => { setS({ ...EMPTY, ...ask }); setUse(use); setSeed(n => n + 1); },
      }))} />
    </ToolPage>
  );
}
const Text = ({ label, value, set, hold }: { label: string; value: string; set: (v: string) => void; hold?: string }) => (
  <label className="mb-field"><span>{label}</span><input type="text" value={value} placeholder={hold} maxLength={60} spellCheck={false} autoComplete="off" onChange={e => set(e.target.value)} /></label>
);

/** You in the middle of a field, seen from above. The ones it catches glow; the rest stand in the dark. */
function Crowd({ all, got, min, max }: { all: Body[]; got: Set<Body>; min: number; max: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState([600, 340]);
  useEffect(() => {
    const o = new ResizeObserver(([e]) => setSize([e.contentRect.width, e.contentRect.height]));
    o.observe(box.current!);
    return () => o.disconnect();
  }, []);
  const k = (Math.min(size[0], size[1] * 1.5) / 2 - 24) / 41, ky = Math.min(k, (size[1] / 2 - 26) / 41 * 1.0);
  const at = (b: Body): CSSProperties => ({ transform: `translate(${(b.x * k).toFixed(1)}px, ${(b.z * ky).toFixed(1)}px)` });
  const ring = (r: number, c: string) => r > 0 && r < 46 && <i className={'ts-ring ' + c} style={{ width: r * 2 * k, height: r * 2 * ky }} />;
  return (
    <div ref={box} className="mb-stage ts-stage" style={{ '--wall': `url(${u('/minecrafticons/blocks/grass_block_top.png')})` } as CSSProperties}>
      <div className="ts-field" role="img" aria-label={`In this crowd it picks ${got.size}`}>
        {ring(max, 'is-max')}{ring(min, 'is-min')}
        {all.map((b, i) => <span key={i} className={b.you ? 'is-you' : undefined} data-on={got.has(b) || undefined} style={at(b)}><img src={picOf(b.id)} alt="" />{b.you && <b>You</b>}</span>)}
      </div>
      <p>{got.size === 0 ? 'Nobody here' : got.size === 1 ? 'Picks 1 here' : `Picks ${got.size} here`}{max >= 46 && <small>Reaches further than this picture</small>}</p>
    </div>
  );
}
