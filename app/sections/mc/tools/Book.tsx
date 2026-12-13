// /minecraft/tools/book: a written book with pages of text components (text.ts), drawn on the game's
// book texture (gui/book.png) with the game's font, as BookViewScreen lays it out: the book 192 px
// wide, text at 36,30 wrapped at 114 px, 14 lines a page, black, no shadow, "Page 1 of 3"
// right-aligned to x 148. "Turn to page" links turn the preview.
// Outputs: 1.21.5+ (SNBT pages), 1.20.5-1.21.4 (JSON string pages), 1.13-1.20.4 (NBT), and Bedrock
// text to paste into a Book and Quill.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { CopyBtn } from '../parts';
import * as F from '../font';
import * as T from '../text';
import { img } from '../dyes';
import { TextEditor } from '../TextEditor';
import { useWidth } from './ColorCodes';

const LINES = 14, WRAP = 114, PAGE_CHARS = 1023;
const CLICKS = ['run_command', 'open_url', 'change_page', 'copy_to_clipboard'];
const START: T.Comp[][] = [
  [T.part('The Parchrome\nGuide\n\n', { color: 'dark_purple', bold: true }), T.part('Welcome, traveller. This book holds the rules of the server.\n\n'), T.part('Read the rules', { color: 'blue', underlined: true, click: { action: 'change_page', value: '2' }, hover: 'Turn to page 2' })],
  [T.part('Rules\n\n', { bold: true }), T.part('1. Be kind in chat.\n2. No griefing.\n3. Have fun.\n\n'), T.part('Back to the start', { color: 'dark_green', click: { action: 'change_page', value: '1' } })],
];
const PIC = { book: '/minecrafticons/gui/book.png', fwd: '/minecrafticons/gui/page_forward.png', back: '/minecrafticons/gui/page_backward.png' };
const sq = (v: string) => "'" + v.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const plain = (list: T.Comp[]) => list.map(c => (c.type === 'text' ? c.text : '?')).join('');
interface Hit { x: number; y: number; w: number; h: number; c: T.Comp }
interface S { pages: T.Comp[][]; at: number; part: number; rev: number; view: number }

