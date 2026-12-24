// Battle Spells: one stage for all twelve (pick a spell, watch it, or pick a hero to see theirs), how often each is ready, every hero
// under the spell they take, and a simulator of the fight for the Lord. What the spells do is in spells.ts, who takes them in spells.server.ts.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { useSearchParams } from 'react-router';
import { useHydrated } from '~/shell/useHydrated';
import lord from './art/map/lord.webp';
import pit from './art/map/pit.webp';
import { Slide } from './Calcs';
import { H, plays, plural, slug, type By } from './data';
import { Arrow, calm, Face, Field, Head, heroLink, KindTabs, LaneIco, splash, Tabs } from './parts';
import { LEVELS, ready, SPELLS, strike, TALENT, VIDEO, wait, type Spell } from './spells';
import type { Taker } from './spells.server';
import { Chooser, Top } from './tools';
import { useLook } from './useLook';
import './spells.css';

const art = import.meta.glob<string>('./art/b/{s*,t821}.webp', { eager: true, query: '?url', import: 'default' });
const still = import.meta.glob<string>('./art/spells/*.webp', { eager: true, query: '?url', import: 'default' });
const pic = (s: Spell) => art[`./art/b/s${s.id}.webp`];
const Ico = ({ s, size }: { s: Spell; size: number }) => <img className="bs-ico" src={pic(s)} alt="" width={size} height={size} decoding="async" />;
const secs = (n: number) => `${+n.toFixed(1)} s`;
const RETRI = SPELLS.findIndex(s => s.k === 'retribution'), MINUTES = 25;

/** One spell in full. All twelve lie on top of each other, so the box is as tall as the longest and nothing under it moves. */
function Detail({ s, on, level, setLevel, minute, setMinute }: { s: Spell; on: boolean; level: number; setLevel: (n: number) => void; minute: number; setMinute: (n: number) => void }) {
  const retri = s === SPELLS[RETRI], at = retri ? minute : level, grows = s.say(1) !== s.say(LEVELS);
  return (
    <article className={'bs-one' + (on ? ' is-on' : '')} aria-hidden={!on}>
      <header><Ico s={s} size={88} /><div><h2>{s.n}</h2><p>{s.line}</p></div></header>
      <dl>
        <div><dt>Ready again in</dt><dd className="mb-num">{s.cd} s</dd></div>
        <div><dt>Unlocks at level</dt><dd className="mb-num">{s.lv}</dd></div>
        {s.big && <div><dt>{s.big[0]}</dt><dd className="mb-num">{s.big[1](at)}</dd></div>}
      </dl>
      <p className="bs-say">{s.say(at)}</p>
      {grows && (retri ? <Slide label="Minutes played" value={minute} min={0} max={MINUTES} on={setMinute} /> : <Slide label="Your hero’s level" value={level} min={1} max={LEVELS} on={setLevel} />)}
      <div className="bs-tips"><p><b>Use it</b>{s.use}</p><p><b>Look out</b>{s.no}</p></div>
      {s.changed && <p className="bs-new">Changed in {s.changed[0]}. {s.changed[1]}{retri && <> <a href="#steal">Practice it in the simulator</a></>}</p>}
    </article>
  );
}

const YOUTUBE = 'https://www.youtube-nocookie.com', LEAD = 1.5;
/** The spell cast in the game. All twelve are parts of one YouTube video, so its player stays: a new spell jumps to its part, and a part
 *  repeats. After a jump YouTube shows its own title for three seconds, so it starts a little early, behind the still, and over the spell's
 *  title card. It is silent until you ask, as the maker's words are in the picture too. */
