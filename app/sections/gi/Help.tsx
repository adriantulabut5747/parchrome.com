// The help button "Traveler’s notes" at the end of the second bar, on every Genshin page (ported from
// genshin-core.js). The button, divider, backdrop and panel shell are CoC's (coc-help.css); the Genshin
// look is genshin.css "HELP PANEL". The panel lives in <body> so it can sit over everything. Live lines
// (reset clock, endgame resets, codes) come from the server clock and the feed.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { feed as getFeed, nextReset, short, u, useNow, type Feed } from './core';
import { Tbf, useSrv } from './parts';

const N = (k: string) => <img src={u(`/images/genshin/nav/${k}.webp`)} alt="" width="28" height="28" />;

function Row({ icon, title, body, live }: { icon: React.ReactNode; title: string; body: React.ReactNode; live?: React.ReactNode }) {
  return <li className="gh-row"><span className="gh-ico" aria-hidden="true">{icon}</span><div><h4>{title}</h4><p>{body}</p>{live}</div></li>;
}

/** A live line: empty until the panel first opens, then ticking while it's open (it keeps its last words when closed). */
function Live({ k, feed, shown, open }: { k: string; feed: Feed | null; shown: boolean; open: boolean }) {
  const t = useNow(open ? 1000 : 864e5);
  let html: React.ReactNode = null;
  if (shown) {
    if (k === 'reset') html = <>Next reset in <b>{short(nextReset() - t)}</b></>;
    else if (feed && k === 'end') {
      const ch = (feed.challenges || []).filter(c => c.end > t);
      html = ch.flatMap((c, i) => [...(i ? [' · '] : []), `${c.type === 'ActTypeTower' ? 'Abyss' : 'Theater'} in `, <b key={i}>{short(c.end - t)}</b>]);
    } else if (feed && k === 'codes') {
      const codes = feed.codes || [];
      const primos = codes.reduce((s, c) => s + (c.primos || 0), 0);
      html = codes.length ? <><b>{codes.length}</b> live now, worth <b>{primos}</b> Primogems</> : null;
    }
  }
  return <p className="gh-live" data-gh={k}>{html}</p>;
}

