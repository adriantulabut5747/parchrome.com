// What the mods and data packs pages share. Both read one JSON (/mc-modpacks.json or
// /mc-datapacks.json): the pack grid with its search and tag chips, single mods or picks,
// the launchers, the essentials and the link row. Both also show Modrinth's top 10 with tabs.
import { useEffect, useState, type ReactNode } from 'react';
import { BoardBody, Chips, Empty, Fail, ModCard, SearchBar, StRow, dots, favicon, modrinthTop, two, type Hit } from '../hub/parts';
import { u } from '../core';

export interface Pack { name: string; by?: string; desc: string; img: string; tags: string[]; href: string }
interface Item { name: string; desc: string; icon: string; href: string }
interface Launcher { name: string; site: string; desc: string; tag: string; go?: string; href: string }
interface Data {
  noun?: string; linkLabel?: string; tags: Record<string, string>; modpacks?: Pack[]; datapacks?: Pack[]; mods?: Pack[]; picks?: Item[];
  launchers: Launcher[]; essentials: Item[]; links: { name: string; site: string; href: string }[];
}

// Every section of a page reads the same file, so it is fetched once and shared (useShared).
const files = new Map<string, Promise<unknown>>();
const ready = new Map<string, unknown>(); // answers already in, shown at once (a tab picked again)
function shared<T>(url: string): Promise<T> {
  if (!files.has(url)) {
    const p = fetch(url.startsWith('/') ? u(url) : url).then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(v => { ready.set(url, v); return v; });
    p.catch(() => files.delete(url)); // a failed answer is asked again next time
    files.set(url, p);
  }
  return files.get(url) as Promise<T>;
}
export function useShared<T>(url: string): T | null | false {
  const [d, setD] = useState<T | null | false>(() => (ready.get(url) as T) ?? null);
  useEffect(() => {
    let on = true;
    shared<T>(url).then(v => on && setD(v), () => on && setD(false));
    return () => { on = false; };
  }, [url]);
  return d;
}
const useData = (src: string) => useShared<Data>(src);

const COLS = { '--cols': '5' } as React.CSSProperties;

function Card({ p, tags, i, hidden }: { p: Pack; tags: Record<string, string>; i: number; hidden?: boolean }) {
  const site = /modrinth\.com/.test(p.href) ? 'modrinth.com' : 'curseforge.com';
  return <ModCard href={p.href} img={p.img} rank={two(i)} name={p.name} by={p.by} desc={p.desc} tags={dots(p.tags.map(t => tags[t] || t))}
    site={favicon(site)} source={site === 'modrinth.com' ? 'Modrinth' : 'CurseForge'} hidden={hidden} />;
}

/** The pack grid with its search box, tag chips and "no match" line. A pack with two tags shows under both. */
export function PackGrid({ src, dataSrc, label, placeholder, chipsLabel, noun }: {
  src: string; dataSrc?: string; label: string; placeholder: string; chipsLabel: string; noun: string;
}) {
  const data = useData(src);
  const [q, setQ] = useState('');
  const [active, setActive] = useState('all');
  const packs = data ? data.modpacks || data.datapacks || [] : [];
  const word = (data && data.noun) || 'modpacks';
  const needle = q.trim().toLowerCase();
  // what the search reads, as before: an author left out reads as "undefined"
  const hitQ = packs.map(p => !needle || (p.name + ' ' + p.by + ' ' + p.desc + ' ' + p.tags.join(' ')).toLowerCase().includes(needle));
  const n = (t: string) => packs.filter((p, i) => hitQ[i] && (t === 'all' || p.tags.includes(t))).length;
  const shown = n(active);
  return (
    <>
      <SearchBar id="mpFind" label={label} placeholder={placeholder} value={q} onChange={setQ} countId="mpCount"
        count={!data ? '' : shown === packs.length ? packs.length + ' ' + word : shown + ' of ' + packs.length + ' ' + word} />
      <Chips id="mpChips" label={chipsLabel} active={active} onPick={setActive}
        chips={!data ? [] : ['all', ...Object.keys(data.tags)].map(t => ({ key: t, label: t === 'all' ? 'All' : data.tags[t], n: n(t), disabled: !n(t) && t !== active }))} />
      <div className="mch-mods mch-mods--grid mch-mods--cards" id="mpGrid" data-src={dataSrc} style={COLS}>
        {data === false ? <Fail what="list" /> : packs.map((p, i) => <Card key={p.name} p={p} tags={data ? data.tags : {}} i={i} hidden={!(hitQ[i] && (active === 'all' || p.tags.includes(active)))} />)}
      </div>
      <Empty id="mp" noun={noun} q={q} hidden={!data || shown > 0} onReset={() => { setQ(''); setActive('all'); }} />
    </>
  );
}

/** The single mods, in the same cards. */
export function SingleMods({ src }: { src: string }) {
  const data = useData(src);
  return (
    <div className="mch-mods mch-mods--grid mch-mods--cards" id="singleGrid" style={COLS}>
      {data && data.mods && data.mods.map((p, i) => <Card key={p.name} p={p} tags={data.tags} i={i} />)}
    </div>
  );
}

const ext = (href: string) => (/^https?:/.test(href) ? { target: '_blank', rel: 'noopener' } : {});
const EXT = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M10 6H4v14h14v-6" /></svg>;