function Clip({ s }: { s: Spell }) {
  const [on, setOn] = useState(0), [live, setLive] = useState(''), [begun, setBegun] = useState(false), [loud, setLoud] = useState(false); // `on` is the second it first starts at: were it to change, the player would load again
  const part = useRef(s), asked = useRef(0), frame = useRef<HTMLIFrameElement>(null);
  const tell = (func: string, ...args: unknown[]) => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), YOUTUBE);
  const jump = () => { asked.current = performance.now(); tell('seekTo', part.current.clip[0] - LEAD, true); };
  useEffect(() => { part.current = s; jump(); }, [s]);
  useEffect(() => {
    if (!on) return;
    const heard = (e: MessageEvent) => {
      if (e.origin !== YOUTUBE || e.source !== frame.current?.contentWindow || typeof e.data !== 'string') return;
      const now = (JSON.parse(e.data) as { info?: { currentTime?: number } }).info?.currentTime, { k, clip: [from, to] } = part.current;
      if (!now) return;
      if (now < from - LEAD - 1 || now >= to) { setLive(''); if (performance.now() - asked.current > 1000) jump(); return; } // the first second after a jump still tells the old time
      if (now < from) tell('setOption', 'captions', 'track', {}); // its captions would lie on the ones in the picture
      else setBegun(true);
      setLive(now < from ? '' : k);
    };
    const eye = new IntersectionObserver(l => tell(l[l.length - 1].isIntersecting ? 'playVideo' : 'pauseVideo')); eye.observe(frame.current!);
    addEventListener('message', heard); const t = setTimeout(() => { setBegun(true); setLive(l => l || part.current.k); }, 8000); // a browser that will not start by itself waits for a tap on YouTube's own button
    return () => { removeEventListener('message', heard); clearTimeout(t); eye.disconnect(); };
  }, [on]);
  return (
    <figure className="bs-clip">
      <div>{on > 0 && <iframe ref={frame} title={`${s.n} in the game, by ${VIDEO.by}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
        onLoad={() => frame.current?.contentWindow?.postMessage('{"event":"listening"}', YOUTUBE)} src={`${YOUTUBE}/embed/${VIDEO.id}?start=${on}&autoplay=1&mute=1&controls=0&rel=0&playsinline=1&enablejsapi=1`} />}
        <img key={s.k} className={live === s.k ? 'is-off' : ''} src={still[`./art/spells/${s.k}.webp`]} alt="" width="800" height="450" />
        {!on ? <button type="button" aria-label={`Play ${s.n} in the game`} onClick={() => setOn(Math.floor(s.clip[0] - LEAD))}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg></button> : !begun && <i role="status" aria-label="Loading the video" />}</div>
      <figcaption><span>Video by <a href={`https://www.youtube.com/watch?v=${VIDEO.id}&t=${Math.floor(s.clip[0])}s`} target="_blank" rel="noopener">{VIDEO.by}</a> on YouTube, patch {VIDEO.patch}</span>
        {begun && <button type="button" onClick={() => { tell(loud ? 'mute' : 'unMute'); setLoud(!loud); }}>{loud ? 'Turn sound off' : 'Turn sound on'}</button>}</figcaption>
    </figure>
  );
}

/** Every moment a spell is ready in ten minutes. The rows share one ruler, so the gaps are the waits. */
function Waits({ open }: { open: (i: number) => void }) {
  const [t, setT] = useState<'0' | '12' | '20'>('0'), off = +t, span = 600;
  return (
    <section className="mb-sec" aria-labelledby="bsW">
      <Head id="bsW" title="How often it is ready." sub="Every mark is one use in the first ten minutes, if you press it each time."
        action={<Tabs label="Talent" items={[['0', 'No talent'], ['12', '12% off'], ['20', '20% off']]} value={t} on={setT} />} />
      <div className="bs-wait mb-box">
        <p className="bs-rule mb-num" aria-hidden="true">{[0, 2, 4, 6, 8, 10].map(m => <span key={m} style={{ left: m * 10 + '%' }}>{m}:00</span>)}</p>
        <ul>{[...SPELLS.keys()].sort((a, b) => SPELLS[a].cd - SPELLS[b].cd || SPELLS[a].lv - SPELLS[b].lv).map(i => {
          const s = SPELLS[i], list = ready(s.cd, off, span), w = wait(s.cd, off);
          return (
            <li key={s.k}><button type="button" onClick={() => open(i)} aria-label={`${s.n}, ready every ${secs(w)}, ${plural(list.length, 'time')} in ten minutes`}>
              <Ico s={s} size={36} /><b>{s.n}</b><i className="mb-num">{secs(w)}</i>
              <span className="bs-line">{list.map((x, k) => <u key={k} style={{ left: (x / span) * 100 + '%' }} />)}</span><em className="mb-num">{list.length}×</em>
            </button></li>
          );
        })}</ul>
      </div>
      <p className="tl-note"><img src={art['./art/b/t821.webp']} alt="" width="28" height="28" loading="lazy" />The talent is {TALENT.n}, on the Support emblem. It takes {TALENT.from}% off every wait, and 1% more for each kill or assist, up to {TALENT.to}%.</p>
    </section>
  );
}

type Rival = 'easy' | 'good' | 'pro';
/** How long the enemy jungler takes to press once the Lord is low enough. */
const RIVAL: Record<Rival, [name: string, ms: number]> = { easy: ['Easy', 900], good: ['Normal', 550], pro: ['Hard', 330] };
type Fight = { on: 'wait' | 'count' | 'fight' | 'over'; n: number; hp: number; full: number; end?: { won: boolean; big: string; say: string } };
const num = (n: number) => Math.round(n).toLocaleString('en-US');
/** The fight for the Lord as it looks in a match: both teams hit it, and the first Retribution that is strong enough takes it. */
function Simulator() {
  const [minute, setMinute] = useState(12), [rival, setRival] = useState<Rival>('easy'), [run, setRun] = useState([0, 0]);
  const hit = strike(minute), idle: Fight = { on: 'wait', n: 0, hp: hit * 2.8, full: hit * 2.8 };
  const [f, setF] = useState<Fight>(idle), live = useRef({ hp: 0, low: 0, over: 0, on: false }), timers = useRef<number[]>([]), press = useRef<HTMLButtonElement>(null), again = useRef<HTMLButtonElement>(null), box = useRef<HTMLDivElement>(null), nums = useRef<HTMLDivElement>(null), turn = useRef(0);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; live.current.on = false; };
  useEffect(() => clear, []);
  useEffect(() => { if (f.on === 'count') press.current?.focus({ preventScroll: true }); if (f.on === 'over') again.current?.focus({ preventScroll: true }); }, [f.on]);
  const later = (go: () => void, ms: number) => { timers.current.push(window.setTimeout(go, ms)); };
  const reset = () => { clear(); setF(idle); };
  const end = (won: boolean, big: string, say: string) => {
    clear(); live.current.over = performance.now();
    setF(o => ({ ...o, on: 'over', hp: 0, end: { won, big, say } })); setRun(([now, top]) => (won ? [now + 1, Math.max(top, now + 1)] : [0, top]));
  };
  // the same six numbers fly up in turn: a new one, or even a new text node, for each hit made slow phones work out the whole page's styles again
  const show = (n: number) => {
    const e = nums.current?.children[turn.current++ % 6] as HTMLElement | undefined; if (!e || calm()) return;
    e.firstChild!.nodeValue = num(n); e.style.left = 4 + Math.random() * 92 + '%';
    e.animate([{ opacity: 0, transform: 'translateY(12px) scale(0.8)' }, { opacity: 1, offset: 0.18 }, { opacity: 1, offset: 0.6 }, { opacity: 0, transform: 'translateY(-44px)' }], { duration: 700, easing: 'ease-out' });
  };
  const fight = () => {
    live.current.on = true; setF(o => ({ ...o, on: 'fight' }));
    const next = () => later(() => {
      const l = live.current, n = Math.min(l.hp - hit * 0.06, hit * (Math.random() < 0.16 ? 0.14 + Math.random() * 0.12 : 0.025 + Math.random() * 0.06)); // a normal hit never takes it
      if (n > 0) l.hp -= n;
      if (!l.low && l.hp <= hit) { l.low = performance.now(); const ms = RIVAL[rival][1] * (0.8 + Math.random() * 0.5); later(() => end(false, 'The enemy took it', `It was low enough for ${(ms / 1000).toFixed(2)} seconds. Press sooner.`), ms); }
      if (n > 0) { setF(o => ({ ...o, hp: l.hp })); show(n); } next();
    }, 90 + Math.random() * 170);
    next();
  };
  const start = () => {
    if (f.on === 'over' && performance.now() - live.current.over < 500) return; // a late press on Retribution must not start the next fight
    box.current?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
    clear(); const full = hit * (2.3 + Math.random()); live.current = { hp: full, low: 0, over: 0, on: false };
    setF({ on: 'count', n: 3, hp: full, full }); [2, 1].forEach((n, k) => later(() => setF(o => ({ ...o, n })), 650 * (k + 1))); later(fight, 1950);
  };
  const strikeNow = () => {
    const l = live.current; if (!l.on) return;
    if (l.hp > hit) end(false, 'Too early', `It had ${num(l.hp)} health and you deal ${num(hit)}. The enemy took the last ${num(l.hp - hit)}.`);
    else end(true, 'You took the Lord', `It had ${num(l.hp)} health left. You pressed after ${((performance.now() - l.low) / 1000).toFixed(2)} seconds.`);
  };
  const now = f.on === 'fight' && f.hp <= hit, card = f.on === 'wait' ? { big: 'Take the Lord first', say: 'Both teams are hitting it. Press Retribution when its health drops into the marked part of the bar.' } : f.end;
  return (
    <section className="mb-sec" id="steal" aria-labelledby="bsS">
      <Head id="bsS" title="Retribution simulator." sub="Practice stealing the Lord from the enemy jungler. On Easy the button tells you when to press. The Lord’s health is a little different every time, and not the game’s own number." />
      <div className="mb-box bs-sim">
        <div ref={box} className={'bs-pit' + (now ? ' is-now' : '') + (f.end ? (f.end.won ? ' is-won' : ' is-lost') : '')}>
          <img className="bs-back" src={pit} alt="" width="1440" height="760" loading="lazy" decoding="async" />
          <div className="bs-boss"><p><b>Lord</b><span className="mb-num">{num(f.hp)}</span></p>
            <span className="bs-hp"><i style={{ transform: `scaleX(${f.hp / f.full})` }} /><u style={{ width: (hit / f.full) * 100 + '%' }} /></span>
            <small>Press when it gets down to here</small></div>
          <div className="bs-lord"><img src={lord} alt="" width="132" height="216" loading="lazy" /><div ref={nums} aria-hidden="true">{[0, 1, 2, 3, 4, 5].map(k => <em key={k} className="mb-num">0</em>)}</div></div>
          {f.on === 'count' && <b className="bs-count" key={f.n}>{f.n}</b>}
          {card && <div className="bs-card" aria-live="polite"><b>{card.big}</b><p>{card.say}</p><button ref={again} type="button" className="mb-key mb-key--red" onClick={start}>{f.end ? 'Try again' : 'Start'}</button></div>}
          <button ref={press} type="button" className="bs-press" disabled={f.on !== 'count' && f.on !== 'fight'} onPointerDown={e => { if (e.button === 0) strikeNow(); }} onKeyDown={e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); strikeNow(); } }}>
            <span className="mb-num">{num(hit)}</span><Ico s={SPELLS[RETRI]} size={104} /><b>{now && rival === 'easy' ? 'Press now' : 'Retribution'}</b></button>
        </div>
        <div className="bs-set">
          <Slide label="Minute of the match" value={minute} min={8} max={MINUTES} on={n => { clear(); setMinute(n); const full = strike(n) * 2.8; setF({ ...idle, hp: full, full }); }} />
          <div><span>Enemy jungler</span><Tabs label="Enemy jungler" items={(Object.keys(RIVAL) as Rival[]).map(k => [k, RIVAL[k][0]])} value={rival} on={k => { reset(); setRival(k); }} /></div>
          <p>In a row <b className="mb-num">{run[0]}</b></p><p>Best <b className="mb-num">{run[1]}</b></p>
        </div>
      </div>
    </section>
  );
}

