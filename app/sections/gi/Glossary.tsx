// /genshin-impact/glossary (ported from genshin-glossary.js). Everything from genshin-glossary.json: the Most asked
// cards (hot: true), the decoder (lines of jargon you tap to read), and every term by topic with a search. The search
// and topic live in the address (?q= / ?s=), a term's link is #t-<id>.
import { useEffect, useMemo, useRef, useState } from 'react';
import { fresh, glide } from './core';
import { More } from './parts';
import { GiMain } from './skeleton';

interface Term { id: string; term: string; also?: string[]; def: string; ex?: string; see?: string[]; link?: string; hot?: boolean }
interface Sec { id: string; label: string; icon: string; terms: Term[] }
interface Data { version: string; sections: Sec[]; decode: { label: string; line: [string, string][] }[] }
type T = Term & { sec: Sec; hay: string };
const ARROW = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const norm = (s: string) => String(s).toLowerCase().normalize('NFKD').replace(/[^\w/+.:-]+/g, ' ').trim();
// "See also" page links: the page's name from its address.
function pageName(link: string) {
  const p = link.split(/[?#]/)[0].replace(/\/$/, '').split('/').pop() || '';
  const NAMES: Record<string, string> = { '': 'Lobby', 'genshin-impact': 'Lobby', reactions: 'Reactions chart', reruns: 'Rerun tracker', codes: 'Redeem codes', endgame: 'Endgame', farm: 'Daily domains', artifacts: 'Artifacts', banners: 'Banners', nations: 'Nations', 'wish-simulator': 'Wish simulator' };
  return NAMES[p] || p;
}

/** One dictionary row: the word (+ other spellings) left, meaning / example / see also right. Most asked has no id. */
function Row({ t, byId, withId }: { t: T; byId: Record<string, T>; withId?: boolean }) {
  return (
    <article className="gl-row" id={withId ? 't-' + t.id : undefined}>
      <div className="gl-row-w"><h4>{t.term}</h4>{(t.also || []).length ? <p className="gl-also">{t.also!.join(', ')}</p> : null}</div>
      <div className="gl-row-d">
        <p className="gl-def">{t.def}</p>
        {t.ex ? <q>{t.ex}</q> : null}
        {(t.see || []).length || t.link ? (
          <p className="gl-more">
            {(t.see || []).length ? <span>See also {t.see!.flatMap((id, i) => [...(i ? [', '] : []), <a key={id} className="gl-see" href={'#t-' + id} data-term={id}>{byId[id].term}</a>])}</span> : null}
            {t.link ? <a className="gl-link" href={t.link}>{pageName(t.link)}{ARROW}</a> : null}
          </p>
        ) : null}
      </div>
    </article>
  );
}

export function Glossary() {
  const [D, setD] = useState<Data | 'failed' | null>(null);
  const [dec, setDec] = useState(0);
  const [w, setW] = useState('');
  const [q, setQ] = useState('');
  const [topic, setTopic] = useState('');
  const goTo = useRef('');
  useEffect(() => {
    fresh<Data>('/genshin-glossary.json').then(d => {
      const p = new URLSearchParams(location.search);
      setQ(p.get('q') || '');
      setTopic(d.sections.some(x => x.id === p.get('s')) ? p.get('s')! : '');
      setD(d);
      const start = location.hash.match(/^#t-([\w-]+)$/);
      if (start) requestAnimationFrame(() => go(start[1]));
    }, err => {
      console.error('genshin-glossary.json failed to load:', err);
      setD('failed');
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const data = D && D !== 'failed' ? D : null;
  const { all, byId } = useMemo(() => {
    const all: T[] = data ? data.sections.flatMap(sec => sec.terms.map(t => ({ ...t, sec, hay: norm([t.term, ...(t.also || []), t.def].join(' ')) }))) : [];
    return { all, byId: Object.fromEntries(all.map(t => [t.id, t])) as Record<string, T> };
  }, [data]);
  const line = data?.decode[dec];
  const word = w || line?.line.find(([, id]) => id)?.[1] || '';
  const words = norm(q).split(' ').filter(Boolean);
  const hit = (t: T) => words.every(x => t.hay.includes(x));
  let n = 0;
  const groups = data ? data.sections.filter(x => !topic || x.id === topic).map(sec => {
    const list = sec.terms.map(t => byId[t.id]).filter(hit);
    n += list.length;
    return { sec, list };
  }) : [];
  // the address keeps the search and topic
  useEffect(() => {
    if (!data) return;
    const p = new URLSearchParams();
    if (q) p.set('q', q);
    if (topic) p.set('s', topic);
    history.replaceState(history.state, '', location.pathname + (p.toString() ? '?' + p : '') + location.hash);
  }, [data, q, topic]);
  // Any link to a term (cards, decoder, "see also"): clear filters that would hide it, glide there, flash it.
  const state = useRef({ byId, topic, q });
  state.current = { byId, topic, q };
  function go(id: string) {
    const { byId: b, topic: tp, q: qq } = state.current;
    if (!b[id] && !goTo.current) { goTo.current = id; return; }
    if (!b[id]) return;
    if ((tp && b[id].sec.id !== tp) || (qq && !document.getElementById('t-' + id))) {
      setQ('');
      setTopic('');
    }
    goTo.current = id;
    setTick(x => x + 1);
  }
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = goTo.current;
    if (!id || !byId[id]) return;
    goTo.current = '';
    const el = document.getElementById('t-' + id);
    if (!el) return;
    history.replaceState(history.state, '', location.pathname + location.search + '#t-' + id);
    glide(el, () => {
      el.classList.remove('is-flash');
      void el.offsetWidth;
      el.classList.add('is-flash');
    });
  }, [tick, byId]);
  return (
    <div className="coc-content" onClick={e => {
      const a = (e.target as Element).closest<HTMLElement>('[data-term]');
      if (!a) return;
      e.preventDefault();
      go(a.dataset.term!);
    }}>
      <GiMain className="gi gi--klee gl">
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb on Mondstadt's stained glass (the nav icon is The Little Witch's
               Dictionary, a Mondstadt Library book). Facts from genshin-glossary.json. */}
          <header className="gi-tb">
            <img className="gi-tb-art" src="/images/genshin/nation/mondstadt.webp" alt="" fetchPriority="high" />
            {' '}
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/glossary.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Glossary
                </h1>
                <p className="gi-tb-desc">C6R5, CV, soft pity, wheelchair, Moonsign: the words Genshin players throw around, in plain English, with an example of each.</p>
                <ul className="gi-tb-facts" id="glFacts">
                  {data ? <><li><b>{all.length}</b>terms</li><li><b>{data.sections.length}</b>topics</li><li>Checked for <b>{data.version}</b></li></>
                    : D === null ? <><li data-gk="" inert><b>120</b>terms</li><li data-gk="" inert><b>9</b>topics</li><li data-gk="" inert>Checked for <b>Version 7.2</b></li></> : null}
                </ul>
              </div>
            </div>
          </header>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span id="glKlee">
                {data ? `Klee learned all ${all.length} words! Search for one, or jump to a topic.` : D === 'failed' ? "Klee couldn't find the words. Try again in a bit!" : 'Klee is learning new words…'}
              </span>
            </p>
          </div>
          {/* MOST ASKED: the terms newcomers ask about most (hot: true in the JSON). */}
          <section className="gi-sec gl-first" id="asked" aria-labelledby="glHotT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="glHotT">
                  Most{' '}
                  <em>asked.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>These six words confuse the most players. Start here!</span>
              </p>
            </div>
            <div className="gi-box gl-dict" id="glHot">
              {all.filter(t => t.hot).map(t => <Row key={t.id} t={t} byId={byId} />)}
            </div>
          </section>
          {/* DECODER: a real-sounding line of jargon; every underlined word is a term you can tap. */}
          <section className="gi-sec" id="decoder" aria-labelledby="glDecT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="glDecT">
                  Read it like a{' '}
                  <em>player.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Tap each underlined word in the line and Klee explains it!</span>
              </p>
            </div>
            <div className="gi-tray gi-tray--sm gl-dec-tabs" id="glDecTabs" role="tablist" aria-label="Example line">
              {data?.decode.map((d, i) => <button key={i} type="button" className={'gi-tab' + (i === dec ? ' active' : '')} role="tab" data-i={i} aria-selected={i === dec} onClick={() => { setDec(i); setW(''); }}>{d.label}</button>)}
            </div>
            <div className="gl-dec">
              <div className="gi-box gl-chat">
                <span className="gl-chat-who" aria-hidden="true">
                  <img src="/images/genshin/nav/player.webp" alt="" />
                </span>
                {' '}
                <div className="gl-chat-body">
                  <span className="gi-label">
                    Traveler{' '}
                    <small id="glDecCount">{line ? line.line.filter(([, id]) => id).length + ' terms in this line' : null}</small>
                  </span>
                  {' '}
                  <p className="gl-chat-line" id="glDecLine" aria-live="polite">
                    {line?.line.map(([x, id], i) => (id ? <button key={i} type="button" className={'gl-w' + (id === word ? ' is-on' : '')} data-w={id} onClick={() => setW(id)}>{x}</button> : x))}
                  </p>
                </div>
              </div>
              <div className="gi-box gl-dec-out" id="glDecOut" aria-live="polite">
                {word && byId[word] ? <><span className="gi-label">{byId[word].sec.label}</span><b>{byId[word].term}</b><p>{byId[word].def}</p>
                  <a className="gi-key gl-dec-go" href={'#t-' + word} data-term={word}>Full entry{ARROW}</a></> : null}
              </div>
            </div>
          </section>
          {/* EVERY TERM: topic tray + the shared sunken search (11layout.css SUNKEN SEARCH BAR). */}
          <section className="gi-sec" id="terms" aria-labelledby="glAllT">
            <header className="gi-sec-head gl-all-head">
              <div>
                <h2 className="gi-title" id="glAllT">
                  Every{' '}
                  <em>term.</em>
                </h2>
                <p className="mch-sec-sub" id="glCount">
                  {data ? (q || topic ? `${n} of ${all.length} terms` : `All ${all.length} terms`) : 'Every term, by topic.'}
                </p>
              </div>
              {' '}
              <label className="lb-search gl-find" htmlFor="glQ">
                <span className="gi-vh">Search the glossary</span>
                {' '}
                <input id="glQ" className="lb-search-input" type="search" placeholder="Search a term, like CV" autoComplete="off" spellCheck="false" value={q} onChange={e => setQ(e.target.value)} />
                {' '}
                <span className="lb-search-btn" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                    <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
              </label>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Search for any word, or pick a topic. Klee checks other spellings too!</span>
              </p>
            </div>
            <div className="gi-tray gi-tray--sm gl-topics" id="glTopics" role="tablist" aria-label="Topic">
              {data ? [{ id: '', label: 'All', icon: '' }, ...data.sections].map(x => (
                <button key={x.id} type="button" className={'gi-tab' + (x.id === topic ? ' active' : '')} data-s={x.id} role="tab" aria-selected={x.id === topic} onClick={() => setTopic(x.id)}>
                  {x.icon ? <img src={x.icon} alt="" /> : null}{x.label}
                </button>
              )) : null}
            </div>
            <div id="glList">
              {D === 'failed' ? <p className="gi-box gi-empty">Couldn’t load the glossary right now. Try again in a bit.</p>
                : groups.map(({ sec, list }) => list.length ? (
                  <section key={sec.id} className="gl-sec" aria-label={sec.label}><h3 className="gl-sec-h"><img src={sec.icon} alt="" />{sec.label}<small>{list.length}</small></h3>
                    <div className="gi-box gl-dict">{list.map(t => <Row key={t.id} t={t} byId={byId} withId />)}</div></section>
                ) : null)}
            </div>
            <div className="gi-box gl-empty" id="glEmpty" hidden={!data || n > 0}>
              <p>
                No term matches “
                <b id="glEmptyQ">{data ? q : null}</b>
                ”.
              </p>
              {' '}
              <button type="button" className="gi-key" id="glClear" onClick={() => { setQ(''); setTopic(''); }}>Show every term</button>
            </div>
          </section>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers follow the page's notes and "how it works" box. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="glQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="glQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee learned all of these from listening to grown-ups! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/glossary.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why can’t I find a word?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>These are community words, so spellings vary. The search also checks other spellings and the definitions. Still missing? Tell Klee in the box.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/pity.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Is soft pity official?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>No. Soft pity is the community’s finding from millions of logged wishes. HoYoverse only publishes the base rates and the 90 / 80 hard pity.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/discover.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Where do the words come from?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>They’re picked from the Genshin Impact Wiki’s community Glossary and checked against its Wish, Team Bonus and Damage pages.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/reactions.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Are the new Lunar and Stellar words here?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Yes: Moonsign, Moon Wheel and Stellar Glimmer are in it. To see how those reactions work, open the Reactions chart.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/glossary">
            <a className="gi-box gi-card" href="/genshin-impact/reactions">
              <div>
                <b>Reactions chart</b>
                <p>Every reaction, Lunar and Stellar ones explained.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/banners">
              <div>
                <b>Banners</b>
                <p>What's on the wishes right now, and when they end.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">Community words, so spellings vary: the search also checks other spellings and the definitions. Soft pity is the community's finding from millions of logged wishes; HoYoverse only publishes the base rates and the 90 / 80 hard pity.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Terms picked from the Genshin Impact Wiki's community Glossary (Fandom, CC BY-SA) and checked against its Wish, Team Bonus and Damage pages.</p>
        </div>
      </GiMain>
    </div>
  );
}
