// Mods: what each one does, what it needs, which version of the game it is for and how to install it, with a link to its
// real page. Ready packs stand on top: the mods in the order to install them, and what clashes.
import { useMemo, useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { favicon, Fold, Icon, matches, None, Search, Seg, Steps, to, type Step } from './ui';

export interface Mod {
  id: string; name: string; by: string; /** Its real page. */ href: string; /** "GTA5-Mods.com" */ site: string; /** The address of a small picture beside its name. */ icon?: string; /** The group it is filtered by: "Looks". */ kind: string;
  does: ReactNode; /** Ids of other mods in the list, or plain words. */ needs?: readonly string[];
  /** The versions of the game it is for: ["Legacy"], ["Legacy", "Enhanced"]. */ works?: readonly string[];
  install: readonly Step[]; /** What its page showed on the day it was checked: "4.9 of 5, 2.1 million downloads". */ rated?: string; /** "2.1.0, Mar 2025" */ version?: string; warn?: ReactNode;
}
export interface ModPack { id: string; name: string; line: string; /** Ids of the mods, in the order to install them. */ mods: readonly string[]; clashes: ReactNode; works?: readonly string[] }

export function ModList({ mods, packs = [], rules }: { mods: readonly Mod[]; packs?: readonly ModPack[]; /** What to know before the first one: backups, never online. */ rules?: ReactNode }) {
  const byId = useMemo(() => Object.fromEntries(mods.map(m => [m.id, m])), [mods]);
  const kinds = useMemo(() => [...new Set(mods.map(m => m.kind))], [mods]), versions = useMemo(() => [...new Set(mods.flatMap(m => m.works ?? []))], [mods]);
  const [q, setQ] = useState(''), [kind, setKind] = useState(''), [ver, setVer] = useState(''), [pack, setPack] = useState(packs[0]?.id ?? '');
  const p = packs.find(x => x.id === pack);
  const list = mods.filter(m => (!kind || m.kind === kind) && (!ver || m.works?.includes(ver)) && matches([m.name, m.by, m.kind, typeof m.does === 'string' ? m.does : ''].join(' '), q));
  const clear = () => { setQ(''); setKind(''); setVer(''); };
  const open = (id: string) => { clear(); requestAnimationFrame(() => { const el = document.getElementById('mod-' + id) as HTMLDetailsElement | null; if (el) { el.open = true; el.scrollIntoView({ block: 'start' }); } }); };
  const link = (id: string) => byId[id] ? <button key={id} type="button" className="aa-link" onClick={() => open(id)}>{byId[id].name}</button> : <span key={id}>{id}</span>;
  return (
    <div className="aa-mods">
      {rules && <div className="aa-box aa-rules">{rules}</div>}
      {p && <section className="aa-box aa-pack" aria-label="Ready packs">
        <Seg label="Ready packs" items={packs.map(x => [x.id, x.name] as const)} value={pack} pick={setPack} />
        <div className="aa-pack-in">
          <h3>{p.name}{p.works?.map(w => <small key={w} className="aa-tag">{w}</small>)}</h3><p>{p.line}</p>
          <ol>{p.mods.map(id => byId[id] && <li key={id}><button type="button" onClick={() => open(id)} className={byId[id].icon && 'has-img'}>{byId[id].icon && <img src={withBase(byId[id].icon)} alt="" loading="lazy" decoding="async" />}<b>{byId[id].name}</b><small>{byId[id].kind}</small><Icon n="go" /></button></li>)}</ol>
          <p className="aa-pack-no"><Icon n="warn" /><span><b>What clashes</b>{p.clashes}</span></p>
        </div>
      </section>}
      <div className="aa-tools">
        <Search what={mods.length + ' mods'} value={q} set={setQ} />
        {kinds.length > 1 && <Seg label="Kind of mod" items={[['', 'All'], ...kinds.map(k => [k, k] as const)]} value={kind} pick={setKind} />}
        {versions.length > 1 && <Seg label="Your version of the game" items={[['', 'Any version'], ...versions.map(k => [k, k] as const)]} value={ver} pick={setVer} />}
      </div>
      {list.map(m => (
        <Fold key={m.id} id={'mod-' + m.id} title={m.icon ? <span className="aa-fold-i"><img src={withBase(m.icon)} alt="" loading="lazy" decoding="async" />{m.name}</span> : m.name} sub={<>{m.does}</>} end={<span className="aa-mod-w">{m.works?.map(w => <small key={w} className="aa-tag">{w}</small>)}</span>}>
          <dl className="aa-mod-f">
            <div><dt>Made by</dt><dd>{m.by}</dd></div>{m.version && <div><dt>Version</dt><dd>{m.version}</dd></div>}{m.rated && <div><dt>Rated</dt><dd>{m.rated}</dd></div>}
            <div><dt>Needs</dt><dd>{m.needs?.length ? m.needs.map((id, i) => <span key={id}>{i > 0 && ', '}{link(id)}</span>) : 'Nothing else'}</dd></div>
          </dl>
          {m.warn && <p className="aa-mod-warn"><Icon n="warn" /><span>{m.warn}</span></p>}
          <h4>How to install it</h4><Steps steps={m.install} />
          <a className="aa-key is-red" {...to(m.href)}><img src={favicon(m.href)} alt="" width="18" height="18" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} />Get it on {m.site}<Icon n="ext" /></a>
        </Fold>
      ))}
      {!list.length && <None clear={clear}>No mod fits that.</None>}
    </div>
  );
}
