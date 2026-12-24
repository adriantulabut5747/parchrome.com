// /minecraft/tools/tellraw: styled text sent as chat (/tellraw), a title, a subtitle or the action bar, on a game screen drawn
// with the game's font and HUD. "@p", {score:kills} and {key.jump} in the text are filled in by the game (tokens, styled.ts).
// Outputs (text.ts): 1.21.5+ (SNBT text), 1.16-1.21.4 (JSON), 1.13-1.15 (JSON, old hover) and Bedrock (rawtext).
// Game sizes: chat lines 320 px wide on half black, titles at 4x and subtitles at 2x centred, the action bar over the hotbar.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Bench, Command, Group, Seg, Select } from '../Bench';
import { img } from '../dyes';
import * as F from '../font';
import { ToolPage } from '../Hero';
import { Pixels, Ready } from '../Ready';
import { MESSAGES } from './designs';
import { NumBox } from '../parts';
import { RichText, type Click } from '../RichText';
import { plain, tokens } from '../styled';
import * as T from '../text';
import { sized, useObfuscated, useWidth } from './ColorCodes';
import { GiveTo } from './makers';
import './tellraw.css';

type Mode = 'chat' | 'title' | 'subtitle' | 'actionbar';
const MODES = [['chat', 'Chat'], ['title', 'Title'], ['subtitle', 'Subtitle'], ['actionbar', 'Action bar']] as const;
const VERS = [[2, '1.21.5 and newer'], [1, '1.16 to 1.21.4'], [0, '1.13 to 1.15'], [3, 'Bedrock']] as const;
const CLICKS: Click[] = [
  ['run_command', 'Runs a command', 'Command', '/spawn'], ['suggest_command', 'Types in their chat box', 'Text', '/msg Steve '],
  ['open_url', 'Opens a link', 'Link', 'https://parchrome.com'], ['copy_to_clipboard', 'Copies text', 'Text to copy', 'play.example.com'],
];
const START = [
  T.part('[Parchrome] ', { color: 'gold', bold: true }), T.part('Welcome, ', { color: 'gray' }), T.part('@p', { color: 'yellow' }), T.part('! ', { color: 'gray' }),
  T.part('Click to see the rules', { color: 'aqua', underlined: true, click: { action: 'run_command', value: '/trigger rules' }, hover: 'Opens the server rules' }),
];
const SHORT = [T.part('Welcome, ', { color: 'gold', bold: true }), T.part('@p', { color: 'yellow', bold: true }), T.part('!', { color: 'gold', bold: true })]; // what fits as a title
const HUD = { bar: '/minecrafticons/gui/hotbar.png', sel: '/minecrafticons/gui/hotbar_selection.png', heart: '/minecrafticons/gui/heart_full.png', food: '/minecrafticons/gui/food_full.png' };

