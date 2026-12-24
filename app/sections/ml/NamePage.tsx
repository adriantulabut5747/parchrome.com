// The Name Maker: one name in every shape of letters the game is likely to take, with a frame, its length, and a coloured bio.
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { copyText } from '~/sections/codm/util';
import { H, ix } from './data';
import { BIO_MAX, bio, fits, FRAMES, GAPS, IDEAS, make, SIGNS, size, STYLES, type Look } from './names';
import { InGame, Named } from './InGame';
import { calm, Head, HeroFind, splash, Tabs } from './parts';
import { PartKeys } from './PartKeys';
import { Top } from './tools';
import { KINDS, twists, type Kind } from './twist';
import { useLook } from './useLook';
import './names.css';

const KEY = 'ml-names', EXAMPLE = 'Skylark', SQUAD = 'PAR', LONGEST = 24, SHOWN = 11;
const FIT = { yes: 'Short enough for every limit players report.', maybe: 'Might be too long. Players report limits from 12 to 16.', no: 'Too long for the game, most likely.' };
const COLOURS = ['#ff4655', '#ff9f43', '#ffd93d', '#4cd97b', '#38d6e8', '#5aa2ff', '#b07cff', '#ff7ac6', '#ffffff', '#9aa3b2'], COLOUR = ['Red', 'Orange', 'Yellow', 'Green', 'Cyan', 'Blue', 'Violet', 'Pink', 'White', 'Grey'];
const kept = (): string[] => { try { const l: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(l) ? l.filter(x => typeof x === 'string') : []; } catch { return []; } };
/** About how wide a name stands, in letters' heights. */
const wide = (s: string) => [...s].reduce((n, c) => n + (c === ' ' ? 0.3 : /[mw]/i.test(c) ? 1 : /[a-z0-9]/.test(c) ? 0.64 : 0.75), 0);
const PATHS = { copy: 'M9 9h11v11H9zM5 15H4V4h11v1', ok: 'M5 12.5l4.5 4.5L19 7.5', x: 'M7 7l10 10M17 7 7 17', dice: 'M4.5 4.5h15v15h-15zM9 9h.01M15 9h.01M9 15h.01M15 15h.01M12 12h.01' };
const I = ({ n }: { n: keyof typeof PATHS }) => <svg className={'nk-i is-' + n} viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[n]} /></svg>;

/** The value once it has stood still for a moment. Drawing every list and screen anew for each typed letter makes a slow phone stumble. */
const useSettled = (v: string) => { const [s, set] = useState(v); useEffect(() => { const t = setTimeout(set, 160, v); return () => clearTimeout(t); }, [v]); return s; };

/** The typed name written other ways. */
function Twists({ root, text, on }: { root: string; text: string; on: (s: string) => void }) {
  const [kind, setKind] = useState<Kind>('mix'), [turn, setTurn] = useState(0), base = useSettled(root.trim() || EXAMPLE), all = useMemo(() => twists(base, kind), [base, kind]), w = useMemo(() => Math.max(...[base, ...all].map(wide)), [base, all]);
  const shown = all.length > SHOWN ? Array.from({ length: SHOWN }, (_, i) => all[(turn * SHOWN + i) % all.length]) : all;
  useEffect(() => setTurn(0), [base, kind]);
  return (
    <section className="nk-twist mb-box" aria-labelledby="nkT">
      <header><div><h2 className="nk-h" id="nkT">Twists on your name</h2><p className="nk-sub">Tap one to use it.</p></div><button type="button" className="mb-key" disabled={all.length <= SHOWN} onClick={() => setTurn(t => t + 1)}>New ones</button></header>
      <Tabs label="Kind of twist" items={KINDS} value={kind} on={setKind} />
      {all.length ? <ul style={{ '--w': w } as CSSProperties}>{[base, ...shown].map((s, i) => <li key={i}><button type="button" title={s} aria-pressed={s === text} onClick={() => on(s)}>{s}</button></li>)}</ul>
        : <p className="nk-note">{kind === 'mix' ? 'Twists need letters from A to Z.' : 'Nothing of this kind for this name. Try another one.'}</p>}
    </section>
  );
}

/** What choice B opens one at a time. Letters, frames and signs are parts of one box (`data-p`). */
const PARTS = ['Twists', 'Letters', 'Frame', 'Signs', 'See it', 'Bio'];