export function GiHelp() {
  const [bar, setBar] = useState<Element | null>(null);
  const [open, setOpen] = useState(false);
  const [feed, setFeed] = useState<Feed | null>(null);
  const [shown, setShown] = useState(false); // the panel has been opened once: the live lines are filled from then on
  const [pos, setPos] = useState<React.CSSProperties>({});
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const srv = useSrv();

  useLayoutEffect(() => setBar(document.querySelector('.secondary-top-bar')), []);
  useEffect(() => { getFeed().then(setFeed, () => {}); }, []);

  const place = () => {
    const r = wrap.current?.getBoundingClientRect();
    if (!r) return;
    setPos({ top: r.bottom + 10 + 'px', right: window.innerWidth - r.right - 4 + 'px', maxHeight: window.innerHeight - r.bottom - 22 + 'px' });
  };
  useEffect(() => {
    if (!shown) return;
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [shown]);

  // Scroll lock (coc-help.js stbLockScroll, shortened): desktop scrolls .coc-main, phones the page.
  useEffect(() => {
    if (!open) return;
    const y = window.pageYOffset || 0;
    const b = document.body.style;
    const sw = window.innerWidth - document.documentElement.clientWidth;
    Object.assign(b, { position: 'fixed', top: -y + 'px', left: '0', right: '0', width: '100%', paddingRight: sw > 0 ? sw + 'px' : '' });
    const main = document.querySelector('.coc-main');
    const block = (e: Event) => e.preventDefault();
    if (main) ['wheel', 'touchmove'].forEach(ev => main.addEventListener(ev, block, { passive: false }));
    const outside = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!wrap.current?.contains(t) && !panel.current?.contains(t)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); }
    };
    document.addEventListener('click', outside);
    document.addEventListener('keydown', key);
    document.getElementById('stbDdOverlay')?.classList.add('open');
    return () => {
      Object.assign(b, { position: '', top: '', left: '', right: '', width: '', paddingRight: '' });
      window.scrollTo(0, y);
      if (main) ['wheel', 'touchmove'].forEach(ev => main.removeEventListener(ev, block));
      document.removeEventListener('click', outside);
      document.removeEventListener('keydown', key);
      document.getElementById('stbDdOverlay')?.classList.remove('open');
    };
  }, [open]);

  if (!bar) return null;
  return (
    <>
      {createPortal(
        <div className="stb-mobile-actions">
          <div className="stb-help-divider" aria-hidden="true" />
          <div className="stb-info-dropdown-wrap" id="stbInfoDropdownWrap" ref={wrap}>
            <button type="button" className="stb-icon-btn" id="stbInfoBtn" ref={btn} aria-label="Traveler’s notes: what to know about Genshin Impact"
              aria-haspopup="dialog" aria-expanded={open} aria-controls="stbInfoDropdown"
              onClick={e => { e.stopPropagation(); if (!open) place(); setShown(true); setOpen(!open); }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9.25" /><line x1="12" y1="11" x2="12" y2="16.5" strokeWidth="2.4" /><circle cx="12" cy="7.6" r="1.3" fill="currentColor" stroke="none" /></svg>
            </button>
          </div>
        </div>,
        bar,
      )}
      {createPortal(<div className="stb-dd-overlay" id="stbDdOverlay" aria-hidden="true" />, document.body)}
      {createPortal(
        <div className={'stb-info-dropdown gh' + (open ? ' is-open' : '')} id="stbInfoDropdown" role="dialog" aria-labelledby="ghTitle" aria-hidden={!open}
          ref={panel} style={pos} onWheel={e => e.stopPropagation()}>
          <Tbf />
          <div className="gh-body">
            <div className="gh-head"><p className="gh-kick">Genshin Impact</p><h3 className="gh-title" id="ghTitle">Traveler’s notes</h3>
              <p className="gh-sub">The rules worth knowing, and the clocks that matter today.</p>
              <div className="gi-tray gi-tray--sm gh-srv" role="tablist" aria-label="Server">
                <button {...srv('asia')} role="tab">Asia</button><button {...srv('america')} role="tab">NA</button><button {...srv('europe')} role="tab">EU</button>
              </div>
            </div>
            <ul className="gh-list">
              <Row icon={<img src={u('/images/genshin/commission.svg')} alt="" width="28" height="28" />} title="The day starts at 04:00"
                body={<>Daily Commissions and the farming domains roll over at 04:00 <b>server time</b>, not midnight. Weekly bosses and the shop reset Monday 04:00.</>}
                live={<Live k="reset" feed={feed} shown={shown} open={open} />} />
              <Row icon={N('banners')} title="Wishes and pity"
                body={<><b>160</b> Primogems a wish. A 5★ is guaranteed by pull <b>90</b> on the character banner (odds climb from about 74), <b>80</b> on the weapon banner. Lose the 50/50 and your next 5★ is the featured one.</>} />
              <Row icon={N('endgame')} title="Endgame resets" body="Spiral Abyss and Imaginarium Theater pay Primogems every period. Clear them before they reset."
                live={<Live k="end" feed={feed} shown={shown} open={open} />} />
              <Row icon={N('codes')} title="Redeem codes" body={<>You need <b>Adventure Rank 10</b>. Each code works once per account, and livestream codes expire fast.</>}
                live={<Live k="codes" feed={feed} shown={shown} open={open} />} />
              <Row icon={N('timers')} title="Original Resin" body={<>Refills <b>1 every 8 minutes</b>, up to <b>200</b>. Spend it on domains, bosses and ley lines before it caps.</>} />
            </ul>
            <div className="gh-foot"><a className="gi-key gi-key--red" href={u('/genshin-impact/codes')}>
              <img src={u('/images/genshin/primogem.webp')} alt="" width="18" height="18" /><span>Today’s codes</span></a>
              <p className="gh-src">Live data from ennead.cc and Project Amber, refreshed every three hours.</p></div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