export function Tellraw() {
  const [parts, setParts] = useState(START);
  const [mode, setMode] = useState<Mode>('chat');
  const [ver, setVer] = useState(2);
  const [tgt, setTgt] = useState('@a');
  const [times, setTimes] = useState([0.5, 3.5, 1]); // seconds: fade in, stay, fade out
  const cv = useRef<HTMLCanvasElement>(null), stage = useRef<HTMLDivElement>(null);
  const mouse = useRef<[number, number] | null>(null);

  // ---- commands ---- only chat can be clicked, and Bedrock has no clicks or hover texts at all
  const links = mode === 'chat' && ver !== 3;
  const list = tokens(links ? parts : parts.map(c => ({ ...c, click: null, hover: '' }))), to = tgt.replace(/\s+/g, '') || '@a';
  const say = (where: string, l: T.Comp[]) => {
    const text = ver === 3 ? T.rawtext(l) : ver === 2 ? T.snbt(l) : T.json(l, ver === 0);
    return where === 'chat' ? `/tellraw ${to} ${text}` : `/${ver === 3 ? 'titleraw' : 'title'} ${to} ${where} ${text}`;
  };
  const out = [say(mode, list)];
  if (mode === 'title' || mode === 'subtitle') out.unshift(`/title ${to} times ${times.map(t => Math.round(t * 20)).join(' ')}`);
  if (mode === 'subtitle') out.push(say('title', [T.part(ver === 3 ? ' ' : '')])); // the game shows a subtitle once a title is sent

  // ---- the game screen ----
  const runs = T.runs(list, 'ffffff');
  const cut = F.width(runs) * { chat: 0, title: 4, subtitle: 2, actionbar: 1 }[mode] > 480; // a 1080p screen is 480 of the game's pixels wide
  const draw = () => {
    const c = cv.current, box = stage.current;
    if (!c || !box || !F.ready()) return;
    const W = box.clientWidth, H = box.clientHeight, g = W >= 1160 ? 4 : W >= 780 ? 3 : W >= 380 ? 2 : 1; // GUI scale: as big as the hotbar fits
    const x = sized(c, W, H), hud = Object.fromEntries(Object.entries(HUD).map(([k, v]) => [k, img(v)])) as Record<keyof typeof HUD, HTMLImageElement>;
    const bw = 182 * g, bx = Math.round((W - bw) / 2), by = H - 23 * g;
    const put = (im: HTMLImageElement, ...r: [number, number, number, number]) => { if (im.naturalWidth) x.drawImage(im, ...r); };
    put(hud.bar, bx, by, bw, 22 * g);
    put(hud.sel, bx - g, by - g, 24 * g, 23 * g);
    for (let i = 0; i < 10; i++) { put(hud.heart, bx + i * 8 * g, by - 16 * g, 9 * g, 9 * g); put(hud.food, bx + bw - 9 * g - i * 8 * g, by - 16 * g, 9 * g, 9 * g); }
    let over: T.Comp | null = null;
    const m = mouse.current;
    const write = (rs: T.CompRun[], left: number, y: number, k: number) => {
      let at = left;
      for (const r of rs) {
        const w = F.width([r]) * k;
        F.draw(x, [r], at, y, { scale: k });
        if (m && m[0] >= at && m[0] < at + w && m[1] >= y - k && m[1] < y + 9 * k) over = r.comp;
        at += w;
      }
    };
    const mid = (k: number) => Math.round((W - F.width(runs) * k) / 2), fit = (k: number) => Math.max(1, Math.min(k, Math.floor((W - 16) / Math.max(1, F.width(runs)))));
    if (mode === 'chat') {
      const wide = Math.min(320, Math.floor(W / g) - 8), rows = F.wrap(runs, wide - 4), lh = 9 * g, top = by - 26 * g - rows.length * lh;
      x.fillStyle = 'rgba(0, 0, 0, 0.5)'; x.fillRect(0, top, (wide + 8) * g, rows.length * lh);
      rows.forEach((r, i) => write(r, 4 * g, top + i * lh + g, g));
    } else if (mode === 'actionbar') write(runs, mid(fit(g)), by - 32 * g, fit(g));
    else { const k = fit(mode === 'title' ? 4 * g : 2 * g); write(runs, mid(k), Math.round((H - 40 * g) * (mode === 'title' ? 0.42 : 0.56)), k); }
    // the hover text, like the game's: a dark plate with a purple edge at the mouse
    const c2 = over as T.Comp | null;
    c.style.cursor = c2?.click ? 'pointer' : 'default';
    if (m && c2?.hover) {
      const t = F.parse(c2.hover, { mark: '§' }), w = F.width(t) * g, a = Math.max(4 * g, Math.min(W - w - 5 * g, m[0] + 6 * g)), b = Math.max(5 * g, m[1] - 14 * g);
      x.fillStyle = 'rgba(16, 0, 16, 0.94)'; x.fillRect(a - 4 * g, b - 4 * g, w + 8 * g, 16 * g);
      x.strokeStyle = '#2d0a63'; x.lineWidth = g; x.strokeRect(a - 2.5 * g, b - 2.5 * g, w + 5 * g, 13 * g);
      F.draw(x, t, a, b, { scale: g });
    }
  };
  const now = useRef(draw);
  now.current = draw;
  useLayoutEffect(draw);
  useEffect(() => {
    F.load(() => now.current());
    for (const v of Object.values(HUD)) img(v, () => now.current());
  }, []);
  useWidth(stage, draw);
  useObfuscated(F.hasObf(runs), draw);
  const over = (e: React.PointerEvent) => { const r = cv.current!.getBoundingClientRect(); mouse.current = [e.clientX - r.left, e.clientY - r.top]; draw(); };

  const text = plain(parts);
  const hint = text.includes('{score:kills}') ? 'Change “kills” to the name of your own scoreboard objective.' : text.includes('{key.') ? 'Shows the player’s own key. “key.sneak” or “key.inventory” work too.' : undefined;
  return (
    <ToolPage title="Tellraw Editor" intro="Write a message, give it colours and links, then copy the command.">
      <Bench label="Tellraw editor" className="mb--pin tw" left={<>
        <div className="mb-stage tw-stage" ref={stage}>
          <canvas ref={cv} role="img" aria-label={'In the game: ' + list.map(T.shown).join('')} onPointerMove={over} onPointerDown={over} onPointerLeave={e => { if (e.pointerType === 'mouse') { mouse.current = null; draw(); } }} />
        </div>
        <Command text={out}>
          <div className="mk-opts">
            <Select label="Game version" value={ver} items={VERS} pick={v => setVer(+v)} />
            <GiveTo label="Send to" value={tgt} set={setTgt} />
          </div>
        </Command>
      </>}>
        <Group title="Where it shows">
          <Seg label="Where it shows" items={MODES} value={mode} pick={m => { setMode(m); setParts(p => (p === START && m !== 'chat' ? SHORT : p === SHORT && m === 'chat' ? START : p)); }} />
          {mode === 'subtitle' && <p className="mb-hint">A subtitle needs a title to show, so the last command sends an empty one.</p>}
        </Group>
        <RichText parts={parts} set={setParts} base="white" label="Message" rows={3} placeholder="Welcome to the server!" hint={hint} warn={cut && `Too long for ${mode === 'actionbar' ? 'the action bar' : `a ${mode}`}: the game cuts both ends off at the edge of the screen.`}
          inserts={[['Player', '@p'], ['Score', '{score:kills}'], ['Key', '{key.jump}']]} clicks={links ? CLICKS : undefined} linkColor="aqua" />
        {!links && parts.some(c => c.click) && <p className="mb-hint">{ver === 3 ? 'Bedrock has no links in text, so yours is left out.' : 'Only chat can be clicked, so your link is left out here.'}</p>}
        {(mode === 'title' || mode === 'subtitle') && <Group title="Timing" note="in seconds">
          <div className="tw-times">
            {['Fade in', 'Stay', 'Fade out'].map((l, i) => <label key={l} className="mb-field"><span>{l}</span><NumBox min="0" max="600" step="0.5" value={times[i]} onCommit={v => setTimes(t => t.map((o, k) => (k === i ? Math.min(600, Math.max(0, +v || 0)) : o)))} /></label>)}
          </div>
        </Group>}
      </Bench>
      <Ready id="tw-ready" title="Ready messages" say="Pick one, then change the words, the colours and the link." line cols={[1, 1, 1]} list={MESSAGES.map(m => {
        const where = MODES.find(x => x[0] === m.mode)![1], runs = T.runs(tokens(m.parts), 'ffffff');
        return {
          name: m.name, say: where + (m.parts.some(p => p.click) ? ', with a link' : ''), load: () => { setParts(m.parts); setMode(m.mode); setTgt(m.to); },
          pic: <Pixels w={256} h={40} most={2} draw={x => {
            if (m.mode === 'chat') {
              const rows = F.wrap(runs, 248);
              rows.forEach((r, i) => F.draw(x, r, 4, Math.round(20 - rows.length * 4.5) + i * 9));
            } else { const k = m.mode === 'title' ? 2 : 1; F.draw(x, runs, Math.round((256 - F.width(runs) * k) / 2), 20 - 4 * k, { scale: k }); }
          }} />,
        };
      })} />
    </ToolPage>
  );
}
