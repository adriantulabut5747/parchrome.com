// /minecraft/tools/book: a written book. You type a page as plain text and style the words you select (RichText.tsx); it is
// drawn on the game's book texture (gui/book.png) with the game's font, as BookViewScreen lays it out: text at 36,30
// wrapped at 114 px, 14 lines a page, black, no shadow, "Page 1 of 3" right-aligned to x 148. Links work in the picture.
// Outputs: 1.21.5+ (SNBT pages), 1.20.5-1.21.4 (JSON string pages), 1.13-1.20.4 (NBT), and Bedrock text, a page at a
// time, for a Book and Quill. Styles: bench.css, book.css.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { Pixels, Ready } from '../Ready';
import { BOOKS } from './designs';
import { Bench, Command, Group, Select, TARGETS } from '../Bench';
import { u } from '../core';
import * as F from '../font';
import * as T from '../text';
import { RichText, type Click } from '../RichText';
import { plain } from '../styled';
import { img } from '../dyes';
import { useObfuscated } from './ColorCodes';
import './book.css';

const LINES = 14, WRAP = 114, PAGES = 100;
const TOO_LONG = 32500; // a command block's box
const BEDROCK = 3;
const VERS = [[2, '1.21.5+'], [1, '1.20.5 – 1.21.4'], [0, '1.13 – 1.20.4'], [BEDROCK, 'Bedrock']] as const;
const CLICKS: Click[] = [
  ['change_page', 'Open a page', 'Page number', '2'], ['open_url', 'Open a website', 'Address', 'https://'],
  ['run_command', 'Run a command', 'Command', '/spawn'], ['copy_to_clipboard', 'Copy some text', 'Text to copy', ''],
];
const link = (page: string): Partial<T.Comp> => ({ click: { action: 'change_page', value: page }, color: 'blue', underlined: true });
const START: T.Comp[][] = [
  [T.part('Server Guide\n\n', { color: 'dark_purple', bold: true }), T.part('Welcome! This book has everything you need for your first day.\n\n'), T.part('Read the rules', link('2'))],
  [T.part('Rules\n\n', { bold: true }), T.part('1. Be kind in chat.\n2. No griefing.\n3. Have fun.\n\n'), T.part('Back to the start', link('1'))],
];
const PIC = { book: '/minecrafticons/gui/book.png', fwd: '/minecrafticons/gui/page_forward.png', back: '/minecrafticons/gui/page_backward.png' };
const VIEW = { x: 18, w: 150, h: 183 }; // the part of the 192 px picture the book covers
const sq = (v: string) => "'" + v.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
interface Hit { x: number; y: number; w: number; h: number; c: T.Comp }
type At = [number, number];

