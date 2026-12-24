// /minecraft/tools/enchanted-item. One /give command in the syntax of the picked game version:
//   2 = 1.21.5 and newer  item[enchantments={sharpness:5},custom_name={"text":..}]
//   1 = 1.20.5 - 1.21.4   item[enchantments={levels:{..}},custom_name='{"text":..}']
//   0 = 1.14 - 1.20.4     item{Enchantments:[{id:..,lvl:5s}],display:{Name:'..'}}
// The Enchanted Book is special: its enchantments go in stored_enchantments (StoredEnchantments before
// 1.20.5). In plain "enchantments" the book glints but does nothing in an anvil.
import { useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { Ready } from '../Ready';
import { ENCH_LIST, SETS } from './designs';
import { Bench, Command, Fold, Group, Select, Switch } from '../Bench';
import { NumBox } from '../parts';
import { u } from '../core';
import type { Run } from '../font';
import { ATTRS, ENCH, TYPES, type Ench } from '../items';
import { COLORS, GiveTo, linesOf, NameFields, Tip } from './makers';

const MAT_V: Record<string, number> = { copper: 2 }; // copper gear: 1.21.9
// [slot, picker label, tooltip header]
const SLOTS: [string, string, string][] = [
  ['mainhand', 'Main hand', 'When in Main Hand:'], ['offhand', 'Off hand', 'When in Off Hand:'],
  ['hand', 'Either hand', 'When in Hand:'], ['head', 'Head', 'When on Head:'], ['chest', 'Chest', 'When on Body:'],
  ['legs', 'Legs', 'When on Legs:'], ['feet', 'Feet', 'When on Feet:'], ['armor', 'Any armor slot', 'When worn:'],
  ['any', 'Anywhere', 'When equipped:'],
];
const LEATHER: Record<string, string> = { helmet: 'Leather Cap', chestplate: 'Leather Tunic', leggings: 'Leather Pants' };
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const icon = (id: string) => u('/minecrafticons/items/' + id + '.png');
const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1);
const sq = (t: string) => "'" + t.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const typeOf = (id: string) => TYPES.find(t => t.id === id)!;
const byId = (id: string) => ENCH.find(e => e.id === id)!;
// one item takes only one of each row (the damage row is said per item: a sword has three of them, a mace two)
const AGAINST = [['sharpness', 'smite', 'bane_of_arthropods'], ['density', 'breach'], ['fortune', 'silk_touch'], ['protection', 'fire_protection', 'blast_protection', 'projectile_protection'], ['depth_strider', 'frost_walker'], ['infinity', 'mending'], ['multishot', 'piercing'], ['riptide', 'loyalty', 'channeling']];
const curse = (id: string) => /curse/.test(id);

interface S { ver: number; type: string; mat: string; ench: Record<string, number>; all: boolean; attrs: Record<string, string>; slot: string }
const ok = (ver: number, x: { v?: number }) => (x.v || 0) <= ver;
const fits = (type: string, e: Ench) => type === 'enchanted_book' || e.on.includes(type); // a book takes anything
const only = (ench: Record<string, number>, keep: (e: Ench) => boolean) => Object.fromEntries(ENCH.filter(e => ench[e.id] && keep(e)).map(e => [e.id, ench[e.id]]));