export function Book() {
  const [s, setS] = useState<S>({ pages: START, at: 0, part: 0, rev: 0, view: 0 });
  const [ver, setVer] = useState(2);
  const [title, setTitle] = useState('The Parchrome Guide');
  const [author, setAuthor] = useState('Parchrome');
  const [gen, setGen] = useState('0');
  const [tgt, setTgt] = useState('@p');
  const [, setFontIn] = useState(F.ready());
  const cv = useRef<HTMLCanvasElement>(null);
  const wrapEl = useRef<HTMLDivElement>(null);
  const mouse = useRef<[number, number] | null>(null);
  const hits = useRef<Hit[]>([]);
  const gRef = useRef(1);
  /** Opens a page in the editor (and the preview), at its first part. */
  const go = (x: S, i: number): S => ({ ...x, at: i, view: i, part: 0, rev: x.rev + 1, pages: x.pages[i].length ? x.pages : x.pages.map((p, k) => (k === i ? [T.blank('text')] : p)) });

  // ---- commands ----
  let out: string;
  if (ver === 3) out = s.pages.map((p, i) => '--- Page ' + (i + 1) + ' ---\n' + T.legacy(p)).join('\n');
  else {
    const parts = ['title:' + T.q(title || 'Book'), 'author:' + T.q(author || 'Parchrome')];
    if (+gen) parts.push('generation:' + +gen);
    parts.push('pages:' + (ver === 2 ? '[' + s.pages.map(p => T.snbt(p)).join(',') + ']' : '[' + s.pages.map(p => sq(T.json(p, false))).join(',') + ']'));
    out = ver === 0 ? '/give ' + tgt + ' minecraft:written_book{' + parts.join(',') + '}' : '/give ' + tgt + ' minecraft:written_book[written_book_content={' + parts.join(',') + '}]';
  }
  const chars = plain(s.pages[s.at]).length;
  const notes: string[] = [];
  const bad: string[] = [];
  for (const p of s.pages) for (const c of p) if (c.click && c.click.action === 'change_page' && (+c.click.value > s.pages.length || +c.click.value < 1)) bad.push(c.click.value);
  if (bad.length) notes.push('A link turns to page ' + bad[0] + ", which this book doesn't have.");
  if (title.length > 15) notes.push('A title over 15 letters only comes from commands. Signing a book by hand allows 15 (32 from 1.20.5 in commands).');
  if (ver === 3) notes.push("Bedrock /give can't fill a book. Copy each page into a Book and Quill, then sign it.");
  notes.push('Click events in books: run a command, open a link, turn to a page or copy text. Putting a command in chat does not work in books.');
  const page = s.pages[s.view] || [];
  const lines = F.wrap(T.runs(page, '000000'), WRAP);

  // ---- preview ----
  const overArrow = (m: [number, number], g: number) => {
    if (m[1] < 159 * g || m[1] > 172 * g) return 0;
    if (m[0] >= 116 * g && m[0] <= 139 * g && s.view < s.pages.length - 1) return 1;
    if (m[0] >= 43 * g && m[0] <= 66 * g && s.view > 0) return -1;
    return 0;
  };
  const hitAt = (m: [number, number]) => hits.current.find(h => m[0] >= h.x && m[0] <= h.x + h.w && m[1] >= h.y && m[1] <= h.y + h.h);
  const draw = () => {
    const c = cv.current!, W = (c.parentNode as HTMLElement).clientWidth, g = W >= 384 ? 2 : 1, bw = 192 * g, bh = 192 * g, dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = bw * dpr; c.height = bh * dpr; c.style.width = bw + 'px'; c.style.height = bh + 'px';
    const x = c.getContext('2d')!;
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.imageSmoothingEnabled = false;
    x.clearRect(0, 0, bw, bh);
    const book = img(PIC.book), fwd = img(PIC.fwd), back = img(PIC.back);
    if (book.naturalWidth) x.drawImage(book, 0, 0, 192, 192, 0, 0, bw, bh);
    const label = [{ text: 'Page ' + (s.view + 1) + ' of ' + s.pages.length, color: '000000' }];
    F.draw(x, label, (148 - F.width(label)) * g, 18 * g, { scale: g, shadow: false });
    const ls = F.wrap(T.runs(s.pages[s.view] || [], '000000'), WRAP);
    hits.current = [];
    ls.slice(0, LINES).forEach((ln, i) => {
      let cx = 36 * g;
      const y = (30 + i * 9) * g;
      for (const r of ln) {
        const w = F.width([r]) * g;
        F.draw(x, [r], cx, y, { scale: g, shadow: false });
        if (r.comp) hits.current.push({ x: cx, y: y - g, w, h: 9 * g, c: r.comp });
        cx += w;
      }
    });
    if (s.view < s.pages.length - 1 && fwd.naturalWidth) x.drawImage(fwd, 116 * g, 159 * g, 23 * g, 13 * g);
    if (s.view > 0 && back.naturalWidth) x.drawImage(back, 43 * g, 159 * g, 23 * g, 13 * g);
    const m = mouse.current;
    if (m) {
      const hit = hitAt(m);
      c.style.cursor = (hit && (hit.c.click || hit.c.hover)) || overArrow(m, g) ? 'pointer' : 'default';
      if (hit && hit.c.hover) {
        const tr = F.parse(hit.c.hover), tw = F.width(tr) * g, tx = Math.min(bw - tw - 8 * g, m[0] + 10), ty = Math.max(4, m[1] - 14 * g);
        x.fillStyle = 'rgba(16,0,16,0.94)'; x.fillRect(tx - 3 * g, ty - 3 * g, tw + 6 * g, 14 * g);
        x.strokeStyle = '#25015b'; x.lineWidth = g; x.strokeRect(tx - 2.5 * g, ty - 2.5 * g, tw + 5 * g, 13 * g);
        F.draw(x, tr, tx, ty, { scale: g });
      }
    }
    gRef.current = g;
  };
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useLayoutEffect(draw);
  useEffect(() => {
    F.load(() => setFontIn(true));
    for (const v of Object.values(PIC)) img(v, () => drawRef.current());
  }, []);
  useWidth(wrapEl, draw);
  const pos = (e: React.MouseEvent): [number, number] => { const r = cv.current!.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const click = (e: React.MouseEvent) => {
    const m = pos(e), a = overArrow(m, gRef.current || 1), hit = hitAt(m);
    if (a) { setS(x => ({ ...x, view: x.view + a })); return; }
    if (hit && hit.c.click && hit.c.click.action === 'change_page') {
      const p = Math.max(1, Math.min(s.pages.length, parseInt(hit.c.click.value, 10) || 1));
      setS(x => ({ ...x, view: p - 1 }));
      return;
    }
    if (hit) setS(x => { const y = go(x, x.view); const i = y.pages[y.at].indexOf(hit.c); return i > -1 ? { ...y, part: i } : y; });
  };

  return (
    <ToolPage title="Book" sub="Editor.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Book editor">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Write the{' '}<em>book.</em></h3>
                <p className="mch-sec-sub">Each page is made of parts. Links can run commands, open sites or turn the page, and they work in the preview.</p>
              </div>
            </header>
            <div className="mct-gen pt-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel">
                  <div className="pt-head">
                    <div className="fwk-tabs bk-pages" id="bkPages" role="group" aria-label="Pages">
                      {s.pages.map((_, i) => <button key={i} type="button" data-page={i} aria-pressed={i === s.at} onClick={() => setS(x => go(x, i))}>{i + 1}</button>)}
                      {s.pages.length < 100 ? <button type="button" className="fwk-add" data-page="add" aria-label="Add a page" onClick={() => setS(x => go({ ...x, pages: [...x.pages.slice(0, x.at + 1), [T.blank('text')], ...x.pages.slice(x.at + 1)] }, x.at + 1))}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>Page</button> : null}
                    </div>{' '}
                    <button type="button" className="pt-link" id="bkDel" hidden={s.pages.length < 2} onClick={() => setS(x => (x.pages.length < 2 ? x : go({ ...x, pages: x.pages.filter((_, k) => k !== x.at) }, Math.max(0, x.at - 1))))}>Delete this page</button>
                  </div>
                  <TextEditor id="bkEditor" value={{ list: s.pages[s.at], at: s.part, rev: s.rev }} clicks={CLICKS} base="000000"
                    onChange={d => setS(x => ({ ...x, pages: x.pages.map((p, k) => (k === x.at ? d.list : p)), part: d.at, rev: d.rev }))} />
                  <p className={'crd-hint bk-chars' + (chars > PAGE_CHARS ? ' is-over' : '')} id="bkChars">{chars + ' / ' + PAGE_CHARS + ' characters on this page'}</p>
                </div>
                <div className="pt-panel" id="bkMetaFields" hidden={ver === 3}>
                  <h4 className="pt-h">Cover</h4>
                  <div className="txe-two">
                    <div><label className="pt-lbl" htmlFor="bkTitle">Title</label><input className="pt-input" id="bkTitle" type="text" maxLength={32} value={title} spellCheck="false" onChange={e => setTitle(e.target.value)} /></div>
                    <div><label className="pt-lbl" htmlFor="bkAuthor">Author</label><input className="pt-input" id="bkAuthor" type="text" maxLength={32} value={author} spellCheck="false" onChange={e => setAuthor(e.target.value)} /></div>
                  </div>{' '}
                  <label className="pt-lbl" htmlFor="bkGen">Copy</label>{' '}
                  <select className="pt-input" id="bkGen" value={gen} onChange={e => setGen(e.target.value)}>
                    <option value="0">Original</option>
                    <option value="1">Copy of original</option>
                    <option value="2">Copy of a copy (can't be copied)</option>
                    <option value="3">Tattered (can't be copied)</option>
                  </select>
                </div>
              </div>
              <aside className="mct-out pt-out" aria-label="Result">
                <div className="bk-stage">
                  <div className="bk-canvas" ref={wrapEl}>
                    <canvas id="bkCanvas" aria-label="The open book. Click the arrows or page links to turn the page." ref={cv}
                      onMouseMove={e => { mouse.current = pos(e); draw(); }} onMouseLeave={() => { mouse.current = null; draw(); }} onClick={click} />
                  </div>
                  <p className="bk-info" id="bkPageInfo">{'Page ' + (s.view + 1) + ' of ' + s.pages.length + ' · ' + Math.min(lines.length, 99) + ' / ' + LINES + ' lines'}{lines.length > LINES ? <>{' '}<em className="is-over">runs past the page</em></> : null}</p>
                </div>
                <div className="pt-cmd">
                  <div className="pt-cmd-head">
                    <div className="pt-ver" id="bkVer" role="group" aria-label="Game version">
                      {([[2, '1.21.5+'], [1, '1.20.5 – 1.21.4'], [0, '1.13 – 1.20.4'], [3, 'Bedrock']] as [number, string][]).map(([v, l]) => <button key={v} type="button" data-ver={v} aria-pressed={ver === v} onClick={() => setVer(v)}>{l}</button>)}
                    </div>
                  </div>
                  <div className="mch-term mct-term pt-term">
                    <code className="mct-code" id="bkCmd">{out}</code>{' '}
                    <div className="mct-term-foot">
                      <span className="mct-meta" id="bkMeta" role="status" aria-live="polite">
                        {ver === 3 ? s.pages.length + ' pages of text' : out.length + ' characters'}
                        {ver !== 3 && out.length > 256 ? <>{' '}<span className="mch-term-flags"><em className="is-block">{out.length > 32500 ? 'Too long for one command' : 'Command block only'}</em></span></> : null}
                      </span>{' '}
                      <CopyBtn className="pt-copy" id="bkCopy" text={out} aria-label="Copy" />
                    </div>
                  </div>
                  <div className="pt-send" id="bkSend" hidden={ver === 3}>
                    <label className="pt-mini">Give to{' '}
                      <select className="pt-input" id="bkTarget" value={tgt} onChange={e => setTgt(e.target.value)}>
                        <option value="@p">@p, nearest player</option>
                        <option value="@s">@s, yourself</option>
                        <option value="@a">@a, everyone</option>
                      </select>
                    </label>
                  </div>
                </div>
                <ul className="pt-notes" id="bkNotes">{notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