/** The open book: arrows and page links turn it, links show their text on hover. */
function Page({ pages, at, go }: { pages: T.Comp[][]; at: number; go: (i: number) => void }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const mouse = useRef<At | null>(null);
  const hits = useRef<Hit[]>([]);
  const g = useRef(2); // screen px per game px
  const runs = T.runs(pages[at], '000000');
  const arrow = ([x, y]: At) => (y < 156 || y > 175 ? 0 : x >= 114 && x <= 141 && at < pages.length - 1 ? 1 : x >= 41 && x <= 68 && at > 0 ? -1 : 0);
  const over = ([x, y]: At) => hits.current.find(h => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h)?.c;
  const draw = () => {
    const c = cv.current, box = c?.parentElement;
    if (!c || !box?.clientWidth) return;
    const dpr = window.devicePixelRatio || 1;
    // the biggest scale that fits and keeps every game pixel a whole number of the screen's
    const s = (g.current = Math.max(1, Math.floor(Math.min((box.clientWidth - 24) / VIEW.w, (box.clientHeight - 4) / VIEW.h, 3) * dpr) / dpr));
    c.width = VIEW.w * s * dpr; c.height = VIEW.h * s * dpr;
    c.style.width = VIEW.w * s + 'px'; c.style.height = VIEW.h * s + 'px';
    const x = c.getContext('2d')!;
    x.setTransform(s * dpr, 0, 0, s * dpr, -VIEW.x * s * dpr, 0);
    x.imageSmoothingEnabled = false;
    const [book, fwd, back] = [img(PIC.book), img(PIC.fwd), img(PIC.back)];
    if (book.naturalWidth) x.drawImage(book, 0, 0, 192, 192, 0, 0, 192, 192);
    const label = [{ text: `Page ${at + 1} of ${pages.length}`, color: '000000' }];
    F.draw(x, label, 148 - F.width(label), 18, { shadow: false });
    hits.current = [];
    F.wrap(runs, WRAP).slice(0, LINES).forEach((line, i) => {
      let cx = 36;
      for (const r of line) {
        const w = F.width([r]);
        F.draw(x, [r], cx, 30 + i * 9, { shadow: false });
        hits.current.push({ x: cx, y: 29 + i * 9, w, h: 9, c: r.comp });
        cx += w;
      }
    });
    if (at < pages.length - 1 && fwd.naturalWidth) x.drawImage(fwd, 116, 159, 23, 13);
    if (at > 0 && back.naturalWidth) x.drawImage(back, 43, 159, 23, 13);
    const m = mouse.current, hit = m && over(m);
    c.style.cursor = m && (hit?.click || arrow(m)) ? 'pointer' : 'default';
    if (m && hit?.hover) {
      const tip = F.parse(hit.hover), w = F.width(tip), tx = Math.max(VIEW.x + 4, Math.min(VIEW.x + VIEW.w - w - 5, m[0] + 6)), ty = Math.max(5, m[1] - 14);
      x.fillStyle = 'rgba(16,0,16,0.94)'; x.fillRect(tx - 3, ty - 3, w + 6, 14);
      x.strokeStyle = '#25015b'; x.lineWidth = 1; x.strokeRect(tx - 2.5, ty - 2.5, w + 5, 13);
      F.draw(x, tip, tx, ty);
    }
  };
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useLayoutEffect(draw);
  useObfuscated(F.hasObf(runs), draw);
  useEffect(() => {
    for (const v of Object.values(PIC)) img(v, () => drawRef.current());
    const ro = new ResizeObserver(() => drawRef.current());
    ro.observe(cv.current!.parentElement!);
    return () => ro.disconnect();
  }, []);
  const pos = (e: React.MouseEvent): At => { const r = cv.current!.getBoundingClientRect(); return [(e.clientX - r.left) / g.current + VIEW.x, (e.clientY - r.top) / g.current]; };
  const click = (e: React.MouseEvent) => {
    const m = pos(e), turn = arrow(m), act = over(m)?.click;
    if (turn) go(at + turn);
    else if (act?.action === 'change_page' && pages[+act.value - 1]) go(+act.value - 1);
  };
  return <canvas ref={cv} role="img" aria-label={`Page ${at + 1} of ${pages.length}: ${plain(pages[at])}`} onMouseMove={e => { mouse.current = pos(e); draw(); }} onMouseLeave={() => { mouse.current = null; draw(); }} onClick={click} />;
}

