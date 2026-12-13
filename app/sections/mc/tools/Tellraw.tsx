// /minecraft/tools/tellraw: text components (text.ts) sent as chat (/tellraw), a title, a subtitle or
// the action bar, previewed on a game screen drawn with the game's font and HUD sprites. Hover a part
// in the preview to see its hover text, like in game; click it to edit it. Outputs for 1.21.5+ (SNBT
// text), 1.16-1.21.4 (JSON), 1.13-1.15 (JSON, old hover) and Bedrock (rawtext, no click or hover).
// Game sizes: chat at 1x with a 50% black backing 320 px wide, titles at 4x and subtitles at 2x
// centred, the action bar 2x above the hotbar.
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { CopyBtn } from '../parts';
import * as F from '../font';
import * as T from '../text';
import { img as F_img } from '../dyes';
import { doc, TextEditor, type TextDoc } from '../TextEditor';
import { useObfuscated, useWidth } from './ColorCodes';

type Mode = 'chat' | 'title' | 'subtitle' | 'actionbar';
const MODES: [Mode, string, string][] = [['chat', 'Chat', '/tellraw, can be clicked'], ['title', 'Title', 'Big text in the middle'], ['subtitle', 'Subtitle', 'Under the title'], ['actionbar', 'Action bar', 'Above the hotbar']];
const START = [
  T.part('[Parchrome] ', { color: 'gold', bold: true }),
  T.part('Welcome, ', { color: 'gray' }),
  { ...T.blank('selector'), color: 'yellow' },
  T.part('! ', { color: 'gray' }),
  T.part('Click to see the rules', { color: 'aqua', underlined: true, click: { action: 'run_command', value: '/trigger rules' }, hover: 'Opens the server rules' }),
];
const HUD = { bar: '/minecrafticons/gui/hotbar.png', sel: '/minecrafticons/gui/hotbar_selection.png', heart: '/minecrafticons/gui/heart_full.png', food: '/minecrafticons/gui/food_full.png' };
interface Hit { x: number; y: number; w: number; h: number; c: T.Comp }

/** Reads pasted JSON text (from another tool) into parts; throws when it isn't JSON. */
function importJson(v: string) {
  const data = JSON.parse(v), out: T.Comp[] = [];
  type Inh = Partial<Record<'color' | T.StyleKey, unknown>>;
  const walk = (n: unknown, inh: Inh) => {
    if (typeof n === 'string') { const o = T.blank('text'); o.text = n; for (const k in inh) if (inh[k as keyof Inh] != null) (o as unknown as Record<string, unknown>)[k] = inh[k as keyof Inh]; if (n) out.push(o); return; }
    if (Array.isArray(n)) { n.forEach(x => walk(x, inh)); return; }
    const m = n as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
    const st: Inh = {};
    for (const k of ['color', 'bold', 'italic', 'underlined', 'strikethrough', 'obfuscated'] as const) st[k] = m[k] != null ? m[k] : inh[k];
    const o2 = T.blank(m.selector ? 'selector' : m.score ? 'score' : m.keybind ? 'keybind' : 'text') as unknown as Record<string, unknown> & T.Comp;
    for (const k in st) if (st[k as keyof Inh] != null) o2[k] = st[k as keyof Inh];
    if (m.text != null) o2.text = String(m.text);
    if (m.selector) o2.selector = m.selector;
    if (m.score) { o2.name = m.score.name; o2.objective = m.score.objective; }
    if (m.keybind) o2.key = m.keybind;
    const ce = m.clickEvent || m.click_event, he = m.hoverEvent || m.hover_event;
    if (ce) o2.click = { action: ce.action, value: String(ce.value != null ? ce.value : ce.command || ce.url || ce.page || '') };
    if (he) o2.hover = typeof (he.contents || he.value) === 'string' ? he.contents || he.value : JSON.stringify(he.contents || he.value);
    out.push(o2);
    if (m.extra) walk(m.extra, st);
  };
  walk(data, {});
  return out;
}

