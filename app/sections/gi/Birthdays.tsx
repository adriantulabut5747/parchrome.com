// /genshin-impact/birthdays: who has a birthday next, the letter they send, the whole year, and your own birthday.
// Data: the feed's characters (birthday [m, d]) + genshin-birthdays.json (scripts/genshin-feed.py birthdays(): `people` by id,
// `letters` by name = their newest birthday mail from the wiki). "Today" is the game day on the picked server.
// Saved on this device: gi-bday "m-d" and Daily domains' gi-farm-mine. In the address: ?c=<slug> ?nation= ?mine=1 ?q=
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { NATIONS, call, charHas, charHref, charSlug, elIcon, feed as getFeed, gameDay, glide, json, pad, track, u, useNow, useServer, type FeedChar } from './core';
import { Head, More, Tile, useSrv } from './parts';
import { GiMain } from './skeleton';
import './birthdays.css';

interface Person { title?: string; constellation?: string; affiliation?: string; line?: string; dish?: [string, string]; namecard?: string }
interface Letter { title: string; date: string; text: string[]; items: [string, number, string][] }
type Char = FeedChar & { birthday: [number, number] };
interface Day { y: number; m: number; d: number }
interface Data { chars: Char[]; people: Record<string, Person>; letters: Record<string, Letter> }

const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY = 86400e3;
const SHOW = 4; // months before "Show the whole year"
const SEAL = 'M50 6c6 4 9 2 14 6s3 9 8 13 9 3 11 9-2 9 0 15 7 7 5 13-8 6-11 11-1 11-7 14-9-1-14 2-7 8-13 8-9-5-14-7-11 0-14-5 0-11-4-15-10-3-12-9 3-8 2-14-6-8-3-13 9-4 11-9 0-11 5-14 10 1 14-3 7-8 13-8z';
const plural = (n: number, w: string) => n + ' ' + w + (n === 1 ? '' : 's');
const dateText = (c: Char) => MONTH[c.birthday[0] - 1].slice(0, 3) + ' ' + c.birthday[1];

// Feb 29 (Bennett): the game sends his mail on Feb 28 in other years (wiki mail dates 2021-2026).
const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const dayIn = (m: number, d: number, y: number) => Math.min(d, daysIn(y, m));
/** The next [m, d]: how many days from `t` (0 = today), and when. */
function until([m, d]: [number, number], t: Day) {
  const t0 = Date.UTC(t.y, t.m - 1, t.d);
  let at = Date.UTC(t.y, m - 1, dayIn(m, d, t.y));
  if (at < t0) at = Date.UTC(t.y + 1, m - 1, dayIn(m, d, t.y + 1));
  return { n: Math.round((at - t0) / DAY), at: new Date(at) };
}
const inText = (n: number) => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`);
const doy = ([m, d]: [number, number]) => (Date.UTC(2000, m - 1, d) - Date.UTC(2000, 0, 1)) / DAY; // counted in a leap year, so Feb 29 has its place

/** Saves a calendar file of these birthdays: all-day events that repeat every year (RFC 5545). */
function saveIcs(list: Char[], people: Data['people'], today: Day, name: string) {
  const e = (s: string) => s.replace(/[\\,;]/g, x => '\\' + x);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Parchrome//Genshin Impact birthdays//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Genshin Impact birthdays',
    ...list.flatMap(c => {
      const [m, d] = c.birthday;
      return ['BEGIN:VEVENT', `UID:gi-birthday-${c.id}@parchrome`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${today.y}${pad(m)}${pad(dayIn(m, d, today.y))}`,
        m === 2 && d === 29 ? 'RRULE:FREQ=YEARLY;BYMONTH=2;BYMONTHDAY=-1' : 'RRULE:FREQ=YEARLY', `SUMMARY:${e(c.name + "'s birthday (Genshin Impact)")}`,
        `DESCRIPTION:${e([people[c.id]?.title, c.region, c.element].filter(Boolean).join(' · ') + '. Check your in-game mail for their letter.')}`,
        `URL:${location.origin}${u('/genshin-impact/birthdays')}?c=${charSlug(c.name)}`, 'TRANSP:TRANSPARENT', 'END:VEVENT'];
    }), 'END:VCALENDAR', ''].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }));
  a.download = name + '.ics';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// What the loading cards stand in for: ten birthdays a month.