export function NamePage() {
  const { look: choice, root: page } = useLook('mb'), [part, setPart] = useState(PARTS[0]);
  const [text, setText] = useState(EXAMPLE), [look, setLook] = useState<Look>({ style: 0, frame: 1, gap: 'space', taken: false }), [squad, setSquad] = useState(SQUAD), [hero, setHero] = useState(ix('Fanny')), [mine, setMine] = useState<string[]>([]), [said, setSaid] = useState('');
  const [mood, setMood] = useState(Object.keys(IDEAS)[0]), [line, setLine] = useState('Main Fanny, feed Fanny'), [paints, setPaints] = useState<string[]>([COLOURS[4]]), [each, setEach] = useState(false);
  // the twists stay those of the name that was typed, whichever of them is in use
  const [root, setRoot] = useState(EXAMPLE), typed = (s: string) => { setText(s); setRoot(s); };
  const input = useRef<HTMLInputElement>(null), card = useRef<HTMLElement>(null), shown = useRef<HTMLElement>(null), timer = useRef(0);
  useEffect(() => { setMine(kept()); return () => clearTimeout(timer.current); }, []);
  const set = (l: Partial<Look>) => setLook(o => ({ ...o, ...l })), word = text.trim() || EXAMPLE, name = make(word, look), tag = squad.trim(), settled = useSettled(word), n = size(name), fit = fits(n), mark = bio(line, paints, each);
  // as big as fits on the card: wide letters take twice the room of plain ones, so it is measured
  const refit = () => { const b = shown.current; if (!b) return; b.style.fontSize = ''; const k = (b.clientWidth - 2) / b.scrollWidth; if (k < 1) b.style.fontSize = Math.max(14, Math.floor(30 * k)) + 'px'; };
  useLayoutEffect(refit, [name, tag]);
  useEffect(() => { const o = new ResizeObserver(refit); o.observe(shown.current!.parentElement!); return () => o.disconnect(); }, []);
  const copy = (s: string, key: string) => copyText(s, () => { setSaid(key); clearTimeout(timer.current); timer.current = window.setTimeout(() => setSaid(''), 1600); });
  const keep = (l: string[]) => { setMine(l); try { localStorage.setItem(KEY, JSON.stringify(l)); } catch { /* private window: they last until the page closes */ } };
  /** Puts a sign where the cursor was. */
  const sign = (c: string) => { const el = input.current!, a = el.selectionStart ?? text.length, b = el.selectionEnd ?? a; const t = text.slice(0, a) + c + text.slice(b); if (t.length > LONGEST) return; setText(t); if (text === root) setRoot(t); requestAnimationFrame(() => el.setSelectionRange(a + c.length, a + c.length)); };
  const use = (s: string) => { typed(s); card.current!.scrollIntoView({ block: innerWidth > 970 ? 'nearest' : 'center', behavior: calm() ? 'auto' : 'smooth' }); };
  const dice = () => { const all = Object.values(IDEAS).flat().filter(x => x !== text); typed(all[Math.floor(Math.random() * all.length)]); set({ style: Math.floor(Math.random() * STYLES.filter(s => !s.heavy).length), frame: Math.floor(Math.random() * FRAMES.length) }); };
  const Row = (k: number) => { const s = make(settled, { ...look, style: k }), key = 's' + k; return (
    <li key={k}><button type="button" className="nk-pick" aria-pressed={k === look.style} onClick={() => set({ style: k })}><b>{s}</b><small>{STYLES[k].name}<i className={'is-' + fits(size(s))}>{size(s)} signs</i></small></button>
      <button type="button" className={'nk-copy' + (said === key ? ' is-done' : '')} aria-label={`Copy in ${STYLES[k].name}`} title="Copy" onClick={() => copy(s, key)}><I n={said === key ? 'ok' : 'copy'} /></button></li>); };
  const copyKey = <button type="button" className="mb-key mb-key--red" onClick={() => copy(name, 'main')}><I n={said === 'main' ? 'ok' : 'copy'} />{said === 'main' ? 'Copied' : <>Copy<span>name</span></>}</button>;
  const light = STYLES.map((_, k) => k).filter(k => !STYLES[k].heavy), heavy = STYLES.map((_, k) => k).filter(k => STYLES[k].heavy);
  return (
    <div {...page} data-part={part}>
      <Top title="Name maker" art="Ling" sub="Type a name, pick a twist and its letters, paste it in the game." say={"Type your name and I will twist it. I count the letters too, v-\u2060very carefully."}>
        <div className="nk-type">
          <label className="mb-field"><span className="sr">Your name</span><input ref={input} type="text" value={text} maxLength={LONGEST} placeholder="Type your name" autoComplete="off" autoCapitalize="off" spellCheck={false} onFocus={e => { if (text === EXAMPLE) e.target.select(); }} onChange={e => typed(e.target.value)} /></label>
          <button type="button" className="mb-key" onClick={dice}><I n="dice" />Surprise me</button>
        </div>
      </Top>
      {choice === 'b' && <PartKeys names={PARTS} at={part} on={setPart}><div className="nk-stay"><b><Named name={name} tag={tag} /></b><small className={'is-' + fit}>{n} {n === 1 ? 'sign' : 'signs'}</small>{copyKey}</div></PartKeys>}
      <div className="nk">
        <Twists root={root} text={text.trim() || EXAMPLE} on={setText} />
        <section className="nk-more nk-det mb-box" aria-labelledby="nkD"><h2 className="nk-h" id="nkD">Details</h2>
          <div><label htmlFor="nkTag">Squad short name</label><input id="nkTag" className="nk-in nk-short" type="text" value={squad} maxLength={4} placeholder="None" autoComplete="off" spellCheck={false} onFocus={e => { if (squad === SQUAD) e.target.select(); }} onChange={e => setSquad(e.target.value)} /><small>The game puts it in front of your name by itself, in cream. It is not in the name you copy. No squad? Leave it empty.</small></div>
          <div><b>Is the name taken?</b><Tabs label="Is the name taken?" items={[['no', 'No'], ['yes', 'Add a blank sign']]} value={look.taken ? 'yes' : 'no'} on={v => set({ taken: v === 'yes' })} /><small>It sits behind the name and nobody sees it.</small></div>
        </section>
        <aside className="nk-card mb-box" ref={card} aria-label="Your name in the game">
          <div className="nk-pic"><img src={splash(hero)} alt={H[hero].n} width="460" height="460" /><p aria-live="polite"><b ref={shown}><Named name={name} tag={tag} /></b><small>{H[hero].n}</small></p></div>
          <div className={'nk-fit is-' + fit}><p><b className="mb-num">{n}</b>{n === 1 ? 'sign' : 'signs'}</p><i aria-hidden="true"><u style={{ transform: `scaleX(${Math.min(1, n / 20)})` }} /></i><small>{FIT[fit]}</small></div>
          <div className="nk-keys">{copyKey}<button type="button" className="mb-key" disabled={mine.includes(name)} onClick={() => keep([name, ...mine])}>{mine.includes(name) ? 'Kept' : 'Keep'}</button></div>
          <HeroFind label="Show it on another hero" hint="Show it on another hero" on={setHero} />
          {mine.length > 0 && <div className="nk-mine"><h2>Kept names</h2><ul>{mine.map(s => <li key={s}><button type="button" title="Copy" onClick={() => copy(s, 'k' + s)}><b>{s}</b><I n={said === 'k' + s ? 'ok' : 'copy'} /></button><button type="button" aria-label={`Remove ${s}`} title="Remove" onClick={() => keep(mine.filter(x => x !== s))}><I n="x" /></button></li>)}</ul></div>}
        </aside>
      </div>

      <InGame name={useSettled(name)} tag={useSettled(tag)} hero={hero} />

      <section className="mb-sec nk-letters" aria-labelledby="nkL">
        <Head id="nkL" title="Change the letters" sub="One tap changes the whole name, here and on every screen above." />
        <div className="nk-main mb-box">
          <div className="nk-bar"><b><Named name={name} tag={tag} /></b><small className={'is-' + fit}>{n} {n === 1 ? 'sign' : 'signs'}</small>{copyKey}</div>
          <section data-p="Letters"><h3 className="nk-h">Letters</h3><ul className="nk-list">{light.map(Row)}</ul></section>
          <section data-p="Frame"><h3 className="nk-h">Frame</h3><div className="nk-frames" role="group" aria-label="Frame">{FRAMES.map(([a, b], k) => <button key={k} type="button" aria-pressed={k === look.frame} onClick={() => set({ frame: k })}>{k ? <>{a}<i>Aa</i>{b}</> : 'None'}</button>)}</div></section>
          <section className="is-wide" data-p="Letters"><h3 className="nk-h">Heavy letters</h3><p className="nk-sub">Each one counts double, and an old phone may show empty boxes.</p><ul className="nk-list">{heavy.map(Row)}</ul></section>
          <section className="is-wide nk-gap" data-p="Frame"><h3 className="nk-h">Between words</h3><Tabs label="Between words" items={GAPS.map(g => [g[0], g[1]])} value={look.gap} on={gap => set({ gap })} /></section>
          <section className="is-wide" data-p="Signs"><h3 className="nk-h">Signs</h3><p className="nk-sub">A tap puts one in your name, where the cursor is.</p><div className="nk-signs" role="group" aria-label="Signs">{SIGNS.map(c => <button key={c} type="button" onPointerDown={e => { if (e.pointerType === 'mouse') e.preventDefault(); }} onClick={() => sign(c)}>{c}</button>)}</div></section>
          <p className="nk-note">Moonton shows no list of allowed letters. Paste the name in the friend search first. If it looks right there, it is worth a Rename Card.</p>
        </div>
      </section>

      <section className="mb-sec nk-need" aria-labelledby="nkI">
        <Head id="nkI" title="Need a name?" sub="Tap one to try it. All of them leave room for a frame." />
        <Tabs label="Kind of name" className="nk-moods" items={Object.keys(IDEAS).map(k => [k, k])} value={mood} on={setMood} />
        <ul className="nk-ideas">{IDEAS[mood].map(s => <li key={s}><button type="button" aria-pressed={s === text} onClick={() => use(s)}>{s}</button></li>)}</ul>
      </section>

      <section className="mb-sec nk-color" aria-labelledby="nkB">
        <Head id="nkB" title="Color your bio" sub="A color mark in front of a word paints it. Players use it in the bio on their profile. In names it rarely works." />
        <div className="nk-bio mb-box">
          <div className="nk-more">
            <div><label htmlFor="nkBio">Your bio</label><input id="nkBio" className="nk-in" type="text" value={line} maxLength={BIO_MAX} placeholder="Write a line about you" autoComplete="off" onChange={e => setLine(e.target.value)} /></div>
            <div><b>Paint</b><Tabs label="Paint" items={[['all', 'All of it'], ['each', 'Word by word']]} value={each ? 'each' : 'all'} on={v => { setEach(v === 'each'); setPaints(v === 'each' ? [COLOURS[0], COLOURS[4]] : p => p.slice(0, 1)); }} /></div>
            <div><b>{each ? 'Colors, in turn' : 'Color'}</b><div className="nk-paints" role="group" aria-label="Color">{COLOURS.map((c, k) => { const at = paints.indexOf(c); return <button key={c} type="button" style={{ background: c }} aria-label={COLOUR[k]} title={COLOUR[k]} aria-pressed={at >= 0} onClick={() => setPaints(p => (!each ? [c] : at < 0 ? [...p, c] : p.length > 1 ? p.filter(x => x !== c) : p))}>{each && at >= 0 && at + 1}</button>; })}</div></div>
          </div>
          <div className="nk-out">
            <p className="nk-seen">{line.trim() ? line.trim().split(/\s+/).map((w, k) => <span key={k} style={{ color: paints[each ? k % paints.length : 0] }}>{w} </span>) : 'Your bio shows here.'}</p>
            <code>{mark || ' '}</code>
            <div><button type="button" className="mb-key mb-key--red" disabled={!mark || mark.length > BIO_MAX} onClick={() => copy(mark, 'bio')}><I n={said === 'bio' ? 'ok' : 'copy'} />{said === 'bio' ? 'Copied' : 'Copy bio'}</button><small className={mark.length > BIO_MAX ? 'is-no' : ''}><b className="mb-num">{mark.length}</b> of {BIO_MAX} signs{mark.length > BIO_MAX ? ', too long' : ''}</small></div>
          </div>
        </div>
      </section>
    </div>
  );
}
