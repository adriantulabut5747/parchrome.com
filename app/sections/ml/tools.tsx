// What the Mobile Legends tool pages share: the head, the hero card, the hero grid and the sheet they open in.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router';
import { closeAllOverlays, useBackClose } from '~/shell/useBackClose';
import { useHydrated } from '~/shell/useHydrated';
import { ban, BEST, few, H, ix, pick, plays, RANKS, rankName, ranked, slug, usual, win, type By, type Rank } from './data';
import { beats, losesTo } from './pairs';
import { Arrow, badge, Face, Field, HeroFind, KindTabs, heroLink, LaneIco, Say, splash, toolLink } from './parts';
import './tools.css';
import './phone.css';

/** Title, one sentence, the page's main control and a line from Dori, over a hero's own splash art, or over a wide picture (`pic`, 16:9). */
export const Top = ({ title, sub, art, pic, say, children }: { title: string; sub: ReactNode; art?: string; pic?: string; say?: ReactNode; children?: ReactNode }) => (
  <header className="tp">
    <div className={'tp-art' + (pic ? ' tp-art--wide' : '')} aria-hidden="true">{[0, 1].map(k => <img key={k} src={pic ?? splash(ix(art!))} alt="" width={pic ? 1280 : 460} height={pic ? 720 : 460} />)}</div>
    <h1 className="tp-t">{title}</h1>
    <p className="tp-sub">{sub}</p>
    {children}
    {say && <Say>{say}</Say>}
  </header>
);

/** The hero in the address (?hero=fanny), so a page can be shared and Back returns to it. */
export function useHero(first: number) {
  const [q, setQ] = useSearchParams(), on = useHydrated(), i = on ? H.findIndex((_, k) => slug(k) === q.get('hero')) : -1;
  return [i < 0 ? first : i, (n: number) => setQ({ hero: slug(n) }, { replace: true, preventScrollReset: true })] as const;
}

/** Slides up on a phone, opens in the middle on a PC. Escape, Back, the X and a tap outside all close it. */
export function Sheet({ open, close, label, wide, children }: { open: boolean; close: () => void; label: string; wide?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null), last = useRef<ReactNode>(null);
  if (open) last.current = children; // still there while it slides away
  useBackClose(open, close);
  useEffect(() => { const d = ref.current!; if (open && !d.open) d.showModal(); else if (!open && d.open) d.close(); }, [open]);
  return (
    <dialog className={'sh' + (wide ? ' sh--wide' : '')} ref={ref} aria-label={label} onCancel={e => { e.preventDefault(); close(); }} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="sh-in">
        <button type="button" className="sh-x" aria-label="Close" onClick={close}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        {last.current}
      </div>
    </dialog>
  );
}

const ABC = H.map((_, i) => i).sort((a, b) => H[a].n.localeCompare(H[b].n));
/** Every hero with a search field and the lane filter. Heroes in `off` can't be chosen. `grab` lets them be dragged out, `mine` names the ones already in use. */
export function HeroGrid({ on, off, hint = 'Find a hero', lane = 'All', grab, mine }: { on: (i: number) => void; off?: Set<number>; hint?: string; lane?: string; grab?: (e: React.PointerEvent, i: number) => void; mine?: (i: number) => string }) {
  const [q, setQ] = useState(''), [by, setBy] = useState<By>('lane'), [kind, setKind] = useState(lane);
  const list = ABC.filter(i => plays(i, kind) && H[i].n.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="hg">
      <Field label={hint} hint={hint} value={q} on={t => { setQ(t); setKind('All'); /* a name is looked for in every lane */ }} />
      <KindTabs by={by} setBy={setBy} value={kind} on={setKind} />
      <ul>
        {list.map(i => <li key={i}><button type="button" className={mine?.(i)} disabled={off?.has(i)} onPointerDown={grab && (e => grab(e, i))} onClick={() => on(i)}><Face i={i} s={52} /><span>{H[i].n}</span></button></li>)}
        {!list.length && <li className="hg-none">No hero fits that. Clear the search or pick another lane.</li>}
      </ul>
    </div>
  );
}