const WAIT_DAY: Day = { y: 2026, m: 1, d: 2 };
const WAIT: Data = {
  chars: Array.from({ length: 120 }, (_, i) => ({ id: i, name: 'Name', rarity: 5, icon: '', element: 'Pyro', region: 'Liyue', birthday: [Math.floor(i / 10) + 1, (i % 10) * 2 + 2] }) as unknown as Char),
  people: { 0: { title: 'Their title', constellation: 'Constellation', affiliation: 'Affiliation', dish: ['Special dish', ''], line: 'What they say to you on your birthday. '.repeat(8) } },
  letters: { Name: { title: 'A birthday letter', date: '2026', text: Array(5).fill('A few lines of the letter they send you on their birthday. '.repeat(3)), items: [['A gift', 1, ''], ['Another gift', 1, '']] } },
};
const read = (k: string) => { try { return JSON.parse(localStorage.getItem(k) || 'null') as unknown; } catch { return null; } };

export function Birthdays() {
  const [got, setGot] = useState<Data | null | false>(null);
  const [mine, setMine] = useState<Set<number>>(new Set());
  const [cur, setCur] = useState(''); // the slug picked; '' = whoever is next
  const [f, setF] = useState({ q: '', nation: '', mine: false });
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState(false); // the whole letter, on phones
  const [you, setYou] = useState<[number, number]>([0, 0]);
  const spotRef = useRef<HTMLElement>(null);
  useServer();
  useNow(30000); // the game day can flip while the page is open
  const srv = useSrv();

  useEffect(() => {
    const ask = new URLSearchParams(location.search);
    const ids = new Set(([read('gi-farm-mine')].flat() as unknown[]).filter(Number.isInteger) as number[]);
    const [m, d] = String(read('gi-bday') || '').split('-').map(Number);
    setMine(ids);
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31) setYou([m, d]);
    setCur(ask.get('c') || '');
    setF({ q: ask.get('q') || '', nation: NATIONS.some(n => n.name === ask.get('nation')) ? ask.get('nation')! : '', mine: ask.get('mine') === '1' && ids.size > 0 });
    track(Promise.all([getFeed(), json<Partial<Data>>('/genshin-birthdays.json').catch(() => ({}) as Partial<Data>)])).then(([feed, db]) => {
      const chars = (feed.characters || []).filter((c): c is Char => !!c.birthday?.[0]).sort((a, b) => doy(a.birthday) - doy(b.birthday) || a.name.localeCompare(b.name));
      if (!chars.length) throw new Error('no birthdays');
      setGot({ chars, people: db.people || {}, letters: db.letters || {} });
    }).catch(err => { console.error('Birthdays failed to load:', err); setGot(false); });
  }, []);

  const wait = got === null;
  const D = got || WAIT;
  const g = gameDay();
  const today: Day = wait ? WAIT_DAY : { y: g.getUTCFullYear(), m: g.getUTCMonth() + 1, d: g.getUTCDate() };
  const up = D.chars.map(c => ({ c, ...until(c.birthday, today) })).sort((a, b) => a.n - b.n || a.c.name.localeCompare(b.c.name));
  const spot = (!wait && up.find(x => charSlug(x.c.name) === cur)) || up[0];
  const isDefault = spot === up[0];
  const c = spot.c, p = D.people[c.id] || {}, letter = D.letters[c.name], nat = NATIONS.find(n => n.name === c.region);

  useEffect(() => {
    if (!got) return;
    const url = new URL(location.href);
    ([['c', isDefault ? '' : charSlug(c.name)], ['q', f.q.trim()], ['nation', f.nation], ['mine', f.mine ? '1' : '']] as const).forEach(([k, v]) => (v ? url.searchParams.set(k, v) : url.searchParams.delete(k)));
    history.replaceState(history.state, '', url);
  }, [got, c, isDefault, f]);

  /** Opens a character above; from further down the page it also goes there. */
  const [trip, setTrip] = useState(0);
  const pick = (x: Char, go = false) => {
    setCur(charSlug(x.name));
    setOpen(false);
    if (go) setTrip(trip + 1);
  };
  useEffect(() => { // after the new character is drawn, so the focus has somewhere to land
    if (trip && spotRef.current) glide(spotRef.current, () => spotRef.current?.querySelector('h3')?.focus({ preventScroll: true }));
  }, [trip]);
  const face = (x: Char) => <Tile icon={x.icon} rarity={x.rarity} name="" />;

  // The year, from this month on.
  const q = f.q.trim().toLowerCase();
  const filtering = !!(q || f.nation || f.mine);
  const shown = D.chars.filter(x => (!q || x.name.toLowerCase().includes(q)) && (!f.nation || x.region === f.nation) && (!f.mine || mine.has(x.id)));
  const months = MONTH.map((_, i) => (today.m - 1 + i) % 12).map(i => ({ i, list: shown.filter(x => x.birthday[0] === i + 1) })).filter(m => m.list.length);
  const some = all || filtering ? months : months.slice(0, SHOW);

  // Your birthday.
  const saveYou = (m: number, d: number) => {
    const next: [number, number] = [m, m ? Math.min(d, daysIn(2000, m)) : d];
    setYou(next);
    try { if (next[0] && next[1]) localStorage.setItem('gi-bday', JSON.stringify(next.join('-'))); else localStorage.removeItem('gi-bday'); } catch { /* private mode */ }
  };
  const yours = you[0] && you[1] ? until(you, today).n : null;
  const near = D.chars.map(x => { const n = doy(x.birthday) - doy(you); return { c: x, n: n > 183 ? n - 366 : n < -183 ? n + 366 : n }; });
  const twins = near.filter(x => x.n === 0);
  const closest = twins.length ? twins : [near.filter(x => x.n < 0).sort((a, b) => b.n - a.n)[0], near.filter(x => x.n > 0).sort((a, b) => a.n - b.n)[0]].filter(Boolean);

  const todays = up.filter(x => x.n === 0);
  const next = up.find(x => x.n > 0)!;
  const klee = got === false ? ''
    : todays.length ? `Happy birthday, ${todays.map(x => x.c.name).join(' and ')}! Klee is throwing a party!`
      : `${next.c.name}'s birthday is ${next.n === 1 ? 'tomorrow' : `in ${next.n} days`}! Klee is already making a card.`;
  const gk = { 'data-gk': wait ? '' : undefined, inert: wait };

  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee by">
        <div className="gi-frame">
          <Head title="Character birthdays" art={<div className="pb-art bd-fan" aria-hidden="true">
              {got ? up.slice(0, 5).reverse().map(x => <span key={x.c.id} className={'bd-fan-card' + (x.n === 0 ? ' is-today' : '')}><img src={x.c.strip || x.c.icon} alt="" width="320" height="512" /></span>) : null}
            </div>}>Who has a birthday next, and the letter they send you.</Head>
          <div className="gi-klee" hidden={got === false}>
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p><b>Klee</b><span {...gk}>{klee}</span></p>
          </div>

          {got === false ? <div className="gi-sheet" style={{ marginTop: 36 }}><p className="gi-none">Couldn't load the birthdays. Refresh to try again.</p></div> : <>
            <section className="gi-sec" id="next" aria-labelledby="byNextT" ref={spotRef}>
              <header className="gi-sec-head by-head">
                <div><h2 className="gi-title" id="byNextT">Coming{' '}<em>up.</em></h2></div>
                <div className="gi-tray gi-tray--sm" role="tablist" aria-label="Server">
                  <button {...srv('asia')} role="tab">Asia</button>{' '}<button {...srv('america')} role="tab">America</button>{' '}<button {...srv('europe')} role="tab">Europe</button>
                </div>
              </header>
              <div className="gi-tray by-next" role="group" aria-label="The next eight birthdays" {...gk}>
                {up.slice(0, 8).map(x => (
                  <button key={x.c.id} type="button" className={'gi-tab' + (x === spot ? ' active' : '') + (x.n === 0 ? ' is-today' : '')} aria-pressed={x === spot} onClick={() => pick(x.c)}>
                    {face(x.c)}{call(x.c.name)}<small>{x.n < 2 ? inText(x.n) : dateText(x.c)}</small>
                  </button>))}
              </div>
              <div className="gi-sheet" {...gk}>
                <article className="by-one" key={c.id} aria-label={c.name}>
                  <div className="by-who" style={{ '--card': p.namecard ? `url('${u(p.namecard)}')` : 'none' } as CSSProperties}>
                    <img className="by-art" src={c.strip || c.icon || undefined} alt="" width="320" height="512" decoding="async" />
                    <div>
                      <h3 tabIndex={-1}>{c.name}</h3>
                      {p.title ? <p className="by-title">{p.title}</p> : null}
                      <p className="by-when">{spot.n === 0 ? <em className="gi-flag">Birthday today</em> : null}
                        <span style={{ display: 'block' }}>{MONTH[c.birthday[0] - 1]} {c.birthday[1]}</span>
                        {spot.n ? <small>{inText(spot.n)}, on a {WD[spot.at.getUTCDay()]}</small> : null}
                      </p>
                    </div>
                  </div>
                  <section className={'by-letter' + (!letter ? ' is-none' : open ? ' is-open' : '')} aria-label={`The birthday letter from ${c.name}`}>
                    <span className="by-seal" aria-hidden="true">
                      <svg viewBox="0 0 100 100"><path d={SEAL} fill="#b83a35" /><circle cx="50" cy="50" r="28" fill="#a5302c" stroke="#7f211e" strokeWidth="2.5" /></svg>
                      {c.element ? <img src={elIcon(c.element.toLowerCase())} alt="" /> : null}
                    </span>
                    {letter ? <>
                      <header><h3>{letter.title}</h3><p>Their birthday letter from {letter.date.slice(0, 4)}</p></header>
                      <div className="by-text" id="byText">{letter.text.map((t, i) => <p key={i}>{t}</p>)}<p className="by-sign">{c.name}</p></div>
                      <button type="button" className="by-more" aria-expanded={open} aria-controls="byText" onClick={() => setOpen(!open)}>{open ? 'Show less' : 'Read the whole letter'}</button>
                      {letter.items.length ? <div className="by-gifts"><h4>Gifts inside</h4><ul>{letter.items.map(([name, n, icon]) => <li key={name}><Tile icon={icon} rarity={3} name="" /><span>{name}{n > 1 ? ` ×${n}` : ''}</span></li>)}</ul></div> : null}
                    </> : <header><h3>No letter yet</h3><p>{c.name} is new. {spot.n ? `Their first birthday letter comes on ${MONTH[c.birthday[0] - 1]} ${c.birthday[1]}.` : 'Their first birthday letter comes today: check your mail in the game.'}</p></header>}
                  </section>
                  <div className="by-say">
                    <dl className="by-facts">
                      <div><dt>From</dt><dd>{nat ? <img src={nat.el ? elIcon(nat.el) : u(nat.icon!)} alt="" /> : null}{c.region || 'No nation'}</dd></div>
                      {p.affiliation ? <div><dt>Affiliation</dt><dd>{p.affiliation}</dd></div> : null}
                      {p.constellation ? <div><dt>Constellation</dt><dd>{p.constellation}</dd></div> : null}
                      {p.dish ? <div><dt>Special dish</dt><dd><img src={p.dish[1] || undefined} alt="" />{p.dish[0].replace(/^"|"$/g, '')}</dd></div> : null}
                    </dl>
                    {p.line ? <div><h4>What they say on your birthday</h4><blockquote>{p.line}</blockquote></div> : null}
                    <div className="by-keys">
                      {charHas(c.name) ? <a className="gi-key gi-key--red" href={charHref(c.name)}>See the build</a> : null}
                      <button type="button" className="gi-key" onClick={() => saveIcs([c], D.people, today, 'genshin-birthday-' + charSlug(c.name))}>Add to my calendar</button>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <section className="gi-sec" id="year" aria-labelledby="byYearT">
              <header className="gi-sec-head"><div><h2 className="gi-title" id="byYearT">The whole{' '}<em>year.</em></h2><p className="mch-sec-sub">Tap a face to read their letter.</p></div></header>
              <div className="gi-finder" style={{ marginTop: 0 }}>
                <label className="lb-search gi-find">
                  <span className="gi-vh">Find a character</span>
                  <input className="lb-search-input" type="search" placeholder="Find a character" autoComplete="off" spellCheck={false} value={f.q} onChange={e => setF({ ...f, q: e.target.value })} />
                  <span className="lb-search-btn" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" /><line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                  </span>
                </label>
                <select className={'gi-sel' + (f.nation ? ' is-on' : '')} aria-label="Nation" value={f.nation} onChange={e => setF({ ...f, nation: e.target.value })}>
                  <option value="">Any nation</option>
                  {NATIONS.map(n => <option key={n.key} value={n.name}>{n.name}</option>)}
                </select>
                {mine.size ? <select className={'gi-sel' + (f.mine ? ' is-on' : '')} aria-label="Whose" value={f.mine ? '1' : ''} onChange={e => setF({ ...f, mine: !!e.target.value })}><option value="">Everyone</option><option value="1">My characters</option></select> : null}
                <p className="gi-count" aria-live="polite">{filtering ? <><span>{plural(shown.length, 'birthday')}</span><button type="button" className="gi-clear" onClick={() => setF({ q: '', nation: '', mine: false })}>Clear</button></> : null}</p>
              </div>
              <div className="gi-sheet" {...gk}>
                {some.length ? some.map(({ i, list }) => (
                  <section key={i} className="by-month" aria-label={MONTH[i]}>
                    <h3>{MONTH[i]}<small>{plural(list.length, 'birthday')}</small></h3>
                    <ul>{list.map(x => {
                      const now0 = i + 1 === today.m && dayIn(...x.birthday, today.y) === today.d;
                      return <li key={x.id}><button type="button" className={(now0 ? 'is-today' : '') + (mine.has(x.id) ? ' is-mine' : '')} aria-pressed={x === c} onClick={() => pick(x, true)}>{face(x)}<b>{now0 ? 'Today' : x.birthday[1]}</b>{call(x.name)}</button></li>;
                    })}</ul>
                  </section>)) : <p className="gi-none">No birthday matches. Try another name or nation.</p>}
              </div>
              {some.length < months.length ? <button type="button" className="gi-showall" onClick={() => setAll(true)}>Show the whole year</button> : null}
            </section>

            <section className="gi-sec" id="you" aria-labelledby="byYouT">
              <header className="gi-sec-head"><div><h2 className="gi-title" id="byYouT">Your{' '}<em>birthday.</em></h2></div></header>
              <div className="by-two">
                <div className="gi-sheet">
                  <h3>Who shares your birthday?</h3>
                  <p>Pick your day. It's saved on this device only.</p>
                  <div className="by-pick">
                    <label><span className="gi-vh">Month</span><select className="gi-sel" id="byM" value={you[0]} onChange={e => saveYou(+e.target.value, you[1])}><option value={0}>Month</option>{MONTH.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select></label>
                    <label><span className="gi-vh">Day</span><select className="gi-sel" id="byD" value={you[1]} onChange={e => saveYou(you[0], +e.target.value)}><option value={0}>Day</option>{Array.from({ length: you[0] ? daysIn(2000, you[0]) : 31 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select></label>
                  </div>
                  {yours !== null && got ? (
                    <div className="by-out" aria-live="polite">
                      <p>{yours === 0 ? 'Happy birthday! Check your mail in game. ' : yours === 1 ? 'Yours is tomorrow. ' : `Yours is in ${yours} days. `}{twins.length ? 'You share it with:' : 'Nobody shares it. The closest are:'}</p>
                      <ul>{closest.map(x => <li key={x.c.id}><button type="button" onClick={() => pick(x.c, true)}>{face(x.c)}<span>{x.c.name}<small>{dateText(x.c)}{x.n ? `, ${plural(Math.abs(x.n), 'day')} ${x.n < 0 ? 'before' : 'after'} yours` : ''}</small></span></button></li>)}</ul>
                    </div>) : null}
                </div>
                <div className="gi-sheet">
                  <h3>Put them in your calendar</h3>
                  <p>One file with every birthday, repeating each year. It opens in Apple Calendar and Outlook. In Google Calendar, use Settings, then Import.</p>
                  <div className="by-keys">
                    <button type="button" className="gi-key gi-key--red" onClick={() => saveIcs(D.chars, D.people, today, 'genshin-birthdays')}>Save every birthday</button>
                    {mine.size ? <button type="button" className="gi-key" onClick={() => saveIcs(D.chars.filter(x => mine.has(x.id)), D.people, today, 'genshin-birthdays-mine')}>Only my characters</button> : null}
                  </div>
                </div>
              </div>
            </section>
          </>}

          <More here="/genshin-impact/birthdays">
            <a className="gi-box gi-card" href="/genshin-impact/characters">
              <div>
                <b>All characters</b>
                <p>Every playable character, by nation or newest first.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/farm">
              <div>
                <b>Daily domains</b>
                <p>Pick your characters there and this page marks their birthdays too.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Birthdays, profiles, namecards and voice lines: Project Amber (gi.yatta.moe). Birthday letters: the Genshin Impact Wiki (Fandom, CC BY-SA). Checked every three hours.</p>
        </div>
      </GiMain>
    </div>
  );
}
