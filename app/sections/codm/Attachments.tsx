// /call-of-duty-mobile/attachments, "The Gunsmith" (Dec 23 2026): pick a gun, see its parts in the same places as the
// game's own Gunsmith screen (Muzzle, Barrel, Optic, Stock on top, Laser to Rear Grip below, Perk on the left).
// A wide column shows the picked gun beside the list; a phone opens it under its own row. The guns are ./builds.ts.
// The address holds the view: ?type=smg, ?mode=battleroyale, ?gun=ak117. ?q=... comes from the lobby and shared links:
// it opens that gun, or types the words in when more than one matches. The menu's rows switch the view in place
// (window.pcView, AppShell's view links).
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { PageBanner } from '~/shell/PageBanner';
import { findGuns, flat, SLOTS, TYPES, type Gun, type Mode } from './builds';
import { Lightbox } from './Catalog';
import { Ic, pic, Tabs } from './Lobby';
import { copyText, saveQuery, slug, u } from './util';
import './lobby.css';
import './attachments.css';

const MODES: [Mode, string, string][] = [['multiplayer', 'Multiplayer', 'MP'], ['battleroyale', 'Battle Royale', 'BR']];
const FIRST = 'AK117';
const typeOf = (g: Gun) => TYPES.find(t => t[0] === g.type)!;

const Icon = ({ d }: { d: string }) => <svg className="at-i" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
const GLASS = 'M17.5 11a6.500 6.500 0 1 1-13 0 6.500 6.500 0 0 1 13 0ZM16 16l4.500 4.500';
const DOWN = 'm6 9 6 6 6-6';

const src = (g: Gun, width: number) => (g.art ? pic(g.art) : `https://static.wikia.nocookie.net/callofduty/images/${g.img}/revision/latest/scale-to-width-down/${width}`);
/** Our own cut-out, or the wiki's Gunsmith picture (as on Gun Stats). One that doesn't load leaves the type's icon. */
function GunPic({ gun, big }: { gun: Gun; big?: boolean }) {
  const [broken, setBroken] = useState(false), [late, setLate] = useState(big && !gun.art); // a big one fades in once it's here
  if (broken) return <Ic n={typeOf(gun)[4]} />;
  return <img className={(gun.art ? 'is-art' : 'is-wiki') + (late ? ' is-late' : '')} src={src(gun, big ? 640 : 320)} srcSet={big && !gun.art ? `${src(gun, 640)} 640w, ${src(gun, 960)} 960w` : undefined} sizes="(max-width: 970px) 90vw, 590px"
    alt="" loading={big ? undefined : 'lazy'} decoding="async" onLoad={() => setLate(false)} onError={() => setBroken(true)} />;
}

/** One build: the gun, its nine slots, the code and who made it. */
function Stage({ gun, mode, onShot }: { gun: Gun; mode: Mode; onShot: (src: string) => void }) {
  const b = gun[mode]!;
  const [said, setSaid] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = () => copyText(b.code!, () => { setSaid(true); clearTimeout(timer.current); timer.current = setTimeout(() => setSaid(false), 1600); });
  return (
    <div className="at-stage">
      <header>
        <h2>{gun.name}</h2>
        <p>{b.note ?? typeOf(gun)[3]}</p>
      </header>
      {b.code
        ? <div className="at-code"><code>{b.code}</code><button type="button" className="cw-key cw-key--red" onClick={copy}><span aria-live="polite">{said ? 'Copied' : 'Copy'}</span></button></div>
        : <p className="at-code at-code--none">No code for this one, set the slots by hand</p>}
      <div className="at-rig">
        <span className="at-pic" key={gun.name}>{!gun.art && <span className="at-haze" style={{ backgroundImage: `url(${src(gun, 320)})` }} />}<GunPic gun={gun} big /></span>
        <ul>
          {SLOTS.map(s => (
            <li key={s} data-slot={slug(s)} className={b.parts[s] ? undefined : 'is-empty'}>
              <small>{s}</small>{b.parts[s] ? <b>{b.parts[s].replace('/', '/\u200b')}</b> : <i>Empty</i>}
            </li>
          ))}
        </ul>
      </div>
      <footer>
        <p>{b.shot ? 'Our own build, read off our Gunsmith' : <>Build by <b>{b.by}</b>, {b.when}</>}</p>
        {b.shot ? <button type="button" onClick={() => onShot(u(b.shot!))}>Screenshot</button>
          : <a href={b.url} target="_blank" rel="noopener">{b.url!.includes('youtube') ? 'Video' : 'Source'}</a>}
        {gun.type !== 'pistol' && <a href={u(`/call-of-duty-mobile/gun-stats?vs=${slug(gun.name)}`)}>Gun stats</a>}
      </footer>
    </div>
  );
}

function Row({ gun, mode, picked, open, onPick, onShot }: { gun: Gun; mode: Mode; picked: boolean; open: boolean; onPick: (g: Gun) => void; onShot: (src: string) => void }) {
  // once opened its panel stays drawn, so it can close smoothly
  const drawn = useRef(false);
  if (open) drawn.current = true;
  const b = gun[mode]!;
  return (
    <li id={'gun-' + slug(gun.name)} className={(picked ? 'is-picked' : '') + (open ? ' is-open' : '')}>
      <button type="button" className="at-pick" aria-expanded={open} aria-current={picked || undefined} onClick={() => onPick(gun)}>
        <span className="at-tile"><GunPic gun={gun} /></span>
        <span className="at-nm"><b>{gun.name}</b><small>{b.when ?? 'Our own build'}</small></span>
        <Icon d={DOWN} />
      </button>
      {drawn.current && <div className="at-more"><div><Stage gun={gun} mode={mode} onShot={onShot} /></div></div>}
    </li>
  );
}