/** A list of small rows with an icon: the essentials, or the data packs page's picks. */
export function Items({ src, id, list }: { src: string; id: string; list: 'essentials' | 'picks' }) {
  const data = useData(src);
  const items = data ? data[list] : null;
  return (
    <div className="mch-ess" id={id}>
      {items && items.map(m => (
        <a key={m.name} className="mch-ess-item" href={m.href} {...ext(m.href)}>
          <img src={m.icon} alt="" loading="lazy" />
          <span><b>{m.name}</b><small>{m.desc}</small></span>
        </a>
      ))}
    </div>
  );
}

/** The launcher cards, the first one marked as the top pick. */
export function Launchers({ src }: { src: string }) {
  const data = useData(src);
  return (
    <div className="mch-launchers" id="launcherGrid">
      {data && data.launchers.map((l, i) => (
        <a key={l.name} className={'mch-launcher' + (i === 0 ? ' is-top' : '')} href={l.href} target="_blank" rel="noopener">
          <img src={favicon(l.site, 128)} alt="" loading="lazy" />
          <span className="mch-launcher-tag">{l.tag}</span>
          <h3>{l.name}</h3>
          <p>{l.desc}</p>
          <span className="mch-launcher-go">{l.go || 'Download'}{EXT}</span>
        </a>
      ))}
    </div>
  );
}

/** "More mods at" and the sites, as pills. */
export function LinkRow({ src, label }: { src: string; label: string }) {
  const data = useData(src);
  return (
    <nav className="mch-linkrow" id="linkRow" aria-label={label}>
      {data && (
        <>
          <span className="mch-linkrow-label">{data.linkLabel || 'More mods at'}</span>
          {data.links.map(l => <a key={l.name} className="mch-src mch-linkpill" href={l.href} target="_blank" rel="noopener"><img src={favicon(l.site)} alt="" loading="lazy" />{l.name}</a>)}
        </>
      )}
    </nav>
  );
}

// ---------- Modrinth top 10, with tabs ----------

const LOADERS: Record<string, string> = { fabric: 'Fabric', forge: 'Forge', neoforge: 'NeoForge', quilt: 'Quilt' };
// Data packs all run on vanilla, so their middle column shows what they change instead.
const CATS: Record<string, string> = { worldgen: 'Worldgen', adventure: 'Adventure', mobs: 'Mobs', equipment: 'Equipment', 'game-mechanics': 'Mechanics', utility: 'Utility', decoration: 'Decoration', magic: 'Magic', technology: 'Tech' };
const PLURAL: Record<string, string> = { mod: 'mods', modpack: 'modpacks', datapack: 'data packs' };

export interface MrTab { id: string; label: string; type: string; index?: 'downloads' | 'follows' }

function Board({ tab }: { tab: MrTab }) {
  const index = tab.index || 'downloads';
  const res = useShared<{ hits: Hit[] }>(modrinthTop(tab.type, index));
  const labels = tab.type === 'datapack' ? CATS : LOADERS;
  const hits = res === null ? null : res ? res.hits : false;
  return (
    <BoardBody hits={hits} role="tabpanel" labelledBy={tab.id}>
      {list => {
        const max = Math.max(...list.map(h => h[index]), 1);
        return list.map((h, i) => (
          <StRow key={h.slug} h={h} i={i} type={tab.type} sub={h.description} metric={index} max={max}
            mode={(h.categories || []).filter(c => labels[c]).slice(0, 2).map(c => labels[c]).join(' · ') || '—'} />
        ));
      }}
    </BoardBody>
  );
}

/** The tabs, the table (its header is `head`) and the link to all of them on Modrinth. */
export function ModrinthTop({ tabs, tableLabel, head }: { tabs: MrTab[]; tableLabel: string; head: ReactNode }) {
  const [on, setOn] = useState(0);
  const [moved, setMoved] = useState(false); // once a tab is picked, the picked one carries tabindex 0
  const pick = (i: number) => { setOn(i); setMoved(true); };
  const tab = tabs[on];
  const index = tab.index || 'downloads';
  const key = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const next = (i + d + tabs.length) % tabs.length;
    pick(next);
    document.getElementById(tabs[next].id)?.focus();
  };
  return (
    <>
      <div className="mch-tabs" role="tablist" aria-label="Modrinth top 10">
        {tabs.map((t, i) => [i ? ' ' : null,
          <button key={t.id} type="button" className={'mch-tab' + (i === on ? ' is-on' : '')} role="tab" id={t.id} aria-selected={i === on}
            data-type={t.type} data-index={t.index} tabIndex={i === on ? (moved ? 0 : undefined) : -1} onClick={() => pick(i)} onKeyDown={e => key(e, i)}>{t.label}</button>])}
      </div>
      <div className="mch-standings mch-standings--mr" role="table" aria-label={tableLabel}>
        {head}
        <Board key={tab.id} tab={tab} />
      </div>
      <div className="mch-panel-foot mch-mr-foot">
        <a className="art-all" id="mrAll" href={'https://modrinth.com/' + tab.type + 's?s=' + index} target="_blank" rel="noopener">
          {'All ' + PLURAL[tab.type] + ' on Modrinth'}
          {EXT}
        </a>
      </div>
    </>
  );
}
