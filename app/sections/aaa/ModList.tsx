// Mods, all in pictures: ready packs as posters that slide open (the mods in the order to install them, and what to watch
// out for), then a wall of every mod. A press on one opens its steps, what it needs and its real page.
// Each mod needs public/aaa/mods/<game>-<id>.webp (1280 wide) and -s.webp (640), each pack <game>-pack-<id>.webp.
import './mods.css';
import { Fragment, useMemo, useRef, useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { Icon, Key, matches, None, Search, Seg, Sheet, Steps, type Step } from './ui';

export interface Mod {
  id: string; name: string; by: string; /** Its real page. */ href: string; /** "GTA5-Mods.com" */ site: string; /** The group it is filtered by: "Looks". */ kind: string;
  does: ReactNode; /** Ids of other mods in the list, or plain words. */ needs?: readonly string[];
  /** The versions of the game it is for: ["Legacy"], ["Legacy", "Enhanced"]. */ works?: readonly string[];
  install: readonly Step[]; /** What its page showed on the day it was checked: "4.9 of 5, 2.1 million downloads". */ rated?: string; /** "2.1.0, Mar 2025" */ version?: string; warn?: ReactNode;
}
export interface ModPack { id: string; name: string; line: string; /** Ids of the mods, in the order to install them. */ mods: readonly string[]; clashes: ReactNode; works?: readonly string[] }

/** Mods whose own page has no picture that shows them: a photo of the game stands in, and the page says so. */
const STAND_IN = new Set('eld-toggle eld-loader eld-me3 eld-camera eld-easy gta-openiv gta-nve gta-zwar got-gotfix got-menu hk-hkmp hk-hkmp-tag hk-itemsync hk-rando hk-enemyrando hk-benchwarp hk-qol hk-compass hk-easy hk-notches hk-hpbar hk-saves hk-knight hk-palecourt hk-mantisgods hk-quirrel hk-anyrad ss-compass mgv-notimers mgv-spp mgv-fix mgd-deltafix mgd-tranq mgd-nointro'.split(' '));
const FIRST = ['Needed first', 'Start here'];

/** Text that may break inside a folder path or a file name, after its \ = . or _ and nowhere else. */
const soft = (s: ReactNode, at = /([\\=]|[._](?=\w{3}))/) => (typeof s !== 'string' ? s : <>{s.split(at).map((x, i) => (i % 2 ? <Fragment key={i}>{x}<wbr /></Fragment> : x))}</>); // one element: <Steps> reads a list as [title, text]
/** CompassAlwaysOn may break before a capital. */
const name = (s: string) => soft(s, /([a-z]{3}(?=[A-Z][a-z]))/);
const count = (n: number) => (n === 1 ? '1 mod' : n + ' mods');

/** How many of six tracks a card takes, so that no row ends with a hole. */
const span = (n: number, i: number) => (n < 3 ? 6 / n : i < [0, 4, 2][n % 3] ? 3 : 2);
const Rows = ({ of, children }: { of: readonly Mod[]; children: (m: Mod, i: number, wide: boolean) => ReactNode }) => (
  <ul className={'aa-six' + (of.length % 2 ? ' is-odd' : '')}>{of.map((m, i) => { const s = span(of.length, i); return <li key={m.id} className={'is-' + s}>{children(m, i, s > 2)}</li>; })}</ul>
);

export function ModList({ game, mods, packs = [], rules }: { /** What its pictures start with: "eld". */ game: string; mods: readonly Mod[]; packs?: readonly ModPack[]; /** What to know before the first one: backups, never online. */ rules?: ReactNode }) {
  const byId = useMemo(() => Object.fromEntries(mods.map(m => [m.id, m])), [mods]);
  // The ones no pack has shown yet come first, and the loaders last: a pack names them in its order anyway.
  const all = useMemo(() => { const at = (m: Mod) => (FIRST.includes(m.kind) ? 2 : packs.some(x => x.mods.includes(m.id)) ? 1 : 0); return [...mods].sort((a, b) => at(a) - at(b)); }, [mods, packs]);
  const kinds = useMemo(() => [...new Set(mods.map(m => m.kind))], [mods]), versions = useMemo(() => [...new Set(mods.flatMap(m => m.works ?? []))], [mods]);
  const [q, setQ] = useState(''), [kind, setKind] = useState(''), [ver, setVer] = useState(''), [pack, setPack] = useState(packs[0]?.id ?? '');
  const [sheet, setSheet] = useState<{ id: string; pack?: ModPack } | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const at = packs.findIndex(x => x.id === pack), p = packs[at];
  const list = all.filter(m => (!kind || m.kind === kind) && (!ver || m.works?.includes(ver)) && matches([m.name, m.by, m.kind, typeof m.does === 'string' ? m.does : ''].join(' '), q));
  const pic = (id: string, sizes: string) => { const f = withBase(`/aaa/mods/${game}-${id}`); return <img src={f + '.webp'} srcSet={`${f}-s.webp 640w, ${f}.webp 1280w`} sizes={sizes} alt="" loading="lazy" decoding="async" />; };
  const go = (id: string, from?: ModPack) => { setSheet({ id, pack: from }); requestAnimationFrame(() => top.current?.closest('dialog')?.scrollTo(0, 0)); };
  // On a phone the packs stand under each other and the open one above may have shut, so the pressed one is brought back into view.
  const open = (id: string, el: HTMLElement) => { setPack(id); requestAnimationFrame(() => el.scrollIntoView({ block: 'nearest' })); };

  const m = sheet && byId[sheet.id], line = sheet?.pack ? sheet.pack.mods.map(id => byId[id]).filter(Boolean) : list.some(x => x === m) ? list : all, i = m ? line.indexOf(m) : -1;
  return (
    <div className="aa-mods">
      {rules && <div className="aa-box aa-rules">{rules}</div>}
      {p && <>
        <header className="aa-mods-h"><h3>Ready packs</h3><p>A pack is a few mods that work well together. Pick one, then put them in one by one, starting with 1.</p></header>
        <div className="aa-packs">
          <div className="aa-po" role="group" aria-label="Ready packs">
            {packs.map((x, n) => (
              <button key={x.id} type="button" aria-pressed={x === p} style={{ order: n * 2 }} onClick={e => open(x.id, e.currentTarget)}>
                {pic('pack-' + x.id, '(max-width: 970px) 100vw, 800px')}<span><b>{x.name}</b><small>{count(x.mods.length)}{x.works && ' for ' + x.works.join(' and ')}</small><i>{x.line}</i></span>
              </button>
            ))}
          </div>
          <section className="aa-box aa-ord" key={p.id} style={{ order: at * 2 + 1 }} aria-label={p.name}>
            <h4>{p.mods.length > 1 ? `Install these ${p.mods.length} mods in this order` : 'This pack is one big mod'}</h4>
            <Rows of={p.mods.map(id => byId[id]).filter(Boolean)}>{(x, n, wide) => (
              <button type="button" className="aa-st" onClick={() => go(x.id, p)}>
                <span className="aa-pic">{pic(x.id, wide ? '(max-width: 600px) 120px, 420px' : '(max-width: 600px) 120px, 400px')}</span>
                <span className="aa-st-t"><i>{n + 1}</i><span><b>{name(x.name)}</b><small>{x.does}</small><em>How to install it<Icon n="go" /></em></span></span>
              </button>
            )}</Rows>
            <p className="aa-mod-warn"><Icon n="warn" /><span><b>Watch out</b>{p.clashes}</span></p>
          </section>
        </div>
        <header className="aa-mods-h is-next"><h3>All {mods.length} mods</h3><p>Press one to see what it needs and how to install it.</p></header>
      </>}
      {mods.length > 6 && <div className="aa-tools">
        <Search what={mods.length + ' mods'} value={q} set={setQ} />
        {kinds.length > 1 && <Seg label="Kind of mod" items={[['', 'All'], ...kinds.map(k => [k, k] as const)]} value={kind} pick={setKind} />}
        {versions.length > 1 && <Seg label="Your version of the game" items={[['', 'Any version'], ...versions.map(k => [k, k] as const)]} value={ver} pick={setVer} />}
      </div>}
      <Rows of={list}>{(x, _, wide) => (
        <button type="button" className="aa-box aa-cd" onClick={() => go(x.id)}>
          <span className="aa-pic">{pic(x.id, wide ? '(max-width: 600px) 100vw, 600px' : '(max-width: 600px) 100vw, 400px')}</span>
          <span className="aa-cd-t"><b>{name(x.name)}</b><span>{x.does}</span>
            <small><span>{x.by} on {x.site}{x.rated && <><br />{x.rated.replace(/ when we checked$/, '')}</>}</span><i className="aa-tag">{x.kind}</i></small></span>
        </button>
      )}</Rows>
      {!list.length && <None clear={() => { setQ(''); setKind(''); setVer(''); }}>No mod fits that.</None>}

      <Sheet open={!!m} close={() => setSheet(null)} label={m ? m.name : 'Mod'} wide>{m && (
        <div className="aa-mod" ref={top}>
          <div className="aa-mod-p" key={m.id}>{pic(m.id, '(max-width: 970px) 100vw, 860px')}<div><h3>{name(m.name)}</h3><p>{sheet.pack && <span className="aa-tag">{sheet.pack.name}: {i + 1} of {line.length}</span>}<span className="aa-tag">{m.kind}</span>{m.works?.map(w => <span key={w} className="aa-tag">{w}</span>)}</p></div></div>
          <div className="aa-mod-in">
            <div>
              <p className="aa-mod-d">{m.does}</p>
              <Key href={m.href} red end="ext">Get it on {m.site}</Key>
              <dl>
                <div><dt>Made by</dt><dd>{m.by}</dd></div>{m.version && <div><dt>Version</dt><dd>{m.version}</dd></div>}{m.rated && <div><dt>Rated</dt><dd>{m.rated}</dd></div>}
                <div><dt>Needs</dt><dd>{m.needs?.length ? m.needs.map((id, n) => <Fragment key={id}>{n > 0 && ', '}{byId[id] ? <button type="button" className="aa-mod-l" onClick={() => go(id)}>{byId[id].name}</button> : id}</Fragment>) : 'Nothing else'}</dd></div>
              </dl>
              {m.warn && <p className="aa-mod-warn"><Icon n="warn" /><span>{m.warn}</span></p>}
            </div>
            <div><h4>How to install it</h4><Steps steps={m.install.map(s => (Array.isArray(s) ? [s[0], soft(s[1])] as const : soft(s as ReactNode)))} />
              <p className="aa-note">{STAND_IN.has(`${game}-${m.id}`) ? 'The picture is from the game. This mod has none that shows it.' : 'The picture is from the mod’s own page.'}</p></div>
          </div>
          {line.length > 1 && <nav className="aa-mod-n" aria-label="More mods">{([['Back', line[i - 1]], ['Next', line[i + 1]]] as const).map(([w, x]) => <button key={w} type="button" className={'aa-key is-' + w.toLowerCase()} disabled={!x} onClick={() => x && go(x.id, sheet.pack)}><Icon n="go" /><span><small>{w}</small>{x ? name(x.name) : w === 'Next' ? 'That was the last one' : 'This is the first one'}</span></button>)}</nav>}
        </div>
      )}</Sheet>
    </div>
  );
}
