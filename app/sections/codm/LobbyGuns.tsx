// The lobby's gun sections (ported from codm-lobby.js, Nov 14 2026):
//   The Armory   the Gunsmith's weapon select: class tabs on top; the picked gun's stat card beside the
//                class's rack (fastest first). Phones: the rack is a swipe row above the card.
//   Meta builds  every build read off a real Gunsmith screenshot (codm-guns.json entries with an
//                `attachments` block), slot by slot, then the doors to Attachments and Loadouts.
//   Time to kill the 10 fastest guns at the picked range (Gun Stats' maths: MP, base gun, 100 HP, chest
//                or head); beside it the arsenal by class (a tile jumps The Armory to that class) and the
//                wiki's latest stat changes.
// Every number is read from a data file; a source that fails hides its part, never a made-up fallback.
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { TYPES } from './builds';
import { ARROW, Key, LOCK, RETICLE, Sec, useTouchLock } from './LobbyParts';
import { changeText, logDay, ttk, type Change, type Gun, type Kill } from './ttk';
import { num, pad, u } from './util';

// q = Gun Stats' ?type= code
export const CLASSES = [
  { cls: 'ar', q: 'ar', name: 'Assault rifles', one: 'Assault rifle', tile: 'Assault' },
  { cls: 'smg', q: 'sm', name: 'SMGs', one: 'SMG' },
  { cls: 'sr', q: 'sr', name: 'Snipers', one: 'Sniper' },
  { cls: 'lmg', q: 'lm', name: 'LMGs', one: 'LMG' },
  { cls: 'sg', q: 'sg', name: 'Shotguns', one: 'Shotgun' },
  { cls: 'marksman', q: 'ma', name: 'Marksman', one: 'Marksman' },
];
const classOf = Object.fromEntries(CLASSES.map(c => [c.cls, c]));
// codm-guns.json types, as the build cards name them
const TYPE_ONE: Record<string, string> = Object.fromEntries(TYPES.map(t => [t[0], t[3]]));
interface Build { name: string; type: string; img: string; desc: string; modes?: string[]; code?: string; attachments?: Record<string, string> }
// our own Gunsmith crops (the hero's row uses them too); other guns use the file's picture
const CROPS: Record<string, string> = { uss9: 'uss9', ak117: 'ak117', krm262: 'krm262', tundra: 'tundra' };
const RANGES = [5, 10, 20, 35, 50];

const norm = (s: string) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const fire = (s?: string | null) => (s ? s.toLowerCase().replace(/^./, c => c.toUpperCase()) : '');
/** At 10 m, chest: the order every list here uses. */
export const close = (g: Gun) => ttk(g, 10, 'chest');
/** Fastest first at 10 m (guns with no TTK last), then the faster fire rate, then A-Z. */
export const order = (a: Gun, b: Gun) => {
  const x = close(a), y = close(b);
  if (x.ms == null || y.ms == null) return Number(x.ms == null) - Number(y.ms == null) || a.name.localeCompare(b.name);
  return x.ms - y.ms || (b.rpm || 0) - (a.rpm || 0) || a.name.localeCompare(b.name);
};
const Pic = ({ g, cls }: { g: Gun; cls?: string }) => (g.img ? <img className={cls || ''} src={u(g.img)} alt="" loading="lazy" decoding="async" /> : null);
export const firstOf = (guns: Gun[], cls: string) => guns.filter(g => g.cls === cls).sort(order)[0];
const buildOf = (g: Gun, builds: Build[]) => {
  const n = norm(g.name);
  return builds.find(b => norm(b.name) === n || n.endsWith(norm(b.name)));
};

export interface Arm { cls: string; id: string; mode: 'mp' | 'br' }

/* ---- The Armory ---- */

