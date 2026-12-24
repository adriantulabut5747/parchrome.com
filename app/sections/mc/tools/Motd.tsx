// /minecraft/tools/motd. The server's two lines in the list, drawn like the game's multiplayer screen with its own font and
// sprites: a 32 px icon, the name in white, the lines in grey (#808080, the game's default for them). A line is cut at 270 px
// (row 305 minus icon and gap). Centring pads with spaces, 4 px each. Written for server.properties (no hex there: the nearest
// of the 16 colours), for plugins (& codes) and as MiniMessage.
import { useEffect, useLayoutEffect, useRef, useState, type ChangeEvent } from 'react';
import { Bench, Command, Fold, Group, Seg } from '../Bench';
import { u } from '../core';
import { img, parse } from '../dyes';
import * as F from '../font';
import { ToolPage } from '../Hero';
import { Pixels, Ready } from '../Ready';
import { MOTDS } from './designs';
import { RichText } from '../RichText';
import { cut, plain, restyle } from '../styled';
import * as T from '../text';
import { sized, useObfuscated, useWidth } from './ColorCodes';
import './motd.css';

const MAX = 270, GREY = '808080', PING = '/minecrafticons/gui/ping_5.png', UNKNOWN = '/minecrafticons/gui/unknown_server.png';
type Out = 'props' | 'amp' | 'mini';
const NOTE: Record<Out, string> = {
  props: 'Paste it over the motd= line in server.properties, then restart the server.',
  amp: 'For Essentials, BungeeCord and most MOTD plugins.',
  mini: 'For Velocity and plugins that read MiniMessage, like MiniMOTD.',
};
const START = [
  T.part('PARCHROME ', { color: 'gold', bold: true }), T.part('| ', { color: 'dark_gray' }), T.part('Survival ', { color: 'green' }), T.part('+ ', { color: 'gray' }), T.part('Creative\n', { color: 'aqua' }),
  T.part('New world ', { color: 'yellow' }), T.part('- ', { color: 'gray' }), T.part('join with ', { color: 'white' }), T.part('friends', { color: 'red', bold: true }), T.part('!', { color: 'white' }),
];
const code = (name: string) => Object.keys(F.CODES).find(k => F.CODES[k][0] === name)!;
const hexless = (c: T.Comp): T.Comp => (c.color[0] === '#' ? { ...c, color: T.nearestName(c.color.slice(1)) } : c);
/** One line with colour codes: a colour takes the styles before it off, and "r" goes back to the grey (n = the line: the
 *  second one starts in whatever the first one ended in). */
const coded = (line: T.Comp[], mark: string, n: number) => line.map((c, i) => (c.color ? mark + (c.color[0] === '#' ? c.color : code(c.color)) : i || n ? mark + 'r' : '')
  + T.STY.filter(([k]) => c[k]).map(([k]) => mark + Object.keys(F.STYLES).find(s => F.STYLES[s] === k)).join('') + c.text).join('');
