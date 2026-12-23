// /valorant/crosshairs: the crosshair maker, one workbench (Dec 22 2026 redesign; styles: crosshairs.css).
// The preview and the code sit together: Copy takes the code out, pasting into the same box brings one in.
// Under them the walls and maps to try it on, beside them the controls, one part at a time; ready-made and
// saved crosshairs have their own section below the bench. The address holds ?c=<code>; the device keeps the background
// (vl-xh-bg) and up to 48 saved crosshairs (vl-xh-saved).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { Banner } from './Banner';
import { Icon, useToast } from './Bench';
import { u, vars } from './format';
import { Section } from './Section';
import { Walls } from './Walls';
import {
  BGS, COLORS, COPY_FAIL, build, clone, colorOf, dpr, drawBg, drawCards, drawCross, ok, on, parse, savedBg, store, val, whenPictureLoads,
} from './crosshair';
import type { Cross } from './crosshair';

interface Saved { n: string; c: string }
type Test = 'still' | 'move' | 'shoot';

// Parchrome's own starters (made in this maker, nobody's settings)
const STARTERS: Saved[] = ([
  ['Small cross', '0;P;h;0;0l;4;0o;2;0a;1;0f;0;1b;0'],
  ['Cyan cross', '0;P;c;5;h;0;0l;4;0o;2;0a;1;0f;0;1b;0'],
  ['Dot', '0;P;c;5;h;0;d;1;z;4;0b;0;1b;0'],
  ['Plus and dot', '0;P;c;1;o;1;d;1;0l;3;0o;3;0a;1;0f;0;1b;0'],
  ['Wide gap', '0;P;o;1;0l;5;0o;6;0a;1;0f;0;1b;0'],
  ['Pink plus', '0;P;c;8;u;FF66CCFF;h;0;0l;3;0o;1;0a;1;0f;0;1b;0'],
  ['Two rings', '0;P;c;4;h;0;f;0;0l;3;0o;2;0a;1;0f;0;1l;2;1o;6;1a;0.5;1m;0;1f;0'],
] as const).map(([n, c]) => ({ n, c: build(parse(c)) }));

// `game` = what the game's own Crosshair tab calls it, where our word is plainer
type Row =
  | { num: string; label: string; game?: string; min: number; max: number; pct?: boolean; when?: string }
  | { tog: string; label: string; game?: string; shows?: Test }
  | { head: string };
const line = (p: string): Row[] => [
  { num: p + 'l', label: 'Length', min: 0, max: 20 },
  { num: p + 'v', label: 'Height', game: 'Vertical length', min: 0, max: 20, when: p + 'g' },
  { num: p + 't', label: 'Thickness', min: 0, max: 10 },
  { num: p + 'o', label: 'Gap', game: 'Offset', min: 0, max: 20 },
  { num: p + 'a', label: 'Opacity', min: 0, max: 100, pct: true },
  { tog: p + 'g', label: 'Separate height', game: 'Vertical length' },
];
const PARTS: Array<{ sw?: string; tab: string; name: string; off?: string; rows: Row[] }> = [
  { sw: '0b', tab: 'Inner', name: 'Inner lines', off: 'The four lines closest to the middle.', rows: line('0') },
  { sw: '1b', tab: 'Outer', name: 'Outer lines', off: 'A second set of lines around the inner ones. Most small crosshairs leave them off.', rows: line('1') },
  { sw: 'd', tab: 'Dot', name: 'Center dot', off: 'A dot in the exact middle, where your bullet goes.', rows: [
    { num: 'z', label: 'Size', game: 'Thickness', min: 1, max: 6 },
    { num: 'a', label: 'Opacity', min: 0, max: 100, pct: true },
  ] },
  { sw: 'h', tab: 'Outline', name: 'Outline', off: 'A black edge that keeps the crosshair readable on bright walls.', rows: [
    { num: 't', label: 'Thickness', min: 1, max: 6 },
    { num: 'o', label: 'Opacity', min: 0, max: 100, pct: true },
  ] },
  { tab: 'Motion', name: 'Motion', rows: [
    { head: 'When you move, spread the' },
    { tog: '0m', label: 'Inner lines', game: 'Movement error', shows: 'move' },
    { tog: '1m', label: 'Outer lines', game: 'Movement error', shows: 'move' },
    { head: 'When you shoot, spread the' },
    { tog: '0f', label: 'Inner lines', game: 'Firing error', shows: 'shoot' },
    { tog: '1f', label: 'Outer lines', game: 'Firing error', shows: 'shoot' },
    { tog: 'f', label: 'Fade the lines too', game: 'Fade with firing error', shows: 'shoot' },
  ] },
];