export function Tellraw() {
  const [d, setD] = useState<TextDoc>(() => doc(START));
  const [mode, setMode] = useState<Mode>('chat');
  const [ver, setVer] = useState(2);
  const [tgt, setTgt] = useState('@a');
  const [times, setTimes] = useState(['10', '70', '20']);
  const [msg, setMsg] = useState<{ t: string; err: boolean } | null>(null);
  const [, setFontIn] = useState(F.ready());
  const json = useRef<HTMLTextAreaElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const mouse = useRef<[number, number] | null>(null);
  const hits = useRef<Hit[]>([]);
  const list = d.list;

  // ---- commands ----
  let out: string;
  if (ver === 3) out = (mode === 'chat' ? '/tellraw ' + tgt + ' ' : '/titleraw ' + tgt + ' ' + mode + ' ') + T.rawtext(list);
  else {
    const txt = ver === 2 ? T.snbt(list) : T.json(list, ver === 0);
    out = mode === 'chat' ? '/tellraw ' + tgt + ' ' + txt : '/title ' + tgt + ' ' + mode + ' ' + txt;
  }
  const more = mode === 'chat' || mode === 'actionbar' ? '' : '/title ' + tgt + ' times ' + times.map((t, i) => t || [10, 70, 20][i]).join(' ');
  const full = more ? more + '\n' + out : out;
  const longest = Math.max(...full.split('\n').map(l => l.length));
  const notes: string[] = [];
  if (ver === 3 && list.some(x => x.click || x.hover)) notes.push('Bedrock has no click or hover events, so they are left out.');
  if ((ver === 0 || ver === 3) && list.some(x => x.color && x.color[0] === '#')) notes.push('Hex colours need Java 1.16+, so the nearest of the 16 colours is used.');
  if (mode !== 'chat' && list.some(x => x.click)) notes.push('Titles and the action bar cannot be clicked. Click events only work in chat.');
  if (ver === 2 && list.some(x => x.click && /^\//.test(x.click.value) && x.click.action !== 'open_url')) notes.push('From 1.21.5 the leading / in a run command is optional.');

  // ---- the game screen ----
  const runs = T.runs(list, 'ffffff');
  const draw = () => {
    const c = cv.current!, W = (c.parentNode as HTMLElement).clientWidth, H = Math.round(W * 0.62), dpr = Math.min(2, window.devicePixelRatio || 1);
    const g = W >= 380 ? 2 : 1; // GUI scale, like the game's: 2 once the hotbar fits
    c.width = W * dpr; c.height = H * dpr; c.style.height = H + 'px';
    const x = c.getContext('2d')!;
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.imageSmoothingEnabled = false;
    // a dusk sky over dark hills, so text reads as it does in game
    const sky = x.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#2b3c63'); sky.addColorStop(0.55, '#7a6f8f'); sky.addColorStop(0.56, '#2e3b2c'); sky.addColorStop(1, '#1d2619');
    x.fillStyle = sky; x.fillRect(0, 0, W, H);
    x.fillStyle = '#25301f';
    for (let i = 0; i < W; i += 8 * g) { const hh = (Math.sin(i * 0.013) + Math.sin(i * 0.031)) * 6 * g; x.fillRect(i, H * 0.56 - hh, 8 * g, hh + 2); }
    // HUD: hotbar, hearts, food
    const hud = Object.fromEntries(Object.entries(HUD).map(([k, v]) => [k, F_img(v)])) as Record<keyof typeof HUD, HTMLImageElement>;
    const bw = 182 * g, bx = Math.round((W - bw) / 2), by = H - 23 * g;
    if (hud.bar.naturalWidth) x.drawImage(hud.bar, bx, by, bw, 22 * g);
    if (hud.sel.naturalWidth) x.drawImage(hud.sel, bx - g, by - g, 24 * g, 23 * g);
    for (let i = 0; i < 10; i++) {
      if (hud.heart.naturalWidth) x.drawImage(hud.heart, bx + i * 8 * g, by - 10 * g, 9 * g, 9 * g);
      if (hud.food.naturalWidth) x.drawImage(hud.food, bx + bw - 9 * g - i * 8 * g, by - 10 * g, 9 * g, 9 * g);
    }
    hits.current = [];
    // draw runs and remember where each component landed, for hover
    const hitDraw = (rs: T.CompRun[], px: number, py: number, sc: number) => {
      let cx = px;
      for (const r of rs) {
        const w = F.width([r]) * sc;
        F.draw(x, [r], cx, py, { scale: sc });
        if (r.comp) hits.current.push({ x: cx, y: py - sc, w, h: 10 * sc, c: r.comp });
        cx += w;
      }
    };
    if (mode === 'chat') {
      const chatW = Math.min(320, Math.floor(W / g) - 8), lines = F.wrap(runs, chatW - 4), lh = 9 * g, top = by - 22 * g - lines.length * lh;
      lines.forEach((ln, li) => {
        const y = top + li * lh;
        x.fillStyle = 'rgba(0,0,0,0.5)'; x.fillRect(2 * g, y, chatW * g, lh);
        hitDraw(ln, 4 * g, y + g, g);
      });
    } else if (mode === 'actionbar') {
      hitDraw(runs, Math.round((W - F.width(runs) * g) / 2), by - 31 * g, g);
    } else {
      let big = mode === 'title' ? 4 * g : 2 * g, tw = F.width(runs) * big;
      if (tw > W - 16) big = Math.max(1, Math.floor((W - 16) / F.width(runs)));
      tw = F.width(runs) * big;
      hitDraw(runs, Math.round((W - tw) / 2), Math.round(H * (mode === 'title' ? 0.32 : 0.5)), big);
      if (mode === 'subtitle') { x.globalAlpha = 0.35; F.draw(x, [{ text: 'Title goes here', color: 'ffffff' }], Math.round((W - F.width([{ text: 'Title goes here' }]) * 4 * g) / 2), Math.round(H * 0.32), { scale: 4 * g }); x.globalAlpha = 1; }
    }
    // hover tooltip, like the game's: dark purple-edged box at the mouse
    const m = mouse.current;
    if (m) {
      const hit = hits.current.find(h => m[0] >= h.x && m[0] <= h.x + h.w && m[1] >= h.y && m[1] <= h.y + h.h);
      c.style.cursor = hit && (hit.c.click || hit.c.hover) ? 'pointer' : 'default';
      if (hit && hit.c.hover) {
        const tr = F.parse(hit.c.hover), tw2 = F.width(tr) * g, tx = Math.min(W - tw2 - 10 * g, m[0] + 12), ty = Math.max(4, m[1] - 14 * g);
        x.fillStyle = 'rgba(16,0,16,0.94)'; x.fillRect(tx - 3 * g, ty - 3 * g, tw2 + 6 * g, 14 * g);
        x.strokeStyle = '#25015b'; x.lineWidth = g; x.strokeRect(tx - 2.5 * g, ty - 2.5 * g, tw2 + 5 * g, 13 * g);
        F.draw(x, tr, tx, ty, { scale: g });
      }
    }
  };
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useLayoutEffect(draw);
  useEffect(() => {
    F.load(() => setFontIn(true));
    for (const v of Object.values(HUD)) F_img(v, () => drawRef.current());
  }, []);
  useWidth(stage, draw);
  useObfuscated(F.ready() && F.hasObf(runs), draw);
  const at = (e: React.MouseEvent): [number, number] => { const r = cv.current!.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

  const load = () => {
    try {
      const parts = importJson(json.current!.value.trim());
      setD({ list: parts.length ? parts : [T.blank('text')], at: 0, rev: d.rev + 1 });
      setMsg({ t: 'Read ' + parts.length + ' parts.', err: false });
    } catch {
      setMsg({ t: 'That is not valid JSON. Paste the part after /tellraw @a.', err: true });
    }
  };

  return (
    <ToolPage title="Tellraw" sub="Editor.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Tellraw editor">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Say it in{' '}<em>chat.</em></h3>
                <p className="mch-sec-sub">Build the message part by part. Each part has its own colour, style, click and hover.</p>
              </div>
            </header>
            <div className="pt-make tr-make" id="trMode" role="group" aria-label="Where it shows">
              {MODES.map(([m, t, sub], i) => <Fragment key={m}>{i ? ' ' : null}<button type="button" className="pt-mode" data-mode={m} aria-pressed={mode === m} onClick={() => setMode(m)}><b>{t}</b><span>{sub}</span></button></Fragment>)}
            </div>
            <div className="mct-gen pt-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel">
                  <h4 className="pt-h">Message parts</h4>
                  <TextEditor id="trEditor" value={d} onChange={setD} />
                </div>
                <div className="pt-panel" id="trTimes" hidden={mode === 'chat' || mode === 'actionbar'}>
                  <h4 className="pt-h">Timing{' '}<span className="pt-opt">in ticks, 20 = 1 second</span></h4>
                  <div className="motd-players">
                    {['Fade in', 'Stay', 'Fade out'].map((l, i) => <Fragment key={l}>{i ? ' ' : null}<label className="pt-mini">{l}{' '}<input className="pt-input" id={['trIn', 'trStay', 'trOut'][i]} type="number" min="0" value={times[i]} onChange={e => { const v = e.target.value; setTimes(t => t.map((x, k) => (k === i ? v : x))); }} /></label></Fragment>)}
                  </div>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Import JSON{' '}<span className="pt-opt">optional</span></h4>{' '}
                  <textarea className="pt-input cc-input" id="trJson" rows={2} spellCheck="false" placeholder={'["",{"text":"Hello","color":"gold"}]'} aria-label="JSON text to import" ref={json} />{' '}
                  <div className="bcn-own-res">
                    <p className={'crd-paste-msg' + (msg?.err ? ' is-error' : '')} id="trJsonMsg" role="status">{msg?.t}</p>
                    <button type="button" className="pt-link" id="trImport" onClick={load}>Load it into the editor</button>
                  </div>
                </div>
              </div>
              <aside className="mct-out pt-out" aria-label="Result">
                <div className="tr-stage" ref={stage}>
                  <canvas id="trCanvas" aria-label="Game screen preview. Hover a part to see its hover text." ref={cv}
                    onMouseMove={e => { mouse.current = at(e); draw(); }} onMouseLeave={() => { mouse.current = null; draw(); }}
                    onClick={e => { const m = at(e), hit = hits.current.find(h => m[0] >= h.x && m[0] <= h.x + h.w && m[1] >= h.y && m[1] <= h.y + h.h); const i = hit ? d.list.indexOf(hit.c) : -1; if (i > -1) setD({ ...d, at: i, rev: d.rev + 1 }); }} />
                </div>
                <div className="pt-cmd">
                  <div className="pt-cmd-head">
                    <div className="pt-ver" id="trVer" role="group" aria-label="Game version">
                      {([[2, '1.21.5+'], [1, '1.16 – 1.21.4'], [0, '1.13 – 1.15'], [3, 'Bedrock']] as [number, string][]).map(([v, l]) => <button key={v} type="button" data-ver={v} aria-pressed={ver === v} onClick={() => setVer(v)}>{l}</button>)}
                    </div>
                  </div>
                  <div className="mch-term mct-term pt-term">
                    <code className="mct-code" id="trCmd">{full}</code>{' '}
                    <div className="mct-term-foot">
                      <span className="mct-meta" id="trMeta" role="status" aria-live="polite">{out.length + ' characters'}{longest > 256 ? <>{' '}<span className="mch-term-flags"><em className="is-block">Command block only</em></span></> : null}</span>{' '}
                      <CopyBtn className="pt-copy" id="trCopy" text={full} aria-label="Copy the command" />
                    </div>
                  </div>
                  <div className="pt-send">
                    <label className="pt-mini">Send to{' '}
                      <select className="pt-input" id="trTarget" value={tgt} onChange={e => setTgt(e.target.value)}>
                        <option value="@a">@a, everyone</option>
                        <option value="@p">@p, nearest player</option>
                        <option value="@s">@s, yourself</option>
                        <option value="@r">@r, a random player</option>
                      </select>
                    </label>
                  </div>
                </div>
                <ul className="pt-notes" id="trNotes">{notes.map((n, i) => <li key={i}>{n}</li>)}<li>Click a part in the preview to edit it. Hover it to see its hover text.</li></ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
