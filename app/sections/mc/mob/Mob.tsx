// /minecraft/tools/mob. The mob summon generator: every mob with a spawn egg, its attributes and own
// options, gear on a paper doll, effects, riders, drops and a 3D preview, written out as /summon, a
// spawn egg, a spawner or Bedrock /summon.
// The page is far bigger than the other tools (about 3,000 lines of behaviour with nested editors and
// dialogs), so it keeps its tested engine: React draws the page once and mob/engine.ts runs it, the
// same way the old page did. Nothing on this page re-renders through React.
import { useEffect } from 'react';
import { ToolPage } from '../Hero';
import { mountMob } from './engine';

export function Mob() {
  useEffect(() => mountMob(), []);
  return (
    <ToolPage title="Mob" sub="Generator.">
        <div className="mch-frame mt-wrap">
          {/* MOB SUMMON (Oct 13 2026): mc-mob.js + mc-mobs.json (mobs, default attributes and effects
               read from the 26.3 game files). 3D preview: mc-mob3d.js. */}
          <section className="mt-app" id="mc-tool" aria-label="Mob summon generator">
            <div className="mt-box mt-set">
              {/* Build bar (moved into the settings box Oct 19): the current mob (a button: egg in an
                   inventory slot) and Share / Reset. "Change mob" opens the mob picker dialog (#mtPickDlg).
                   A rider's Edit moves .mt-set into #mtRiderDlg, so the dialog hides this bar. */}
              <div className="mt-picker" role="group" aria-label="Mob">
                <div className="mt-pick-row">
                  <button type="button" className="mt-pick-toggle" id="mtPickToggle" aria-haspopup="dialog" aria-controls="mtPickDlg">
                    <span className="mt-well">
                      <img id="mtPickEgg" src="/minecrafticons/eggs/villager.png" alt="" width="32" height="32" />
                    </span>
                    {' '}
                    <span className="mt-pick-cur" id="mtPickCur" />
                    {' '}
                    <span className="mt-pick-act">
                      <span>Change mob</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 8h13l-3-3M20 16H7l3 3" />
                      </svg>
                    </span>
                  </button>
                  {' '}
                  <div className="mt-pick-acts">
                    <button type="button" className="mt-btn" id="mtShare">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
                        <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
                      </svg>
                      <span>Share build</span>
                    </button>
                    {' '}
                    <button type="button" className="mt-btn" id="mtReset">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5" />
                        <path d="M3.5 3.5v5h5" />
                      </svg>
                      <span>Reset</span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="mch-tabs mt-tabs" role="tablist" aria-label="Mob settings">
                <button type="button" className="mch-tab is-on" role="tab" id="mtTabDet" aria-selected="true" aria-controls="mtPanDet">
                  <img src="/minecrafticons/items/name_tag.png" alt="" width="20" height="20" />
                  <span>Details</span>
                </button>
                {' '}
                <button type="button" className="mch-tab" role="tab" id="mtTabTr" aria-selected="false" aria-controls="mtPanTr" tabIndex={-1} hidden>
                  <img src="/minecrafticons/items/emerald.png" alt="" width="20" height="20" />
                  <span>Trades</span>
                  <b className="mt-n" id="mtNTr" />
                </button>
                {' '}
                <button type="button" className="mch-tab" role="tab" id="mtTabSt" aria-selected="false" aria-controls="mtPanSt" tabIndex={-1}>
                  <img src="/minecrafticons/gui/heart_full.png" alt="" width="20" height="20" />
                  <span>Stats</span>
                  <b className="mt-n" id="mtNSt" />
                </button>
                {' '}
                <button type="button" className="mch-tab" role="tab" id="mtTabGr" aria-selected="false" aria-controls="mtPanGr" tabIndex={-1}>
                  <img src="/minecrafticons/items/iron_chestplate.png" alt="" width="20" height="20" />
                  <span>Gear</span>
                  <b className="mt-n" id="mtNGr" />
                </button>
                {' '}
                <button type="button" className="mch-tab" role="tab" id="mtTabFx" aria-selected="false" aria-controls="mtPanFx" tabIndex={-1}>
                  <img src="/minecrafticons/items/potion.png" alt="" width="20" height="20" />
                  <span>Effects</span>
                  <b className="mt-n" id="mtNFx" />
                </button>
              </div>
              {/* Details: the picked mob's own options first, then name, behaviour, extras. */}
              <div className="mt-pan" id="mtPanDet" role="tabpanel" aria-labelledby="mtTabDet">
                <div className="mt-stack" id="mobBasics">
                  <fieldset className="mt-fs" id="mobOptsWrap">
                    <legend className="mt-lg" id="mobOptsH">Options</legend>
                    <div className="mt-optset" id="mobOpts" />
                  </fieldset>
                  {/* Name tag editor (Oct 18): style buttons (each wears its § code), the name typed in its
                       own colour and style, then the colour tray. Styles cover the whole name. */}
                  <fieldset className="mt-fs">
                    <legend className="mt-lg">Name tag</legend>
                    <div className="mt-ned">
                      <div className="mt-ned-bar" id="mobNameFmt" role="group" aria-label="Name style">
                        <button type="button" className="mt-ned-b" data-fmt="bold" data-code="l" aria-pressed="false" title="Bold">
                          <b>B</b>
                        </button>
                        {' '}
                        <button type="button" className="mt-ned-b" data-fmt="italic" data-code="o" aria-pressed="false" title="Italic">
                          <i>I</i>
                        </button>
                        {' '}
                        <button type="button" className="mt-ned-b" data-fmt="underlined" data-code="n" aria-pressed="false" title="Underline">
                          <u>U</u>
                        </button>
                        {' '}
                        <button type="button" className="mt-ned-b" data-fmt="strikethrough" data-code="m" aria-pressed="false" title="Strikethrough">
                          <s>S</s>
                        </button>
                        {' '}
                        <button type="button" className="mt-ned-b mt-ned-obf" data-fmt="obfuscated" data-code="k" aria-pressed="false" title="Scrambled (the letters keep changing)">
                          <span aria-hidden="true">?#</span>
                          <span className="mt-vh">Scrambled</span>
                        </button>
                        {' '}
                        <span className="mt-ned-sep" aria-hidden="true" />
                        {' '}
                        <label className="mt-ned-t" title="Always show the name, not only when you look at the mob">
                          <input type="checkbox" id="mobShowName" />
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                          <span>Always show</span>
                        </label>
                        {' '}
                        <button type="button" className="mt-ned-b mt-ned-clear" id="mobNameClear" title="Clear the style and colour">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M5 6h11M10.5 6l-3 12M15 14l5 5M20 14l-5 5" />
                          </svg>
                          <span className="mt-vh">Clear style</span>
                        </button>
                      </div>
                      {' '}
                      <input className="mt-ned-in" id="mobName" type="text" maxLength={50} placeholder="Type a name…" spellCheck="false" aria-label="Name" />
                      {' '}
                      <div className="mt-ned-pal">
                        <span className="mt-l" id="mtColL">Colour</span>
                        {' '}
                        <div className="mt-sws" id="mobNameColor" role="group" aria-labelledby="mtColL" />
                      </div>
                    </div>
                    {/* Names the game treats specially (mc-mob.js TRICKS): one click names the mob. */}
                    <div className="mt-tricks" id="mobTricks" role="group" aria-label="Name tricks" />
                  </fieldset>
                  <fieldset className="mt-fs">
                    <legend className="mt-lg">Behaviour</legend>
                    <div className="mt-grid3">
                      <label className="mt-tg">
                        <input type="checkbox" data-flag="PersistenceRequired" />
                        <span className="mt-sw" aria-hidden="true" />
                        Never despawns
                      </label>
                      {' '}
                      <label className="mt-tg">
                        <input type="checkbox" data-flag="NoAI" />
                        <span className="mt-sw" aria-hidden="true" />
                        No AI (stands still)
                      </label>
                      {' '}
                      <label className="mt-tg">
                        <input type="checkbox" data-flag="Invulnerable" />
                        <span className="mt-sw" aria-hidden="true" />
                        Can't be hurt
                      </label>
                      {' '}
                      <label className="mt-tg">
                        <input type="checkbox" data-flag="Silent" />
                        <span className="mt-sw" aria-hidden="true" />
                        Silent
                      </label>
                      {' '}
                      <label className="mt-tg">
                        <input type="checkbox" data-flag="Glowing" />
                        <span className="mt-sw" aria-hidden="true" />
                        Glowing outline
                      </label>
                      {' '}
                      <label className="mt-tg">
                        <input type="checkbox" data-flag="NoGravity" />
                        <span className="mt-sw" aria-hidden="true" />
                        No gravity
                      </label>
                      {' '}
                      <label className="mt-tg">
                        <input type="checkbox" data-flag="CanPickUpLoot" />
                        <span className="mt-sw" aria-hidden="true" />
                        Picks up items
                      </label>
                      {' '}
                      <label className="mt-tg">
                        <input type="checkbox" data-flag="LeftHanded" />
                        <span className="mt-sw" aria-hidden="true" />
                        Left handed
                      </label>
                      {' '}
                      <label className="mt-tg">
                        <input type="checkbox" data-flag="FallFlying" />
                        <span className="mt-sw" aria-hidden="true" />
                        Gliding (elytra pose)
                      </label>
                      {' '}
                      <label className="mt-tg">
                        <input type="checkbox" data-flag="HasVisualFire" />
                        <span className="mt-sw" aria-hidden="true" />
                        Looks on fire (no damage)
                      </label>
                      {' '}
                      <label className="mt-tg">
                        <input type="checkbox" data-flag="OnGround" />
                        <span className="mt-sw" aria-hidden="true" />
                        On ground
                      </label>
                    </div>
                  </fieldset>
                  {/* Extra (Oct 19 adds): death loot table (suggestions from mc-mob-lists.json), air, freezing,
                       facing and a push. data-x inputs write s.x (mc-mob.js XKEYS). */}
                  <fieldset className="mt-fs" id="mobExtra">
                    <legend className="mt-lg">Extra</legend>
                    <div className="mt-grid3 mt-opts">
                      <div className="mt-f">
                        <label className="mt-l" htmlFor="mobHealth">
                          Health now{' '}
                          <span className="mt-u">half hearts</span>
                        </label>
                        <input className="mt-in" id="mobHealth" type="number" min="1" step="any" placeholder="Full" />
                      </div>
                      <div className="mt-f">
                        <label className="mt-l" htmlFor="mobFire">
                          On fire for{' '}
                          <span className="mt-u">seconds</span>
                        </label>
                        <input className="mt-in" id="mobFire" type="number" min="0" placeholder="0" />
                      </div>
                      <div className="mt-f">
                        <label className="mt-l" htmlFor="mobTags">
                          Tags{' '}
                          <span className="mt-u">for /tag and selectors</span>
                        </label>
                        <input className="mt-in" id="mobTags" type="text" placeholder="boss arena1" spellCheck="false" />
                      </div>
                      <div className="mt-f mt-f--wide">
                        <label className="mt-l" htmlFor="mobLoot">
                          Drops when killed{' '}
                          <span className="mt-u">a loot table, blank = its own drops</span>
                        </label>
                        {' '}
                        <div className="mt-loot">
                          <input className="mt-in" id="mobLoot" type="text" list="mobLootList" placeholder="entities/wither_skeleton" spellCheck="false" autoComplete="off" />
                          <button type="button" className="mt-link" id="mobLootNone">No drops</button>
                        </div>
                        <datalist id="mobLootList" />
                      </div>
                      <div className="mt-f">
                        <label className="mt-l" htmlFor="mobAir">
                          Air{' '}
                          <span className="mt-u">300 = full</span>
                        </label>
                        <input className="mt-in" id="mobAir" data-x="air" type="number" step="1" placeholder="300" />
                      </div>
                      <div className="mt-f">
                        <label className="mt-l" htmlFor="mobFrozen">
                          Frozen{' '}
                          <span className="mt-u">ticks, 140 = fully</span>
                        </label>
                        <input className="mt-in" id="mobFrozen" data-x="frozen" type="number" min="0" step="1" placeholder="0" />
                      </div>
                      <div className="mt-f">
                        <span className="mt-l" id="mobRotL">
                          Facing{' '}
                          <span className="mt-u">0 = south, tilt -90 up to 90 down</span>
                        </span>
                        {' '}
                        <div className="mt-time" role="group" aria-labelledby="mobRotL">
                          <label>
                            <input className="mt-in" id="mobYaw" data-x="yaw" type="number" step="any" placeholder="0" aria-label="Facing, degrees (0 = south)" />
                            <span>deg</span>
                          </label>
                          {' '}
                          <label>
                            <input className="mt-in" id="mobPitch" data-x="pitch" type="number" min="-90" max="90" step="any" placeholder="0" aria-label="Head tilt, degrees (-90 up, 90 down)" />
                            <span>tilt</span>
                          </label>
                        </div>
                      </div>
                      <div className="mt-f mt-f--wide">
                        <span className="mt-l" id="mobMotL">
                          Launch it{' '}
                          <span className="mt-u">blocks per tick, y = up</span>
                        </span>
                        {' '}
                        <div className="mt-time mt-time--3" role="group" aria-labelledby="mobMotL">
                          <label>
                            <span>x</span>
                            <input className="mt-in" data-x="mx" type="number" step="any" placeholder="0" aria-label="Launch speed east (x)" />
                          </label>
                          {' '}
                          <label>
                            <span>y</span>
                            <input className="mt-in" data-x="my" type="number" step="any" placeholder="0" aria-label="Launch speed up (y)" />
                          </label>
                          {' '}
                          <label>
                            <span>z</span>
                            <input className="mt-in" data-x="mz" type="number" step="any" placeholder="0" aria-label="Launch speed south (z)" />
                          </label>
                        </div>
                      </div>
                    </div>
                  </fieldset>
                </div>
              </div>
              {/* Stats: tick rows. Typing an amount ticks the row; the game default sits on the right. */}
              <div className="mt-pan" id="mtPanSt" role="tabpanel" aria-labelledby="mtTabSt" hidden>
                <div className="mt-bar">
                  <p className="mt-hint">Tick a stat to change it. The game's default is on the right.</p>
                  <button type="button" className="mt-link" id="mobAttrClear">Clear all</button>
                </div>
                <ul className="mt-ticks" id="mobAttrs" />
                <p className="mt-note" id="mobRandom" hidden>This mob rolls its own health, speed and jump when it spawns.</p>
              </div>
              {/* Gear: six slots (+ saddle / body, + the drop slots), the items for the picked slot, then that item's own
                   settings. Drop slots (Oct 19) are the saddle / body slots a mob never shows: free for loot (mc-mob.js dropSlots). */}
              <div className="mt-pan" id="mtPanGr" role="tabpanel" aria-labelledby="mtTabGr" hidden>
                <div className="mt-bar">
                  <p className="mt-hint">Pick a slot, then an item for it.</p>
                  <div className="mt-acts">
                    <button type="button" className="mt-link" id="mobGear">Full best gear</button>
                    <button type="button" className="mt-link" id="mobGearClear">Clear</button>
                  </div>
                </div>
                <div className="mt-slots" id="mobDoll" role="group" aria-label="Equipment slots" />
                {/* The item editor: edits the picked slot's item, or (moved into the editor dialog) an item inside storage.
                     mc-mob.js it() is the item it works on. */}
                <div className="mt-itemed" id="mobItemEd">
                  <div className="mt-f">
                    <span className="mt-l">
                      <span id="mobPickK">Head</span>
                      :{' '}
                      <b className="mt-pick-name" id="mtPickName">nothing</b>
                    </span>
                    {' '}
                    <div className="mt-items" id="mobPick" role="group" aria-label="Item for this slot" />
                  </div>
                  {/* Dye (Oct 19): leather armor, leather horse armor and wolf armor. Undyed, the 16 dyes, or any
                     colour (the + box). mc-mob.js drawDye; written as dyed_color. */}
                  <div className="mt-f mt-dye" id="mobDyeWrap" hidden>
                    <span className="mt-l" id="mobDyeL">
                      Dye:{' '}
                      <b className="mt-pick-name" id="mobDyeV">Undyed</b>
                    </span>
                    {' '}
                    <div className="mt-dyes" id="mobDye" role="group" aria-labelledby="mobDyeL" />
                  </div>
                  {/* Trim (Oct 19): any helmet, chestplate, leggings or boots. Off until switched on, then the 18 smithing
                     templates and the 11 materials. mc-mob.js drawTrim; written as minecraft:trim, drawn on the 3D armor. */}
                  <div className="mt-f mt-trim" id="mobTrimWrap" hidden>
                    <label className="mt-tg">
                      <input type="checkbox" id="mobTrimOn" />
                      <span className="mt-sw" aria-hidden="true" />
                      Armor trim
                    </label>
                    {' '}
                    <div className="mt-stack" id="mobTrimSet" hidden>
                      <div className="mt-f">
                        <span className="mt-l" id="mobTrimPL">
                          Pattern:{' '}
                          <b className="mt-pick-name" id="mobTrimPV" />
                        </span>
                        <div className="mt-items" id="mobTrimP" role="group" aria-labelledby="mobTrimPL" />
                      </div>
                      <div className="mt-f">
                        <span className="mt-l" id="mobTrimML">
                          Material:{' '}
                          <b className="mt-pick-name" id="mobTrimMV" />
                        </span>
                        <div className="mt-items" id="mobTrimM" role="group" aria-labelledby="mobTrimML" />
                      </div>
                    </div>
                  </div>
                  {/* Player head owner (moved up out of Options, Oct 19): any Java name, looked up like "Tamed by" so you
                     see the face and whether that player exists. mc-mob.js drawOwner; the 3D head wears their skin. */}
                  <div className="mt-f mt-player" id="mobOwnerWrap" hidden>
                    <label className="mt-l" htmlFor="mobOwner">
                      Whose head{' '}
                      <span className="mt-u">any Java username</span>
                    </label>
                    {' '}
                    <div className="mt-player-in">
                      <span className="mt-well">
                        <img id="mobOwnerHead" src="/minecrafticons/items/player_head.png" alt="" width="24" height="24" />
                      </span>
                      {' '}
                      <input className="mt-in" id="mobOwner" type="text" maxLength={16} placeholder="Grian" autoComplete="off" spellCheck="false" aria-describedby="mobOwnerSt" />
                    </div>
                    {' '}
                    <small className="mt-player-st" id="mobOwnerSt" role="status" />
                  </div>
                  {/* Spawn egg (Oct 19): the mob inside it, edited like a rider (a mob frame in the editor dialog). */}
                  <div className="mt-f" id="mobEggWrap" hidden>
                    <span className="mt-l">Mob inside</span>
                    {' '}
                    <div className="mt-li mt-li--rider">
                      <button type="button" className="mt-rider" id="mobEggEdit">
                        <img id="mobEggImg" src="/minecrafticons/eggs/zombie.png" alt="" />
                        <span className="mt-rider-t">
                          <b id="mobEggName">Zombie</b>
                          <small id="mobEggSum" />
                        </span>
                        <span className="mt-rider-go">
                          Edit mob
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </span>
                      </button>
                    </div>
                  </div>
                  {/* Storage (Oct 19): chests, barrels, shulker boxes, dispensers, droppers, hoppers, crafters, bundles. A slot
                     opens that item in the editor dialog, with everything an item has (its own storage too). */}
                  <div className="mt-f mt-inv" id="mobInvWrap" hidden>
                    <div className="mt-l-row">
                      <span className="mt-l" id="mobInvL">
                        Inside:{' '}
                        <b className="mt-pick-name" id="mobInvN" />
                      </span>
                      <button type="button" className="mt-link" id="mobInvClear">Empty it</button>
                    </div>
                    <div className="mt-inv-grid" id="mobInv" role="group" aria-labelledby="mobInvL" />
                  </div>
                  {/* Fireworks (Oct 19): a rocket's flight + explosions, or a firework star's one explosion. Shapes, colours
                     and the NBT come from the firework generator (mc-firework.js McFirework, mc-dyes.js). */}
                  <div className="mt-f mt-fw" id="mobFwWrap" hidden>
                    <div className="mt-f" id="mobFwFlightWrap">
                      <span className="mt-l" id="mobFwFlightL">Flight duration</span>
                      {' '}
                      <div className="mt-seg" id="mobFwFlight" role="group" aria-labelledby="mobFwFlightL">
                        <button type="button" data-flight="1" aria-pressed="true">1</button>
                        <button type="button" data-flight="2" aria-pressed="false">2</button>
                        <button type="button" data-flight="3" aria-pressed="false">3</button>
                      </div>
                    </div>
                    <ol className="mt-fwx-list" id="mobFwEx" />
                    {' '}
                    <button type="button" className="mt-link" id="mobFwAdd">+ Add explosion</button>
                  </div>
                  <div className="mt-qty" id="mobQty">
                    <div className="mt-f">
                      <label className="mt-l" htmlFor="mobCount">Count</label>
                      <span className="mt-step">
                        <button type="button" data-step="-1" aria-label="One fewer">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6 12h12" />
                          </svg>
                        </button>
                        <input className="mt-in" id="mobCount" type="number" min="1" max="99" step="1" defaultValue="1" inputMode="numeric" />
                        <button type="button" data-step="1" aria-label="One more">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6 12h12M12 6v12" />
                          </svg>
                        </button>
                      </span>
                    </div>
                    {' '}
                    <label className="mt-f" id="mobDropWrap">
                      <span className="mt-l">Drop chance</span>
                      <span className="mt-pct">
                        <input className="mt-in" id="mobDropPct" type="number" min="0" max="100" step="0.5" placeholder="8.5" />
                        <i aria-hidden="true">%</i>
                      </span>
                    </label>
                    {' '}
                    {/* Always = a drop chance above 1 (the game writes 2.0): drops on any death, at full durability.
                       Up to 100% only drops when a player killed the mob (Mob.dropCustomDeathLoot, DropChances.isPreserved). */}
                    {' '}
                    <label className="mt-tg mt-always" id="mobAlwaysWrap">
                      <input type="checkbox" id="mobAlways" />
                      <span className="mt-sw" aria-hidden="true" />
                      <span>
                        Always drops{' '}
                        <span className="mt-u">any death, full durability</span>
                      </span>
                    </label>
                  </div>
                  <div className="mt-item" id="mobEqOpts">
                    <div className="mch-tabs mt-seg mt-subtabs" role="tablist" aria-label="Item settings">
                      <button type="button" className="mch-tab is-on" role="tab" id="mobTabEn" aria-selected="true" aria-controls="mobPanEn">
                        Enchantments
                        <b className="mt-n" id="mobEnN" />
                      </button>
                      {' '}
                      <button type="button" className="mch-tab" role="tab" id="mobTabAt" aria-selected="false" aria-controls="mobPanAt" tabIndex={-1}>
                        Attributes
                        <b className="mt-n" id="mobItAtN" />
                      </button>
                      {' '}
                      <button type="button" className="mch-tab" role="tab" id="mobTabOp" aria-selected="false" aria-controls="mobPanOp" tabIndex={-1}>Options</button>
                    </div>
                    <div className="mt-subpan" id="mobPanEn" role="tabpanel" aria-labelledby="mobTabEn">
                      <div className="mt-bar">
                        <p className="mt-hint" id="mobEnHint" />
                        <div className="mt-acts">
                          <button type="button" className="mt-link" id="mobEnMax" title="Tick everything this item takes, at its normal top level">Game max</button>
                          {' '}
                          <button type="button" className="mt-link" id="mobEn255" title="Set every ticked enchantment to level 255">Push to 255</button>
                          {' '}
                          <button type="button" className="mt-link" id="mobEnClear">Clear</button>
                        </div>
                      </div>
                      <ul className="mt-ticks" id="mobEnList" />
                    </div>
                    <div className="mt-subpan" id="mobPanAt" role="tabpanel" aria-labelledby="mobTabAt" hidden>
                      <p className="mt-hint" id="mobItAtHint" />
                      <ul className="mt-ticks" id="mobItAttrs" />
                    </div>
                    <div className="mt-subpan mt-stack" id="mobPanOp" role="tabpanel" aria-labelledby="mobTabOp" hidden>
                      <div className="mt-f">
                        <label className="mt-l" htmlFor="mobItName">
                          Item name{' '}
                          <span className="mt-u">blank = its own name</span>
                        </label>
                        <input className="mt-in" id="mobItName" type="text" maxLength={50} autoComplete="off" />
                      </div>
                      <div className="mt-grid2">
                        <label className="mt-tg" id="mobGlintWrap">
                          <input type="checkbox" id="mobGlint" />
                          <span className="mt-sw" aria-hidden="true" />
                          Enchantment glint
                        </label>
                        {' '}
                        <label className="mt-tg">
                          <input type="checkbox" id="mobUnb" />
                          <span className="mt-sw" aria-hidden="true" />
                          Unbreakable
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Trades (villager + wandering trader only, mc-mob.js drawTrades). Each trade is drawn like a
                   row of the game's trade screen: cost, second cost, arrow, the bigger result slot. The count is
                   typed into the slot's corner, where the game prints stack sizes. */}
              <div className="mt-pan" id="mtPanTr" role="tabpanel" aria-labelledby="mtTabTr" hidden>
                <p className="mt-hint">Top to bottom, as they appear in the trade list. Leave the second cost empty for a one-item trade.</p>
                <ol className="mt-trades" id="mobTrades" />
                {' '}
                <button type="button" className="mt-link mt-tr-add" id="mobTrAdd">+ Add trade</button>
              </div>
              {/* Effects + riders, one above the other (Oct 19: an effect row now has level, time and particles).
                   Particles that aren't None show on the 3D preview in the effect's colour (mc-mob3d.js). */}
              <div className="mt-pan" id="mtPanFx" role="tabpanel" aria-labelledby="mtTabFx" hidden>
                <div className="mt-stack">
                  <fieldset className="mt-fs">
                    <legend className="mt-lg">Effects</legend>
                    <ul className="mt-list" id="mobFx" />
                    {' '}
                    <select className="mt-in mt-add" id="mobFxAdd" aria-label="Add an effect" />
                  </fieldset>
                  {/* Riders and mounts (mounts Oct 19): the whole stack top first, this page's mob marked in it.
                       A mob added on top rides the highest one; one added underneath carries the lowest. The lowest
                       mount is what the command summons (mc-mob.js command0). */}
                  <fieldset className="mt-fs mt-riders" id="mobRidersWrap">
                    <legend className="mt-lg">
                      Riders and mounts{' '}
                      <span className="mt-u">top first</span>
                    </legend>
                    <ul className="mt-list" id="mobRiders" />
                    <div className="mt-grid2 mt-stack-add">
                      <button type="button" className="mt-btn" id="mobRiderAdd" aria-haspopup="dialog" aria-controls="mtPickDlg">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        <span>Put a mob on top</span>
                      </button>
                      {' '}
                      <button type="button" className="mt-btn" id="mobMountAdd" aria-haspopup="dialog" aria-controls="mtPickDlg">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        <span>Put a mob underneath</span>
                      </button>
                    </div>
                  </fieldset>
                </div>
              </div>
            </div>
            <aside className="mt-out" aria-label="Result">
              <div className="mt-box mt-prev">
                <div className="mt-stage" id="mobStage">
                  {/* mc-mob3d.js sizes the 3D view to the canvas's parent (.mt-view) and puts .no-3d on it.
                       The view starts below a strip at the top, so the name tag sits over the head like in game. */}
                  {/* is-loading: mc-mob3d.js holds a model back until its textures are in; .mt-load shows if that takes a moment. */}
                  <div className="mt-view is-3d is-loading">
                    <canvas id="mob3d" tabIndex={0} aria-label="3D preview of the mob. Use the left and right arrow keys to turn." />
                    <div className="mt-load" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className="mt-card">
                      <img className="mt-egg" id="mobEgg" alt="" />
                    </div>
                  </div>
                  {' '}
                  <b className="mt-nametag" id="mobCardName" hidden />
                  {' '}
                  <button type="button" className="mch-copy mt-qcopy" id="mobQCopy" data-copy="" aria-label="Copy the command">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                    </svg>
                    <span>Copy</span>
                  </button>
                  {' '}
                  <div className="mt-hud">
                    <span className="mt-type" id="mobCardType" />
                    {' '}
                    <span className="mt-pips" id="mobArmor" aria-hidden="true" />
                    {' '}
                    <span className="mt-pips" id="mobHearts" aria-hidden="true" />
                  </div>
                  {' '}
                  <span className="mt-drag">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" />
                      <path d="M18 3v4h-4M6 21v-4h4" />
                    </svg>
                    Drag to turn
                  </span>
                </div>
                <dl className="mt-stats" id="mobStats" />
              </div>
              <div className="mt-box mt-cmd">
                <div className="mt-seg" id="mobOut" role="group" aria-label="Command type">
                  <button type="button" data-out="summon" aria-pressed="true">Summon</button>
                  <button type="button" data-out="egg" aria-pressed="false">Spawn egg</button>
                  <button type="button" data-out="spawner" aria-pressed="false">Spawner</button>
                  <button type="button" data-out="bedrock" aria-pressed="false">Bedrock</button>
                </div>
                {' '}
                <label className="mt-ver-pick" id="mobVer">
                  <span className="mt-l">Java version</span>
                  {' '}
                  <select className="mt-in" id="mobVerSel">
                    <option value="3">1.21.5 and newer (26.x too)</option>
                    <option value="2">1.21.2 to 1.21.4</option>
                    <option value="1">1.20.5 to 1.21.1</option>
                    <option value="0">1.16 to 1.20.4</option>
                  </select>
                </label>
                {' '}
                <div className="mt-grid3 mt-sp" id="mobSpawner" hidden>
                  <label className="mt-f">
                    <span className="mt-l">Mobs per spawn</span>
                    <input className="mt-in" id="mobSpCount" type="number" min="1" placeholder="4" />
                  </label>
                  {' '}
                  <label className="mt-f">
                    <span className="mt-l">Player within</span>
                    <input className="mt-in" id="mobSpRange" type="number" min="1" placeholder="16" />
                  </label>
                  {' '}
                  <label className="mt-f">
                    <span className="mt-l">Max nearby</span>
                    <input className="mt-in" id="mobSpMax" type="number" min="1" placeholder="6" />
                  </label>
                </div>
                {' '}
                <code className="mt-code" id="mobCmd" tabIndex={0} aria-label="Command">Loading…</code>
                {' '}
                <div className="mt-meta-row">
                  <span className="mt-meta" id="mobMeta" />
                  {' '}
                  <button type="button" className="mt-more" id="mtCodeMore" aria-expanded="false" aria-controls="mobCmd" hidden>Show all</button>
                </div>
                {' '}
                <button type="button" className="mch-copy mt-copy" id="mobCopy" data-copy="" aria-label="Copy the command">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                  </svg>
                  <span>Copy</span>
                </button>
                {' '}
                <ul className="mt-notes" id="mobNotes" />
                <p className="mt-vh" id="mtLive" aria-live="polite" />
              </div>
            </aside>
          </section>
          {/* Mob picker (Oct 18): a native modal dialog -- Esc, focus trap and backdrop come free.
               Filter buttons set the group (mc-mob.js s.grp), the search narrows it, picking a mob
               changes it and closes the dialog. */}
          <dialog className="mt-box mt-dlg" id="mtPickDlg" aria-labelledby="mtPickDlgH">
            <div className="mt-dlg-head">
              <h2 className="mt-dlg-h" id="mtPickDlgH">Pick a mob</h2>
              {' '}
              <button type="button" className="mt-x mt-dlg-x" id="mtPickClose" aria-label="Close">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="mt-dlg-tools">
              <div className="mt-seg mt-filt" id="mobFilt" role="group" aria-label="Filter mobs">
                <button type="button" data-grp="" aria-pressed="true">
                  All
                  <b className="mt-fc" data-n="" />
                </button>
                <button type="button" data-grp="hostile" aria-pressed="false">
                  Hostile
                  <b className="mt-fc" data-n="hostile" />
                </button>
                <button type="button" data-grp="boss" aria-pressed="false">
                  Bosses
                  <b className="mt-fc" data-n="boss" />
                </button>
                <button type="button" data-grp="animal" aria-pressed="false">
                  Animals
                  <b className="mt-fc" data-n="animal" />
                </button>
                <button type="button" data-grp="water" aria-pressed="false">
                  Water
                  <b className="mt-fc" data-n="water" />
                </button>
                <button type="button" data-grp="other" aria-pressed="false">
                  Other
                  <b className="mt-fc" data-n="other" />
                </button>
              </div>
              {' '}
              <label className="mt-search">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="M16 16l4.5 4.5" />
                </svg>
                <input id="mobFind" type="search" placeholder="Search mobs" autoComplete="off" spellCheck="false" aria-label="Search mobs" />
              </label>
            </div>
            <div className="mt-mobs" id="mobList">
              <p className="mt-empty">Loading the mob list…</p>
            </div>
            <p className="mt-vh" id="mobListStatus" role="status" aria-live="polite" aria-atomic="true" />
          </dialog>
          {/* Item picker (Oct 19): "More" in the Gear tab. Every item in the game (mc-item-ids.json) for the armor
               and hand slots -- a mob can wear glass or hold dirt. Search narrows it, picking one fills the slot and
               closes it. The foot names the item under the pointer, like the creative inventory's tooltip. */}
          <dialog className="mt-box mt-dlg mt-idlg" id="mtItemDlg" aria-labelledby="mtItemDlgH">
            <div className="mt-dlg-head">
              <h2 className="mt-dlg-h" id="mtItemDlgH">
                Any item:{' '}
                <span id="mtItemSlot">Main hand</span>
              </h2>
              {' '}
              <button type="button" className="mt-x mt-dlg-x" id="mtItemClose" aria-label="Close">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="mt-dlg-tools mt-idlg-tools">
              <label className="mt-search">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="M16 16l4.5 4.5" />
                </svg>
                <input id="itemFind" type="search" placeholder="Search items and blocks" autoComplete="off" spellCheck="false" aria-label="Search items and blocks" aria-describedby="itemHint" />
              </label>
              {' '}
              <p className="mt-hint" id="itemHint" />
            </div>
            <div className="mt-iall" id="itemList" role="group" aria-label="Items" />
            <div className="mt-idlg-foot">
              <span className="mt-idlg-name" id="itemName" aria-hidden="true" />
              {' '}
              <span className="mt-idlg-n" id="itemCount" role="status" aria-live="polite" />
            </div>
          </dialog>
          {/* Editor dialog (Oct 19): a stack of frames (mc-mob.js pushFrame). A mob frame (rider, mount, a spawn egg's
               mob) moves the settings tabs (.mt-set) and the preview (.mt-prev) in here and points the page at that mob;
               an item frame (a slot inside storage) moves just the item editor (#mobItemEd). Back pops one frame,
               Done / Esc closes them all and moves everything back. */}
          <dialog className="mt-box mt-dlg mt-rdlg" id="mtRiderDlg" aria-labelledby="mtRiderH">
            <div className="mt-dlg-head mt-rdlg-head">
              <button type="button" className="mt-x mt-rdlg-back" id="mtRiderBack" aria-label="Back" hidden>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </button>
              {' '}
              <span className="mt-well">
                <img id="mtRiderEgg" src="/minecrafticons/eggs/zombie.png" alt="" width="28" height="28" />
              </span>
              {' '}
              <div className="mt-rdlg-who">
                <h2 className="mt-dlg-h" id="mtRiderH">Rider</h2>
                <p className="mt-rdlg-k" id="mtRiderK" />
              </div>
              {' '}
              <button type="button" className="mt-btn" id="mtRiderChange">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 8h13l-3-3M20 16H7l3 3" />
                </svg>
                <span>Change mob</span>
              </button>
              {' '}
              <button type="button" className="mt-x mt-dlg-x" id="mtRiderClose" aria-label="Close">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="mt-rdlg-body" id="mtRiderBody" />
            <div className="mt-rdlg-foot">
              <p className="mt-hint">Every change goes straight into the command.</p>
              {' '}
              <button type="button" className="mt-btn mt-btn--go" id="mtRiderDone">Done</button>
            </div>
          </dialog>
        </div>
    </ToolPage>
  );
}
