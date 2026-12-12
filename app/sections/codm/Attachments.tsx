// /call-of-duty-mobile/attachments: Gunsmith builds for Multiplayer and Battle Royale. The gun type
// (?type=smg, All = none) and the mode (?mode=battleroyale, Multiplayer = none) live in the address, so the
// lobby's links, shared links and the Attachments menu rows open on them; the menu rows switch them in
// place (window.pcView, AppShell's view links). ?q=... opens with that search typed in.
//
// THE GUNS live in /codm-guns.json (shared with the CODM lobby). Add a gun there.
import { useCallback, useEffect, useRef, useState } from 'react';
import { Banner, GunIcon } from './Banner';
import { CardPic, Lightbox, PAGE_SIZE, SearchRow, sortList, ViewMore, type Sort } from './Catalog';
import { copyText, json, saveQuery } from './util';

export interface Gun {
  name: string; type: string; img: string; desc: string; modes?: string[];
  favorite?: boolean; code?: string; hero?: boolean; attachments?: Record<string, string>;
}
type Mode = 'multiplayer' | 'battleroyale';

// "Type" sorts in the tab row's order
const TYPE_ORDER = ['ar', 'sr', 'smg', 'lmg', 'sg', 'marksman', 'pistol'];
export const TYPE_LABELS: Record<string, string> = { ar: 'Assault', sr: 'Sniper', smg: 'SMG', lmg: 'LMG', sg: 'Shotgun', marksman: 'Marksman', pistol: 'Pistol' };
const SORT_LABELS: Record<Sort, string> = { popular: 'Popular', alpha: 'A-Z', type: 'Type' };
const TABS: Array<[string, string, string?]> = [
  ['all', 'All'], ['ar', 'AR', 'Assault rifles'], ['smg', 'SMG'], ['sr', 'Sniper'], ['lmg', 'LMG'],
  ['sg', 'Shotgun'], ['marksman', 'Marksman'], ['pistol', 'Pistol'], ['favorites', 'Favorites'],
];
const MODES: Array<[Mode, string, string]> = [['multiplayer', 'MP', 'Multiplayer'], ['battleroyale', 'BR', 'Battle Royale']];

const STAR = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" /></svg>;
const LOGO = <svg width="56" height="56" viewBox="0 0 236 256" fill="currentColor"><path fillRule="evenodd" d="M45,0 L31,28 L71,100 L0,223 L174,222 Z M86,126 L127,197 L46,196 Z" /><path d="M108,35 L94,62 L207,256 L236,256 Z" /></svg>;
const FAV = <span className="gun-fav-badge"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.86L12 17.77l-6.18 3.23L7 14.14 2 9.27l7.1-1.01z" /></svg></span>;
const COPY = <svg className="gun-code-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>;

const fromAddress = () => {
  const qs = new URLSearchParams(location.search);
  const type = qs.get('type') || 'all';
  const mode = qs.get('mode') || 'multiplayer';
  return {
    type: TABS.some(([k]) => k === type) ? type : 'all',
    mode: (MODES.some(([k]) => k === mode) ? mode : 'multiplayer') as Mode,
  };
};