export function Enchant() {
  const [s, setS] = useState<S>({ ver: 2, type: 'sword', mat: 'diamond', ench: { sharpness: 5, looting: 3, unbreaking: 3, mending: 1 }, all: false, attrs: {}, slot: 'mainhand' });
  const [owner0, setOwner] = useState('');
  const [name0, setName] = useState('');
  const [color, setColor] = useState('');
  const [lore0, setLore] = useState('');
  const [bold, setBold] = useState(false);
  const [unb, setUnb] = useState(false);
  const [target0, setTarget] = useState('@p');
  const [n, setN] = useState(1);
  const [hideE, setHideE] = useState(false);
  const [hideAll, setHideAll] = useState(false);
  const [headFail, setHeadFail] = useState('');
  const stage = useRef<HTMLDivElement>(null);
  const put = (p: Partial<S>) => setS(x => ({ ...x, ...p }));

  const t = typeOf(s.type), isBook = s.type === 'enchanted_book';
  const itemId = t.mats ? s.mat + '_' + s.type : s.type;
  // Player Head owner: Java usernames are 3-16 of A-Z, 0-9, _ so anything else is dropped.
  const owner = s.type === 'player_head' ? owner0.replace(/[^A-Za-z0-9_]/g, '').slice(0, 16) : '';
  const itemName = owner ? owner + "'s Head" : !t.mats ? t.name : s.mat === 'leather' && LEATHER[t.id] ? LEATHER[t.id] : cap(s.mat) + ' ' + t.name;
  const amount = (id: string) => parseFloat(s.attrs[id]) || 0;
  const attrs = s.ver ? ATTRS.filter(a => a[0] in s.attrs) : []; // ticked, in list order; none before 1.20.5
  const picked = ENCH.filter(e => s.ench[e.id]);
  const name = name0.trim(), lore = linesOf(lore0);

  // ---- the command ----
  const build = () => {
    const nameObj: Record<string, unknown> = { text: name, italic: false };
    if (color) nameObj.color = color;
    if (bold) nameObj.bold = true;
    const loreObj = lore.map(l => JSON.stringify({ text: l, italic: false }));
    const parts: string[] = [];
    if (s.ver === 0) {
      if (picked.length) parts.push((isBook ? 'StoredEnchantments' : 'Enchantments') + ':[' + picked.map(e => '{id:"minecraft:' + (e.id === 'sweeping_edge' ? 'sweeping' : e.id) + '",lvl:' + s.ench[e.id] + 's}').join(',') + ']');
      const disp: string[] = [];
      if (name) disp.push('Name:' + sq(JSON.stringify(nameObj)));
      if (lore.length) disp.push('Lore:[' + loreObj.map(sq).join(',') + ']');
      if (disp.length) parts.push('display:{' + disp.join(',') + '}');
      if (unb) parts.push('Unbreakable:1b');
      if (owner) parts.push('SkullOwner:"' + owner + '"');
      // HideFlags bits: 1 = enchantments, 32 = "other", which is where a book's stored enchantments sit.
      if (hideE && picked.length) parts.push('HideFlags:' + (isBook ? 32 : 1));
      return itemId + (parts.length ? '{' + parts.join(',') + '}' : '');
    }
    const key = isBook ? 'stored_enchantments' : 'enchantments';
    if (picked.length) {
      const map = '{' + picked.map(e => e.id + ':' + s.ench[e.id]).join(',') + '}';
      parts.push(key + '=' + (s.ver === 2 ? map : '{levels:' + map + (hideE ? ',show_in_tooltip:false' : '') + '}'));
    }
    if (name) parts.push('custom_name=' + (s.ver === 2 ? JSON.stringify(nameObj) : sq(JSON.stringify(nameObj))));
    if (lore.length) parts.push('lore=[' + (s.ver === 2 ? loreObj : loreObj.map(sq)).join(',') + ']');
    if (unb) parts.push('unbreakable={}');
    if (owner) parts.push('profile={name:"' + owner + '"}'); // the game fills in the skin on first load
    if (attrs.length) {
      // A modifier id only has to be unique per attribute + slot on one player; type_slot is.
      const list = '[' + attrs.map(a => '{type:"' + a[0] + '",amount:' + amount(a[0]) + ',operation:"add_value",slot:"' + s.slot + '",id:"parcore:' + a[0] + '_' + s.slot + '"}').join(',') + ']';
      parts.push('attribute_modifiers=' + (s.ver === 2 ? list : '{modifiers:' + list + '}'));
    }
    if (s.ver === 2 && hideAll) parts.push('tooltip_display={hide_tooltip:true}');
    else if (s.ver === 2 && hideE && picked.length) parts.push('tooltip_display={hidden_components:["' + key + '"]}');
    else if (s.ver === 1 && hideAll) parts.push('hide_tooltip={}');
    return itemId + (parts.length ? '[' + parts.join(',') + ']' : '');
  };
  const target = target0.replace(/\s+/g, '') || '@p';
  const cmd = '/give ' + target + ' ' + build() + (n > 1 ? ' ' + n : '');

  // Tooltip, in the game's order: name, enchantments, lore, attributes, Unbreakable. Enchanted items take
  // the aqua rarity colour unless a colour is picked; a book stays yellow.
  const plain = (text: string, color: string): Run[] => [{ text, color }];
  const mods = attrs.filter(a => amount(a[0]));
  const tip: Run[][] = hideAll ? [plain('No tooltip on hover', 'aaaaaa')] : [
    [{ text: name || itemName, color: COLORS[color] || (isBook ? COLORS.yellow : picked.length ? COLORS.aqua : COLORS.white), bold: !!name && bold }],
    ...(hideE ? [] : picked.map(e => plain(e.name + ' ' + (ROMAN[s.ench[e.id]] || s.ench[e.id]), curse(e.id) ? COLORS.red : COLORS.gray))),
    ...lore.map(l => plain(l, COLORS.dark_purple)),
    ...(mods.length ? [plain(SLOTS.find(sl => sl[0] === s.slot)![2], COLORS.gray), ...mods.map(a => plain((amount(a[0]) < 0 ? '' : '+') + amount(a[0]) + ' ' + a[1], amount(a[0]) < 0 ? COLORS.red : COLORS.blue))] : []),
    ...(unb ? [plain('Unbreakable', COLORS.blue)] : []),
  ];

  // ---- steps ----
  const setVer = (ver: number) => {
    if (ver === 0) setHideAll(false);
    setS(x => ({ ...x, ver, type: ok(ver, typeOf(x.type)) ? x.type : 'sword', mat: ok(ver, { v: MAT_V[x.mat] }) ? x.mat : 'diamond', ench: only(x.ench, e => ok(ver, e)) }));
  };
  const pickType = (type: string) => setS(x => {
    const ty = typeOf(type);
    return {
      ...x, type, mat: ty.mats && !ty.mats.includes(x.mat) ? 'diamond' : x.mat,
      slot: ty.slot || 'mainhand', // attributes follow the item: a helmet's work on the head
      // a new item drops what it can't normally take (a sword's Sharpness on boots), unless every enchantment is shown
      ench: x.all ? x.ench : only(x.ench, e => fits(type, e)),
    };
  });
  const level = (id: string, v: number | null) => setS(x => {
    const ench = { ...x.ench };
    if (v === null) delete ench[id];
    else ench[id] = Math.min(255, Math.max(1, v || 1));
    return { ...x, ench };
  });
  const attr = (id: string, v: string | null) => setS(x => {
    const list = { ...x.attrs };
    if (v === null) delete list[id];
    else list[id] = v;
    return { ...x, attrs: list };
  });
  const all = (lv: (e: Ench) => number, which: (e: Ench) => boolean) => put({ ench: { ...s.ench, ...Object.fromEntries(ENCH.filter(e => which(e) && !curse(e.id)).map(e => [e.id, lv(e)])) } }); // a curse has no levels
  const rows = ENCH.filter(e => ok(s.ver, e) && (s.all || s.ench[e.id] || fits(s.type, e)));
  const mats = t.mats?.filter(m => ok(s.ver, { v: MAT_V[m] }));

  return (
    <ToolPage title="Enchant Generator" intro="Pick an item, switch on enchantments up to level 255, then copy the command into the game.">
      <Bench label="Enchanted item maker" className="mb--pin" left={<>
        <div className="mb-stage mk-show" ref={stage} style={{ '--wall': `url(${u('/minecrafticons/blocks/bookshelf.png')})` } as React.CSSProperties}>
          <div className={'mk-item' + (picked.length ? ' is-ench' : '')} style={{ '--pic': `url(${icon(itemId)})` } as React.CSSProperties}>
            {/* a named head shows that player's face (mc-heads.net, same as the skin tools); Steve if it fails */}
            {owner && headFail !== owner ? <img key={owner} src={'https://mc-heads.net/avatar/' + owner + '/128'} alt="" onError={() => setHeadFail(owner)} /> : <img src={icon(itemId)} alt="" />}
          </div>
          <Tip stage={stage} lines={tip} />
        </div>
        <Command id="enCmd" copyId="enCopy" text={cmd}>
          <div className="mk-opts">
            <Select label="Game version" value={s.ver} items={[[2, '1.21.5 and newer'], [1, '1.20.5 to 1.21.4'], [0, '1.14 to 1.20.4']]} pick={v => setVer(+v)} />
            <GiveTo value={target0} set={setTarget} />
            <label className="mb-field"><span>How many</span><NumBox min="1" max="64" value={n} onCommit={v => setN(Math.min(64, Math.max(1, parseInt(v, 10) || 1)))} /></label>
          </div>
          <Fold title="More options">
            <Switch label="Unbreakable" note="It never wears out" on={unb} set={setUnb} />
            <Switch label="Hide the enchantments" note="The shine stays" on={hideE} set={setHideE} />
            {s.ver > 0 && <Switch label="Hide the whole tooltip" note="Nothing shows on hover, not even the name" on={hideAll} set={setHideAll} />}
          </Fold>
        </Command>
      </>}>
        <Group title="Item" note={itemName}>
          {/* 27 items: a chest, three rows of nine (seven across when it is narrow, so one more slot fills the last row) */}
          <div className="mk-chest">
            {TYPES.map(x => ok(s.ver, x) ? (
              <button key={x.id} type="button" className="mk-cell" data-type={x.id} aria-pressed={x.id === s.type} aria-label={x.name} title={x.name} onClick={() => pickType(x.id)}>
                <img src={icon(x.mats ? (x.mats.includes(s.mat) ? s.mat : 'diamond') + '_' + x.id : x.id)} alt="" />
              </button>
            ) : <span key={x.id} className="mk-cell" />)}
            <span className="mk-cell" />
          </div>
        </Group>
        {mats && (
          <Group title="Material" note={cap(s.mat)}>
            <div className="mk-chest mk-chest--row">
              {mats.map(m => <button key={m} type="button" className="mk-cell" data-mat={m} aria-pressed={m === s.mat} aria-label={cap(m)} title={cap(m)} onClick={() => put({ mat: m })}><img src={icon(m + '_' + t.id)} alt="" /></button>)}
            </div>
          </Group>
        )}
        {t.id === 'player_head' && <label className="mb-field"><span>Whose head (a Java username, empty for Steve)</span><input id="enOwner" type="text" maxLength={16} placeholder="Notch" autoComplete="off" spellCheck={false} value={owner0} onChange={e => setOwner(e.target.value)} /></label>}
        <Group title="Enchantments" note={picked.length ? picked.length + ' on' : null} acts={<>
          <button type="button" id="enMax" title="Everything this item takes, at its normal top level" onClick={() => all(e => e.max, e => ok(s.ver, e) && fits(s.type, e))}>Max</button>
          <button type="button" id="en255" title="Everything that is on, at level 255" disabled={!picked.length} onClick={() => all(() => 255, e => !!s.ench[e.id])}>255</button>
          <button type="button" id="enClear" disabled={!picked.length} onClick={() => put({ ench: {} })}>Clear</button>
        </>}>
          <ul className="mk-rows">
            {rows.map(e => {
              const on = !!s.ench[e.id];
              return (
                <li key={e.id} data-ench={e.id}>
                  <label><span>{e.name}</span><input type="checkbox" role="switch" checked={on} onChange={() => level(e.id, on ? null : e.max)} /></label>
                  {on ? <NumBox className="mb-num" min="1" max="255" value={s.ench[e.id]} aria-label={e.name + ' level'} onCommit={v => level(e.id, parseInt(v, 10))} /> : <small>max {e.max}</small>}
                </li>
              );
            })}
          </ul>
          {!isBook && <Switch label="Show every enchantment" note="Also the ones this item never gets in the game" on={s.all} set={on => put({ all: on })} />}
        </Group>
        <div>
          <Fold title="Name and lore">
            <NameFields name={name0} setName={setName} color={color} setColor={setColor} lore={lore0} setLore={setLore} eg={['God Sword', 'Forged in the Nether']} />
            <Switch label="Bold name" on={bold} set={setBold} />
          </Fold>
          <Fold title={'Attributes' + (attrs.length ? ` (${attrs.length} on)` : '')}>
            {s.ver === 0 ? <p className="mb-hint">Attributes need 1.20.5 or newer.</p> : <>
              <p className="mb-hint">Each amount is added to the player's own. {(t.mats || /^(trident|mace|turtle_helmet)$/.test(s.type)) && "They replace the item's damage or armor, so add that back too."}{s.ver === 1 && ' These names work from 1.21.2.'}</p>
              <Select label="Works in" value={s.slot} items={SLOTS.map(o => [o[0], o[1]] as const)} pick={slot => put({ slot })} />
              <ul className="mk-rows">
                {ATTRS.map(a => {
                  const on = a[0] in s.attrs;
                  return (
                    <li key={a[0]} data-attr={a[0]}>
                      <label><span>{a[1]}</span><input type="checkbox" role="switch" checked={on} onChange={() => attr(a[0], on ? null : '1')} /></label>
                      {on ? <input className="mb-num" type="number" step="any" value={s.attrs[a[0]]} aria-label={a[1] + ' amount'} onChange={e => attr(a[0], e.target.value)} /> : <small>base {a[2]}</small>}
                    </li>
                  );
                })}
              </ul>
            </>}
          </Fold>
        </div>
      </Bench>
      <Ready id="en-sets" title="The best enchantments for each item" say="Pick one to put them on the item above." row cols={[2, 2, 1]} list={SETS.map(x => {
        const y = typeOf(x.type);
        return { name: x.name, say: x.ench.map(([id, k]) => byId(id).name + (byId(id).max > 1 ? '\u00a0' + ROMAN[k] : '')).join(', '), pic: <img src={icon((y.mats ? 'netherite_' : '') + y.id)} alt="" />,
          load: () => put({ ver: Math.max(s.ver, y.v || 0), type: y.id, mat: y.mats ? 'netherite' : s.mat, ench: Object.fromEntries(x.ench) }) };
      })} />
      <section className="mb-more" aria-labelledby="en-all">
        <h2 className="ct-title" id="en-all">What every enchantment does</h2>
        <p>The number is the highest level you can get in survival.</p>
        <div className="mb-lists">
          {ENCH_LIST.map(([group, pic, list]) => (
            <section key={group} className="mb-list"><h3><img src={icon(pic)} alt="" loading="lazy" />{group}</h3>
              <ul>{list.map(([id, does, note]) => {
                const not = AGAINST.find(a => a.includes(id))?.filter(o => o !== id && (id !== 'loyalty' && id !== 'channeling' || o === 'riptide'));
                return <li key={id}><b>{byId(id).name}{byId(id).max > 1 && ' ' + ROMAN[byId(id).max]}</b>{note && <em>{note}</em>}<br />{does}{not && ` Not together with ${not.map(o => byId(o).name).join(' or ')}.`}</li>;
              })}</ul>
            </section>
          ))}
        </div>
      </section>
    </ToolPage>
  );
}
