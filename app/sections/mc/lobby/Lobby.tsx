// /minecraft: the lobby, a trip through the Nether. The banner (live particles over the photo, the
// Piglin's lines, the gold barter, the live versions), the Piglin's map of every page, the item-frame wall of
// popular tools, the top 10 worlds in a portal, articles, three rows of packs, popular commands, the Java
// release history and questions.
import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { reducedMotion, u } from '../core';
import { TermRow, useCmdModal, useJson, useReveals, type Cmd } from '../hub/parts';
import { Mcf, useSwirl } from '../hub/Mcf';
import { List as _List, NewsModal, useNews } from '../hub/News';
import { useVersions, shortAgo, longAgo, type Vers } from '../hub/versions';
import { manifest, type Version } from '../core';
import { startHeroFx, fly } from './heroFx';
import { startFrames } from './frames';
import { BARTER, LINES, MODPACKS, PACKS, SHADERS, SPOTLIGHTS, TOOLS, WORLDS, type Mod, type World } from './data';

void _List;
const ARROW = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const FACE = '/images/minecraft/piglin/face.webp';
const INGOT = '/minecrafticons/items/gold_ingot.png';
const phoneNow = () => matchMedia('(max-width: 970px)').matches;

interface NavPage { name: string; link?: string; icon?: string; sub?: string; soon?: boolean }
interface NavGroup { name: string; link?: string; img?: string; pages: NavPage[] }
interface GameNav { minecraft: { groups: NavGroup[] } }

let navPromise: Promise<GameNav> | null = null;
const gameNav = (): Promise<GameNav> => (navPromise ||= fetch(u('/game-nav.json')).then(r => (r.ok ? (r.json() as Promise<GameNav>) : Promise.reject(r.status))).catch(e => { navPromise = null; throw e; }));

function Guide({ children, lazy = true }: { children: ReactNode; lazy?: boolean }) {
  return (
    <div className="ml-guide">
      <img className="ml-guide-face" src={FACE} alt="" width="40" height="40" {...(lazy ? { loading: 'lazy' as const, decoding: 'async' as const } : {})} />
      <p><b>Piglin</b>{children}</p>
    </div>
  );
}

function AllLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="art-all" href={href}>{children}{ARROW}</a>;
}

// ═════════════════════════ banner ═════════════════════════

type Slot = { kind: 'idle' } | { kind: 'admire' } | { kind: 'loot'; p: { name: string; link: string; icon: string; sub: string; group: string } } | { kind: 'fail' };