/** Every hero under the spell most Mythic players take on them; the small picture is the second one they use. */
function Everyone({ takers, only, setOnly, look }: { takers: Taker[]; only: number | null; setOnly: (i: number | null) => void; look?: 'a' | 'b' }) {
  const [all, setAll] = useState<number[]>([]), [at, setAt] = useState<number | null>(null); // phones: the spells with every hero open, and the one spell that shows
  const [q, setQ] = useState(''), [by, setBy] = useState<By>('lane'), [kind, setKind] = useState('All');
  const fits = ([i, l]: Taker) => (kind === 'All' || (by === 'lane' ? l === kind : plays(i, kind))) && H[i].n.toLowerCase().includes(q.trim().toLowerCase());
  const rows = SPELLS.map((s, k) => ({ s, k, list: takers.filter(t => t[2][0][0] === k && fits(t)).sort((a, b) => H[a[0]].n.localeCompare(H[b[0]].n)) })).filter(r => r.list.length && (only === null || r.k === only)).sort((a, b) => b.list.length - a.list.length);
  const one = rows.some(r => r.k === at) ? at : rows[0]?.k;
  return (
    <section className="mb-sec" id="everyone" aria-labelledby="bsE">
      <Head id="bsE" title="Most used spells by hero." sub="What Mythic players take most. The small picture is their second choice. A hero with two lanes stands here once for each." />
      <div className="bs-all mb-box">
        <div className="bs-bar"><Field label="Find a hero" hint="Find a hero" value={q} on={setQ} /><KindTabs by={by} setBy={setBy} value={kind} on={setKind} />
          {only !== null && <button type="button" className="mb-key" onClick={() => setOnly(null)}>Show every spell</button>}
          {look === 'b' && <div className="bs-keys ph-only" role="group" aria-label="Spell">{rows.map(({ s, k, list }) => <button key={k} type="button" aria-pressed={k === one} aria-label={s.n} onClick={() => setAt(k)}><Ico s={s} size={38} /><b className="mb-num">{list.length}</b></button>)}</div>}</div>
        {rows.map(({ s, k, list }) => (
          <div className={'tr bs-row' + (all.includes(k) ? '' : ' is-short') + (k === one ? ' is-one' : '')} key={s.k}>
            <h3><Ico s={s} size={52} /><span>{s.n}<small>{plural(list.length, 'pick')}</small></span></h3>
            <ul>{list.map(([i, l, sp]) => <li key={i + l}><a href={heroLink(i)} aria-label={`${H[i].n}, ${l}, ${sp.map(x => SPELLS[x[0]].n).join(', then ')}`}><span><Face i={i} s={52} />{sp[1] && <Ico s={SPELLS[sp[1][0]]} size={24} />}</span><b>{H[i].n}</b>{H[i].l.length > 1 && <small>{l}</small>}</a></li>)}</ul>
            {look === 'a' && list.length > 10 && !all.includes(k) && <button type="button" className="mb-key ph-only" onClick={() => setAll([...all, k])}>All {list.length}</button>}
          </div>
        ))}
        {!rows.length && <p className="tl-none">No hero fits that. Clear the search or pick another lane.</p>}
      </div>
    </section>
  );
}