const TESTS: Array<[Test, string]> = [['still', 'Still'], ['move', 'Move'], ['shoot', 'Shoot']];
const ERR = { still: { move: 0, fire: 0 }, move: { move: 1, fire: 0 }, shoot: { move: 0, fire: 1 } };

// ?c=<code> with its semicolons left readable (they're legal in a query)
const linkTo = (code: string) => location.pathname + (code === '0' ? '' : '?c=' + code);
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** A text box that takes what you type at once if it's valid, and shows the real value again when you leave it. */
function Box({ value, take, ...rest }: { value: string; take: (v: string) => void } & Omit<React.ComponentProps<'input'>, 'value' | 'onChange' | 'onBlur'>) {
  const [draft, setDraft] = useState<string | null>(null);
  return <input {...rest} value={draft ?? value} onChange={e => { setDraft(e.target.value); take(e.target.value); }} onBlur={() => setDraft(null)} />;
}

export function Crosshairs() {
  const [x, setX] = useState(() => parse('0'));
  const [part, setPart] = useState(0);
  const [zoom, setZoom] = useState(2);
  const [test, setTest] = useState<Test>('still');
  const [bg, setBg] = useState(BGS[0]);
  const [saved, setSavedState] = useState<Saved[]>([]);
  const [mine, setMine] = useState(false);
  const [typed, setTyped] = useState<string | null>(null);
  const { toast, say, copy, done } = useToast();
  const [looked, setLooked] = useState(false);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const benchRef = useRef<HTMLDivElement>(null);
  // what the drawing loop reads: the page as last drawn, and the moving parts that never redraw the page
  const now = useRef({ x, zoom, bg, test });
  now.current = { x, zoom, bg, test };
  const view = useRef({ err: ERR.still, look: [0, 0], to: [0, 0], hold: false, drag: null as null | [number, number], raf: 0 });

  const code = build(x);
  const p = PARTS[part];
  const list = mine ? saved : STARTERS;

  /* ---- drawing ---- */
  function draw() {
    const cv = cvRef.current;
    if (!cv?.width) return;
    const { x, zoom, bg } = now.current;
    const { look, err } = view.current;
    // 1x = real size: one game pixel per screen pixel and the map at a 1080p screen's scale
    const k = dpr() * zoom;
    const ctx = cv.getContext('2d')!;
    drawBg(ctx, bg, cv.width, cv.height, 1080 * k, k, look);
    drawCross(ctx, x, Math.floor(cv.width / 2), Math.floor(cv.height / 2), k, err);
  }
  const cards = () => drawCards(cardsRef.current, now.current.bg, 3);

  // move = the lines push out and bob; shoot = they kick out per shot and settle back; the view eases after the mouse
  function tick(t: number) {
    const v = view.current;
    const mode = v.hold ? 'shoot' : now.current.test;
    const s = t / 1000;
    v.err = mode === 'move' ? { move: 0.85 + 0.15 * Math.sin(s * 9), fire: 0 }
      : mode === 'shoot' ? { move: 0, fire: Math.min(1, 0.35 + 0.65 * (1 - ((s * 10) % 1))) } : ERR.still;
    v.look = v.look.map((a, i) => a + (v.to[i] - a) * 0.2);
    draw();
    v.raf = mode !== 'still' || v.look.some((a, i) => Math.abs(v.to[i] - a) > 0.002) ? requestAnimationFrame(tick) : 0;
  }
  function run() {
    const v = view.current;
    if (!reduced()) {
      if (!v.raf) v.raf = requestAnimationFrame(tick);
      return;
    }
    v.err = ERR[v.hold ? 'shoot' : now.current.test];
    v.look = v.to;
    draw();
  }

  // like the game: the crosshair stays put, the view moves. A mouse looks around and shoots while held; a finger drags sideways
  function look(e: PointerEvent) {
    const v = view.current;
    const r = e.currentTarget.getBoundingClientRect();
    if (e.pointerType === 'mouse') v.to = [((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1].map(a => clamp(a, -1, 1));
    else if (v.drag) {
      v.to = [clamp(v.to[0] - ((e.clientX - v.drag[0]) / r.width) * 2, -1, 1), v.to[1]];
      v.drag = [e.clientX, e.clientY];
    } else return;
    run();
  }
  function press(e: PointerEvent) {
    const v = view.current;
    if (e.pointerType !== 'mouse') v.drag = [e.clientX, e.clientY];
    else if (e.button === 0) {
      v.hold = true;
      setLooked(true);
      run();
    }
  }
  function release() {
    const v = view.current;
    v.drag = null;
    if (!v.hold) return;
    v.hold = false;
    run();
  }

  useLayoutEffect(draw);
  useEffect(run, [test]); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(cards, [list, bg]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ---- go ---- */
  useEffect(() => {
    const q = new URLSearchParams(location.search).get('c');
    if (q && ok(q)) setX(parse(q));
    setBg(savedBg());
    const kept = store.get<Saved[]>('vl-xh-saved', []);
    if (Array.isArray(kept)) setSavedState(kept.filter(s => s && typeof s.n === 'string' && ok(s.c)).slice(0, 48));
    whenPictureLoads(() => {
      draw();
      cards();
    });
    const cv = cvRef.current!;
    const fit = new ResizeObserver(() => {
      const r = cv.getBoundingClientRect();
      cv.width = Math.round(r.width * dpr());
      cv.height = Math.round(r.height * dpr());
      draw();
    });
    fit.observe(cv);
    const strip = new ResizeObserver(cards);
    strip.observe(cardsRef.current!);
    const v = view.current;
    return () => {
      fit.disconnect();
      strip.disconnect();
      whenPictureLoads(null);
      cancelAnimationFrame(v.raf);
      v.raf = 0;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // the address always holds the crosshair: reload keeps it, Share copies it
  useEffect(() => {
    const t = setTimeout(() => history.replaceState(history.state, '', linkTo(code) + location.hash), 250);
    return () => clearTimeout(t);
  }, [code]);

  /* ---- changes ---- */
  const set = (keys: Record<string, string>) => setX(o => {
    const n = clone(o);
    Object.assign(n.P, keys);
    return n;
  });
  const toggle = (k: string) => {
    const lit = !on(x, k);
    // first time the height is set apart, start it at the current length
    const first = lit && /^[01]g$/.test(k) && x.P[k[0] + 'v'] === undefined;
    set({ [k]: lit ? '1' : '0', ...(first && { [k[0] + 'v']: String(val(x, k[0] + 'l')) }) });
  };
  function load(c: string, said: string) {
    try {
      const n = parse(c);
      const old = x;
      setX(n);
      say({ text: said + (n.A.length || n.S.length ? ' Its ADS and sniper settings are kept.' : ''), undo: build(n) === code ? undefined : () => setX(old) });
    } catch (e) {
      say({ text: (e as Error).message, bad: true });
    }
  }
  // a card sits below the bench: bring the preview back into view
  function loadCard(s: Saved) {
    load(s.c, `${s.n} is loaded.`);
    benchRef.current!.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  }
  function leaveCode() {
    if (typed !== null && typed.trim() && typed.trim() !== code) load(typed, 'Your code is loaded.');
    setTyped(null);
  }
  const setSaved = (l: Saved[]) => {
    setSavedState(l);
    store.set('vl-xh-saved', l);
  };
  function save() {
    setMine(true);
    const twin = saved.find(s => build(parse(s.c)) === code);
    if (twin) return say({ text: `Already saved as ${twin.n}.` });
    let i = saved.length + 1;
    while (saved.some(s => s.n === 'Crosshair ' + i)) i++;
    setSaved([{ n: 'Crosshair ' + i, c: code }, ...saved].slice(0, 48));
    say({ text: 'Saved on this device. Find it below, under Your crosshairs.' });
  }

  const hex = colorOf(x).slice(1).toUpperCase();
  const custom = /^[0-9A-Fa-f]{6}/.test(x.P.u || '') ? x.P.u.slice(0, 6) : 'FF4655';
  const setHex = (h: string) => /^#?[0-9a-f]{6}$/i.test(h.trim()) && set({ c: '8', u: h.trim().replace('#', '').toUpperCase() + 'FF' });
  // a test that shows nothing says so, instead of looking broken
  const errKey = test === 'move' ? 'm' : 'f';
  const steady = test !== 'still' && !['0', '1'].some(l => on(x, l + 'b') && on(x, l + errKey));

  const Switch = ({ k, label, game, shows }: { k: string; label: string; game?: string; shows?: Test }) => (
    <label className="xm-row xm-row--sw">
      <span>{label}{game && <small>{game}</small>}</span>
      <input type="checkbox" role="switch" checked={on(x, k)} onChange={() => { toggle(k); if (shows) setTest(shows); }} />
    </label>
  );

  return (
    <>
      <Banner agent="sova" color="#355285" title="Crosshair Maker">Shape it, try it on real Valorant walls, copy the code into the game.</Banner>

      <div className="xm">
        <div className="xm-bench" ref={benchRef}>
          <section className="xm-view" aria-label="Preview and code">
            <div className="xm-stage">
              <canvas ref={cvRef} role="img" aria-label={`Your crosshair on ${bg.name}`} onPointerMove={look} onPointerDown={press} onPointerUp={release} onPointerLeave={release} onPointerCancel={release} />
              <span className="xm-where">{bg.name}</span>
              {steady ? <p className="xm-hint is-note">This one stays still when you {test}.</p> : !looked && <p className="xm-hint" aria-hidden="true">Move to look around, hold to shoot</p>}
              <div className="xm-seg xm-test" role="group" aria-label="Try it">
                {TESTS.map(([t, label]) => <button key={t} type="button" aria-pressed={test === t} onClick={() => setTest(t)}>{label}</button>)}
              </div>
              <div className="xm-seg xm-zoom" role="group" aria-label="Zoom">
                {[1, 2, 4].map(z => <button key={z} type="button" aria-pressed={zoom === z} title={z === 1 ? 'Real size on a 1080p screen' : undefined} onClick={() => setZoom(z)}>{z}x</button>)}
              </div>
            </div>
            <form className="xm-code" autoComplete="off" onSubmit={e => { e.preventDefault(); leaveCode(); }}>
              <label className="xm-codebox">
                <span>Code <small>paste one here to load it</small></span>
                <input
                  type="text" spellCheck="false" maxLength={600} value={typed ?? code}
                  onFocus={e => e.target.select()} onChange={e => setTyped(e.target.value)} onBlur={leaveCode}
                  onPaste={e => { e.preventDefault(); setTyped(null); load(e.clipboardData.getData('text'), 'Your code is loaded.'); }}
                />
              </label>
              <button type="button" className={'xm-copy' + (done === 'copy' ? ' is-done' : '')} onClick={() => copy(code, 'copy', 'Copied. In Valorant: Settings, Crosshair, Import Profile Code.', COPY_FAIL)}>{done === 'copy' ? 'Copied' : 'Copy code'}</button>
            </form>
          </section>

          <Walls title="Try it on" bg={bg} pick={setBg} />

          <section className="xm-panel" aria-label="Shape your crosshair">
            <div className="xm-color">
              <div className="xm-colorhead"><span>Colour</span><label>#<Box value={hex} take={setHex} maxLength={7} spellCheck="false" aria-label="Colour as a hex code" /></label></div>
              <div className="xm-sws">
                {COLORS.map(([name, h], i) => <button key={name} type="button" className="xm-sw" style={vars({ '--c': '#' + h })} aria-label={name} title={name} aria-pressed={val(x, 'c') === i} onClick={() => set({ c: String(i) })} />)}
                <label className="xm-sw xm-sw--own" style={vars({ '--c': '#' + custom })} data-on={val(x, 'c') === 8 || undefined} title="Any colour"><input type="color" value={'#' + custom.toLowerCase()} aria-label="Any colour" onChange={e => setHex(e.target.value)} /></label>
              </div>
            </div>
            <div className="xm-seg xm-parts" role="group" aria-label="Part to change">
              {PARTS.map((q, i) => <button key={q.tab} type="button" aria-pressed={i === part} aria-label={q.sw ? `${q.name}, ${on(x, q.sw) ? 'on' : 'off'}` : q.name} data-off={(q.sw && !on(x, q.sw)) || undefined} onClick={() => { setPart(i); if (!p.sw && i !== part) setTest('still'); }}>{q.tab}</button>)}
            </div>
            <div className="xm-rows">
              {p.sw && Switch({ k: p.sw, label: 'Show ' + p.name.toLowerCase() })}
              {p.sw && !on(x, p.sw) ? <p className="xm-none">{p.off}</p> : p.rows.map(r => {
                if ('head' in r) return <h3 key={r.head}>{r.head}</h3>;
                if ('tog' in r) return <div key={r.tog}>{Switch({ k: r.tog, label: r.label, game: r.game, shows: r.shows })}</div>;
                if (r.when && !on(x, r.when)) return null;
                const v = Math.round(val(x, r.num) * (r.pct ? 100 : 1));
                const take = (s: string) => {
                  const n = parseFloat(s);
                  if (!isNaN(n)) set({ [r.num]: String(Math.round(clamp(n, r.min, r.max)) / (r.pct ? 100 : 1)) });
                };
                const id = 'xm-' + r.num;
                return (
                  <div className="xm-row" key={r.num}>
                    <label htmlFor={id}>{r.label}{r.game && <small>{r.game}</small>}</label>
                    <input id={id} type="range" min={r.min} max={r.max} value={v} aria-valuetext={r.pct ? v + '%' : undefined} style={vars({ '--fill': clamp(((v - r.min) / (r.max - r.min)) * 100, 0, 100) + '%' })} onChange={e => take(e.target.value)} />
                    <Box key={part} className="xm-num" type="number" inputMode="numeric" min={r.min} max={r.max} value={String(v)} take={take} aria-label={r.label + (r.pct ? ', percent' : '')} />
                  </div>
                );
              })}
            </div>
            <div className="xm-keys">
              <button type="button" onClick={save}><Icon name="save" />Save</button>
              <button type="button" className={done === 'link' ? 'is-done' : undefined} onClick={() => copy(location.origin + linkTo(code), 'link', 'Link copied. It opens this crosshair here.', COPY_FAIL)}><Icon name="link" />Share</button>
              <button type="button" onClick={() => load('0', "Back to the game's default.")}><Icon name="reset" />Reset</button>
            </div>
          </section>

        </div>
      </div>

      <section className="ct-sec xm-starts" aria-labelledby="xmStarts">
        <div className="xm-bar">
          <h2 className="ct-title" id="xmStarts">{mine ? 'Your crosshairs' : 'Start from one of these'}</h2>
          <div className="xm-seg" role="group" aria-label="Which crosshairs">
            <button type="button" aria-pressed={!mine} onClick={() => setMine(false)}>Ready-made</button>
            <button type="button" aria-pressed={mine} onClick={() => setMine(true)}>Saved{saved.length > 0 && ' ' + saved.length}</button>
          </div>
        </div>
        <div className="xm-cards" ref={cardsRef}>
          {list.map((s, i) => (
            <div className="xm-card" key={s.n + s.c}>
              <button type="button" className="xm-pic" aria-label={`Load ${s.n}`} aria-pressed={s.c === code} onClick={() => loadCard(s)}><canvas data-code={s.c} /></button>
              {mine ? (
                <>
                  <input
                    defaultValue={s.n} maxLength={24} spellCheck="false" aria-label={`Name of ${s.n}`}
                    onKeyDown={e => e.key === 'Enter' && e.currentTarget.blur()}
                    onBlur={e => {
                      const n = e.target.value.trim();
                      if (n && n !== s.n) setSaved(saved.map((o, j) => (j === i ? { ...o, n } : o)));
                      else e.target.value = s.n;
                    }}
                  />
                  <button type="button" className="xm-del" aria-label={`Delete ${s.n}`} onClick={() => { const all = saved; setSaved(saved.filter((_, j) => j !== i)); say({ text: `${s.n} deleted.`, undo: () => setSaved(all) }); }}><Icon name="x" /></button>
                </>
              ) : <b aria-hidden="true">{s.n}</b>}
            </div>
          ))}
          {mine && !saved.length && <p className="xm-none">Nothing saved yet. Press <b>Save</b> to keep the crosshair you're making on this device.</p>}
          {!mine && <a className="xm-card xm-more" href={u('/valorant/crosshair-gallery')}><span className="xm-pic"><Icon name="next" /></span><b>See them all</b></a>}
        </div>
      </section>

      {toast}

      <Section id="xhHowTitle" title="Put it in your game" last jett="Three steps and it's in your game. Faster than my dash? Nothing is, but this comes close.">
        <ol className="ct-steps">
          <li>Press <b>Copy code</b> under the preview.</li>
          <li>In Valorant, open <b>Settings</b>, go to the <b>Crosshair</b> tab and pick the profile you want to replace.</li>
          <li>Press <b>Import Profile Code</b> next to the profile name, paste the code and import it.</li>
        </ol>
      </Section>
    </>
  );
}
