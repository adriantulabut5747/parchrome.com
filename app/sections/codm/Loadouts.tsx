// /call-of-duty-mobile/loadouts, "The Gunsmith" (Dec 23 2026): pick a gun, and its build sits around the gun the way the
// game's own Gunsmith shows it. Multiplayer | Battle Royale are views of this one page, kept in the address as ?mode=br
// (Multiplayer = none), with the open loadout as ?gun=<id>. The side menu's rows switch the view in place (window.pcView).
// The loadouts are in ./loadoutData.ts; the gun pictures are the wiki's, from codm-weapons.json.
import { Fragment, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { PageBanner } from '~/shell/PageBanner';
import { Arrow, Ic, pic, Tabs } from './Lobby';
import { asText, BR, CHECKED, KITS, MP, rows, type Gun, type Kind, type Loadout, type Parts, type Slot } from './loadoutData';
import { copyText, json, saveQuery, vars } from './util';
import './loadouts.css';

type Mode = 'mp' | 'br';
type Pics = Record<string, string | undefined> | null; // null = still loading
const MODES = [['mp', 'Multiplayer'], ['br', 'Battle Royale']] as const;
const ICON: Record<Kind, string> = { SMG: 'smg', 'Assault rifle': 'ar', LMG: 'lmg', Shotgun: 'shotgun', Marksman: 'marksman', Sniper: 'sniper' };
const KIT = ['Red perk', 'Green perk', 'Blue perk', 'Lethal', 'Tactical'];
const SHUT = '-'; // the row the reader closed on a phone
const fromAddress = () => {
  const q = new URLSearchParams(location.search);
  return { mode: (q.get('mode') === 'br' ? 'br' : 'mp') as Mode, gun: q.get('gun') || '' };
};

/** The loadout stands next to the list, not under its row. */
const beside = (row: HTMLElement) => document.getElementById('ldSheet')!.offsetLeft > row.offsetWidth;

const fadeIn = (e: { currentTarget: HTMLElement }) => { e.currentTarget.dataset.in = ''; };

/** The game's own picture of the gun on its bench; its class icon when the wiki has none. `big` also fills the frame's edges with it. */
function Photo({ gun, pics, big }: { gun: Gun; pics: Pics; big?: boolean }) {
  const [bad, setBad] = useState('');
  const src = pics?.[gun.gun]?.replace('/320?', big ? '/640?' : '/320?');
  return (
    <span className="ld-photo">
      {src && src !== bad ? <>{big && <img src={src} alt="" onLoad={fadeIn} />}<img src={src} alt="" loading={big ? undefined : 'lazy'} decoding="async" onLoad={fadeIn} onError={() => setBad(src)} /></>
        : pics && <Ic n={ICON[gun.kind]} />}
    </span>
  );
}

const Slots = ({ list, parts }: { list: Slot[]; parts: Parts }) => (
  <dl className="ld-slots">{list.map(s => <div key={s}><dt>{s}</dt><dd>{parts[s]}</dd></div>)}</dl>
);

/** One gun with its five attachments around it. `who` = the build shown, when several creators have one. */
function Bench({ gun, pics, who = 0, on }: { gun: Gun; pics: Pics; who?: number; on?: (i: number) => void }) {
  const b = gun.builds[who], [top, under] = rows(b.parts);
  return (
    <div className="ld-gun">
      <header>
        {!on ? <h4>{gun.gun}</h4> : gun.builds.length > 1
          ? <Tabs label="Build by" items={gun.builds.map((x, i) => [i, x.by] as const)} value={who} on={on} />
          : <b>Build by {b.by}</b>}
        <a href={'https://www.youtube.com/watch?v=' + b.video} target="_blank" rel="noopener" aria-label={`Watch ${b.by}'s Season ${b.season} video`}>{on ? 'Watch the video' : b.by}<Arrow /></a>
      </header>
      <div className="ld-bench" key={who}>
        <Slots list={top} parts={b.parts} />
        <Photo gun={gun} pics={pics} big />
        <Slots list={under} parts={b.parts} />
      </div>
    </div>
  );
}

function Sheet({ of: l, pics }: { of: Loadout; pics: Pics }) {
  const [who, setWho] = useState(0), [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = () => copyText([asText(l, l.builds[who]), l.second && asText(l.second, l.second.builds[0])].filter(Boolean).join('\n\n'), () => {
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1400);
  });
  return (
    <section className="ld-sheet cw-box" id="ldSheet" aria-labelledby="ldName">
      <header className="ld-head">
        <div><h3 id="ldName">{l.gun}{l.second && <> <i>and</i> {l.second.gun}</>}</h3><p>{l.say}</p></div>
        <button type="button" className="cw-key cw-key--red" onClick={copy}><span aria-live="polite">{copied ? 'Copied' : 'Copy list'}</span></button>
      </header>
      {l.second
        ? <div className="ld-two"><Bench gun={l} pics={pics} /><Bench gun={l.second} pics={pics} /></div>
        : <Bench gun={l} pics={pics} who={who} on={setWho} />}
      <dl className="ld-kit">
        {l.perk && l.role
          ? [['Your perk', ...l.perk], ['Your class', ...l.role]].map(([k, name, why]) => <div key={k}><dt>{k}</dt><dd>{name}<small>{why}</small></dd></div>)
          : KIT.map((k, i) => <div key={k}><dt>{k}</dt><dd>{KITS[l.range][i]}</dd></div>)}
      </dl>
    </section>
  );
}

export function Loadouts() {
  const [{ mode, gun }, setAt] = useState<{ mode: Mode; gun: string }>({ mode: 'mp', gun: '' });
  const [pics, setPics] = useState<Pics>(null);
  useEffect(() => {
    let live = true;
    json<{ guns?: { name: string; img?: string }[] }>('/codm-weapons.json').then(w => live && setPics(Object.fromEntries((w?.guns || []).map(g => [g.name, g.img]))));
    window.pcView = () => setAt(fromAddress());
    window.pcView();
    // a shared link in one column: go down the list to the gun it names
    if (fromAddress().gun) requestAnimationFrame(() => { const row = document.querySelector<HTMLElement>('.ld-row[aria-expanded="true"]'); if (row && !beside(row)) row.scrollIntoView(); });
    return () => { live = false; delete window.pcView; };
  }, []);

  const br = mode === 'br', list = br ? BR : MP, open = list.find(l => l.id === gun) || list[0], shut = gun === SHUT;
  const seasons = list.flatMap(l => [l, l.second]).flatMap(g => g?.builds.map(b => b.season) ?? []), first = Math.min(...seasons), last = Math.max(...seasons);
  const show = (m: Mode) => { setAt({ mode: m, gun: '' }); saveQuery({ mode: m === 'mp' ? '' : m, gun: '' }); window.pcMarkViews?.(); };
  // in one column the loadout opens under its row, which stays under the thumb when the one above closes; a second tap closes it
  const pick = (id: string, row: HTMLElement) => {
    const y = row.getBoundingClientRect().top;
    flushSync(() => setAt({ mode, gun: id === open.id && !shut && !beside(row) ? SHUT : id }));
    saveQuery({ gun: id === list[0].id ? '' : id });
    const by = row.getBoundingClientRect().top - y, main = row.closest('.coc-main'); // the scroller on PC, the window is on phones
    if (by) (main && main.scrollHeight > main.clientHeight ? main : window).scrollBy({ top: by, behavior: 'instant' });
  };

  return (
    <div className="cw ld-page">
      <PageBanner title={br ? 'Battle Royale Loadouts' : 'Multiplayer Loadouts'} icon={`/icons/codm-nav/${mode}.webp`} key={mode}
        art={br ? <img className="pb-art" src={pic('s11-west-tek')} alt="" decoding="async" /> : '/images/codm/codm-hero-mw.webp'}>
        {br ? 'Two guns that cover each other, one for open ground and one for up close.' : 'The guns top players run this season, part by part.'}
      </PageBanner>
      <div className="ld-in">
        <div className="ld-bar">
          <Tabs label="Mode" items={MODES} value={mode} on={show} />
          <p>Builds from Season{first < last && `s ${first} to`} {last}, checked {CHECKED}</p>
        </div>
        <div className={'ld' + (shut ? ' is-shut' : '')} key={mode} style={vars({ '--n': list.length + new Set(list.map(l => l.range)).size })}>
          {list.map((l, i) => (
            <Fragment key={l.id}>
              {l.range !== list[i - 1]?.range && <h2>{l.range}</h2>}
              <button type="button" className="ld-row" aria-expanded={l === open && !shut} aria-controls={l === open ? 'ldSheet' : undefined} onClick={e => pick(l.id, e.currentTarget)}>
                <Photo gun={l} pics={pics} />
                <span><b>{l.gun}</b><small>{l.second ? `with ${l.second.gun}` : l.kind + (l.builds.length > 1 ? `, ${l.builds.length} builds` : '')}</small></span>
              </button>
              {l === open && <Sheet key={l.id} of={l} pics={pics} />}
            </Fragment>
          ))}
        </div>
        <p className="cw-note">
          Attachments come from each creator's own video, written down by <a href="https://bestloadout.com/mobile" target="_blank" rel="noopener">BestLoadout</a>.{' '}
          {br ? 'The pairs, perks and classes are our picks. Only one player in a squad can take each class.' : 'Perks, lethal and tactical are our picks for that range.'}{' '}
          Gun pictures from the <a href="https://callofduty.fandom.com/wiki/Call_of_Duty:_Mobile" target="_blank" rel="noopener">Call of Duty Wiki</a>.
        </p>
      </div>
    </div>
  );
}