const mini = (line: T.Comp[], n: number) => line.map((c, i) => (i || n ? '<reset>' : '') + (c.color ? `<${c.color}>` : '') + T.STY.filter(([k]) => c[k]).map(([k]) => `<${k}>`).join('') + c.text.replace(/</g, '\\<')).join('');
/** Text copied with & or § codes in it, or a whole motd= line, as styled parts. */
function pasted(text: string): T.Comp[] | null {
  text = text.replace(/^motd=(\\(?= ))?/, '').replace(/\\u00a7/gi, '§').replace(/\\n/g, '\n');
  if (!/[&§](#[0-9a-f]{6}|[0-9a-fk-or])/i.test(text)) return null;
  const names = Object.keys(F.NAMED);
  return F.parse(text, { color: GREY }).map(({ text, color, ...style }) => T.part(text, { ...style, color: color === GREY ? '' : names.find(n => F.NAMED[n] === color) ?? '#' + color }));
}
/** The text's two lines, each in the middle if asked. */
function linesOf(parts: T.Comp[], centre: boolean): T.Comp[][] {
  const at = plain(parts).indexOf('\n');
  return (at < 0 ? [parts] : [cut(parts, 0, at)[1], cut(parts, 0, at + 1)[2]]).map(l => {
    const line = l.filter(c => c.text), pad = centre && line.length ? Math.floor((MAX - F.width(T.runs(line))) / 8) : 0;
    return pad > 0 ? [T.part(' '.repeat(pad)), ...line] : line; // plain spaces: bold ones are wider
  });
}

export function Motd() {
  const [parts, setParts] = useState(START);
  const [centre, setCentre] = useState(true);
  const [out, setOut] = useState<Out>('props');
  const [from, setFrom] = useState('#ff5555'), [to, setTo] = useState('#ffaa00');
  const [icon, setIcon] = useState('');
  const [, setFontIn] = useState(F.ready());
  const cv = useRef<HTMLCanvasElement>(null), box = useRef<HTMLDivElement>(null), face = useRef<HTMLImageElement | null>(null);

  // what server.properties can't hold isn't in the picture either
  const hex = parts.some(c => c.color[0] === '#'), lines = linesOf(out === 'props' ? parts.map(hexless) : parts, centre);
  const text = out === 'mini' ? lines.map(mini).join('<newline>') : out === 'amp' ? lines.map((l, n) => coded(l, '&', n))
    // a value's first space would be dropped, and a backslash is an escape there
    : 'motd=' + lines.map((l, n) => coded(l, '§', n).replace(/\\/g, '\\\\').replace(/§/g, '\\u00A7')).join('\\n').replace(/^ /, '\\ ');
  const long = lines.flatMap((l, i) => (F.width(T.runs(l)) > MAX ? [i + 1] : []));

  const runs = lines.map(l => T.runs(l, GREY));
  const draw = () => {
    const c = cv.current, W = box.current?.clientWidth;
    if (!c || !W || !F.ready()) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1), k = Math.max(1, Math.floor((W - 6) * dpr / 311) / dpr), x = sized(c, 311 * k, 40 * k); // whole screen pixels
    x.scale(k, k);
    x.fillStyle = '#000'; x.fillRect(0, 0, 311, 40);
    x.strokeStyle = '#808080'; x.strokeRect(0.5, 0.5, 310, 39); // the row you point at
    const pic = face.current ?? img(UNKNOWN), bars = img(PING);
    if (pic.naturalWidth) x.drawImage(pic, 4, 4, 32, 32);
    if (bars.naturalWidth) x.drawImage(bars, 297, 5, 10, 8);
    F.draw(x, [{ text: 'Your server', color: 'ffffff' }], 39, 5);
    const n = [{ text: '17/100', color: GREY }];
    F.draw(x, n, 293 - F.width(n), 5);
    x.beginPath(); x.rect(39, 0, MAX, 40); x.clip();
    runs.forEach((r, i) => F.draw(x, r, 39, 16 + 9 * i));
  };
  const now = useRef(draw);
  now.current = draw;
  useLayoutEffect(draw);
  useEffect(() => {
    F.load(() => setFontIn(true));
    for (const p of [PING, UNKNOWN]) img(p, () => now.current());
  }, []);
  useWidth(box, draw);
  useObfuscated(runs.some(F.hasObf), draw);

  /** A colour of its own for every letter, from one colour to the other. */
  const gradient = ([a, b]: [number, number]) => {
    if (a === b) [a, b] = [0, plain(parts).length];
    const [before, inside, after] = cut(parts, a, b), letters = plain(inside).replace(/\s/g, '').length, x = parse(from)!, y = parse(to)!;
    let k = 0;
    const each = inside.flatMap(c => [...c.text].map(ch => {
      const t = letters > 1 ? k / (letters - 1) : 0, n = [16, 8, 0].map(s => Math.round(((x >> s) & 255) * (1 - t) + ((y >> s) & 255) * t).toString(16).padStart(2, '0')).join('');
      if (/\S/.test(ch)) k++;
      return { ...c, text: ch, color: '#' + n };
    }));
    setParts(restyle([...before, ...each, ...after], 0, 0, {}));
  };
  // any picture, cut square and scaled to the 64 x 64 a server wants
  const asIcon = (im: HTMLImageElement) => {
    const c = document.createElement('canvas'), x = c.getContext('2d')!, side = Math.min(im.width, im.height), small = new Image();
    c.width = c.height = 64;
    x.imageSmoothingEnabled = side > 64; x.imageSmoothingQuality = 'high';
    x.drawImage(im, (im.width - side) / 2, (im.height - side) / 2, side, side, 0, 0, 64, 64);
    small.onload = () => { face.current = small; setIcon(small.src); };
    small.src = c.toDataURL('image/png');
  };
  const pickIcon = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    const im = new Image();
    im.onload = () => { asIcon(im); URL.revokeObjectURL(im.src); };
    im.src = URL.createObjectURL(f);
  };

  return (
    <ToolPage title="Server MOTD" intro="Write the two lines players see under your server’s name.">
      <Bench label="MOTD maker" className="md" top={<div className="mb-stage md-stage" ref={box}><canvas ref={cv} role="img" aria-label={'Your server in the list: ' + plain(parts)} /></div>} left={<div className="md-text">
        <RichText parts={parts} set={p => { if (plain(p).split('\n').length < 3) setParts(p); }} label="The two lines" rows={2} placeholder="A Minecraft Server" paste={pasted}
          warn={long.length > 0 && `${long.length > 1 ? 'Both lines are' : `Line ${long[0]} is`} too long for the list, so the game cuts the end off.`}
          under={sel => <>
            <Fold title="Gradient">
              <div className="md-grad">
                <label style={{ background: from }}><input type="color" aria-label="First colour" value={from} onChange={e => setFrom(e.target.value)} /></label>
                <i style={{ background: `linear-gradient(90deg, ${from}, ${to})` }} />
                <label style={{ background: to }}><input type="color" aria-label="Last colour" value={to} onChange={e => setTo(e.target.value)} /></label>
                <button type="button" className="mb-key" onMouseDown={e => e.preventDefault()} onClick={() => gradient(sel)}>{sel[1] > sel[0] ? 'Colour the selection' : 'Colour all of it'}</button>
              </div>
            </Fold>
          </>} />
        <label className="mb-switch md-centre"><span>Centre both lines</span><input type="checkbox" role="switch" checked={centre} onChange={e => setCentre(e.target.checked)} /></label>
      </div>}>
        <Group title="Put it on your server">
          <Seg label="Where it goes" items={[['props', 'Vanilla'], ['amp', 'Plugins'], ['mini', 'MiniMessage']]} value={out} pick={setOut} />
          <Command text={text} label={out === 'amp' ? 'Line' : 'Text'} long={false} bad={out === 'props' && hex ? 'server.properties has no gradients, so the nearest of the 16 colours is used.' : undefined} />
          <p className="mb-hint">{NOTE[out]}</p>
        </Group>
        <Group title="Server icon">
          <div className="md-icon">
            <img src={icon || u(UNKNOWN)} alt="" width="64" height="64" />
            <div>
              <label className="mb-key"><input type="file" accept="image/*" onChange={pickIcon} />{icon ? 'Pick another' : 'Pick a picture'}</label>
              {icon && <a className="mb-key" download="server-icon.png" href={icon}>Download</a>}
            </div>
          </div>
          <p className="mb-hint">{icon ? 'Put server-icon.png in the same folder as server.properties.' : 'It is cut square and made the right size for you.'}</p>
        </Group>
      </Bench>
      <Ready id="md-ready" title="Ready server texts" say="Pick one, with its icon, and put your own name in." line cols={[1, 1, 1]} list={MOTDS.map(d => {
        const pic = '/minecrafticons/items/' + d.icon + '.png';
        return {
          name: d.name, say: d.say, load: () => { setParts(d.parts); setCentre(false); img(pic, asIcon); },
          pic: <Pixels w={256} h={40} most={2} src={[pic]} draw={x => {
            const im = img(pic);
            if (im.naturalWidth) x.drawImage(im, 4, 4, 32, 32);
            F.draw(x, [{ text: 'Your server', color: 'ffffff' }], 39, 5);
            linesOf(d.parts, false).forEach((l, i) => F.draw(x, T.runs(l, GREY), 39, 16 + 9 * i));
          }} />,
        };
      })} />
    </ToolPage>
  );
}
