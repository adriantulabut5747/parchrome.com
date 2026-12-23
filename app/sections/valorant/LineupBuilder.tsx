// /valorant/lineup-builder: a board to mark your own lineups on the minimap, keep them on the device and share them by link
// (lineup.ts). The ready-made ones are on /valorant/lineups (Lineups.tsx). Styles: crosshairs.css (the bench), tools.css.
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { Link } from 'react-router';
import { agentBySlug, agents, pic } from './agents';
import { Banner } from './Banner';
import { Icon, useToast } from './Bench';
import { u } from './format';
import { clamp, fromSearch, near, NOTE_MAX, toSearch, type Lineup, type Spot } from './lineup';
import { mapBySlug, mapPic, maps } from './maps';
import { Pick } from './Pick';
import { Section } from './Section';

const KEY = 'vl-lineups-saved';
const MAX = 60;
const FAIL = 'Copy failed. Copy the address of this page instead.';
const board = maps.filter(m => m.mode === 'competitive' && m.minimap);
const keys = (a: string) => (agentBySlug.get(a)?.abilities || []).filter(x => x.key && 'CQEX'.includes(x.key));
const ok = (m: string, a: string, k: string) => board.some(x => x.slug === m) && keys(a).some(x => x.key === k);
const START: Lineup = { m: 'ascent', a: 'sova', k: 'E', s: [50, 70], t: [50, 40], n: '' };
const nameOf = (l: Lineup) => `${agentBySlug.get(l.a)?.name} ${keys(l.a).find(x => x.key === l.k)?.name}`;
const place = (l: Lineup, w: 's' | 't') => near(mapBySlug.get(l.m)!.callouts, l[w]);
const route = (l: Lineup) => [place(l, 's'), place(l, 't')].filter(Boolean).join(' to ');

function Line({ l }: { l: Lineup }) {
  return <svg viewBox="0 0 100 100" aria-hidden="true"><line x1={l.s[0]} y1={l.s[1]} x2={l.t[0]} y2={l.t[1]} /></svg>;
}