function Hero({ v, onNotes }: { v: Vers; onNotes: () => void }) {
  const hero = useRef<HTMLElement>(null);
  const fx = useRef<ReturnType<typeof startHeroFx> | null>(null);
  useEffect(() => {
    fx.current = startHeroFx(hero.current);
    return () => fx.current?.stop();
  }, []);

  // the Piglin's line: a new one every 7 s (hover holds it), a click on the face skips ahead
  const [line, setLine] = useState({ text: LINES[0], out: false });
  const li = useRef(0), hold = useRef(false), timer = useRef<ReturnType<typeof setInterval>>(undefined), swap = useRef<ReturnType<typeof setTimeout>>(undefined);
  const say = useCallback((text: string) => {
    if (reducedMotion()) { setLine({ text, out: false }); return; }
    setLine(l => ({ ...l, out: true }));
    clearTimeout(swap.current);
    swap.current = setTimeout(() => setLine({ text, out: false }), 250);
  }, []);
  const nextLine = useCallback(() => { li.current = (li.current + 1) % LINES.length; say(LINES[li.current]); }, [say]);
  const tick = useCallback(() => {
    clearInterval(timer.current);
    if (!reducedMotion()) timer.current = setInterval(() => { if (!hold.current) nextLine(); }, 7000);
  }, [nextLine]);
  useEffect(() => { tick(); return () => { clearInterval(timer.current); clearTimeout(swap.current); }; }, [tick]);
  const face = useRef<HTMLButtonElement>(null);

  // the barter: the ingot flies to the Piglin in the picture, it admires it, a random page flies back
  const [slot, setSlot] = useState<Slot>({ kind: 'idle' });
  const [busy, setBusy] = useState(false);
  const [again, setAgain] = useState(false);
  const goRef = useRef<HTMLButtonElement>(null), slotRef = useRef<HTMLDivElement>(null), bar = useRef<HTMLElement>(null);
  const lastPick = useRef('');
  useLayoutEffect(() => {
    const b = bar.current;
    if (slot.kind !== 'admire' || !b) return;
    if (!reducedMotion()) { void b.offsetWidth; b.style.transition = 'width 1800ms linear'; }
    b.style.width = '100%';
  }, [slot]);
  const center = (el: Element): [number, number] => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const wait = (ms: number) => new Promise(r => setTimeout(r, reducedMotion() ? Math.min(ms, 500) : ms));
  const throwGold = () => {
    if (busy) return;
    setBusy(true);
    const go = goRef.current!, box = slotRef.current!;
    const target = fx.current?.piglinOnScreen() ?? null;
    let pick: Extract<Slot, { kind: 'loot' }>['p'];
    gameNav().then(d => {
      const pool: typeof pick[] = [];
      d.minecraft.groups.forEach(g => (g.pages || []).forEach(p => {
        if (p.link && !p.soon && !/^All /.test(p.name) && p.link !== '/minecraft/') pool.push({ name: p.name, link: p.link, icon: p.icon || '', sub: p.sub || '', group: g.name });
      }));
      const choices = pool.filter(p => p.link !== lastPick.current);
      pick = choices[(Math.random() * choices.length) | 0];
      lastPick.current = pick.link;
      return fly(INGOT, center(go), target ? [target[0], target[1]] : center(box), 700);
    }).then(() => {
      if (target) fx.current?.burst(target[2][0], target[2][1]);
      say('Hold on. Admiring it.');
      setSlot({ kind: 'admire' });
      return wait(1800);
    }).then(() => fly(pick.icon, target ? [target[0], target[1]] : center(go), center(box), 600)).then(() => {
      setSlot({ kind: 'loot', p: pick });
      say(BARTER[(Math.random() * BARTER.length) | 0].replace('{p}', pick.name));
      tick();
      setAgain(true);
      setBusy(false);
    }).catch(() => {
      setSlot({ kind: 'fail' });
      setBusy(false);
    });
  };

  const rel = v && v.release, snap = v && v.snapshot;
  const verB = (x: typeof rel) => (x ? <>{x.id}{x.days !== null && <>{' '}<i>{shortAgo(x.days)}</i></>}</> : '…');
  const hidden = (which: 'release' | 'snapshot') => {
    const x = v && v[which];
    return <>
      <span id={`hvs-${which}-version`}>{v === false ? 'N/A' : x ? x.id : ''}</span>
      <span id={`hvs-${which}-updated`}>{x && x.days !== null && <><span className="hlu-long">updated {longAgo(x.days)}</span><span className="hlu-short">{shortAgo(x.days)}</span></>}</span>
    </>;
  };

  return (
    <header className="ml-hero" id="mlHero" ref={hero}>
      <div className="ml-art" aria-hidden="true">
        <picture>
          <source media="(max-width: 970px)" srcSet="/images/minecraft/lobby/nether-phone.webp" />
          {' '}
          <img className="ml-art-img" src="/images/minecraft/lobby/nether.webp" alt="" width="1920" height="1080" fetchPriority="high" decoding="async" />
        </picture>
        <canvas className="ml-fx" id="mlFx" />
      </div>
      <div className="mch-frame ml-hero-grid">
        <div className="ml-copy">
          <p className="ml-kicker"><span>Minecraft</span><span>Java Edition</span></p>
          <h1 className="ml-title">
            <span className="sr-only">Minecraft:</span>
            <span className="ml-title-line">Play more.</span>
            <br />
            <em>Search less.</em>
          </h1>
          <p className="ml-desc">Explore curated worlds, seeds, and packs alongside Minecraft tools for generating mobs, designing items, and mapping worlds.</p>
          <div className="ml-say" onPointerEnter={() => { hold.current = true; }} onPointerLeave={() => { hold.current = false; }}>
            <button type="button" className="ml-say-face" id="mlFace" aria-label="Next line from the Piglin" ref={face} onClick={() => {
              nextLine(); tick();
              const f = face.current!;
              f.classList.remove('is-hop'); void f.offsetWidth; f.classList.add('is-hop');
            }}>
              <img src={FACE} alt="" width="56" height="56" />
            </button>
            {' '}
            <img className="ml-say-mobile-face ml-guide-face" src={FACE} alt="" width="40" height="40" aria-hidden="true" />
            {' '}
            <div className="ml-say-box">
              <b>Piglin</b>
              <p id="mlLine" aria-live="polite" className={line.out ? 'is-out' : undefined}>{line.text}</p>
              <p className="ml-mobile-desc">
                <b>Piglin</b>
                Explore curated worlds, seeds, and packs alongside Minecraft tools for generating mobs, designing items, and mapping worlds.
              </p>
            </div>
          </div>
        </div>
        <aside className="ml-side">
          <section className="ml-barter" aria-labelledby="mlBarterT">
            <header className="ml-barter-head">
              <img src={INGOT} alt="" />
              <h2 id="mlBarterT">Barter</h2>
              <span>Gold in, a page out</span>
            </header>
            <div className="ml-slot" id="mlSlot" aria-live="polite" ref={slotRef}>
              {slot.kind === 'idle' && <p className="ml-slot-idle"><img src={INGOT} alt="" />Throw the Piglin a gold ingot. It keeps the gold and tosses back a random page.</p>}
              {slot.kind === 'fail' && <p className="ml-slot-idle"><img src={INGOT} alt="" />The Piglin dropped it. Try again.</p>}
              {slot.kind === 'admire' && (
                <div>
                  <div className="ml-slot-admire">
                    <img src="/images/minecraft/piglin/face-gold.webp" alt="" />
                    <span>The Piglin is admiring your gold…<small>In game that takes 6 seconds. We rushed it.</small></span>
                  </div>
                  <div className="ml-timer"><i ref={bar} /></div>
                </div>
              )}
              {slot.kind === 'loot' && (
                <a className="ml-loot" href={slot.p.link}>
                  <span className="ml-loot-ico"><img src={slot.p.icon} alt="" /></span>
                  <span><em>{slot.p.group}</em><b>{slot.p.name}</b>{slot.p.sub && <small>{slot.p.sub}</small>}</span>
                  {ARROW}
                </a>
              )}
            </div>
            {' '}
            <button type="button" className="ml-btn ml-btn--red ml-barter-go" id="mlThrow" ref={goRef} disabled={busy} onClick={throwGold}>
              <img src={INGOT} alt="" />
              {again ? 'Throw again' : 'Throw gold'}
            </button>
          </section>
          <div className="ml-ver">
            <span><small>Release</small><b id="mlRel">{verB(rel)}</b></span>
            {' '}
            <span><small>Snapshot</small><b id="mlSnap">{verB(snap)}</b></span>
            {' '}
            <button type="button" className="ml-btn ml-ver-notes" aria-label="Patch notes" title="Patch notes" onClick={onNotes}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3h7l4 4v14H7z" />
                <path d="M14 3v4h4M10 12h5M10 16h5" />
              </svg>
            </button>
            {' '}
            <span hidden>{hidden('release')}{hidden('snapshot')}</span>
          </div>
        </aside>
      </div>
    </header>
  );
}

// ═════════════════════════ the Piglin's map ═════════════════════════

const G = '/minecrafticons/gui/lobby/';
interface Mark { name: string; link: string; sub: string; grp: string; gc: string; ico: string; banner: string; x: number; z: number }
interface KeyRow { name: string; link?: string; banner: string; soon: boolean }
interface KeyGroup { name: string; link?: string; img?: string; rows: KeyRow[] }

const pct = (v: number) => ((v + 0.5) / 128 * 100).toFixed(2) + '%';
const EMBERS: [string, string, string, string][] = [
  ['8%', '7s', '-1s', '-20px'], ['17%', '9s', '-4s', '30px'], ['26%', '6s', '-2s', '-10px'], ['34%', '8s', '-6s', '24px'],
  ['43%', '10s', '-3s', '-34px'], ['51%', '7s', '-5s', '16px'], ['60%', '9s', '-1s', '-22px'], ['68%', '6s', '-7s', '30px'],
  ['76%', '8s', '-2s', '-14px'], ['85%', '10s', '-5s', '20px'], ['92%', '7s', '-3s', '-26px'], ['97%', '9s', '-6s', '12px'],
];

