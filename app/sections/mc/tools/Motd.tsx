// /minecraft/tools/motd. The server list row drawn like the game's multiplayer screen with its own
// font (font.ts) and sprites: a 32 px icon, the server name in white, two MOTD lines in grey
// (#808080, the game's default for MOTD text), the ping bars and the player count. Each MOTD line is
// cut at 270 px (row 305 minus icon and gap), so the meter counts pixels. Also: centring (padding
// with 4 px spaces), gradients (&#RRGGBB per letter), the server icon as a 64 x 64 PNG, and outputs
// for vanilla, plugins and MiniMessage.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { CopyBtn } from '../parts';
import { u } from '../core';
import * as F from '../font';
import * as T from '../text';
import { img, ready } from '../dyes';
import { useObfuscated, useWidth } from './ColorCodes';

const MAX = 270;
type Out = 'props' | 'amp' | 'mini';
const PINGS = [1, 2, 3, 4, 5].map(i => '/minecrafticons/gui/ping_' + i + '.png');
const UNKNOWN = '/minecrafticons/gui/unknown_server.png';
/** Vanilla has no hex: the nearest of the 16 colours. */
const noHex = (t: string) => t.replace(/&#([0-9a-f]{6})/gi, (_m, h: string) => {
  const name = T.nearestName(h.toLowerCase());
  return '&' + Object.keys(F.CODES).find(k => F.CODES[k][0] === name);
});
const section = (t: string) => t.replace(/&([0-9a-fk-or])/gi, '§$1').replace(/&&/g, '&');
function mini(t: string) {
  return F.parse(t, { color: '808080' }).map(r => {
    const name = Object.keys(F.NAMED).find(k => F.NAMED[k] === r.color);
    const tag = r.color === '808080' ? '' : '<' + (name || '#' + r.color) + '>';
    return '<reset>' + tag + (r.bold ? '<bold>' : '') + (r.italic ? '<italic>' : '') + (r.underlined ? '<underlined>' : '') + (r.strikethrough ? '<strikethrough>' : '') + (r.obfuscated ? '<obfuscated>' : '') + r.text.replace(/</g, '\\<');
  }).join('').replace(/^<reset>/, '');
}
const OUTS: Record<Out, { note: string; f: (L: string[]) => string }> = {
  props: { note: 'Paste over the motd= line, then restart the server.', f: L => 'motd=' + L.map(t => section(noHex(t)).replace(/§/g, '\\u00A7')).join('\\n') },
  amp: { note: 'For Essentials, BungeeCord and most MOTD plugins. Hex works where the plugin supports &#RRGGBB.', f: L => L.join('\n') },
  mini: { note: 'For Velocity (velocity.toml) and MiniMessage plugins such as MiniMOTD. Keeps hex and gradients.', f: L => L.map(mini).join('<newline>') },
};
const strip = (t: string) => t.replace(/&(#[0-9a-f]{6}|[0-9a-fk-or])/gi, '');
const lineW = (t: string) => F.width(F.parse(t));

export function Motd() {
  const [L, setL] = useState(['      &6&lPARCHROME &r&8| &aSurvival &7+ &bCreative', '       &eNew world &7- &fjoin with &c&lfriends&r&f!']);
  const [name, setName] = useState('Parchrome SMP');
  const [on, setOn] = useState('17');
  const [max, setMax] = useState('240');
  const [ping, setPing] = useState(5);
  const [out, setOut] = useState<Out>('props');
  const [g1, setG1] = useState('#ff5555');
  const [g2, setG2] = useState('#ffaa00');
  const [gBold, setGBold] = useState(false);
  const [icon, setIcon] = useState<{ c: HTMLCanvasElement; url: string } | null>(null);
  const [fontIn, setFontIn] = useState(F.ready());
  const at = useRef(0);
  const ins = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];
  const cv = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const off = useRef<HTMLCanvasElement | null>(null);
  const setLine = (i: number, v: string) => setL(x => x.map((o, k) => (k === i ? v : o)));

  const draw = () => {
    const c = cv.current!, cw = wrap.current!.clientWidth;
    // the row at the game's own size, then blown up pixel-sharp to the column width
    const sc = 1, W = 310, H = 40, o = off.current || (off.current = document.createElement('canvas'));
    o.width = W; o.height = H;
    const x = o.getContext('2d')!;
    x.imageSmoothingEnabled = false;
    x.clearRect(0, 0, W, H);
    // selected-row outline, as when you hover a server
    x.fillStyle = 'rgba(0,0,0,0.5)'; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(128,128,128,0.7)'; x.lineWidth = sc; x.strokeRect(sc / 2, sc / 2, W - sc, H - sc);
    const ox = 3 * sc, oy = 4 * sc;
    const ic: HTMLCanvasElement | HTMLImageElement = icon ? icon.c : img(UNKNOWN);
    if (ic.width || (ic as HTMLImageElement).naturalWidth) x.drawImage(ic, ox, oy, 32 * sc, 32 * sc);
    F.draw(x, [{ text: name || 'Minecraft Server', color: 'ffffff' }], ox + 35 * sc, oy + sc, { scale: sc });
    L.forEach((t, i) => {
      const r = F.parse(t, { color: '808080' });
      x.save(); x.beginPath(); x.rect(ox + 35 * sc, 0, MAX * sc, H); x.clip();
      F.draw(x, r, ox + 35 * sc, oy + (12 + 9 * i) * sc, { scale: sc });
      x.restore();
    });
    const pl = [{ text: (on || '0') + '/' + (max || '20'), color: '808080' }];
    const pw = F.width(pl), pim = img(PINGS[ping - 1]);
    if (pim.naturalWidth) x.drawImage(pim, ox + (305 - 10) * sc, oy + sc, 10 * sc, 8 * sc);
    F.draw(x, pl, ox + (305 - 15 - pw) * sc, oy + sc, { scale: sc });
    const k = Math.max(1, (cw - 4) / 310), dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(310 * k * dpr); c.height = Math.round(40 * k * dpr);
    c.style.width = Math.round(310 * k) + 'px'; c.style.height = Math.round(40 * k) + 'px';
    const vx = c.getContext('2d')!;
    vx.imageSmoothingEnabled = false;
    vx.drawImage(o, 0, 0, c.width, c.height);
  };
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useLayoutEffect(draw);
  useEffect(() => {
    F.load(() => setFontIn(true));
    for (const p of [...PINGS, UNKNOWN]) { const im = img(p); if (!ready(im)) im.addEventListener('load', () => drawRef.current(), { once: true }); }
  }, []);
  useWidth(wrap, draw);
  useObfuscated(fontIn && L.some(t => F.hasObf(F.parse(t))), draw);

  const insert = (code: string) => {
    const i = at.current, inp = ins[i].current!, a = inp.selectionStart ?? 0, b = inp.selectionEnd ?? 0, v = inp.value;
    setLine(i, b > a && code !== '&r' ? v.slice(0, a) + code + v.slice(a, b) + '&r' + v.slice(b) : v.slice(0, a) + code + v.slice(b));
    inp.focus();
  };
  // centre: pad with spaces (4 px each) so the line sits in the middle of 270 px
  const centre = (i: number) => {
    const t = L[i].replace(/^ +/, ''), pad = Math.max(0, Math.floor((MAX - lineW(t)) / 2 / 4));
    setLine(i, ' '.repeat(pad) + t);
  };
  // gradient: a hex code before every letter, from one colour to another
  const gradient = () => {
    const i = at.current, plain = strip(L[i]), a = parseInt(g1.slice(1), 16), b = parseInt(g2.slice(1), 16);
    const letters = plain.replace(/ /g, '').length;
    let k = 0, o = '';
    for (const ch of plain) {
      if (ch === ' ') { o += ' '; continue; }
      const t = letters > 1 ? k / (letters - 1) : 0, c = [16, 8, 0].map(sh => Math.round(((a >> sh) & 255) * (1 - t) + ((b >> sh) & 255) * t));
      o += '&#' + c.map(v => ('0' + v.toString(16)).slice(-2)).join('') + (gBold ? '&l' : '') + ch;
      k++;
    }
    setLine(i, o);
  };
  // server icon: any image, cropped square and scaled to 64 x 64
  const pickIcon = (f?: File) => {
    if (!f) return;
    const im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas'); c.width = 64; c.height = 64;
      const x = c.getContext('2d')!, side = Math.min(im.width, im.height);
      x.imageSmoothingEnabled = im.width > 64;
      x.drawImage(im, (im.width - side) / 2, (im.height - side) / 2, side, side, 0, 0, 64, 64);
      setIcon({ c, url: c.toDataURL('image/png') });
    };
    im.src = URL.createObjectURL(f);
  };

  const text = OUTS[out].f(L);
  const notes: string[] = [];
  if (out === 'props' && /&#[0-9a-f]{6}/i.test(L.join(''))) notes.push('Vanilla servers have no hex colours, so they are swapped for the nearest of the 16. Use the MiniMessage output to keep them.');
  if (L.some(t => lineW(t) > MAX)) notes.push('A line is wider than 270 px, so the end is cut off in the server list.');
  notes.push('The game shows two lines at most. Players see the icon only if it is a 64 x 64 PNG named server-icon.png next to server.properties.');

  const line = (i: number) => {
    const id = 'motdL' + (i + 1), w = lineW(L[i]);
    return (
      <div className="motd-line">
        <label className="pt-lbl" htmlFor={id}>{'Line ' + (i + 1)}</label>{' '}
        <div className="motd-row">
          <input className="pt-input motd-in" id={id} type="text" spellCheck="false" autoComplete="off" value={L[i]} ref={ins[i]} onFocus={() => { at.current = i; }} onChange={e => setLine(i, e.target.value)} />
          <button type="button" className="pt-link" data-centre={id} onClick={() => centre(i)}>Centre</button>
        </div>
        <div className={'motd-meter' + (fontIn && w > MAX ? ' is-over' : '')} id={'motdM' + (i + 1)}>
          <i style={fontIn ? { width: Math.min(100, (w / MAX) * 100) + '%' } : undefined} />
          <b>{fontIn ? w + ' / ' + MAX + ' px' : null}</b>
        </div>
      </div>
    );
  };

  return (
    <ToolPage title="Server" sub="MOTD.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="MOTD generator">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Stand out in the{' '}<em>list.</em></h3>
                <p className="mch-sec-sub">Two lines, 270 pixels each. The preview is the multiplayer screen, drawn in the game's font.</p>
              </div>
            </header>
            <div className="mct-gen pt-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel">
                  <h4 className="pt-h">Message</h4>
                  <div className="cc-quick" id="motdQuick" role="group" aria-label="Insert a code" onMouseDown={e => e.preventDefault() /* keep the caret in the line */}>
                    {Object.keys(F.CODES).map(k => <button key={k} type="button" className="cc-q" data-ins={'&' + k} title={'&' + k} aria-label={'Insert &' + k} style={{ '--c': '#' + F.CODES[k][1] } as React.CSSProperties} onClick={() => insert('&' + k)} />)}
                    {['l', 'o', 'n', 'm', 'k', 'r'].map(k => <button key={k} type="button" className="cc-q cc-q--st" data-ins={'&' + k} title={'&' + k} onClick={() => insert('&' + k)}>{k}</button>)}
                  </div>
                  {line(0)}
                  {line(1)}
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Gradient{' '}<span className="pt-opt">needs plugins or MiniMessage</span></h4>
                  <div className="motd-grad">
                    <label className="bcn-pick"><input type="color" id="motdG1" value={g1} aria-label="Gradient start colour" onChange={e => setG1(e.target.value)} /></label>{' '}
                    <svg viewBox="0 0 24 24" className="fwk-arrow" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>{' '}
                    <label className="bcn-pick"><input type="color" id="motdG2" value={g2} aria-label="Gradient end colour" onChange={e => setG2(e.target.value)} /></label>{' '}
                    <label className="pt-toggle"><input type="checkbox" id="motdGBold" checked={gBold} onChange={e => setGBold(e.target.checked)} /><span />Bold</label>{' '}
                    <button type="button" className="pt-btn" id="motdGrad" onClick={gradient}>Colour the line I'm in</button>
                  </div>
                  <p className="crd-hint">Click into a line first. The gradient replaces that line's colours.</p>
                </div>
                <div className="pt-panel pt-two">
                  <div className="pt-field">
                    <h4 className="pt-h">Server</h4>{' '}
                    <label className="pt-lbl" htmlFor="motdName">Name in your list</label>{' '}
                    <input className="pt-input" id="motdName" type="text" value={name} autoComplete="off" onChange={e => setName(e.target.value)} />{' '}
                    <div className="motd-players">
                      <label className="pt-mini">Online{' '}<input className="pt-input" id="motdOn" type="number" min="0" value={on} onChange={e => setOn(e.target.value)} /></label>{' '}
                      <label className="pt-mini">Max{' '}<input className="pt-input" id="motdMax" type="number" min="0" value={max} onChange={e => setMax(e.target.value)} /></label>
                    </div>
                    <div className="pt-seg" id="motdPing" role="group" aria-label="Ping bars">
                      {[1, 2, 3, 4, 5].map(p => <button key={p} type="button" data-ping={p} aria-pressed={ping === p} onClick={() => setPing(p)}>{p === 5 ? '5 bars' : p}</button>)}
                    </div>
                  </div>
                  <div className="pt-field">
                    <h4 className="pt-h">Server icon</h4>
                    <div className="motd-icon">
                      <img id="motdIconPrev" src={icon ? icon.url : u(UNKNOWN)} alt="" width="64" height="64" />{' '}
                      <div>
                        <label className="pt-btn motd-up"><input type="file" id="motdIcon" accept="image/*" onChange={e => pickIcon(e.target.files?.[0])} />Pick an image</label>{' '}
                        <a className="pt-link" id="motdIconDl" download="server-icon.png" href={icon ? icon.url : undefined} hidden={!icon}>Download server-icon.png</a>
                      </div>
                    </div>
                    <p className="crd-hint">Any picture works: it is cut square and scaled to 64 x 64.</p>
                  </div>
                </div>
              </div>
              <aside className="mct-out pt-out" aria-label="Result">
                <div className="motd-stage">
                  <span className="motd-k">Multiplayer</span>{' '}
                  <div className="motd-canvas" ref={wrap}><canvas id="motdCanvas" aria-label="Your server in the server list" ref={cv} /></div>
                </div>
                <div className="pt-cmd">
                  <div className="pt-cmd-head">
                    <div className="pt-ver" id="motdOutSeg" role="group" aria-label="Where it goes">
                      {([['props', 'server.properties'], ['amp', 'Plugins'], ['mini', 'MiniMessage']] as [Out, string][]).map(([v, l]) => <button key={v} type="button" data-out={v} aria-pressed={out === v} onClick={() => setOut(v)}>{l}</button>)}
                    </div>
                  </div>
                  <div className="mch-term mct-term pt-term">
                    <code className="mct-code" id="motdOut">{fontIn ? text : ''}</code>{' '}
                    <div className="mct-term-foot">
                      <span className="mct-meta" id="motdOutK">{fontIn ? OUTS[out].note : ''}</span>{' '}
                      <CopyBtn className="pt-copy" id="motdCopy" text={fontIn ? text : ''} aria-label="Copy the MOTD" />
                    </div>
                  </div>
                </div>
                <ul className="pt-notes" id="motdNotes">{fontIn ? notes.map((n, i) => <li key={i}>{n}</li>) : null}</ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