export function LineupBuilder() {
  const [l, setL] = useState<Lineup>(START);
  const [mark, setMark] = useState<'s' | 't'>('s');
  const [saved, setSaved] = useState<Lineup[]>([]);
  const { toast, say, copy, done } = useToast();
  const box = useRef<HTMLDivElement>(null);
  const bench = useRef<HTMLDivElement>(null);
  const drag = useRef<{ w: 's' | 't'; x: number; y: number; moved: boolean } | null>(null);

  useEffect(() => {
    const shared = fromSearch(location.search, ok);
    if (shared) setL(shared);
    try {
      const list: unknown = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (Array.isArray(list)) setSaved(list.map(x => fromSearch(String(x), ok)).filter((x): x is Lineup => !!x));
    } catch { /* storage blocked or broken: start empty */ }
  }, []);

  const keep = (list: Lineup[]): boolean => {
    try { localStorage.setItem(KEY, JSON.stringify(list.map(toSearch))); } catch { say({ text: "This browser won't let the page save. Share the link instead.", bad: true }); return false; }
    setSaved(list);
    return true;
  };
  const set = (p: Partial<Lineup>) => setL(o => ({ ...o, ...p }));
  const at = (e: { clientX: number; clientY: number }): Spot => {
    const r = box.current!.getBoundingClientRect();
    return [clamp(((e.clientX - r.left) / r.width) * 100), clamp(((e.clientY - r.top) / r.height) * 100)];
  };
  const tap = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    set({ [mark]: at(e) });
    setMark(mark === 's' ? 't' : 's'); // stand, then landing, then stand again
  };
  // a marker follows the finger or the mouse; a press without a move just picks it
  const down = (w: 's' | 't') => (e: PointerEvent) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { w, x: e.clientX, y: e.clientY, moved: false }; setMark(w); };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 4)) return;
    d.moved = true;
    set({ [d.w]: at(e) });
  };
  const up = () => { drag.current = null; };
  const nudge = (w: 's' | 't') => (e: KeyboardEvent) => {
    const d = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, Spot>)[e.key];
    if (!d) return;
    e.preventDefault();
    set({ [w]: [clamp(l[w][0] + d[0]), clamp(l[w][1] + d[1])] as Spot });
  };
  const share = (x: Lineup, id: string) => copy(location.origin + location.pathname + toSearch(x), id, 'Link copied. It opens this lineup here.', FAIL);
  const save = () => {
    if (saved.some(x => toSearch(x) === toSearch(l))) return say({ text: 'This lineup is already saved.' });
    if (saved.length >= MAX) return say({ text: `You have ${MAX} saved lineups. Delete one first.`, bad: true });
    if (keep([l, ...saved])) say({ text: 'Saved on this device. Find it below, under Your lineups.' });
  };
  const open = (x: Lineup) => {
    const old = l;
    setL(x);
    say({ text: `${nameOf(x)} is loaded.`, undo: () => setL(old) });
    bench.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  };
  const isSaved = saved.some(x => toSearch(x) === toSearch(l));

  return (
    <>
      <Banner agent="sova" color="#355285" title="Lineup Builder">Mark where to stand and where it lands, then send it to your team.</Banner>

      <div className="xm">
        <div className="xm-bench xl-bench" ref={bench}>
          <section className="xm-view" aria-label="Your lineup on the map">
            <div className="xl-stage">
              <div className="xl-board" ref={box} onClick={tap}>
                <img src={u(mapPic(`${l.m}-minimap.webp`))} alt={`${mapBySlug.get(l.m)?.name} minimap`} draggable={false} />
                <Line l={l} />
                {(['s', 't'] as const).map(w => (
                  <button key={w} type="button" className={`xl-pin xl-pin--${w}`} style={{ left: l[w][0] + '%', top: l[w][1] + '%' }} aria-pressed={mark === w}
                    aria-label={`${w === 's' ? 'You stand here' : 'It lands here'}${place(l, w) && `, ${place(l, w)}`}. Arrow keys move it`}
                    onPointerDown={down(w)} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onFocus={() => setMark(w)} onKeyDown={nudge(w)}>
                    <img src={u(pic(w === 's' ? `${l.a}-icon.webp` : `${l.a}-${l.k.toLowerCase()}.webp`))} alt="" draggable={false} />
                  </button>
                ))}
              </div>
            </div>
            <div className="xl-keys">
              <button type="button" className={'xm-copy' + (done === 'link' ? ' is-done' : '')} onClick={() => share(l, 'link')}>{done === 'link' ? 'Copied' : 'Copy link'}</button>
              <div className="xm-keys xt-keys1"><button type="button" onClick={save}><Icon name="save" />{isSaved ? 'Saved' : 'Save'}</button></div>
            </div>
          </section>

          <section className="xm-panel" aria-label="Your lineup">
            <h2 className="xt-h xl-tip">{mark === 's' ? 'Tap where you stand, or drag a marker.' : 'Tap where it lands, or drag a marker.'}</h2>
            <div className="xl-spots" role="group" aria-label="What a tap on the map moves">
              {([['s', 'Stand'], ['t', 'Lands']] as const).map(([w, label]) => (
                <button key={w} type="button" aria-pressed={mark === w} onClick={() => setMark(w)}><i data-w={w} /><span><small>{label}</small>{place(l, w) || 'On the map'}</span></button>
              ))}
            </div>
            <div className="xl-two">
              <Pick label="Map" showLabel value={l.m} onChange={m => set({ m })} options={board.map(m => ({ value: m.slug, text: m.name, img: u(mapPic(`${m.slug}-card.webp`)) }))} />
              <Pick label="Agent" showLabel value={l.a} onChange={a => set({ a, k: keys(a)[0].key })}
                options={agents.slice().sort((a, b) => a.name.localeCompare(b.name)).map(a => ({ value: a.slug, text: a.name, img: u(pic(`${a.slug}-icon.webp`)) }))} />
            </div>
            <h2 className="xt-h">Ability</h2>
            <div className="xt-tiles xl-abs" role="group" aria-label="Ability">
              {keys(l.a).map(x => (
                <button key={x.key} type="button" aria-pressed={x.key === l.k} onClick={() => set({ k: x.key })}>
                  <img src={u(pic(`${l.a}-${x.key.toLowerCase()}.webp`))} alt="" width="28" height="28" />{x.name}
                </button>
              ))}
            </div>
            <label className="xt-h" htmlFor="xlNote">How to aim it<small>{l.n.length}/{NOTE_MAX}</small></label>
            <textarea id="xlNote" className="xl-note" rows={3} maxLength={NOTE_MAX} placeholder={`Stand in the corner, aim ${l.a === 'sova' ? 'the bow ' : ''}at the roof tip, jump throw…`} value={l.n} onChange={e => set({ n: e.target.value })} />
          </section>
        </div>
      </div>

      {toast}

      <Section id="vlnSaved" title="Your lineups" last jett="Everything you save lives on this device. Send the link and your team sees the same board. Use smokes. Please.">
        {saved.length ? (
          <ul className="xm-cards xl-cards">
            {saved.map((x, i) => (
              <li className="xm-card" key={toSearch(x)}>
                <button type="button" className="xm-pic" aria-label={`Open ${nameOf(x)}, ${mapBySlug.get(x.m)?.name}`} onClick={() => open(x)}>
                  <img src={u(mapPic(`${x.m}-minimap.webp`))} alt="" loading="lazy" /><Line l={x} /><i style={{ left: x.s[0] + '%', top: x.s[1] + '%' }} /><i data-t="" style={{ left: x.t[0] + '%', top: x.t[1] + '%' }} />
                </button>
                <b>{nameOf(x)}</b>
                <small>{mapBySlug.get(x.m)?.name}{route(x) && `, ${route(x)}`}{x.n && `. ${x.n}`}</small>
                <button type="button" className={'xl-link' + (done === 'l' + i ? ' is-done' : '')} onClick={() => share(x, 'l' + i)}>{done === 'l' + i ? 'Copied' : 'Copy link'}</button>
                <button type="button" className="xm-del" aria-label={`Delete ${nameOf(x)}`} onClick={() => { const all = saved; if (keep(saved.filter((_, j) => j !== i))) say({ text: `${nameOf(x)} deleted.`, undo: () => keep(all) }); }}><Icon name="x" /></button>
              </li>
            ))}
          </ul>
        ) : <p className="xm-none">Nothing saved yet. Press <b>Save</b> to keep the lineup you're making, or watch the <Link to="/valorant/lineups">ready-made lineups</Link>.</p>}
      </Section>
    </>
  );
}
