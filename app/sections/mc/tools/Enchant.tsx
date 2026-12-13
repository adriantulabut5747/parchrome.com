// /minecraft/tools/enchanted-item. One /give command in the syntax of the picked game version:
//   2 = 1.21.5 and newer  item[enchantments={sharpness:5},custom_name={"text":..}]
//   1 = 1.20.5 - 1.21.4   item[enchantments={levels:{..}},custom_name='{"text":..}']
//   0 = 1.14 - 1.20.4     item{Enchantments:[{id:..,lvl:5s}],display:{Name:'..'}}
// The Enchanted Book is special: its enchantments go in stored_enchantments (StoredEnchantments before
// 1.20.5). In plain "enchantments" the book glints but does nothing in an anvil.
// Like the old page, some lists keep what they last showed until a step redraws them (the item icons,
// the material row, the enchantment rows): those are kept as snapshots in state.
import { Fragment, useState } from 'react';
import { ToolPage } from '../Hero';
import { CopyBtn, NumBox, useTabs } from '../parts';
import { u } from '../core';
import { ATTRS, ENCH, TYPES, type Ench, type ItemType } from '../items';

const MAT_V: Record<string, number> = { copper: 2 }; // copper gear: 1.21.9
// [slot, picker label, tooltip header]
const SLOTS: [string, string, string][] = [
  ['mainhand', 'Main hand', 'When in Main Hand:'], ['offhand', 'Off hand', 'When in Off Hand:'],
  ['hand', 'Either hand', 'When in Hand:'], ['head', 'Head', 'When on Head:'], ['chest', 'Chest', 'When on Body:'],
  ['legs', 'Legs', 'When on Legs:'], ['feet', 'Feet', 'When on Feet:'], ['armor', 'Any armor slot', 'When worn:'],
  ['any', 'Anywhere', 'When equipped:'],
];
const COLORS: Record<string, string> = {
  white: 'ffffff', gray: 'aaaaaa', dark_gray: '555555', black: '000000',
  red: 'ff5555', dark_red: 'aa0000', gold: 'ffaa00', yellow: 'ffff55',
  green: '55ff55', dark_green: '00aa00', aqua: '55ffff', dark_aqua: '00aaaa',
  blue: '5555ff', dark_blue: '0000aa', light_purple: 'ff55ff', dark_purple: 'aa00aa',
};
const LEATHER: Record<string, string> = { helmet: 'Leather Cap', chestplate: 'Leather Tunic', leggings: 'Leather Pants' };
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const icon = (id: string) => u('/minecrafticons/items/' + id + '.png');
const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1);
const sq = (t: string) => "'" + t.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const typeOf = (id: string) => TYPES.find(t => t.id === id)!;
const curse = (id: string) => /curse/.test(id);

interface S {
  ver: number; type: string; mat: string; ench: Record<string, number>; all: boolean; color: string; attrs: Record<string, number>; slot: string;
  iconMat: string; // the material the item icons were last drawn with
  rows: string[]; // the enchantment rows last drawn
  lv: Record<string, number>; // a level left in an unticked row since the rows were drawn
  av: Record<string, string>; // an amount typed in an attribute row since the rows were drawn
  matView: { type: ItemType; ver: number; mat: string }; // the material row last drawn
}
const ok = (s: S, x: { v?: number }) => (x.v || 0) <= s.ver;
const fits = (s: S, e: Ench) => s.type === 'enchanted_book' || e.on.indexOf(s.type) > -1; // a book takes anything
const rowsOf = (s: S) => ENCH.filter(e => ok(s, e) && (s.all || s.ench[e.id] || fits(s, e))).map(e => e.id);
/** What the old page's drawEnch did: the rows again, with fresh level boxes. */
const redraw = (s: S): S => ({ ...s, rows: rowsOf(s), lv: {} });
const START: S = (() => {
  const s: S = { ver: 2, type: 'sword', mat: 'diamond', ench: {}, all: false, color: '', attrs: {}, slot: 'mainhand', iconMat: 'diamond', rows: [], lv: {}, av: {}, matView: { type: typeOf('sword'), ver: 2, mat: 'diamond' } };
  return redraw(s);
})();

