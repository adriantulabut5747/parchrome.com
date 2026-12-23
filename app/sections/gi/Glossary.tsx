// /genshin-impact/glossary: the words players use, by topic (the six most asked first), with one search over all of them,
// and a line of player talk to read word by word. Everything is genshin-glossary.json. In the address: ?q= ?s=<topic>, a
// word's own link is #t-<id>.
import { useEffect, useMemo, useState } from 'react';
import { fresh, glide } from './core';
import { Head, More } from './parts';
import { GiMain } from './skeleton';
import './glossary.css';

interface Term { id: string; term: string; also?: string[]; def: string; ex?: string; see?: string[]; link?: string; hot?: boolean }
interface Sec { id: string; label: string; icon: string; terms: Term[] }
interface Data { version: string; sections: Sec[]; decode: { label: string; line: [string, string][] }[] }
type Word = Term & { sec: Sec };

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^\w/+.:-]+/g, ' ').trim();
const NAMES: Record<string, string> = { reactions: 'Reactions chart', reruns: 'Rerun tracker', codes: 'Redeem codes', 'all-events': 'All events', abyss: 'Spiral Abyss', farm: 'Daily domains', artifacts: 'Artifacts', banners: 'Banners', nations: 'Nations', 'wish-simulator': 'Wish simulator' };
const pageOf = (link: string) => NAMES[link.split(/[?#]/)[0].split('/').pop() || ''] || 'Read more';
// Parts of a page that have moved since the word list was written.
const MOVED: Record<string, string> = { '/genshin-impact/all-events#abyss': '/genshin-impact/abyss', '/genshin-impact/all-events#stygian': '/genshin-impact/all-events' };

const WAIT_SEC: Sec = { id: 'asked', label: 'Most asked', icon: '', terms: Array.from({ length: 6 }, (_, i) => ({ id: 'w' + i, term: 'A word', def: 'What it means, in a line or two of plain words anyone can follow right away.', ex: 'How a player would use it.' })) };
const WAIT: Data = { version: '', sections: Array.from({ length: 8 }, (_, i) => ({ ...WAIT_SEC, id: 's' + i, label: 'A topic' })), decode: Array.from({ length: 4 }, () => ({ label: 'On a banner', line: [['A line a player would type, with a few words to tap.', '']] })) };

export function Glossary() {
  const [got, setGot] = useState<Data | null | false>(null);
  const [q, setQ] = useState('');
  const [topic, setTopic] = useState('asked');
  const [to, setTo] = useState(''); // the word a link asked for
  const [line, setLine] = useState(0);
  const [tapped, setTapped] = useState('');
  useEffect(() => {
    fresh<Data>('/genshin-glossary.json').then(d => {
      const p = new URLSearchParams(location.search), s = p.get('s') || '';
      setQ(p.get('q') || '');
      if (s === 'all' || d.sections.some(x => x.id === s)) setTopic(s);
      setGot(d);
      if (location.hash.startsWith('#t-')) setTo(location.hash.slice(3));
    }).catch(err => { console.error('Glossary failed to load:', err); setGot(false); });
  }, []);
  const wait = got === null, D = got || WAIT;
  const { all, byId } = useMemo(() => {
    const all: Word[] = D.sections.flatMap(sec => sec.terms.map(t => ({ ...t, sec })));
    return { all, byId: Object.fromEntries(all.map(t => [t.id, t])) as Record<string, Word> };
  }, [D]);

  const words = norm(q).split(' ').filter(Boolean);
  const topics: { id: string; label: string; icon: string; list: Word[] }[] = [
    { id: 'asked', label: 'Most asked', icon: '/images/genshin/nav/discover.webp', list: wait ? all.slice(0, 6) : all.filter(t => t.hot) },
    ...D.sections.map(s => ({ ...s, list: all.filter(t => t.sec === s) })),
    { id: 'all', label: 'Every word', icon: '/images/genshin/nav/glossary.webp', list: all },
  ];
  const now = topics.find(t => t.id === topic)!;
  // A search looks through every topic; words that match by name come before ones that only mention it.
  const rank = (t: Word) => (norm(t.term).startsWith(words.join(' ')) ? 0 : words.every(w => norm([t.term, ...(t.also || [])].join(' ')).includes(w)) ? 1 : 2);
  const groups = words.length
    ? [{ id: 'q', label: '', list: all.filter(t => words.every(w => norm([t.term, ...(t.also || []), t.def].join(' ')).includes(w))).sort((a, b) => rank(a) - rank(b)) }]
    : topic === 'all' ? topics.slice(1, -1) : [now];
  const found = groups.reduce((n, g) => n + g.list.length, 0);
  const pick = (id: string) => { setQ(''); setTopic(id); };

  useEffect(() => {
    if (!got) return;
    const p = new URLSearchParams();
    if (q.trim()) p.set('q', q.trim());
    else if (topic !== 'asked') p.set('s', topic);
    history.replaceState(history.state, '', location.pathname + (p.size ? '?' + p : '') + location.hash);
  }, [got, q, topic]);
  // Go to one word: open its topic, glide there, light it up for a moment.
  useEffect(() => {
    if (!got || !byId[to]) return;
    const el = document.getElementById('t-' + to);
    if (!el) return pick(byId[to].sec.id);
    history.replaceState(history.state, '', location.pathname + location.search + '#t-' + to);
    el.classList.remove('is-flash');
    glide(el, () => el.classList.add('is-flash'));
    setTo('');
  }, [got, to, topic, q]); // eslint-disable-line react-hooks/exhaustive-deps

  const say = D.decode[line];
  const word = byId[tapped] || byId[say.line.find(([, id]) => id)?.[1] || ''];
  const gk = { 'data-gk': wait ? '' : undefined, inert: wait };
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee gy">
        <div className="gi-frame">
          <Head title="Glossary" art="/images/genshin/nation/mondstadt.webp">The words Genshin players use, in plain English.</Head>
          <div className="gi-klee" hidden={got === false}>
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p><b>Klee</b><span {...gk}>{`Klee learned all ${wait ? 110 : all.length} words! Which one is confusing you?`}</span></p>
          </div>

          {got === false ? <div className="gi-sheet" style={{ marginTop: 36 }}><p className="gi-none">Couldn't load the words. Refresh to try again.</p></div> : <>
            <section className="gy-dict" aria-label="The words">
              <div className="gi-finder">
                <label className="lb-search gi-find">
                  <span className="gi-vh">Find a word</span>
                  <input className="lb-search-input" type="search" placeholder="Find a word, like CV" autoComplete="off" spellCheck={false} value={q} onChange={e => setQ(e.target.value)} />
                  <span className="lb-search-btn" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" /><line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                  </span>
                </label>
                <select className="gi-sel gy-sel" aria-label="Topic" value={words.length ? '' : topic} onChange={e => pick(e.target.value)} {...gk}>
                  {words.length ? <option value="" disabled>Search results</option> : null}
                  {topics.map(t => <option key={t.id} value={t.id}>{t.label} ({t.list.length})</option>)}
                </select>
                <p className="gi-count" aria-live="polite">{words.length ? <><span>{found} {found === 1 ? 'word' : 'words'}</span><button type="button" className="gi-clear" onClick={() => setQ('')}>Clear</button></> : null}</p>
              </div>
              <div className="gi-sheet" {...gk}>
                <div className="gy-book">
                  <div className="gy-topics" role="group" aria-label="Topic">
                    {topics.map(t => <button key={t.id} type="button" aria-pressed={!words.length && t.id === topic} onClick={() => pick(t.id)}><img src={t.icon || undefined} alt="" />{t.label}<small>{t.list.length}</small></button>)}
                  </div>
                  <div className="gy-words">
                    {groups.map(g => (
                      <section key={g.id} aria-label={g.label || 'Search results'}>
                        {groups.length > 1 ? <h3>{g.label}</h3> : null}
                        <dl style={{ margin: 0 }}>{g.list.map(t => (
                          <div key={t.id} className="gy-word" id={'t-' + t.id}>
                            <dt>{t.term}{t.also?.length ? <small>{t.also.slice(0, 4).join(', ')}</small> : null}</dt>
                            <dd>{t.def}{t.ex ? <q>{t.ex}</q> : null}
                              {t.see?.length || t.link ? <div className="gy-more">
                                {t.see?.length ? <span>See also {t.see.map((id, i) => <span key={id}>{i ? ', ' : ''}<button type="button" onClick={() => setTo(id)}>{byId[id].term}</button></span>)}</span> : null}
                                {t.link ? <a href={MOVED[t.link] || t.link}>{pageOf(MOVED[t.link] || t.link)}</a> : null}
                              </div> : null}
                            </dd>
                          </div>))}</dl>
                      </section>))}
                    {found ? null : <p className="gi-none">No word matches. Try another spelling.</p>}
                  </div>
                </div>
              </div>
            </section>

            <section className="gi-sec" id="decoder" aria-labelledby="gyTalkT">
              <header className="gi-sec-head"><div><h2 className="gi-title" id="gyTalkT">Read it like a{' '}<em>player.</em></h2><p className="mch-sec-sub">Tap an underlined word to see what it means.</p></div></header>
              <div className="gi-tray gi-tray--sm gy-lines" role="group" aria-label="Example" {...gk}>
                {D.decode.map((d, i) => <button key={i} type="button" className={'gi-tab' + (i === line ? ' active' : '')} aria-pressed={i === line} onClick={() => { setLine(i); setTapped(''); }}>{d.label}</button>)}
              </div>
              <div className="gi-sheet" {...gk}>
                <div className="gy-talk">
                  <p className="gy-line">{say.line.map(([x, id], i) => (id ? <button key={i} type="button" aria-pressed={id === word?.id} onClick={() => setTapped(id)}>{x}</button> : x))}</p>
                  <div className="gy-means" aria-live="polite">
                    <h3>{word?.term || 'A word'}</h3><p>{word?.def || WAIT_SEC.terms[0].def}</p>
                    {word?.ex || word?.see || word?.link ? <button type="button" className="gi-key" onClick={() => setTo(word.id)}>See the full entry</button> : null}
                  </div>
                </div>
              </div>
            </section>
          </>}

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
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Terms picked from the Genshin Impact Wiki's community Glossary (Fandom, CC BY-SA) and checked against its Wish, Team Bonus and Damage pages.</p>
        </div>
      </GiMain>
    </div>
  );
}
