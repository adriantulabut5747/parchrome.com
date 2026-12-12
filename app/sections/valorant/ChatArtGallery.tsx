// /valorant/chat-art-gallery: Parchrome's own drawings from valorant-chatart.json; Edit opens the
// maker with the drawing. Ported from the gallery part of valorant-chatart.js (Oct 30 2026).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { copyText } from './crosshair';
import { COPY_FAIL, LIGHT, MAKER, chars, encode, fromPixels, line, loadGallery, paint, paintCards } from './chatart';
import type { Piece } from './chatart';
import { Card } from './ChatArt';
import { useFlash } from './flash';
import { u } from './format';
import { JettSays, Section } from './Section';

const HEART = fromPixels(['.##...##.', '####.####', '#########', '#########', '.#######.', '..#####..', '...###...', '....#....'], 20, LIGHT, 2);

export function ChatArtGallery() {
  const [data, setData] = useState<{ art: Piece[]; cats: string[] } | null | undefined>(undefined); // null = failed
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [msg, setMsg] = useState('');
  const { flash, label, cls } = useFlash();
  const grid = useRef<HTMLDivElement>(null);
  const ico = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let live = true;
    paint(ico.current!, HEART, 4);
    loadGallery()
      .then(d => live && setData(d))
      .catch(() => live && setData(null));
    // phones fire resize when the address bar moves: only a new width paints again
    let lastW = innerWidth;
    let t = 0;
    const resize = () => {
      if (innerWidth === lastW) return;
      lastW = innerWidth;
      clearTimeout(t);
      t = window.setTimeout(() => paintCards(document), 150);
    };
    addEventListener('resize', resize);
    return () => {
      live = false;
      removeEventListener('resize', resize);
      clearTimeout(t);
    };
  }, []);

  const all = data?.art || [];
  const find = q.trim().toLowerCase();
  const list = all.filter(p => (cat === 'All' || p.cat === cat) && (!find || (p.name + ' ' + p.cat + ' ' + (p.text || '')).toLowerCase().includes(find)));
  const shown = list.map(p => p.id).join();
  // the cards paint once they're on the page
  useLayoutEffect(() => paintCards(grid.current), [shown]);

  return (
    <>
      <header className="cb" aria-labelledby="cbTitle">
        <span className="cb-art" aria-hidden="true" />{' '}
        <span className="cb-ico" aria-hidden="true"><canvas id="cbIco" ref={ico} /></span>{' '}
        <div className="cb-copy">
          <p className="cb-kicker">Valorant</p>
          <h1 className="cb-title" id="cbTitle">Chat Art Gallery</h1>
          <p className="cb-text">Ready-made drawings and banners for Valorant chat. Copy one, or edit it in the maker.</p>
          <div className="cb-strip">
            <span className="cb-fact"><small>Drawings</small><b id="cbCount">{data ? all.length : ' '}</b><em>All Parchrome's own</em></span>{' '}
            <span className="cb-fact"><small>Categories</small><b id="cbCats">{data ? data.cats.length : ' '}</b><em>Text, faces and more</em></span>{' '}
            <span className="cb-fact"><small>Width</small><b>26</b><em>Unverified in game</em></span>
          </div>
        </div>
      </header>
      <section className="ct-sec" aria-labelledby="cgTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="cgTitle">Gallery</h2>
          <JettSays>Pick a drawing, press Copy and paste it in chat. Want it different? Edit opens it in the maker. Don't keep me waiting!</JettSays>
        </header>
        <div className="cg-bar">
          <div className="gs-seg cg-cats" id="cgCats" role="group" aria-label="Category">
            {data &&
              ['All'].concat(data.cats).map(c => (
                <button key={c} type="button" data-cat={c} aria-pressed={c === cat} onClick={() => setCat(c)}>
                  {c} <small>{c === 'All' ? all.length : all.filter(p => p.cat === c).length}</small>
                </button>
              ))}
          </div>{' '}
          <label className="lb-search cg-find" htmlFor="cgQ">
            <input className="lb-search-input" id="cgQ" type="search" placeholder="Find a drawing" autoComplete="off" spellCheck="false" maxLength={30} value={q} onChange={e => setQ(e.target.value)} />{' '}
            <span className="lb-search-btn" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </span>
          </label>
        </div>
        <p className={msg ? 'ca-msg is-bad' : 'ca-msg'} id="cgMsg" role="status">{msg}</p>
        <div className="ca-cards" id="cgGrid" ref={grid}>
          {data === null ? (
            <p className="ca-empty">The gallery didn't load. Refresh the page to try again.</p>
          ) : data === undefined ? null : list.length ? (
            list.map(p => (
              <Card key={p.id} name={p.name} sub={p.cat + ' · ' + chars(p.a)} a={p.a}>
                <button type="button" className={cls(p.id, 'ca-key')} data-copy={p.id} onClick={() => copyText(line(p.a), () => flash(p.id), () => setMsg(COPY_FAIL))}>{label(p.id, 'Copy')}</button>
                <a className="ca-key" href={u(MAKER) + '?a=' + encode(p.a)}>Edit</a>
              </Card>
            ))
          ) : (
            <p className="ca-empty">No drawing matches that. Try another word, or make it yourself in the maker.</p>
          )}
        </div>
        <div className="ca-more"><a className="ca-key" href={u(MAKER)}>Make your own</a></div>
      </section>
      <Section id="cgHowTitle" title="Put it in chat" last jett="Copy, open chat, paste, send. Do it in the buy phase, not while I'm entering site.">
        <ol className="ct-steps">
          <li>Press <b>Copy</b> on a drawing.</li>
          <li>In a match, press <b>Enter</b> to open team chat, or <b>Shift + Enter</b> for all chat.</li>
          <li>Paste with <b>Ctrl + V</b> and send. Chat breaks the line into rows, and the rows stack into the drawing.</li>
        </ol>
        <p className="ct-note"><b>Unverified</b>Every drawing here is 26 characters wide, which hasn't been checked in game yet. If the rows come out slanted, press Edit and change Width in the maker.</p>
      </Section>
    </>
  );
}