export function Attachments() {
  const [guns, setGuns] = useState<Gun[] | null>(null);
  const [type, setType] = useState('all');
  const [mode, setMode] = useState<Mode>('multiplayer');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('popular');
  const [shown, setShown] = useState(PAGE_SIZE);
  const [zoom, setZoom] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const tabs = useRef<HTMLDivElement>(null);
  const closeZoom = useCallback(() => setZoom(null), []);

  useEffect(() => {
    let live = true;
    // a link from the lobby's search opens with that search typed in
    const start = new URLSearchParams(location.search).get('q');
    if (start) setQuery(start);
    json<Gun[]>('/codm-guns.json').then(g => live && g && setGuns(g));
    return () => { live = false; clearTimeout(timer.current); };
  }, []);

  // the views live in the address; the menu's rows switch them in place
  useEffect(() => {
    window.pcView = () => {
      const v = fromAddress();
      setType(v.type);
      setMode(v.mode);
      setShown(PAGE_SIZE);
      // the picked tab scrolls into the tray (phones)
      requestAnimationFrame(() => tabs.current?.querySelector<HTMLElement>(`[data-type="${v.type}"]`)?.scrollIntoView({ block: 'nearest', inline: 'nearest' }));
    };
    window.pcView();
    return () => { delete window.pcView; };
  }, []);
  const save = (key: 'type' | 'mode', value: string, def: string) => {
    saveQuery({ [key]: value === def ? '' : value });
    window.pcMarkViews?.();
    setShown(PAGE_SIZE);
  };
  const refilter = <T,>(set: (x: T) => void) => (x: T) => { set(x); setShown(PAGE_SIZE); };

  const all = guns || [];
  const inMode = all.filter(g => (g.modes || []).includes(mode));
  // tab counts = guns of each type in the picked mode
  const count = (k: string) => (!guns ? '' : k === 'all' ? inMode.length : k === 'favorites' ? inMode.filter(g => g.favorite === true).length : inMode.filter(g => g.type === k).length);
  const q = query.toLowerCase().trim();
  const result = sortList(
    inMode.filter(g => (type === 'all' || (type === 'favorites' ? g.favorite === true : g.type === type)) && g.name.toLowerCase().includes(q)),
    all, sort, TYPE_ORDER,
  );
  const verified = all.filter(g => g.attachments).length;

  const copy = (gun: Gun) => {
    copyText(gun.code || '', () => {
      setCopied(gun.name);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(null), 1500);
    });
  };

  return (
    <>
      <Banner
        icon={<GunIcon src="/images/codm/guns/ak117.webp" />}
        title="Attachments"
        text="Gunsmith builds for Multiplayer and Battle Royale. Verified builds are read off real Gunsmith screenshots."
        label="Gun builds"
        count={guns ? all.length + ' guns' : undefined}
        sub={guns ? (verified ? verified + ' verified · ' : '') + 'MP + BR' : undefined}
      />
      <div className="cb-tabs cb-tabs--many" id="codmPills" role="tablist" aria-label="Gun types" ref={tabs}>
        {TABS.map(([k, label, title]) => (
          <button key={k} type="button" role="tab" className={'codm-pill' + (type === k ? ' active' : '')} data-type={k} aria-selected={type === k} title={title}
            onClick={() => { setType(k); save('type', k, 'all'); }}>
            {k === 'favorites' && STAR}{label}<span className="cb-n" data-count={k}>{count(k)}</span>
          </button>
        ))}
      </div>
      <SearchRow label="Search guns" placeholder="Search gun name..." query={query} setQuery={refilter(setQuery)} sort={sort} setSort={refilter(setSort)} sortLabels={SORT_LABELS}>
        <div className="codm-switch" id="codmModePills" role="tablist" aria-label="Game mode">
          {MODES.map(([k, label, title]) => (
            <button key={k} type="button" role="tab" className={'codm-pill codm-mode-pill' + (mode === k ? ' active' : '')} data-mode={k} aria-selected={mode === k} title={title}
              onClick={() => { setMode(k); save('mode', k, 'multiplayer'); }}>{label}</button>
          ))}
        </div>
      </SearchRow>

      <div className="codm-grid" id="codmGrid">
        {result.slice(0, shown).map(g => (
          <div key={g.name} className="gun-card" data-type={g.type} data-name={g.name.toLowerCase()}>
            <div className="gun-card-imgwrap">
              <CardPic src={g.img} alt={g.name} onZoom={setZoom} placeholder={LOGO} />
              {g.favorite && FAV}
            </div>
            <div className="gun-card-badges">
              <span className="gun-type-badge">{TYPE_LABELS[g.type] || g.type}</span>
              {g.modes?.includes('multiplayer') && <span className="gun-mode-badge mode-mp">MP</span>}
              {g.modes?.includes('battleroyale') && <span className="gun-mode-badge mode-br">BR</span>}
              {g.code && (
                <div className={'gun-code-row' + (copied === g.name ? ' copied' : '')} onClick={e => { e.stopPropagation(); copy(g); }}>
                  {COPY}
                  <span className="gun-code-text">Copy</span>
                  <span className="gun-code-copied-label">Copied!</span>
                </div>
              )}
            </div>
            <div className="gun-card-body">
              <div className="gun-card-name">{g.name}</div>
              <div className="gun-card-desc">{g.desc}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="codm-no-results" id="codmNoResults" style={guns ? { display: result.length === 0 ? 'block' : 'none' } : undefined}>No loadouts match your search.</div>
      <ViewMore more={!guns || shown < result.length} onMore={() => setShown(n => n + PAGE_SIZE)} />
      <Lightbox src={zoom} onClose={closeZoom} />
    </>
  );
}