export function Armory({ guns, builds, arm, setArm }: { guns: Gun[] | null; builds: Build[]; arm: Arm; setArm: (a: Arm) => void }) {
  const rack = useRef<HTMLDivElement>(null);
  const spot = useRef<HTMLElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const none = guns && !guns.length;
  // the AK117 (picked first) can be far down a long class: show the picked tile, once
  useEffect(() => {
    const sel = guns && rack.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (sel) rack.current!.scrollTop = Math.max(0, sel.offsetTop - 8);
  }, [guns]);

  const g = guns?.find(x => x.id === arm.id);
  const list = g ? guns!.filter(x => x.cls === arm.cls).sort(order) : [];
  const pick = (cls: string) => setArm({ ...arm, cls, id: firstOf(guns!, cls).id });
  const keys = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = CLASSES.findIndex(c => c.cls === arm.cls);
    const n = CLASSES[(i + (e.key === 'ArrowRight' ? 1 : CLASSES.length - 1)) % CLASSES.length].cls;
    pick(n);
    tabs.current?.querySelector<HTMLElement>(`[data-cls="${n}"]`)?.focus();
  };

  return (
    <Sec id="armory" cls="cl-sec--v" titleId="clArmTitle" title="The Armory"
      say="Pick a class, then a gun, to see its fire rate, damage drop-off and how fast it drops someone. Facts from the wiki, not a sales pitch."
      keys={<Key href="/call-of-duty-mobile/gun-stats">Compare guns</Key>}>
      <div className="cl-tabs" id="clClassTabs" role="tablist" aria-label="Weapon class" ref={tabs} hidden={!!none} onKeyDown={keys}>
        {g && CLASSES.map(c => (
          <button key={c.cls} type="button" className="cl-tab" role="tab" data-cls={c.cls} aria-selected={c.cls === arm.cls}
            onClick={() => c.cls !== arm.cls && pick(c.cls)}>{c.name}<i>{guns!.filter(x => x.cls === c.cls).length}</i></button>
        ))}
      </div>
      <div className="cl-arm" id="clArm" hidden={!!none}>
        <article className="cl-spot" id="clSpot" aria-live="polite" ref={spot}>
          {g && <Spot g={g} list={list} build={buildOf(g, builds)} mode={arm.mode} setMode={mode => setArm({ ...arm, mode })} />}
        </article>
        <div className="cl-rack-wrap">
          <p className="cl-label" id="clRackLabel">{g && <>{list.length} {classOf[arm.cls].name} <span>fastest first, 10 m</span></>}</p>
          <div className="cl-rack" id="clRack" ref={rack}>
            {list.map(x => {
              const t = close(x);
              return (
                <button key={x.id} type="button" className="cl-gun" data-id={x.id} aria-pressed={x.id === arm.id}
                  onClick={() => {
                    setArm({ ...arm, id: x.id });
                    // phones: the card sits above the rack; bring it back into view
                    if (matchMedia('(max-width: 970px)').matches) spot.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                  }}>
                  <span className="cl-gun-pic"><Pic g={x} /></span><b>{x.name}</b><small>{t.ms != null ? (t.shots === 1 ? 'One shot' : `${t.ms} ms`) : 'No TTK'}</small>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <p className="cl-empty" id="clArmEmpty" hidden={!none}>The gun list couldn't load right now. Try again in a moment.</p>
    </Sec>
  );
}

const Well = ({ k, v, unit }: { k: string; v: ReactNode; unit: ReactNode }) => <span><small>{k}</small><b>{v}</b><em>{unit}</em></span>;

/** The picked gun's stat card. */
function Spot({ g, list, build, mode: want, setMode }: { g: Gun; list: Gun[]; build?: Build; mode: 'mp' | 'br'; setMode: (m: 'mp' | 'br') => void }) {
  const t = close(g);
  const th = ttk(g, 10, 'head');
  const modes = (['mp', 'br'] as const).filter(m => g[m]?.dmg?.length);
  const mode = modes.includes(want) ? want : modes[0] || 'mp';
  // the picked mode carries over to the next gun, as it did
  useEffect(() => { if (mode !== want) setMode(mode); }, [mode, want, setMode]);
  const m = g[mode];
  return (
    <>
      <div className="cl-spot-top">
        <span className="cl-tag">{classOf[g.cls].one}</span>
        {g.fire && <span className="cl-chip">{fire(g.fire)}</span>}
        <span className="cl-spot-n">{pad(list.indexOf(g) + 1)} / {pad(list.length)}</span>
      </div>
      <h3 className="cl-spot-name">{g.name}</h3>
      <div className="cl-spot-well">{LOCK}<Pic g={g} />{RETICLE}</div>
      <div className="cl-stats">
        <Well k="Fire rate" v={g.rpm ? g.rpm : '–'} unit={g.rpm ? 'rpm' : 'not on the wiki'} />
        <Well k="Magazine" v={g.mag ? g.mag : '–'} unit={g.mag ? 'rounds' : 'not on the wiki'} />
        <Well k="Reload" v={g.reload ? <>{num(g.reload)}<i>s</i></> : '–'} unit={g.reloadEmpty ? `${num(g.reloadEmpty)} s when empty` : g.reload ? 'with rounds left' : 'not on the wiki'} />
        <KillWell t={t} th={th} />
      </div>
      {m?.dmg?.length ? <Drop m={m} mode={mode} modes={modes} setMode={setMode} /> : <div className="cl-range"><p className="cl-none">The wiki has no damage numbers for this gun yet.</p></div>}
      <div className="cl-spot-keys">
        {build && <a className={'cl-key ' + (build.attachments ? 'cl-key--red' : '')} href={u('/call-of-duty-mobile/attachments?q=' + encodeURIComponent(build.name))}>{build.attachments ? 'Verified build' : 'Build'}</a>}
        {g.mp && g.rpm && <a className="cl-key" href={u('/call-of-duty-mobile/gun-stats?vs=' + g.id)}>Full stats</a>}
        {/^https:\/\/callofduty\.fandom\.com\//.test(g.url) && <a className="cl-link" href={g.url} target="_blank" rel="noopener">Wiki page</a>}
      </div>
    </>
  );
}

const KillWell = ({ t, th }: { t: Kill; th: Kill }) =>
  t.ms != null
    ? <Well k="Kill at 10 m" v={t.shots === 1 ? '1' : <>{t.ms}<i>ms</i></>} unit={t.shots === 1 ? 'one shot, chest' : `${t.shots} shots` + (th.ms != null && th.ms < t.ms ? ` · ${th.ms} ms head` : '')} />
    : <Well k="Kill at 10 m" v="–" unit={t.no} />;

/** Damage by range: one segment per step, widths = the metres it covers (the last one = 15 m past its start). */
function Drop({ m, mode, modes, setMode }: { m: NonNullable<Gun['mp']>; mode: 'mp' | 'br'; modes: Array<'mp' | 'br'>; setMode: (m: 'mp' | 'br') => void }) {
  const at = m.at;
  const segs = m.dmg.length === 1
    ? [{ d: m.dmg[0], w: 1, r: 'Every range' }]
    : at && at.length === m.dmg.length - 1
      ? m.dmg.map((d, i) => {
        const a = i ? at[i - 1] : 0;
        const z = i < at.length ? at[i] : a + 15;
        return { d, w: z - a, r: i < at.length ? `${num(a)}–${num(z)} m` : `${num(a)} m+` };
      })
      : m.dmg.map(d => ({ d, w: 1, r: '' }));
  const mult = [m.chest != null ? `Chest ×${m.chest}` : '', m.head != null ? `Head ×${m.head}` : ''].filter(Boolean).join(' · ');
  return (
    <div className="cl-range">
      <div className="cl-range-head">
        <p className="cl-label">Damage by range <span>{mult || 'per bullet'}</span></p>
        {modes.length > 1
          ? <div className="cl-seg cl-seg--sm" role="group" aria-label="Mode">{modes.map(x => <button key={x} type="button" className="cl-tab" data-mode={x} aria-pressed={x === mode} onClick={() => setMode(x)}>{x.toUpperCase()}</button>)}</div>
          : <span className="cl-chip">{mode.toUpperCase()}</span>}
      </div>
      <div className="cl-drop">
        {segs.map((s, i) => (
          <span key={i} style={{ flex: `${s.w} 1 0` }} className={i === 0 ? 'is-top' : undefined}><b>{s.d}{(m.pellets ?? 0) > 1 && <i>×{m.pellets}</i>}</b><small>{s.r}</small></span>
        ))}
      </div>
    </div>
  );
}

/* ---- Meta builds ---- */

export function Builds({ builds, wiki }: { builds: Build[] | null; wiki: Gun[] | null }) {
  const box = useRef<HTMLDivElement>(null);
  const ready = builds && wiki;
  const verified = (builds || []).filter(b => b.attachments);
  useTouchLock(box, '.cl-build', ready && verified.length);
  // the doors' counts: guns with a build in that mode, and how many are verified
  const manifest = (mode: string, fallback: string) => {
    const list = (ready ? builds : []).filter(g => (g.modes || []).includes(mode));
    const v = list.filter(g => g.attachments).length;
    return list.length ? `${list.length} guns` + (v ? ` · ${v} verified` : '') : fallback;
  };
  return (
    <Sec id="builds" titleId="clBuildsTitle" title="Meta builds"
      say="Each build was copied off a real Gunsmith screen, one slot at a time. Open one, put it together and go ruin someone's streak."
      keys={<Key href="/call-of-duty-mobile/attachments">All builds</Key>}>
      <div className="cl-builds" id="clBuilds" ref={box} hidden={!!ready && !verified.length}>
        {ready && verified.map((b, i) => {
          const n = norm(b.name);
          const w = wiki.find(g => norm(g.name) === n || norm(g.name).endsWith(n));
          const src = CROPS[n] ? `/images/codm/guns/${CROPS[n]}.webp` : b.img || w?.img || '';
          const t: Partial<Kill> = w ? close(w) : {};
          const meta = w ? [w.rpm ? `${w.rpm} rpm` : '', w.mag ? `${w.mag} rounds` : '', t.ms != null ? (t.shots === 1 ? 'one shot' : `${t.ms} ms at 10 m`) : ''].filter(Boolean).join(' · ') : '';
          return (
            <a key={b.name} className="cl-build" href={u('/call-of-duty-mobile/attachments?q=' + encodeURIComponent(b.name))}>
              {LOCK}
              <span className="cl-build-top"><span className="cl-build-slot">{pad(i + 1)}</span><span className="cl-tag">{TYPE_ONE[b.type] || b.type}</span><span className="cl-modes">{(b.modes || []).map(m => (m === 'battleroyale' ? 'BR' : 'MP')).join(' · ')}</span></span>
              <span className="cl-build-well">{src && <img src={u(src)} alt="" loading="lazy" decoding="async" />}{RETICLE}</span>
              <span className="cl-build-name">{b.name}</span>
              {meta && <span className="cl-build-meta">{meta}</span>}
              <ul className="cl-att">{Object.entries(b.attachments!).map(([k, v]) => <li key={k}><small>{k}</small><span>{v}</span></li>)}</ul>
              <span className="cl-go">Open build{ARROW}</span>
            </a>
          );
        })}
      </div>
      <nav className="cl-doors" aria-label="Builds and loadouts">
        <Door href="/call-of-duty-mobile/attachments?mode=multiplayer" name="MP attachments" small={manifest('multiplayer', 'Multiplayer builds')} manifest="multiplayer"
          icon={<><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="1.5" /><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4" /></>} />
        <Door href="/call-of-duty-mobile/attachments?mode=battleroyale" name="BR attachments" small={manifest('battleroyale', 'Battle Royale builds')} manifest="battleroyale"
          icon={<><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>} />
        <Door href="/call-of-duty-mobile/loadouts" name="Loadouts" small="Primary, secondary, perks, lethal, tactical"
          icon={<><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></>} />
      </nav>
    </Sec>
  );
}

const Door = ({ href, name, small, manifest, icon }: { href: string; name: string; small: string; manifest?: string; icon: ReactNode }) => (
  <a className="cl-door" href={u(href)}>
    <span className="cl-door-ico" aria-hidden="true"><svg viewBox="0 0 24 24">{icon}</svg></span>
    <span className="cl-door-txt"><b>{name}</b><small data-manifest={manifest}>{small}</small></span>
    <svg className="cl-door-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg>
  </a>
);

/* ---- Time to kill ---- */

export function TimeToKill({ guns, log, onClass }: { guns: Gun[] | null; log: { changes?: Change[] } | null; onClass: (cls: string) => void }) {
  const [race, setRace] = useState({ m: 10, hit: 'chest', swaps: 0 });
  const set = (x: Partial<typeof race>) => setRace(r => ({ ...r, ...x, swaps: r.swaps + 1 }));
  const ready = guns && guns.length > 0;
  const rows = ready
    ? guns.map(g => [g, ttk(g, race.m, race.hit)] as const)
      .filter(([, t]) => t.ms != null && t.shots! > 1)
      .sort((a, b) => a[1].ms! - b[1].ms! || (b[0].rpm || 0) - (a[0].rpm || 0))
      .slice(0, 10)
    : [];
  const q = `&m=${race.m}` + (race.hit === 'head' ? '&hit=head' : '');
  const changes = (log && log.changes) || [];
  return (
    <Sec id="ttk" titleId="clTtkTitle" title="Time to kill" hidden={!!guns && !guns.length}
      say="The ten fastest killers at the range you pick, base guns against 100 health. The gun's only half of it, the other half is you hitting your shots."
      keys={<Key href="/call-of-duty-mobile/gun-stats">Gun stats</Key>}>
      <div className="cl-race" id="clRace">
        <div className="cl-box cl-board">
          <div className="cl-board-bar">
            <div className="cl-seg" id="clRange" role="group" aria-label="Distance">
              {ready && RANGES.map(m => <button key={m} type="button" className="cl-tab" data-m={m} aria-pressed={m === race.m} onClick={() => set({ m })}>{m} m</button>)}
            </div>
            <div className="cl-seg" id="clHit" role="group" aria-label="Hit zone">
              {(['chest', 'head'] as const).map(h => <button key={h} type="button" className="cl-tab" data-hit={h} aria-pressed={race.hit === h} onClick={() => ready && set({ hit: h })}>{h === 'chest' ? 'Chest' : 'Head'}</button>)}
            </div>
          </div>
          {/* a new key = the swap animation plays again */}
          <ol key={race.swaps} className={'cl-ladder' + (race.swaps ? ' is-swap' : '')} id="clLadder">
            {rows.map(([g, t], i) => (
              <li key={g.id}>
                <a href={u(`/call-of-duty-mobile/gun-stats?vs=${g.id}${q}`)} className={i === 0 ? 'is-first' : undefined}>
                  <span className="cl-place">{pad(i + 1)}</span><span className="cl-l-pic"><Pic g={g} /></span>
                  <span className="cl-l-name"><b>{g.name}</b><small>{classOf[g.cls].one} · {g.rpm} rpm</small></span>
                  <span className="cl-pips" title={`${t.shots} shots`} aria-label={`${t.shots} shots`}>{t.shots! <= 12 ? Array.from({ length: t.shots! }, (_, k) => <i key={k}></i>) : <em>{t.shots}</em>}</span>
                  <span className="cl-ms"><b>{t.ms}</b>ms</span>
                </a>
              </li>
            ))}
          </ol>
          <p className="cl-note" id="clLadderNote">{ready && `Multiplayer, base guns, ${race.hit} hits, 100 health. One-shot guns, shotguns and burst guns are left out.`}</p>
        </div>
        <div className="cl-race-side">
          <div className="cl-box">
            <p className="cl-label">The arsenal <span id="clArsenalN">{ready && `${guns.length} guns · ${guns.filter(g => g.mp && g.rpm).length} with stats`}</span></p>
            <div className="cl-classes" id="clClasses">
              {ready && CLASSES.map(c => {
                const list = guns.filter(g => g.cls === c.cls);
                const best = list.slice().sort(order)[0];
                return (
                  <button key={c.cls} type="button" className="cl-class" data-go={c.cls} onClick={() => onClass(c.cls)}>
                    <span className="cl-class-pic">{best && <Pic g={best} />}</span><b>{list.length}</b><span>{c.tile || c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="cl-box cl-log">
            <p className="cl-label">Wiki changes <span>buffs, nerfs, new guns</span></p>
            <ol id="clLog">
              {ready && (changes.length
                ? changes.slice(0, 6).map((c, i) => <li key={i}><span className="cl-when">{logDay(c.day)}</span><span><b>{c.gun}</b><small>{changeText(c)}</small></span></li>)
                : <li><span><b>Nothing yet</b><small>When the wiki changes a gun's numbers, the change shows here the next day.</small></span></li>)}
            </ol>
            <Key href="/call-of-duty-mobile/gun-stats#changes">Every change</Key>
          </div>
        </div>
      </div>
    </Sec>
  );
}