export function Spells({ takers, taken }: { takers: Taker[]; taken: string }) {
  const { look, root } = useLook('mb bs');
  const [q, setQ] = useSearchParams(), hydrated = useHydrated(), [level, setLevel] = useState(15), [minute, setMinute] = useState(12), [only, setOnly] = useState<number | null>(null);
  const stage = useRef<HTMLElement>(null);
  const get = (k: string) => (hydrated && q.get(k)) || '', put = (o: Record<string, string>) => setQ(o, { replace: true, preventScrollReset: true });
  const hero = H.findIndex((_, i) => slug(i) === get('hero')), mine = takers.filter(t => t[0] === hero), lane = mine.find(t => t[1] === get('lane')) ?? mine[0];
  const asked = SPELLS.findIndex(s => s.k === get('spell')), at = asked >= 0 ? asked : lane ? lane[2][0][0] : 0;
  const users = takers.filter(t => t[2].some(x => x[0] === at)).map(t => [t, t[2].find(x => x[0] === at)![2]] as const).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  const who = lane ?? users[0], names = (l: Taker[]) => [...new Set(l.map(t => t[0]))], firsts = names(users.filter(t => t[2][0][0] === at)); // a hero with two lanes counts once
  // choice B: the open row above closes as this one opens, so the picked row goes to the top of the screen
  const was = useRef(at);
  useLayoutEffect(() => {
    if (was.current === at) return;
    was.current = at;
    if (look === 'b' && matchMedia('(max-width: 760px)').matches) stage.current?.querySelector('.bs-tray [aria-pressed="true"]')?.scrollIntoView();
  }, [at, look]);
  const show = (o: Record<string, string>) => { put(o); if (look !== 'b') stage.current?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); };
  const open = (i: number) => show({ spell: SPELLS[i].k });
  const pickHero = (i: number) => show({ hero: slug(i) });
  return (
    <div {...root}>
      <Top title="Battle spells" art="Valir" sub="See each of the 12 in the game, how long until it is ready again, and who takes it. Pick your hero to see theirs.">
        <Chooser label="Pick your hero" hint="Your hero" value={hero} on={pickHero} />
      </Top>
      <section className="bs-stage mb-box" ref={stage} aria-label="The spells" style={{ '--at': at * 2 + 1 } as CSSProperties}>
        <div className="bs-tray" role="group" aria-label="Battle spells">
          {SPELLS.map((s, i) => <button key={s.k} type="button" aria-pressed={i === at} style={{ '--i': i * 2 } as CSSProperties} onClick={() => put({ spell: s.k })}><Ico s={s} size={52} /><span>{s.n}</span>{look === 'b' && <><small className="ph-only">{s.line}</small><em className="mb-num ph-only">{s.cd} s</em></>}</button>)}
        </div>
        <div className="bs-show">
          {look === 'a' && <p className="bs-now ph-only"><b>{SPELLS[at].n}</b>{SPELLS[at].line}</p>}
          <div className="bs-words" aria-live="polite">{SPELLS.map((s, i) => <Detail key={s.k} s={s} on={i === at} level={level} setLevel={setLevel} minute={minute} setMinute={setMinute} />)}</div>
          <Clip s={SPELLS[at]} />
          <aside className="bs-who">
            {who && <><img key={who[0]} src={splash(who[0])} alt="" width="460" height="460" />
              <div className="bs-name"><a href={heroLink(who[0])}>{H[who[0]].n}<Arrow /></a><p>{mine.length > 1 ? mine.map(t => <button key={t[1]} type="button" aria-pressed={t === lane} onClick={() => put({ hero: slug(hero), lane: t[1] })}><LaneIco n={t[1]} />{t[1]}</button>) : <><LaneIco n={who[1]} />{who[1]}</>}</p>
                <ul>{who[2].map(([k, wins], n) => <li key={k}><button type="button" aria-pressed={k === at} onClick={() => put(lane ? { hero: slug(hero), lane: who[1], spell: SPELLS[k].k } : { spell: SPELLS[k].k })}><Ico s={SPELLS[k]} size={36} /><span><b>{SPELLS[k].n}</b><small>{n ? 'Also used' : 'Used most'}, <i className="mb-num">{wins.toFixed(1)}%</i> wins</small></span></button></li>)}</ul></div></>}
          </aside>
        </div>
        <footer className="bs-users">
          {users.length ? <><h3>{firsts.length ? `First choice for ${plural(firsts.length, 'hero').replace('heros', 'heroes')}` : 'Second choice only'}</h3><ul>{(firsts.length ? firsts : names(users)).slice(0, 12).map(i => <li key={i}><a href={heroLink(i)} title={H[i].n} aria-label={H[i].n}><Face i={i} s={40} /></a></li>)}</ul>
            {firsts.length > 0 && <a className="mb-key" href="#everyone" onClick={() => setOnly(at)}>See {firsts.length > 12 ? 'all' : 'them'}</a>}</>
            : <h3>No hero takes this one often in Mythic.</h3>}
        </footer>
      </section>
      <Waits open={open} />
      <Everyone takers={takers} only={only} setOnly={setOnly} look={look} />
      <Simulator />
      <p className="tl-note tl-note--page">Spells as of patch 2.2.38. Builds of Mythic players were checked on {new Date(taken).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' })}. Build data from <a href="https://arena.rone.dev" target="_blank" rel="noopener">Rone Arena API</a>. Game data © Moonton.</p>
    </div>
  );
}