function MapBand() {
  const [data, setData] = useState<{ marks: Mark[]; groups: KeyGroup[] } | null | false>(null);
  useEffect(() => {
    let on = true;
    Promise.all([gameNav(), fetch(u('/mc-lobby-map.json')).then(r => r.json() as Promise<{ slots: { x: number; z: number; at?: string }[] }>)]).then(([nav, map]) => {
      const slots: { x: number; z: number; at?: string }[] = map.slots.slice();
      const marks: Mark[] = [], groups: KeyGroup[] = [];
      nav.minecraft.groups.forEach(g => {
        const pages = g.pages.filter(p => !g.link || p.link !== g.link);
        if (!pages.length) return;
        const java = g.name === 'Resources', soon = pages.every(p => p.soon);
        const banner = soon ? G + 'decorations-red_x.png' : java ? G + 'decorations-white_banner.png' : '/images/minecraft/lobby/deco-gold_banner.png';
        const rows: KeyRow[] = [];
        pages.forEach(p => {
          if (soon || !p.link) { rows.push({ name: p.name, banner, soon: true }); return; }
          rows.push({ name: p.name, link: p.link, banner, soon: false });
          const k = java ? Math.max(0, slots.findIndex(s => s.at === 'bastion')) : 0;
          const s = slots.splice(k, 1)[0];
          if (!s) return;
          marks.push({ name: p.name, link: p.link, sub: p.sub || '', grp: g.name, gc: java ? 'ffffff' : 'ffaa00', ico: p.icon || '', banner, x: s.x, z: s.z });
        });
        groups.push({ name: g.name, link: g.link, img: g.img, rows });
      });
      if (on) setData({ marks, groups });
    }, () => on && setData(false));
    return () => { on = false; };
  }, []);

  const [hot, setHot] = useState<string | null>(null);
  // the tip keeps its last words while hidden, as the old page's did
  const [tip, setTip] = useState<{ m: Mark; pin: boolean; go: boolean; open: boolean } | null>(null);
  const showTip = (m: Mark | undefined, pin = false) => setTip(t => (m ? { m, pin, go: pin, open: true } : t && { ...t, pin: false, open: false }));
  const tipRef = useRef<HTMLDivElement>(null), faceRef = useRef<HTMLDivElement>(null);
  const markEls = useRef(new Map<string, HTMLAnchorElement>());
  const tap = () => matchMedia('(hover: none)').matches;
  const marks = data ? data.marks : [];
  const markOf = (n: string) => marks.find(m => m.name === n);
  const over = (n: string) => { if (tap()) return; setHot(n); showTip(markOf(n)); };
  const out = () => { if (tap()) return; setHot(null); showTip(undefined); };

  // the tip sits over its banner (below it near the top edge); it re-measures once the game font draws
  useLayoutEffect(() => {
    const t = tipRef.current, f = faceRef.current;
    if (!t || !f || !tip?.open) return;
    const place = () => {
      const el = markEls.current.get(tip.m.name);
      if (!el) return;
      const fr = f.getBoundingClientRect(), r = el.getBoundingClientRect();
      t.style.left = '0px'; t.style.top = '0px';
      const tw = t.offsetWidth, th = t.offsetHeight;
      const x = Math.max(-10, Math.min(fr.width - tw + 10, r.left + r.width / 2 - fr.left - tw / 2));
      let y = r.top - fr.top - th - 4;
      if (y < -20) y = r.bottom - fr.top + 30;
      t.style.left = x + 'px'; t.style.top = y + 'px';
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(t);
    return () => ro.disconnect();
  }, [tip]);

  // a tap pins a tip open (with a Go link); a tap anywhere else lets go
  useEffect(() => {
    if (!tip?.pin) return;
    const away = (e: MouseEvent) => { if (!(e.target as Element).closest('.mk, .ml-tip')) { setHot(null); showTip(undefined); } };
    document.addEventListener('click', away);
    return () => document.removeEventListener('click', away);
  }, [tip]);

  const hotCls = (n: string) => (hot === n ? ' is-hot' : '');
  const hov = (n: string) => ({ onMouseEnter: () => over(n), onMouseLeave: out, onFocus: () => over(n), onBlur: out });

  return (
    <div className="mch-ch ml-band" id="ch-map" hidden={data === false}>
      <div className="ml-cave" aria-hidden="true">
        <div className="ml-cave-glint" />
        <div className="ml-cave-front" />
        {EMBERS.map(([x, d, t, dx], i) => <i key={i} className="ml-ember" style={{ '--x': x, '--d': d, '--t': t, '--dx': dx } as CSSProperties} />)}
      </div>
      <div className="mch-frame">
        <section className="mch-sec ml-map" id="map" aria-labelledby="mapT">
          <header className="mch-sec-head">
            <div className="mch-sec-text">
              <h2 className="mch-sec-title" id="mapT">Piglin's{' '}<em>map.</em></h2>
              <Guide>The real Nether under a real seed. Every banner is a page. Maps spin like crazy down here, so I drew this one myself.</Guide>
            </div>
          </header>
          <div className="ml-atlas">
            <figure className="ml-mapitem">
              <div className="ml-mapface" id="mlMapFace" ref={faceRef}>
                <img loading="lazy" className="ml-mappx" src="/images/minecraft/lobby/map.png" alt="" width="128" height="128" decoding="async" />
                <div className="ml-marks" id="mlMarks">
                  {marks.map(m => (
                    <a
                      key={m.name}
                      className={'mk' + hotCls(m.name)}
                      href={m.link}
                      data-name={m.name} data-sub={m.sub} data-grp={m.grp} data-gc={m.gc} data-ico={m.ico}
                      style={{ left: pct(m.x), top: pct(m.z) }}
                      ref={el => { if (el) markEls.current.set(m.name, el); else markEls.current.delete(m.name); }}
                      {...hov(m.name)}
                      onClick={e => {
                        if (!tap()) return;
                        e.preventDefault();
                        const again = tip?.pin && tip.m === m;
                        setHot(again ? null : m.name);
                        showTip(again ? undefined : m, true);
                      }}
                    >
                      <img src={m.banner} alt="" />
                      <span className="mk-lab"><Mcf data-mc={m.name} data-c="ffffff" data-w="400" /></span>
                      <span className="sr-only">{m.name}</span>
                    </a>
                  ))}
                </div>
                <div className={'ml-tip' + (tip?.pin ? ' is-pinned' : '')} id="mlTip" hidden={!tip?.open} ref={tipRef}>
                  {tip && <>
                    {tip.m.ico && <img className="ml-tip-ico" src={tip.m.ico} alt="" />}
                    <span className="ml-tip-txt">
                      <Mcf data-mc={tip.m.name} data-c="ffffff" />
                      {tip.m.sub && <Mcf data-mc={tip.m.sub} data-c="a8a8a8" data-w="380" />}
                      <Mcf data-mc={tip.m.grp} data-c={tip.m.gc} />
                    </span>
                    {tip.go && tip.m.link && <a className="ml-tip-go" href={tip.m.link}>Go{ARROW}</a>}
                  </>}
                </div>
              </div>
            </figure>
            <div className="ml-key">
              <div className="ml-key-groups" id="mlMap">
                {data && data.groups.map(g => {
                  const h = <><img src={g.img} alt="" />{g.name}{' '}<small>{g.rows.length}</small></>;
                  return (
                    <div className="mkg" key={g.name}>
                      {g.link ? <a className="mkg-h" href={g.link}>{h}{ARROW}</a> : <span className="mkg-h">{h}</span>}
                      <div className="mkg-rows">
                        {g.rows.map(r => {
                          const inner = <><img src={r.banner} alt="" /><span>{r.name}</span></>;
                          return r.soon
                            ? <span key={r.name} className={'mkg-row is-soon' + hotCls(r.name)} data-name={r.name} {...hov(r.name)}>{inner}</span>
                            : <a key={r.name} className={'mkg-row' + hotCls(r.name)} href={r.link} data-name={r.name} {...hov(r.name)}>{inner}</a>;
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="ml-seed">
                <img loading="lazy" src="/minecrafticons/items/filled_map.png" alt="" />
                Seed{' '}<code>8608349220991265627</code>{' '}· Java 1.21 · its real Nether biomes and structures
                <a href="/minecraft/tools/seed-map#seed=8608349220991265627&v=1.21&dim=-1&x=0&z=0&zoom=-3">Open in Seed Map{ARROW}</a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// ═════════════════════════ popular tools ═════════════════════════

function ToolsBand() {
  const wall = useRef<HTMLDivElement>(null);
  useEffect(() => startFrames(wall.current), []);
  return (
    <div className="mch-ch ml-band" id="ch-tools">
      <div className="mch-frame">
        <section className="mch-sec ml-tools" id="tools" aria-labelledby="toolsT">
          <header className="mch-sec-head">
            <div className="mch-sec-text">
              <h2 className="mch-sec-title" id="toolsT">Popular{' '}<em>tools.</em></h2>
              <Guide>The best loot, hung on the board. Point at one and it turns, like in an item frame. None of it is gold. Tragic.</Guide>
            </div>
            <div className="mch-sec-act"><AllLink href="/minecraft/tools/">All tools</AllLink></div>
          </header>
          <div className="ml-stage">
            <div className="ml-board">
              <div className="ml-wall" id="mlWall" ref={wall}>
                <canvas className="ml-wall-3d" aria-hidden="true" />
                <div className="ml-wall-grid">
                  {TOOLS.map(t => (
                    <a key={t.href} className="ml-fr" href={t.href} data-item={t.item} {...(t.glint ? { 'data-glint': '' } : {})}>
                      <span className="ml-fr-hole" aria-hidden="true" style={{ '--item': `url("${u(t.item)}")` } as CSSProperties} />
                      <span className="ml-fr-plate"><b>{t.name}</b><span>{t.sub}</span></span>
                    </a>
                  ))}
                </div>
              </div>
              <i className="ml-cap" aria-hidden="true" />
              <i className="ml-cap ml-cap--tr" aria-hidden="true" />
              <i className="ml-cap ml-cap--bl" aria-hidden="true" />
              <i className="ml-cap ml-cap--br" aria-hidden="true" />
            </div>
            <figure className="ml-stage-piglin" aria-hidden="true">
              <img src="/images/minecraft/piglin/piglin-axe.webp" alt="" width="347" height="380" loading="lazy" decoding="async" />
            </figure>
          </div>
        </section>
      </div>
    </div>
  );
}

// ═════════════════════════ top 10 worlds ═════════════════════════

const CRY: CSSProperties[] = [
  { left: 'calc(3*var(--B))', top: '0' }, { right: 'calc(5*var(--B))', top: '0' }, { left: '0', top: 'calc(4*var(--B))' },
  { right: '0', top: 'calc(2*var(--B))' }, { left: 'calc(2*var(--B))', bottom: '0' }, { right: 'calc(3*var(--B))', bottom: '0' }, { right: '0', bottom: '0' },
];
const SPARKS: [string, string, string, string, string, string][] = [
  ['6%', '18%', '14px', '-46px', '3.2s', '0s'], ['12%', '72%', '22px', '-60px', '4.1s', '-1.3s'], ['20%', '40%', '-18px', '-52px', '3.6s', '-2.2s'],
  ['30%', '84%', '10px', '-70px', '4.6s', '-0.4s'], ['44%', '22%', '-12px', '-40px', '3.0s', '-1.8s'], ['55%', '66%', '16px', '-58px', '4.3s', '-3.1s'],
  ['66%', '30%', '-20px', '-64px', '3.8s', '-0.9s'], ['76%', '78%', '12px', '-48px', '3.4s', '-2.6s'], ['86%', '46%', '-14px', '-56px', '4.0s', '-1.5s'],
  ['94%', '14%', '8px', '-44px', '3.3s', '-3.4s'], ['38%', '56%', '-8px', '-62px', '4.4s', '-2.9s'], ['82%', '92%', '18px', '-50px', '3.7s', '-0.2s'],
];

function facts(w: World) {
  const f: [string, ReactNode][] = [];
  if (w.tag) f.push([w.tagi, w.tag]);
  if (w.ver) f.push(['/minecrafticons/items/clock.png', <>Java <b>{w.ver}</b></>]);
  if (w.players) f.push(['/minecrafticons/items/player_head.png', <><b>{w.players}</b> players</>]);
  if (w.by) f.push(['/minecrafticons/items/name_tag.png', <>by <b>{w.by}</b></>]);
  return f.map(([src, t], i) => <li key={i}><img src={src} alt="" />{t}</li>);
}

function WorldsBand() {
  const box = useRef<HTMLDivElement>(null);
  useSwirl(box);
  const [on, setOn] = useState(0);
  const [q, setQ] = useState('');
  const [shown, setShown] = useState(WORLDS[0].img); // the picture in the portal (it changes mid-warp)
  const [warp, setWarp] = useState(false);
  const [phone, setPhone] = useState(false);
  useEffect(() => setPhone(phoneNow()), []);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const warpT = useRef<ReturnType<typeof setTimeout>>(undefined), doneT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => () => { clearTimeout(warpT.current); clearTimeout(doneT.current); }, []);

  const needle = q.trim().toLowerCase();
  const hit = WORLDS.map(w => !needle || (w.name + w.meta + ' ' + w.desc).toLowerCase().includes(needle));
  const vis = WORLDS.map((_, i) => i).filter(i => hit[i]);

  const show = (src: string, animate: boolean) => {
    if (shown === src) return;
    if (!animate || reducedMotion()) { setShown(src); return; }
    setWarp(true);
    clearTimeout(warpT.current);
    warpT.current = setTimeout(() => {
      setShown(src);
      // a slow picture never leaves the portal blank
      clearTimeout(doneT.current);
      doneT.current = setTimeout(() => setWarp(false), 1500);
    }, 280);
  };
  // once the new picture decodes, the portal settles
  useEffect(() => {
    if (!warp || !img.current || img.current.getAttribute('src') !== u(shown) && img.current.getAttribute('src') !== shown) return;
    const el = img.current, done = () => { if (el.getAttribute('src') === u(shown) || el.getAttribute('src') === shown) setWarp(false); };
    if (el.decode) el.decode().then(done, done); else done();
  }, [shown, warp]);

  const pick = (i: number, focus = false, animate = true) => {
    setOn(i);
    show(WORLDS[i].img, animate);
    if (focus) rows.current[i]?.focus();
  };
  const open = (w: World) => { if (w.ext) window.open(w.href, '_blank', 'noopener'); else location.href = w.href; };
  const w = WORLDS[on];
  const ext = w.ext ? { target: '_blank', rel: 'noopener' } : {};

  return (
    <div className="mch-ch ml-band" id="ch-worlds">
      <div className="mch-frame">
        <section className="mch-sec ml-worlds" id="worlds" aria-labelledby="worldsT">
          <header className="mch-sec-head">
            <div className="mch-sec-text">
              <h2 className="mch-sec-title" id="worldsT">Top 10{' '}<em>worlds.</em></h2>
              <Guide>Ten worlds, one portal. Pick a world and it shows up in the frame. Step through, then bring back gold.</Guide>
            </div>
            <div className="mch-sec-act"><AllLink href="/minecraft/java/worlds">View all</AllLink></div>
          </header>
          <div className="wp" id="mlWorlds" ref={box}>
            <div className="wp-stage">
              <div className={'wp-gate' + (warp ? ' is-warp' : '')}>
                <a className="wp-portal" href={w.href} {...ext} tabIndex={-1} aria-hidden="true">
                  <canvas className="wp-swirl" />
                  <span className="wp-world">
                    <img className="wp-bg" alt="" loading="lazy" decoding="async" src={shown} />
                    <img className="wp-img" alt="" loading="lazy" decoding="async" src={shown} ref={img} />
                  </span>
                  <Mcf className="wp-rank" data-mc={'#' + (on + 1)} data-c="ffaa00" data-s="4" />
                </a>
                {CRY.map((s, i) => <i key={i} className="wp-cry" style={s} />)}
                <span className="wp-px" aria-hidden="true">
                  {SPARKS.map(([x, y, dx, dy, d, t], i) => <i key={i} className="wp-p" style={{ '--x': x, '--y': y, '--dx': dx, '--dy': dy, '--d': d, '--t': t } as CSSProperties} />)}
                </span>
              </div>
              <div className="wp-plate" aria-live="polite">
                <Mcf className="wp-name" data-mc={w.name.replace(/^\d+\.\s*/, '')} data-s={phone ? '2' : '3'} />
                <p className="wp-desc">{w.desc}</p>
                <div className="wp-plate-foot">
                  <ul className="wp-facts">{facts(w)}</ul>
                  <a className="ml-btn ml-btn--red wp-play" href={w.href} {...ext}>Play world{ARROW}</a>
                </div>
              </div>
            </div>
            <div className="mcs mcs--worlds">
              <div className="mcs-head">
                <Mcf className="mcs-title" data-mc="Select World" />
                <label className="mcs-search">
                  <span className="sr-only">Search worlds</span>
                  <input type="search" placeholder="search for worlds" autoComplete="off" spellCheck="false" value={q} onChange={e => {
                    const nq = e.target.value, n = nq.trim().toLowerCase();
                    setQ(nq);
                    const first = WORLDS.findIndex(x => !n || (x.name + x.meta + ' ' + x.desc).toLowerCase().includes(n));
                    const curHit = !n || (WORLDS[on].name + WORLDS[on].meta + ' ' + WORLDS[on].desc).toLowerCase().includes(n);
                    if (first > -1 && !curHit) pick(first);
                  }} />
                </label>
              </div>
              <ul className="sw-list" role="listbox" aria-label="Top 10 worlds">
                {WORLDS.map((x, i) => (
                  <li
                    key={i}
                    ref={el => { rows.current[i] = el; }}
                    className={'sw-row' + (i === on ? ' is-on' : '')}
                    role="option"
                    aria-selected={i === on}
                    tabIndex={i === on ? 0 : -1}
                    hidden={!hit[i]}
                    data-href={x.href} data-ext={x.ext ? '1' : '0'} data-img={x.img} data-desc={x.desc} data-by={x.by} data-ver={x.ver} data-players={x.players} data-tag={x.tag} data-tagi={x.tagi}
                    onClick={e => {
                      if ((e.target as Element).closest('.sw-ico') && i === on && !phoneNow()) return open(x);
                      if (i !== on) pick(i);
                    }}
                    onDoubleClick={() => open(x)}
                    onKeyDown={e => {
                      const k = vis.indexOf(i);
                      if (e.key === 'Enter') { e.preventDefault(); open(x); }
                      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                        e.preventDefault();
                        const n = vis[k + (e.key === 'ArrowDown' ? 1 : -1)];
                        if (n !== undefined) pick(n, true);
                      }
                    }}
                  >
                    <span className="sw-ico">
                      <img src={x.img} alt="" loading="lazy" decoding="async" />
                      <i aria-hidden="true" />
                    </span>
                    <span className="sw-txt">
                      <Mcf className="sw-name" data-mc={x.name} />
                      <Mcf className="sw-meta" data-mc={x.meta} data-c="7e7e7e" />
                    </span>
                  </li>
                ))}
              </ul>
              <p className="sw-none" hidden={vis.length > 0}>
                <Mcf data-mc="No worlds match. Try another word." data-c="a0a0a0" />
              </p>
              <div className="mcs-foot">
                <button type="button" className="mcb sw-random" onClick={() => {
                  const pool = vis.filter(i => i !== on);
                  if (pool.length) pick(pool[Math.floor(Math.random() * pool.length)]);
                }}>
                  <Mcf data-mc="Random World" />
                </button>
                <a className="mcb" href="/minecraft/java/seeds"><Mcf data-mc="Create New World" /></a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// ═════════════════════════ articles ═════════════════════════

interface Article { id: string; game: string; category: string; title: string; image: string; date?: string; status: string; link?: string }
interface Articles { games?: Record<string, { name?: string }>; articles?: Article[] }

const fmtDate = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
function shuffle<T>(list: T[]) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function Slide({ a, game }: { a: Article; game?: string }) {
  const soon = a.status !== 'live';
  const date = !soon && a.date ? <time dateTime={a.date}>{fmtDate(a.date)}</time> : null;
  const inner = <>
    <div className="art-row-media">
      <img src={a.image} alt="" loading="lazy" decoding="async" />
      <span className="asp-wm"><img src="/icons/parchrome-logo.svg" alt="" /><span>Parcore</span></span>
      <div className="art-chips"><span className="art-cat">{a.category}</span>{soon && <span className="art-soon">Coming soon</span>}</div>
    </div>
    <h3 className="art-title">{a.title}</h3>
    <p className="art-slide-foot">{date}{date && game && <span aria-hidden="true">·</span>}{game}</p>
  </>;
  return soon ? <div className="art-slide is-soon">{inner}</div> : <a className="art-slide" href={a.link}>{inner}</a>;
}

/** The arrows (and the progress bar, where there is one) of every row in the box that scrolls sideways. */
function useRowArrows(root: React.RefObject<HTMLElement | null>, ready: boolean) {
  useEffect(() => {
    if (!ready || !root.current) return;
    const offs: (() => void)[] = [];
    root.current.querySelectorAll<HTMLElement>('.art-nav[data-for]').forEach(nav => {
      const track = document.getElementById(nav.dataset.for!);
      const [prev, next] = nav.querySelectorAll('button');
      if (!track || !prev || !next) return;
      const step = () => {
        const [a, b] = track.children as unknown as HTMLElement[];
        return a ? (b ? b.offsetLeft - a.offsetLeft : a.offsetWidth) : 0;
      };
      const bar = root.current!.querySelector<HTMLElement>(`.art-progress[data-for="${nav.dataset.for}"] span`);
      const sync = () => {
        const max = track.scrollWidth - track.clientWidth;
        prev.disabled = track.scrollLeft < 4;
        next.disabled = track.scrollLeft > max - 4;
        if (!bar || !track.scrollWidth) return;
        const i = step() ? track.scrollLeft / step() : 0; // cards scrolled past
        const n = step() ? max / step() : 0; // cards it takes to reach the end
        const first = track.clientWidth / track.scrollWidth;
        let fill = n <= 0 ? 1 : i < 1 ? i * first : n <= 1 ? 1 : first + ((1 - first) * (i - 1)) / (n - 1);
        if (track.scrollLeft > max - 4 || i > n - 0.02) fill = 1;
        bar.style.transform = `scaleX(${Math.max(0, Math.min(1, fill))})`;
      };
      const back = () => track.scrollBy({ left: -step(), behavior: 'smooth' });
      const on = () => track.scrollBy({ left: step(), behavior: 'smooth' });
      prev.addEventListener('click', back);
      next.addEventListener('click', on);
      track.addEventListener('scroll', sync, { passive: true });
      addEventListener('resize', sync);
      sync();
      offs.push(() => {
        prev.removeEventListener('click', back);
        next.removeEventListener('click', on);
        track.removeEventListener('scroll', sync);
        removeEventListener('resize', sync);
      });
    });
    return () => offs.forEach(f => f());
  }, [root, ready]);
}

const NAV_BACK = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>;
const NAV_ON = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

function ArticlesBand({ data }: { data: Articles | null | false }) {
  const list = useMemo(() => {
    if (!data) return [];
    const all = (data.articles || []).map(a => ({ link: '/articles/' + a.game + '/' + a.id, ...a })).filter(a => a.game === 'minecraft');
    return shuffle(all.slice());
  }, [data]);
  const games = (data && data.games) || {};
  return (
    <div className="mch-ch mch-ch--play" id="ch-play" role="region" aria-label="Guides">
      <section className="as-band mch-art" id="mc-articles" aria-labelledby="asTitle">
        <div className="lob-head lob-head--row">
          <h3 className="lob-title" id="asTitle">Popular{' '}<em>articles.</em></h3>
          {' '}
          <a className="art-all" href="/articles/">View more{ARROW}</a>
        </div>
        <div className="art-track" id="mcArticles" data-game="minecraft" data-variant="slide" data-order="random">
          {list.map(a => <Slide key={a.id} a={a} game={games[a.game]?.name} />)}
        </div>
        <div className="art-pager">
          <div className="art-progress" data-for="mcArticles" aria-hidden="true"><span /></div>
          <div className="art-nav" data-for="mcArticles">
            <button type="button" aria-label="Previous article">{NAV_BACK}</button>
            {' '}
            <button type="button" aria-label="Next article">{NAV_ON}</button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ═════════════════════════ packs, shaders, modpacks ═════════════════════════

function Row({ id, titleId, em, all, rowId, mods, guide }: { id: string; titleId: string; em: string; all: string; rowId: string; mods: Mod[]; guide?: string }) {
  return (
    <section className="mch-sec ml-row" id={id} aria-labelledby={titleId}>
      <header className="mch-sec-head">
        <div className="mch-sec-text">
          <h2 className="mch-sec-title" id={titleId}>Popular{' '}<em>{em}</em></h2>
          {guide && <Guide>{guide}</Guide>}
        </div>
        <div className="mch-sec-act">
          <div className="art-nav mch-row-nav" data-for={rowId}>
            <button type="button" aria-label="Scroll back">{NAV_BACK}</button>
            <button type="button" aria-label="Scroll on">{NAV_ON}</button>
          </div>
          <AllLink href={all}>View all</AllLink>
        </div>
      </header>
      <div className="mch-mods mch-mods--row" id={rowId}>
        {mods.map(([href, img, name, desc, dom, site], i) => (
          <a key={href} className="mch-mod" href={href} target="_blank" rel="noopener">
            <div className="mch-mod-media mch-reveal">
              <img src={img} alt="" loading="lazy" decoding="async" />
              <span className="mch-mod-rank">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="mch-mod-name">{name}</h3>
            <p className="mch-mod-desc">{desc}</p>
            <span className="mch-src">
              <img src={`https://www.google.com/s2/favicons?domain=${dom}&sz=64`} alt="" loading="lazy" />
              <b>{site}</b>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

// ═════════════════════════ popular commands ═════════════════════════

function CommandsBand() {
  const data = useJson<{ commands: Cmd[] }>('/mc-commands.json');
  const { show, modal } = useCmdModal();
  const list = data ? data.commands.filter(c => (c as Cmd & { home?: number }).home).sort((a, b) => ((a as Cmd & { home: number }).home - (b as Cmd & { home: number }).home)) : [];
  return (
    <div className="mch-ch mch-ch--play ml-strip" id="ch-build" role="region" aria-label="Commands">
      <div className="mch-frame">
        <section className="mch-sec ml-cmds" id="mc-commands" aria-labelledby="mc-commands-t">
          <header className="mch-sec-head">
            <div className="mch-sec-text">
              <h2 className="mch-sec-title" id="mc-commands-t">Popular{' '}<em>commands.</em></h2>
              <Guide>Words the world obeys. Copy one, paste it in chat, watch it happen.</Guide>
            </div>
            <div className="mch-sec-act"><AllLink href="/minecraft/java/commands">View all</AllLink></div>
          </header>
          <div className="mch-term">
            <div className="mch-term-bar"><span className="mch-term-hint">Tap Copy, paste into chat or a command block</span></div>
            <ul className="mch-term-list" id="homeCmdList">
              {list.map(c => <TermRow key={c.name} c={c} onOpen={show} />)}
            </ul>
            <div className="mch-chatline" aria-hidden="true">
              <span className="mch-chatline-text">/</span>
              <i className="mch-caret" />
            </div>
          </div>
        </section>
      </div>
      {modal}
    </div>
  );
}

// ═════════════════════════ Java release history ═════════════════════════

const MAJOR = /^\d+\.\d+$/;
const dateFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

function Releases() {
  const [rel, setRel] = useState<(Version & { i: number })[] | null | false>(null);
  useEffect(() => {
    let on = true;
    manifest().then(d => {
      const r = d.versions.filter(v => v.type === 'release').reverse().map((v, i) => ({ ...v, i })); // oldest first
      if (on && r.length) setRel(r);
    }, () => on && setRel(false));
    return () => { on = false; };
  }, []);
  const [at, setAt] = useState(-1);
  const chart = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!rel) return;
    setAt(rel.length - 1);
    const scroller = chart.current!.parentElement!;
    scroller.scrollLeft = scroller.scrollWidth;
  }, [rel]);
  // the columns rise into place the first time they come on screen
  useEffect(() => {
    const el = chart.current;
    if (!rel || !el || reducedMotion() || !('IntersectionObserver' in window)) return;
    let seen = false;
    const io = new IntersectionObserver(en => {
      if (!seen) {
        seen = true;
        if (!en[0].isIntersecting) { el.classList.add('is-pending'); return; }
        io.disconnect();
        return;
      }
      if (en[0].isIntersecting) {
        el.classList.remove('is-pending');
        el.classList.add('is-in');
        io.disconnect();
      }
    }, { rootMargin: '0px 0px -12% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [rel]);

  const years = useMemo(() => {
    if (!rel) return [];
    const by: Record<number, typeof rel> = {};
    rel.forEach(v => { const y = new Date(v.releaseTime).getFullYear(); (by[y] ||= []).push(v); });
    const first = +Object.keys(by)[0], last = new Date().getFullYear(), out: { y: number; list: typeof rel }[] = [];
    for (let y = first; y <= last; y++) out.push({ y, list: by[y] || [] });
    return out;
  }, [rel]);
  const focus = (i: number) => rel && setAt(Math.max(0, Math.min(rel.length - 1, i)));
  const blkAt = (e: React.SyntheticEvent) => (e.target as Element).closest<HTMLElement>('.mch-tl-blk');

  let read: ReactNode = ' ';
  if (rel && at >= 0) {
    const v = rel[at], prev = rel[at - 1], major = MAJOR.test(v.id);
    const spot = SPOTLIGHTS[v.id] || SPOTLIGHTS[v.id.split('.').slice(0, 2).join('.')];
    const gap = prev ? Math.round((+new Date(v.releaseTime) - +new Date(prev.releaseTime)) / 86400000) : 0;
    read = <>
      <b>{v.id}</b>{major && <em>Major version</em>}
      <span>{dateFmt.format(new Date(v.releaseTime))}</span>
      {prev ? <span>{gap + (gap === 1 ? ' day' : ' days') + ' after ' + prev.id}</span> : <span>The first full release</span>}
      {spot
        ? <span className="mch-tl-update">
            <span className="mch-tl-item-icon"><img src={'/minecrafticons/java-release-items/' + spot.icon} alt="" width="32" height="32" /></span>
            <span className="mch-tl-update-copy"><small>{major ? 'UPDATE TITLE' : 'PART OF'}</small><strong>{spot.title}</strong><small className="mch-tl-item-name">Featured item · {spot.item}</small></span>
          </span>
        : <span className="mch-tl-update is-empty" aria-hidden="true"><span className="mch-tl-item-icon" /></span>}
    </>;
  }
  const majors = rel ? rel.filter(v => MAJOR.test(v.id)).length : 0;
  const sub = rel === false ? 'Mojang’s version list did not load, so the timeline is empty for now.'
    : rel ? `${rel.length} releases since ${rel[0].id} on ${dateFmt.format(new Date(rel[0].releaseTime))}, ${majors} of them major versions. Straight from Mojang’s version list.`
    : "Every release since 1.0, from Mojang's own version list.";

  return (
    <div className="mch-ch mch-ch--bedrock" id="ch-learn" role="region" aria-label="Learn">
      <div className="mch-frame">
        <section className="mch-sec" id="mc-releases" aria-labelledby="mc-releases-t">
          <header className="mch-sec-head">
            <div className="mch-sec-text">
              <h3 className="mch-sec-title" id="mc-releases-t">Java release{' '}<em>history.</em></h3>
              <p className="mch-sec-sub" id="tlSub">{sub}</p>
            </div>
          </header>
          <div className="mch-tl">
            <div className="mch-tl-scroll">
              <div
                className="mch-tl-chart" id="tlChart" role="list" aria-label="Java releases by year" ref={chart}
                {...(rel ? { tabIndex: 0, 'aria-describedby': 'tlRead' } : {})}
                onMouseOver={e => { const b = blkAt(e); if (b) focus(+b.dataset.i!); }}
                onClick={e => { const b = blkAt(e); if (b) focus(+b.dataset.i!); }}
                onKeyDown={e => {
                  if (!rel) return;
                  let step = ({ ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 } as Record<string, number>)[e.key];
                  if (e.key === 'Home') step = -at;
                  if (e.key === 'End') step = rel.length;
                  if (step === undefined) return;
                  e.preventDefault();
                  focus(at + step);
                }}
              >
                {years.map(({ y, list }, c) => (
                  <div key={y} className="mch-tl-col" role="listitem" style={{ '--c': c } as CSSProperties} aria-label={y + ': ' + (list.length ? list.map(v => v.id).join(', ') : 'no releases')}>
                    <div className="mch-tl-stack">
                      {list.map((v, k) => {
                        const major = MAJOR.test(v.id), spot = major && SPOTLIGHTS[v.id];
                        return (
                          <span key={v.id} className={'mch-tl-blk' + (major ? ' is-major' : '') + (v.i === at ? ' is-on' : '')} data-i={v.i} style={{ '--k': k } as CSSProperties} title={spot ? spot.title + ' · ' + spot.item : undefined}>
                            {major ? v.id : ''}
                          </span>
                        );
                      })}
                    </div>
                    <span className="mch-tl-year">{y}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mch-tl-read" id="tlRead" aria-live="polite">{read}</p>
            <ul className="mch-tl-key" aria-hidden="true">
              <li><i className="is-major" />Major version</li>
              <li><i />Update or fix</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

// ═════════════════════════ questions ═════════════════════════

const QA: [string, string, ReactNode][] = [
  ['/minecrafticons/minecraft-block-logo.png', 'Which edition is this for?', <>Java Edition. Every{' '}<b>/give</b>,{' '}<b>/summon</b>{' '}or{' '}<b>/tellraw</b>{' '}a tool makes uses Java syntax, and the seeds are Java seeds. Bedrock places structures differently, so a seed won’t match there.</>],
  ['/minecrafticons/nav/worlds.webp', 'How do I install a world?', <>Open{' '}<b>Worlds</b>{' '}and scroll to{' '}<b>Install a world</b>. It walks you through it step by step, from the download to the world list, on Windows, Mac and Linux.</>],
  ['/minecrafticons/blocks/command_block_side.png', 'How do I use a command?', <>Press{' '}<b>Copy</b>, open chat in game with{' '}<b>T</b>, paste and press Enter. Cheats must be on, or you need operator on a server. Chat takes 256 characters, so longer ones go in a command block.</>],
  ['/minecrafticons/items/filled_map.png', 'Which version does the Seed Map follow?', <>World generation up to{' '}<b>Java 1.21.4</b>. Newer versions are only listed once their seeds have been checked in game.</>],
];

function Faq() {
  return (
    <div className="mch-ch ml-band" id="ch-faq">
      <div className="mch-frame">
        <section className="mch-sec ml-qa" id="faq" aria-labelledby="faqT">
          <div className="ml-qa-side">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h2 className="mch-sec-title" id="faqT">Ask the{' '}<em>Piglin.</em></h2>
                <Guide>The questions worth asking. Yours isn't here? Drop it in the box. Gold optional.</Guide>
              </div>
            </header>
            <div data-feedback="" />
          </div>
          <div className="qa-list">
            {QA.map(([ico, q, a]) => (
              <details key={q} className="qa-item" name="qa">
                <summary>
                  <span className="qa-ico"><img src={ico} alt="" loading="lazy" decoding="async" /></span>
                  <span className="qa-q">{q}</span>
                  <i className="qa-tog" aria-hidden="true" />
                </summary>
                <div className="qa-a"><p>{a}</p></div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

// ═════════════════════════ the page ═════════════════════════

export function Lobby() {
  const v = useVersions();
  const news = useNews();
  const [notes, setNotes] = useState(false);
  const closeNotes = useState(() => () => setNotes(false))[0];
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const articles = useJson<Articles>('/articles.json');
  const root = useRef<HTMLDivElement>(null);
  useRowArrows(root, !!articles);
  useReveals(root);
  return (
    <div className="coc-content" ref={root}>
      <div className="mch">
        <Hero v={v} onNotes={() => setNotes(true)} />
        <MapBand />
        <ToolsBand />
        <WorldsBand />
        <ArticlesBand data={articles} />
        <div className="mch-ch ml-band" id="ch-packs">
          <div className="mch-frame">
            <Row id="packs" titleId="mc-mods-t" em="R-Packs." all="/minecraft/java/resource-packs" rowId="mcPacksRow" mods={PACKS} guide="Same world, new light. Packs, shaders, whole modpacks. None of them make gold, I checked." />
            <Row id="mc-shaders" titleId="mc-shaders-t" em="shaders." all="/minecraft/java/shaders" rowId="mcShadersRow" mods={SHADERS} />
            <Row id="mc-modpacks" titleId="mc-modpacks-t" em="modpacks." all="/minecraft/java/mods" rowId="mcModpacksRow" mods={MODPACKS} />
          </div>
        </div>
        <CommandsBand />
        <Releases />
        <Faq />
      </div>
      {mounted && <NewsModal open={notes} onClose={closeNotes} list={news} />}
    </div>
  );
}
void Fragment;