export function Enchant() {
  const [s, setS] = useState<S>(START);
  const [owner0, setOwner] = useState('');
  const [name0, setName] = useState('');
  const [lore0, setLore] = useState('');
  const [bold, setBold] = useState(false);
  const [unb, setUnb] = useState(false);
  const [target0, setTarget] = useState('@p');
  const [count, setCount] = useState('1');
  const [hideE, setHideE] = useState(false);
  const [hideAll, setHideAll] = useState(false);
  const [headFail, setHeadFail] = useState('');
  const tabs = useTabs<'ench' | 'name' | 'attr' | 'opt'>('ench');

  const t = typeOf(s.type), isBook = s.type === 'enchanted_book';
  const itemId = t.mats ? s.mat + '_' + s.type : s.type;
  // Player Head owner: Java usernames are 3-16 of A-Z, 0-9, _ so anything else is dropped.
  const owner = s.type === 'player_head' ? owner0.replace(/[^A-Za-z0-9_]/g, '').slice(0, 16) : '';
  const itemName = owner ? owner + "'s Head" : !t.mats ? t.name : s.mat === 'leather' && LEATHER[t.id] ? LEATHER[t.id] : cap(s.mat) + ' ' + t.name;
  const attrs = s.ver ? ATTRS.filter(a => a[0] in s.attrs) : []; // ticked, in list order; none before 1.20.5
  const picked = ENCH.filter(e => s.ench[e.id]);
  const name = name0.trim();
  const lore = lore0.split('\n').map(l => l.trim()).filter(Boolean);

  // ---- the command ----
  const build = () => {
    const nameObj: Record<string, unknown> = { text: name, italic: false };
    if (s.color) nameObj.color = s.color;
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
      const list = '[' + attrs.map(a => '{type:"' + a[0] + '",amount:' + s.attrs[a[0]] + ',operation:"add_value",slot:"' + s.slot + '",id:"parcore:' + a[0] + '_' + s.slot + '"}').join(',') + ']';
      parts.push('attribute_modifiers=' + (s.ver === 2 ? list : '{modifiers:' + list + '}'));
    }
    if (s.ver === 2 && hideAll) parts.push('tooltip_display={hide_tooltip:true}');
    else if (s.ver === 2 && hideE && picked.length) parts.push('tooltip_display={hidden_components:["' + key + '"]}');
    else if (s.ver === 1 && hideAll) parts.push('hide_tooltip={}');
    return itemId + (parts.length ? '[' + parts.join(',') + ']' : '');
  };
  const target = target0.replace(/\s+/g, '') || '@p';
  const n = Math.min(64, Math.max(1, parseInt(count, 10) || 1));
  const cmd = '/give ' + target + ' ' + build() + (n > 1 ? ' ' + n : '');

  // Tooltip, in the game's order: name, enchantments, lore, attributes, Unbreakable. Enchanted items take
  // the aqua rarity colour unless a colour is picked; a book stays yellow.
  const col = COLORS[s.color] || (isBook ? COLORS.yellow : picked.length ? COLORS.aqua : COLORS.white);
  const mods = attrs.filter(a => s.attrs[a[0]]);
  const notes: string[] = [];
  if (picked.some(e => s.ench[e.id] > e.max)) notes.push('Levels above the normal max only come from commands.');
  if (picked.some(e => !fits(s, e))) notes.push("Some of these don't normally go on this item. /give adds them anyway.");
  if (attrs.length) {
    // attribute_modifiers replaces the item's built-in ones, so a sword given only reach hits for 1.
    if (t.mats || /^(trident|mace|turtle_helmet)$/.test(s.type)) notes.push("Your attributes replace the item's own. Add Attack Damage, Attack Speed or Armor back, or it loses them.");
    if (s.ver === 1) notes.push('Attribute names here are for 1.21.2 to 1.21.4. On 1.20.5 to 1.21.1 they need a generic. or player. prefix.');
  }

  // ---- steps ----
  const setVer = (v: number) => {
    if (v === 0) setHideAll(false);
    setS(x => {
      const y: S = { ...x, ver: v, ench: { ...x.ench }, av: {} };
      if (!ok(y, typeOf(y.type))) y.type = 'sword';
      if ((MAT_V[y.mat] || 0) > v) y.mat = 'diamond';
      for (const e of ENCH) if (!ok(y, e)) delete y.ench[e.id];
      y.iconMat = y.mat;
      const ty = typeOf(y.type);
      if (ty.mats) y.matView = { type: ty, ver: v, mat: y.mat };
      return redraw(y);
    });
  };
  const pickType = (id: string) => setS(x => {
    const y: S = { ...x, type: id, ench: { ...x.ench } };
    const ty = typeOf(id);
    if (ty.mats && ty.mats.indexOf(y.mat) < 0) y.mat = 'diamond';
    // A new item drops what it can't normally take (a sword's Sharpness on boots), unless "Show every" is on.
    if (!y.all) for (const e of ENCH) if (!fits(y, e)) delete y.ench[e.id];
    y.slot = ty.slot || 'mainhand'; // attributes follow the item: a helmet's work on the head
    if (ty.mats) y.matView = { type: ty, ver: y.ver, mat: y.mat };
    return redraw(y);
  });
  const level = (e: Ench, text: string, tick?: boolean) => setS(x => {
    const v = Math.min(255, Math.max(1, parseInt(text, 10) || 1)), ench = { ...x.ench };
    if (tick ?? true) ench[e.id] = v;
    else delete ench[e.id];
    return { ...x, ench, lv: { ...x.lv, [e.id]: v } };
  });
  const shownLevel = (e: Ench) => s.ench[e.id] || s.lv[e.id] || e.max;
  const attrShown = (a: string) => s.av[a] ?? String(a in s.attrs ? s.attrs[a] : 1);
  const attrSet = (a: string, text: string, tick: boolean) => setS(x => {
    const attrs = { ...x.attrs };
    if (tick) attrs[a] = parseFloat(text) || 0;
    else delete attrs[a];
    return { ...x, attrs, av: { ...x.av, [a]: text } };
  });
  const mv = s.matView;

  return (
    <ToolPage title="Enchant" sub="Generator.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Enchanted item generator">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Build the{' '}<em>item.</em></h3>
                <p className="mch-sec-sub">The command updates as you pick. Pick your game version first: item commands changed in 1.20.5 and again in 1.21.5.</p>
              </div>
            </header>
            <div className="mct-gen">
              <div className="mct-build">
                <div className="mct-field">
                  <h4 className="mct-label">Game version</h4>
                  <div className="mch-chips" id="enVer" role="group" aria-label="Game version">
                    {([[2, '1.21.5 and newer'], [1, '1.20.5 – 1.21.4'], [0, '1.14 – 1.20.4']] as [number, string][]).map(([v, l], i) => <Fragment key={v}>{i ? ' ' : null}<button type="button" className="mch-chip" data-ver={v} aria-pressed={s.ver === v} onClick={() => setVer(v)}>{l}</button></Fragment>)}
                  </div>
                </div>
                <div className="mct-field">
                  <h4 className="mct-label">Item</h4>
                  <div className="mct-items" id="enType" role="group" aria-label="Item">
                    {TYPES.filter(x => ok(s, x)).map(x => (
                      <button key={x.id} type="button" className="mct-item" data-type={x.id} aria-pressed={x.id === s.type} onClick={() => pickType(x.id)}>
                        <img src={icon(x.mats ? (x.mats.indexOf(s.iconMat) > -1 ? s.iconMat : 'diamond') + '_' + x.id : x.id)} alt="" />{x.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mct-field" id="enMatWrap" hidden={!t.mats}>
                  <h4 className="mct-label">Material</h4>
                  <div className="mch-chips" id="enMat" role="group" aria-label="Material">
                    {mv.type.mats!.filter(m => (MAT_V[m] || 0) <= mv.ver).map(m => (
                      <button key={m} type="button" className="mch-chip mct-mat" data-mat={m} aria-pressed={m === mv.mat} onClick={() => setS(x => ({ ...x, mat: m, iconMat: m, matView: { ...x.matView, mat: m } }))}>
                        <img src={icon(m + '_' + mv.type.id)} alt="" />{cap(m)}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mct-field" id="enOwnerWrap" hidden={t.id !== 'player_head'}>
                  <label className="mct-label" htmlFor="enOwner">Whose head{' '}<span>a Java username, blank = Steve</span></label>{' '}
                  <input className="mct-input" id="enOwner" type="text" maxLength={16} placeholder="Notch" autoComplete="off" spellCheck="false" value={owner0} onChange={e => setOwner(e.target.value)} />
                </div>
                <div className="mct-tabbed">
                  <div className="mch-tabs mct-tabs" role="tablist" aria-label="Item settings">
                    <button type="button" {...tabs.tab('ench', 0)} id="enTabEnch" aria-controls="enPanEnch">Enchantments{' '}<span id="enPicked">{picked.length || ''}</span></button>{' '}
                    <button type="button" {...tabs.tab('name', 1)} id="enTabName" aria-controls="enPanName">Name &amp; lore</button>{' '}
                    <button type="button" {...tabs.tab('attr', 2)} id="enTabAttr" aria-controls="enPanAttr">Attributes{' '}<span id="enAttrN">{attrs.length || ''}</span></button>{' '}
                    <button type="button" {...tabs.tab('opt', 3)} id="enTabOpt" aria-controls="enPanOpt">Options</button>
                  </div>
                  <div className="mct-pan" id="enPanEnch" role="tabpanel" aria-labelledby="enTabEnch" hidden={tabs.on !== 'ench'}>
                    <div className="mct-acts mct-acts--end">
                      <button type="button" className="mct-link" id="enMax" title="Tick everything this item takes, at its normal top level"
                        onClick={() => setS(x => { const ench = { ...x.ench }; for (const e of ENCH) if (ok(x, e) && fits(x, e) && !curse(e.id)) ench[e.id] = e.max; return redraw({ ...x, ench }); })}>Game max</button>{' '}
                      {/* "Push to 255" lifts what's ticked. Curses skipped: their level does nothing. */}
                      <button type="button" className="mct-link" id="en255" title="Set every ticked enchantment to level 255"
                        onClick={() => setS(x => { const ench = { ...x.ench }; for (const id in ench) if (!curse(id)) ench[id] = 255; return redraw({ ...x, ench }); })}>Push to 255</button>{' '}
                      <button type="button" className="mct-link" id="enClear" onClick={() => setS(x => redraw({ ...x, ench: {} }))}>Clear</button>
                    </div>
                    <ul className="mct-ench" id="enList">
                      {s.rows.map(id => {
                        const e = ENCH.find(x => x.id === id)!, on = !!s.ench[id];
                        return (
                          <li key={id} className={'mct-ench-row' + (on ? ' is-on' : '')} data-ench={id}>
                            <label><input type="checkbox" checked={on} onChange={ev => level(e, String(shownLevel(e)), ev.target.checked)} />{' ' + e.name}</label>
                            <span className="mct-lvl"><NumBox min="1" max="255" value={shownLevel(e)} aria-label={e.name + ' level'} onCommit={v => level(e, v)} /><small>{'max ' + e.max}</small></span>
                          </li>
                        );
                      })}
                    </ul>{' '}
                    <label className="mct-check" id="enAllWrap" hidden={isBook}>
                      <input type="checkbox" id="enAll" checked={s.all} onChange={e => { const on = e.target.checked; setS(x => redraw({ ...x, all: on })); }} />
                      {' '}Show every enchantment, not just the ones this item normally takes
                    </label>
                  </div>
                  <div className="mct-pan" id="enPanName" role="tabpanel" aria-labelledby="enTabName" hidden={tabs.on !== 'name'}>
                    <div className="mct-field">
                      <label className="mct-label" htmlFor="enName">Name{' '}<span>optional</span></label>{' '}
                      <input className="mct-input" id="enName" type="text" maxLength={50} placeholder="God Sword" autoComplete="off" spellCheck="false" value={name0} onChange={e => setName(e.target.value)} />{' '}
                      <div className="mct-colors" id="enColor" role="group" aria-label="Name colour">
                        <button type="button" className="mct-sw mct-sw--none" data-color="" aria-pressed={s.color === ''} title="Default" onClick={() => setS(x => ({ ...x, color: '' }))}>Aa</button>
                        {Object.keys(COLORS).map(c => <button key={c} type="button" className="mct-sw" data-color={c} aria-pressed={s.color === c} title={c.replace('_', ' ')} style={{ background: '#' + COLORS[c] }} onClick={() => setS(x => ({ ...x, color: c }))} />)}
                      </div>{' '}
                      <label className="mct-check"><input type="checkbox" id="enBold" checked={bold} onChange={e => setBold(e.target.checked)} />{' '}Bold</label>
                    </div>
                    <div className="mct-field">
                      <label className="mct-label" htmlFor="enLore">Lore{' '}<span>optional, one line per row</span></label>{' '}
                      <textarea className="mct-input" id="enLore" rows={2} placeholder="Forged in the Nether" spellCheck="false" defaultValue="" onChange={e => setLore(e.target.value)} />
                    </div>
                  </div>
                  <div className="mct-pan" id="enPanAttr" role="tabpanel" aria-labelledby="enTabAttr" hidden={tabs.on !== 'attr'}>
                    <p className="mct-hint" id="enAttrHint">{s.ver === 0 ? 'Attributes need 1.20.5 or newer. Pick a newer game version above.' : 'Each amount is added to the base. Example: +64 Block Interaction Range lets you break blocks 64 blocks further away.'}</p>
                    <div className="mct-acts mct-acts--end" id="enAttrActs" hidden={s.ver === 0}>
                      <label className="mct-check">Works in{' '}
                        <select className="mct-input mct-select" id="enSlot" aria-label="Slot" value={s.slot} onChange={e => { const v = e.target.value; setS(x => ({ ...x, slot: v })); }}>
                          {SLOTS.map(o => <option key={o[0]} value={o[0]}>{o[1]}</option>)}
                        </select>
                      </label>{' '}
                      <button type="button" className="mct-link" id="enAttrClear" onClick={() => setS(x => ({ ...x, attrs: {}, av: {} }))}>Clear</button>
                    </div>
                    <ul className="mct-ench" id="enAttrs" hidden={s.ver === 0}>
                      {ATTRS.map(a => {
                        const on = a[0] in s.attrs;
                        return (
                          <li key={a[0]} className={'mct-ench-row' + (on ? ' is-on' : '')} data-attr={a[0]}>
                            <label><input type="checkbox" checked={on} onChange={e => attrSet(a[0], attrShown(a[0]), e.target.checked)} />{' ' + a[1]}</label>
                            <span className="mct-lvl"><input type="number" step="any" value={attrShown(a[0])} aria-label={a[1] + ' amount'} onChange={e => attrSet(a[0], e.target.value, true)} /><small className="mct-base">{'base ' + a[2]}</small></span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <div className="mct-pan mct-opts" id="enPanOpt" role="tabpanel" aria-labelledby="enTabOpt" hidden={tabs.on !== 'opt'}>
                    <div className="mct-row">
                      <label className="mct-check">Give to{' '}
                        <input className="mct-input mct-select" id="enTarget" list="enTargets" value={target0} autoComplete="off" spellCheck="false" aria-label="Player name or selector" onChange={e => setTarget(e.target.value)} />{' '}
                        <datalist id="enTargets">
                          <option value="@p">nearest player</option>
                          <option value="@s">yourself</option>
                          <option value="@a">everyone</option>
                          <option value="@r">a random player</option>
                        </datalist>
                      </label>{' '}
                      <label className="mct-check">Count{' '}<input className="mct-input mct-num" id="enCount" type="number" min="1" max="64" value={count} onChange={e => setCount(e.target.value)} /></label>
                    </div>{' '}
                    <label className="mct-check"><input type="checkbox" id="enUnb" checked={unb} onChange={e => setUnb(e.target.checked)} />{' '}Unbreakable</label>{' '}
                    <label className="mct-check"><input type="checkbox" id="enHideEnch" checked={hideE} onChange={e => setHideE(e.target.checked)} />{' '}Hide enchantments{' '}<span className="mct-dim">the glint stays</span></label>{' '}
                    <label className="mct-check" id="enHideAllWrap">
                      <input type="checkbox" id="enHideAll" checked={hideAll} disabled={s.ver === 0} onChange={e => setHideAll(e.target.checked)} />
                      {' '}Hide the whole tooltip{' '}<span className="mct-dim" id="enHideAllNote">{s.ver === 0 ? '1.20.5 and newer only' : 'nothing shows on hover, not even the name'}</span>
                    </label>
                  </div>
                </div>
              </div>
              <aside className="mct-out" aria-label="Result">
                <div className="mct-tip" id="enTip" aria-hidden="true">
                  {/* A named head previews that player's face (mc-heads.net, same as the skin tools); Steve if it fails. */}
                  {owner
                    ? <img key={owner} src={headFail === owner ? icon('player_head') : 'https://mc-heads.net/avatar/' + owner + '/48'} alt="" onError={() => setHeadFail(owner)} />
                    : <img src={icon(itemId)} alt="" />}
                  {hideAll ? <div><span>No tooltip on hover</span></div> : (
                    <div>
                      <b style={name && bold ? { color: '#' + col } : { color: '#' + col, fontWeight: 400 }}>{name || itemName}</b>
                      {hideE ? null : picked.map(e => <span key={e.id} className={curse(e.id) ? 'is-curse' : ''}>{e.name + ' ' + (ROMAN[s.ench[e.id]] || String(s.ench[e.id]))}</span>)}
                      {lore.map((l, i) => <span key={'l' + i} className="is-lore">{l}</span>)}
                      {mods.length ? <>
                        <span className="is-gap">{SLOTS.find(sl => sl[0] === s.slot)![2]}</span>
                        {mods.map(a => { const v = s.attrs[a[0]]; return <span key={a[0]} className={v < 0 ? 'is-curse' : 'is-unb'}>{(v < 0 ? '' : '+') + v + ' ' + a[1]}</span>; })}
                      </> : null}
                      {unb ? <span className="is-unb">Unbreakable</span> : null}
                    </div>
                  )}
                </div>
                <div className="mch-term mct-term">
                  <code className="mct-code" id="enCmd">{cmd}</code>{' '}
                  <div className="mct-term-foot">
                    <span className="mct-meta" id="enMeta" role="status" aria-live="polite">{cmd.length + ' characters'}{cmd.length > 256 ? <>{' '}<span className="mch-term-flags"><em className="is-block">Command block only</em></span></> : null}</span>{' '}
                    <CopyBtn id="enCopy" text={cmd} aria-label="Copy the command" />
                  </div>
                </div>
                <p className="mct-note" id="enNote">{notes.join(' ')}</p>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