export function Book() {
  const [pages, setPages] = useState(START);
  const [at, setAt] = useState(0);
  const [ver, setVer] = useState(2);
  const [title, setTitle] = useState('Server Guide');
  const [author, setAuthor] = useState('Steve');
  const [tgt, setTgt] = useState('@p');
  const [, setFontIn] = useState(F.ready()); // lines are counted, and drawn, with the game's letters
  useEffect(() => F.load(() => setFontIn(true)), []);

  const page = pages[at];

  // ---- the command ----
  let out: string, bad: string | undefined;
  if (ver === BEDROCK) {
    out = T.legacy(page);
    bad = 'Bedrock can’t give a filled book. Copy each page into a Book and Quill.';
  } else {
    const parts = ['title:' + T.q(title || 'Book'), 'author:' + T.q(author || 'Steve'), 'pages:[' + pages.map(p => (ver === 2 ? T.snbt(p) : sq(T.json(p, false)))).join(',') + ']'];
    out = `/give ${tgt} minecraft:written_book` + (ver === 0 ? `{${parts.join(',')}}` : `[written_book_content={${parts.join(',')}}]`);
    const lost = pages.flat().find(c => c.click?.action === 'change_page' && !pages[+c.click.value - 1]);
    if (lost) bad = `A link opens page ${lost.click!.value || '?'}, but this book ends at ${pages.length}.`;
    else if (out.length > TOO_LONG) bad = 'Too long for one command. Split it into two books.';
  }
  const lines = F.wrap(T.runs(page, '000000'), WRAP).length;
  const add = () => { setPages([...pages.slice(0, at + 1), [T.blank('text')], ...pages.slice(at + 1)]); setAt(at + 1); };
  const remove = () => { setPages(pages.filter((_, i) => i !== at)); setAt(Math.max(0, at - 1)); };

  return (
    <ToolPage title="Book Editor" intro="Write a book with colours and links, then copy its command.">
      <Bench label="Book editor" className="mb--tall bo" left={<>
        <div className="mb-stage" style={{ '--wall': `url(${u('/minecrafticons/blocks/bookshelf.png')})` } as React.CSSProperties}><Page pages={pages} at={at} go={setAt} /></div>
        <Command text={out} label={ver === BEDROCK ? 'Text of page ' + (at + 1) : undefined} bad={bad}>
          <Select label="Game version" value={ver} items={VERS} pick={v => setVer(+v)} />
          {ver !== BEDROCK && <Select label="Give it to" value={tgt} items={TARGETS} pick={setTgt} />}
        </Command>
      </>}>
        <Group title="Pages" acts={pages.length > 1 && <button type="button" onClick={remove}>Delete page {at + 1}</button>}>
          <div className="bo-pages">
            {pages.map((_, i) => <button key={i} type="button" aria-label={'Page ' + (i + 1)} aria-pressed={i === at} onClick={() => setAt(i)}>{i + 1}</button>)}
            {pages.length < PAGES && <button type="button" aria-label="Add a page" title="Add a page" onClick={add}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button>}
          </div>
        </Group>
        <RichText key={at + '/' + pages.length} parts={page} set={p => setPages(pages.map((x, k) => (k === at ? p : x)))} base="black" clicks={CLICKS} label={'Text of page ' + (at + 1)} rows={9} placeholder="Write this page"
          note={F.ready() ? `${lines} of ${LINES} lines` : undefined} warn={lines > LINES && (lines - LINES === 1 ? 'The last line doesn’t' : `The last ${lines - LINES} lines don’t`) + ' fit on this page.'} />
        {ver !== BEDROCK && <Group title="Cover">
          <div className="mb-pair">
            <label className="mb-field"><span>Title</span><input type="text" maxLength={32} spellCheck={false} autoComplete="off" value={title} onChange={e => setTitle(e.target.value)} /></label>
            <label className="mb-field"><span>Author</span><input type="text" maxLength={32} spellCheck={false} autoComplete="off" value={author} onChange={e => setAuthor(e.target.value)} /></label>
          </div>
        </Group>}
      </Bench>
      <Ready id="bo-ready" title="Ready books" say="Pick one and change the words." cols={[3, 3, 2]} list={BOOKS.map(b => ({
        name: b.name, say: b.pages.length > 1 ? b.pages.length + ' pages' : '1 page', load: () => { setPages(b.pages); setAt(0); setTitle(b.title); setAuthor(b.author); },
        pic: <Pixels w={VIEW.w} h={VIEW.h} most={2} src={[PIC.book]} draw={x => {
          const book = img(PIC.book);
          x.translate(-VIEW.x, 0);
          if (book.naturalWidth) x.drawImage(book, 0, 0, 192, 192, 0, 0, 192, 192);
          F.wrap(T.runs(b.pages[0], '000000'), WRAP).slice(0, LINES).forEach((line, i) => F.draw(x, line, 36, 30 + i * 9, { shadow: false }));
        }} />,
      }))} />
    </ToolPage>
  );
}