const QUICK = ranked(pick, BEST).slice(0, 8);
/** The main control of the pages about one hero: type a name, open the whole list, or tap one you meet often. */
export function Chooser({ label, hint, value, on }: { label: string; hint: string; value: number; on: (i: number) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="ch">
      <div className="ch-row"><HeroFind label={label} hint={hint} on={on} /><button type="button" className="mb-key" onClick={() => setOpen(true)}>All heroes</button></div>
      <div className="ch-q"><span id="chQ">Played most right now</span><ul aria-labelledby="chQ">{QUICK.map(i => <li key={i}><button type="button" aria-label={H[i].n} title={H[i].n} aria-pressed={i === value} onClick={() => on(i)}><Face i={i} s={44} /></button></li>)}</ul></div>
      <Sheet open={open} close={() => setOpen(false)} label={label} wide><h2 className="sh-t">{label}</h2><HeroGrid on={i => closeAllOverlays().then(() => on(i))} /></Sheet>
    </div>
  );
}

export const plus = (v: number) => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(1);
export const Lanes = ({ i }: { i: number }) => <>{H[i].l.map(l => <span key={l} className="tl-lane"><LaneIco n={l} />{l}</span>)}</>;
const Four = ({ title, list }: { title: string; list: [number, number][] }) => (
  <div className="hc-four"><h3>{title}</h3><ul>{list.slice(0, 4).map(([h, v]) => <li key={h}><Face i={h} s={48} /><b>{H[h].n}</b><i className="mb-num">{plus(v)}</i></li>)}</ul></div>
);
/** One hero at one rank: its rates, how it does at every rank, whom it beats, and where to go next. */
export const HeroCard = ({ i, rank }: { i: number; rank: Rank }) => (
  <article className="hc" aria-label={H[i].n}>
    <div className="hc-pic"><img key={i} src={splash(i)} alt="" width="460" height="460" /><h2>{H[i].n}</h2><p>{H[i].r.join(', ')}<Lanes i={i} /></p></div>
    <dl className="hc-n">
      <div><dt>Win rate</dt><dd className="mb-num">{win(i, rank).toFixed(1)}%</dd><dd>{few(i, rank) ? 'Few games' : `Usually ${usual(i, rank).toFixed(1)}%`}</dd></div>
      <div><dt>Picked</dt><dd className="mb-num">{pick(i, rank).toFixed(2)}%</dd></div>
      <div><dt>Banned</dt><dd className="mb-num">{ban(i, rank).toFixed(1)}%</dd></div>
    </dl>
    <h3>Win rate at each rank</h3>
    <ul className="hc-r">{RANKS.filter(r => r !== 'all').reverse().map(r => <li key={r} className={r === rank ? 'is-on' : ''}><img src={badge(r)} alt={rankName(r)} title={rankName(r)} width="96" height="96" /><b className="mb-num">{win(i, r).toFixed(1)}</b></li>)}</ul>
    <Four title="Good against" list={beats(i)} />
    <Four title="Weak to" list={losesTo(i)} />
    <div className="hc-go"><a className="mb-key mb-key--red" href={toolLink('counter-picks', i)}>Counters<Arrow /></a><a className="mb-key" href={heroLink(i)}>Guide<Arrow /></a></div>
  </article>
);
/** The card stands beside a list where there is room, and opens as a sheet where there isn't. */
export function useCard(first: number, rank: Rank) {
  const [i, set] = useState(first), [open, setOpen] = useState(false), side = useRef<HTMLElement>(null);
  const show = (n: number) => { set(n); if (!side.current!.offsetParent) setOpen(true); };
  const card = <>
    <aside className="hc-side mb-box" ref={side}><HeroCard i={i} rank={rank} /></aside>
    <Sheet open={open} close={() => setOpen(false)} label={H[i].n}><HeroCard i={i} rank={rank} /></Sheet>
  </>;
  return [i, show, card] as const;
}