export function Attachments() {
  const [mode, setMode] = useState<Mode>('multiplayer');
  const [type, setType] = useState('');
  const [query, setQuery] = useState('');
  const [gun, setGun] = useState(FIRST);
  const [open, setOpen] = useState([FIRST]); // the rows open on a phone
  const [shot, setShot] = useState<string | null>(null);
  const aside = useRef<HTMLElement>(null);
  const closeShot = useCallback(() => setShot(null), []);

  useEffect(() => {
    const view = () => {
      const q = new URLSearchParams(location.search), at = q.get('type');
      setMode(q.get('mode') === 'battleroyale' ? 'battleroyale' : 'multiplayer');
      setType(TYPES.some(t => t[0] === at) ? at! : '');
      return q;
    };
    const q = view(), words = (q.get('q') || '').slice(0, 40), m: Mode = q.get('mode') === 'battleroyale' ? 'battleroyale' : 'multiplayer';
    const linked = q.get('gun') ? findGuns(m, '', '').filter(g => slug(g.name) === q.get('gun')) : words ? findGuns(m, '', words).filter(g => flat(g.name).includes(flat(words))) : [];
    if (linked.length === 1) {
      const [g] = linked;
      setGun(g.name);
      setOpen([g.name]);
      // a phone's list is long: go to the gun that was asked for
      if (!aside.current?.offsetParent) requestAnimationFrame(() => document.getElementById('gun-' + slug(g.name))?.scrollIntoView());
    } else if (words) setQuery(words);
    window.pcView = () => { view(); setQuery(''); };
    return () => { delete window.pcView; };
  }, []);

  const save = (set: Record<string, string>) => { saveQuery({ q: '', ...set }); window.pcMarkViews?.(); };
  const types = useMemo(() => TYPES.filter(t => findGuns(mode, t[0], '').length), [mode]);
  const shownType = types.some(t => t[0] === type) ? type : '';
  const list = useMemo(() => findGuns(mode, shownType, query), [mode, shownType, query]);
  const picked = list.find(g => g.name === gun) ?? list[0];

  const pick = (g: Gun) => {
    // beside the list there is always one gun on show; on a phone the row opens and closes
    if (!aside.current?.offsetParent) setOpen(o => (o.includes(g.name) ? o.filter(n => n !== g.name) : [...o, g.name]));
    else setOpen([g.name]);
    setGun(g.name);
    save({ gun: g.name === FIRST ? '' : slug(g.name) });
  };

  return (
    <div className="cw at">
      <PageBanner title="Attachments" icon="/icons/codm-nav/attachments.webp" art={<img className="pb-art" src={pic('attachments')} alt="" decoding="async" fetchPriority="high" />}>
        Pick a gun and match its slots to your Gunsmith screen.
      </PageBanner>
      <div className="at-in">
        <div className="at-grid">
          <label className="at-find">
            <Icon d={GLASS} />
            <input type="search" aria-label="Find a gun" placeholder="Find a gun" autoComplete="off" spellCheck="false" enterKeyHint="search" maxLength={40} value={query} onChange={e => setQuery(e.target.value)} />
          </label>
          <div className="cw-tabs at-mode" role="group" aria-label="Game mode">
            {MODES.map(([k, name, small]) => (
              <button key={k} type="button" aria-label={name} aria-pressed={mode === k} onClick={() => { setMode(k); save({ mode: k === 'multiplayer' ? '' : k }); }}><span>{name}</span><span>{small}</span></button>
            ))}
          </div>
          <div className="at-types" style={{ '--cols': (types.length + 1) / 2 } as CSSProperties}>
            <Tabs label="Gun type" value={shownType} items={[['', 'All'], ...types.map(t => [t[0], t[1]] as const)]} on={t => { setType(t); save({ type: t }); }} />
          </div>
          {picked ? (
            <div className="at-list cw-box">
              {types.map(t => {
                const own = list.filter(g => g.type === t[0]);
                return own.length > 0 && (
                  <section key={t[0]} aria-labelledby={'at-' + t[0]}>
                    <h2 id={'at-' + t[0]}>{t[2]}</h2>
                    <ul>{own.map(g => <Row key={g.name} gun={g} mode={mode} picked={g === picked} open={open.includes(g.name)} onPick={pick} onShot={setShot} />)}</ul>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="at-list at-none cw-box"><b>No gun matches that</b><button type="button" className="cw-key" onClick={() => { setQuery(''); setType(''); save({ type: '' }); }}>Show every gun</button></div>
          )}
          <aside className="at-show cw-box" ref={aside} aria-label="The build">{picked && <Stage gun={picked} mode={mode} onShot={setShot} />}</aside>
        </div>
      </div>
      <Lightbox src={shot} onClose={closeShot} />
    </div>
  );
}
