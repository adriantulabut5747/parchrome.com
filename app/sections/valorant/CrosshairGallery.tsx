// /valorant/crosshair-gallery: ready-made codes from valorant-crosshair-gallery.json, drawn on
// the background picked in the maker; Edit opens the maker with the code. Ported from the
// gallery() part of valorant-crosshairs.js (Oct 30 2026).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { u } from './format';
import { JettSays, Section } from './Section';
import { BGS, COPY_FAIL, copyText, drawCards, drawIcon, ok, parse, savedBg, whenPictureLoads } from './crosshair';

interface Pick { id: string; name: string; cat: string; code: string; hot?: boolean }
interface Data { xh: Pick[]; cats: string[] }

export function CrosshairGallery() {
  const [bg, setBg] = useState(BGS[0]);
  const [data, setData] = useState<{ all: Pick[]; cats: string[] } | null | undefined>(undefined); // null = failed
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [msg, setMsg] = useState('');
  const [copied, setCopied] = useState<Record<string, true>>({});
  const grid = useRef<HTMLDivElement>(null);
  const ico = useRef<HTMLCanvasElement>(null);
  const bgRef = useRef(bg);
  bgRef.current = bg;
  const timers = useRef<Record<string, number>>({});
  const maker = u('/valorant/crosshairs') + '?c=';

  useEffect(() => {
    let live = true;
    setBg(savedBg());
    const redrawCards = () => drawCards(grid.current, bgRef.current);
    whenPictureLoads(redrawCards);
    const ro = new ResizeObserver(redrawCards);
    ro.observe(grid.current!);
    fetch(u('/valorant-crosshair-gallery.json'))
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then((d: Data) => {
        if (!live) return;
        const all = d.xh.filter(p => ok(p.code));
        // the banner well shows a random one each visit
        drawIcon(ico.current!, parse(all[Math.floor(Math.random() * all.length)].code));
        setData({ all, cats: d.cats });
      })
      .catch(() => live && setData(null));
    const flashes = timers.current;
    return () => {
      live = false;
      ro.disconnect();
      whenPictureLoads(null);
      Object.values(flashes).forEach(clearTimeout);
    };
  }, []);

  const all = data?.all || [];
  const find = q.trim().toLowerCase();
  const list = all.filter(p => (cat === 'All' || p.cat === cat) && (!find || (p.name + ' ' + p.cat + (p.hot ? ' hot' : '')).toLowerCase().includes(find)));
  const shown = list.map(p => p.id + p.code).join();

  // the cards draw once they're on the page
  useLayoutEffect(() => drawCards(grid.current, bg), [shown, bg]);

  const copy = (p: Pick) =>
    copyText(
      p.code,
      () => {
        setCopied(c => ({ ...c, [p.id]: true }));
        clearTimeout(timers.current[p.id]);
        timers.current[p.id] = window.setTimeout(() => setCopied(c => {
          const n = { ...c };
          delete n[p.id];
          return n;
        }), 1400);
      },
      () => setMsg(COPY_FAIL),
    );

  return (
    <>
      <header className="cb" aria-labelledby="cbTitle">
        <span className="cb-art" aria-hidden="true" />{' '}
        {/* the well draws a random gallery crosshair */}
        <span className="cb-ico" aria-hidden="true"><canvas id="cbIco" ref={ico} width="104" height="104" /></span>{' '}
        <div className="cb-copy">
          <p className="cb-kicker">Valorant</p>
          <h1 className="cb-title" id="cbTitle">Crosshair Gallery</h1>
          <p className="cb-text">Ready-made crosshair codes, from clean dots to drawn shapes. Copy one into the game, or edit it in the maker.</p>
          <div className="cb-strip">
            <span className="cb-fact"><small>Crosshairs</small><b id="cbCount">{data ? all.length : ' '}</b><em>Copy any of them</em></span>{' '}
            <span className="cb-fact"><small>Categories</small><b id="cbCats">{data ? data.cats.length : ' '}</b><em>Simple to silly</em></span>{' '}
            <span className="cb-fact"><small>Background</small><b id="cbBg">{bg.name}</b><em>Change it in the maker</em></span>
          </div>
        </div>
      </header>
      <section className="ct-sec" aria-labelledby="xgTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="xgTitle">Gallery</h2>
          <JettSays>Pick a crosshair, press Copy and import the code in your settings. Edit opens it in the maker. Just don't blame it when you whiff!</JettSays>
        </header>
        <div className="cg-bar">
          <div className="gs-seg cg-cats" id="xgCats" role="group" aria-label="Category">
            {data &&
              ['All'].concat(data.cats).map(c => (
                <button key={c} type="button" data-cat={c} aria-pressed={c === cat} onClick={() => setCat(c)}>
                  {c} <small>{c === 'All' ? all.length : all.filter(p => p.cat === c).length}</small>
                </button>
              ))}
          </div>{' '}
          <label className="lb-search cg-find" htmlFor="xgQ">
            <input className="lb-search-input" id="xgQ" type="search" placeholder="Find a crosshair" autoComplete="off" spellCheck="false" maxLength={30} value={q} onChange={e => setQ(e.target.value)} />{' '}
            <span className="lb-search-btn" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </span>
          </label>
        </div>
        <p className={msg ? 'xh-msg is-bad' : 'xh-msg'} id="xhMsg" role="status">{msg}</p>
        <div className="xh-cards" id="xgGrid" ref={grid}>
          {data === null ? (
            <p className="xh-empty">The gallery did not load. Refresh the page to try again.</p>
          ) : data === undefined ? null : list.length ? (
            list.map(p => (
              <article className="xh-card" key={p.id}>
                <a className="xh-card-pic" href={maker + p.code} aria-label={`Edit ${p.name} in the maker`}>
                  <canvas data-code={p.code} />
                  {p.hot ? <i className="xh-hot">Hot</i> : null}
                </a>
                <div className="xh-card-txt"><b>{p.name}</b><code>{p.code}</code></div>
                <div className="xh-card-keys">
                  <button type="button" className={copied[p.id] ? 'xh-key is-done' : 'xh-key'} data-copy={p.id} onClick={() => copy(p)}>{copied[p.id] ? 'Copied' : 'Copy'}</button>
                  <a className="xh-key" href={maker + p.code}>Edit</a>
                </div>
              </article>
            ))
          ) : (
            <p className="xh-empty">No crosshair matches that. Try another word, or make your own in the maker.</p>
          )}
        </div>
        <div className="cg-more">
          <a className="ct-key" href={u('/valorant/crosshairs')}>Make your own</a>
        </div>
      </section>
      <Section id="xgHowTitle" title="Put it in the game" last jett="Copy the code, paste it into your crosshair settings and you're set. Faster than my dash, almost.">
        <ol className="ct-steps">
          <li>Press <b>Copy</b> on a crosshair.</li>
          <li>In Valorant, open <b>Settings</b>, then the <b>Crosshair</b> tab.</li>
          <li>Press <b>Import Profile Code</b> next to the profile name, paste with <b>Ctrl + V</b> and press <b>Import</b>.</li>
        </ol>
        <p className="ct-note"><b>Preview</b>The pictures are drawn by our maker. Trick crosshairs built from see-through lines and outlines can look a little different in game; the code you copy is exactly the one shown.</p>
      </Section>
    </>
  );
}
