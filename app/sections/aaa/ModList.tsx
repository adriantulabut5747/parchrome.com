// Mods as a collection, all open on one page: five picks with their tags, the ready sets with a tick for each mod, then every
// mod by what it changes. A press on one opens its steps, what it needs and its real page. The picks: modPicks.ts.
// Each mod needs public/aaa/mods/<game>-<id>.webp (1280 wide) and -s.webp (640), each pack <game>-pack-<id>.webp.
import './mods.css';
import { Fragment, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { HELPERS, KIND_LINES, MOD_PICKS, mostPopular, players, updated } from './modPicks';
import { useTicks } from './store';
import { Icon, Key, matches, None, Search, Section, Seg, Sheet, Steps, type Step } from './ui';

export interface Mod {
  id: string; name: string; by: string; /** Its real page. */ href: string; /** "GTA5-Mods.com" */ site: string; /** The group it is filtered by: "Looks". */ kind: string;
  does: ReactNode; /** Ids of other mods in the list, or plain words. */ needs?: readonly string[];
  /** The versions of the game it is for: ["Legacy"], ["Legacy", "Enhanced"]. */ works?: readonly string[];
  install: readonly Step[]; /** What its page showed on the day it was checked: "4.9 of 5, 2.1 million downloads". */ rated?: string; /** "2.1.0, Mar 2025" */ version?: string; warn?: ReactNode;
}
export interface ModPack { id: string; name: string; line: string; /** Ids of the mods, in the order to install them. */ mods: readonly string[]; clashes: ReactNode; works?: readonly string[] }

/** Mods whose own page has no picture that shows them: a photo of the game stands in, and the page says so. */
const STAND_IN = new Set('acm-intro acm-hud aco-stutter aco-logos aco-camera aco-loot aco-combo aco-tweaks eld-toggle eld-loader eld-me3 eld-camera eld-easy gta-openiv gta-nve gta-zwar got-gotfix got-menu hk-hkmp hk-hkmp-tag hk-itemsync hk-rando hk-enemyrando hk-benchwarp hk-qol hk-compass hk-easy hk-notches hk-hpbar hk-saves hk-knight hk-palecourt hk-mantisgods hk-quirrel hk-anyrad ss-compass ss-ssmp ss-rando ss-enemyrando ss-knight ss-weaver ss-benchwarp ss-qol ss-hpbar ss-allpins ss-crestwheel ss-debug ss-pantheon ss-architect ss-kimera ss-stitchwork ss-cloak mgv-notimers mgv-spp mgv-fix mgd-deltafix mgd-tranq mgd-nointro sa-downgrade sa-cleo sa-loader sa-silent sa-limits sa-lights sa-sky sa-save sa-mta sa-omp sa-far hfw-manager hfw-space hzd-bags hzd-stutter hzd-weather hzd-cheats hzd-rain hzd-travel hzd-weaver acv-forger acv-logos acv-stutter acv-hud acv-outfits acv-camera acv-walk acv-jump acs-fix acs-intro acs-stutter acs-season acs-hdr acs-effects acs-eagle acs-hud acs-music acs-backup acb-camera acb-hdr acb-nights acb-hud acb-weather acb-storm'.split(' '));

/** Text that may break inside a folder path or a file name, after its \ = . or _ and nowhere else. */
const soft = (s: ReactNode, at = /([\\=]|[._](?=\w{3}))/) => (typeof s !== 'string' ? s : <>{s.split(at).map((x, i) => (i % 2 ? <Fragment key={i}>{x}<wbr /></Fragment> : x))}</>); // one element: <Steps> reads a list as [title, text]
/** CompassAlwaysOn may break before a capital. */
export const camel = (s: string) => soft(s, /([a-z]{3}(?=[A-Z][a-z]))/);
/** A picture of a card, with its small one: <at>.webp is 1280 wide, <at>-s.webp 640. `keep` = the spot that stays in view when it is cropped: "50% 20%". */
export const shot = (at: string, sizes: string, keep?: string) => { const f = withBase(at); return <img src={f + '.webp'} srcSet={`${f}-s.webp 640w, ${f}.webp 1280w`} sizes={sizes} alt="" loading="lazy" decoding="async" style={keep ? { objectPosition: keep } : undefined} />; };
/** The two keys at the foot of a sheet: the one before and the one after, by name. */
export const BackNext = <T extends { name: string }>({ label, back, next, go }: { label: string; back?: T; next?: T; go: (x: T) => void }) => (
  <nav className="aa-mod-n" aria-label={label}>{([['Back', back], ['Next', next]] as const).map(([w, x]) => <button key={w} type="button" className={'aa-key is-' + w.toLowerCase()} disabled={!x} onClick={() => x && go(x)}><Icon n="go" /><span><small>{w}</small>{x ? camel(x.name) : w === 'Next' ? 'That was the last one' : 'This is the first one'}</span></button>)}</nav>
);
const count = (n: number) => (n === 1 ? '1 mod' : n + ' mods');

/** How many of six tracks a card takes, so that no row ends with a hole. */
export const tracks = (n: number, i: number) => (n < 3 ? 6 / n : i < [0, 4, 2][n % 3] ? 3 : 2);
const Rows = ({ of, children }: { of: readonly Mod[]; children: (m: Mod, i: number, wide: boolean) => ReactNode }) => (
  <ul className={'aa-six' + (of.length % 2 ? ' is-odd' : '')}>{of.map((m, i) => { const s = tracks(of.length, i); return <li key={m.id} className={'is-' + s}>{children(m, i, s > 2)}</li>; })}</ul>
);

export function ModList({ game, mods, packs = [], rules = 'Copy your save first, and put in one mod at a time.', how = 'first' }: { /** What its pictures start with: "eld". Its five picks stand in modPicks.ts. */ game: string; mods: readonly Mod[]; packs?: readonly ModPack[]; /** The one thing to know before the first mod: backups, never online. */ rules?: ReactNode; /** The section of the page that shows how to start, or null. */ how?: string | null }) {
  const byId = useMemo(() => Object.fromEntries(mods.map(m => [m.id, m])), [mods]), picks = MOD_PICKS[game], best = byId[picks[0][0]];
  const loved = useMemo(() => mostPopular(mods, picks), [mods, picks]), versions = useMemo(() => [...new Set(mods.flatMap(m => m.works ?? []))], [mods]);
  // The kinds in the order of the picks, the helpers last. In each one the picks come first, then the most used.
  const all = useMemo(() => {
    const at = (m: Mod) => { const i = picks.findIndex(p => p[0] === m.id); return i < 0 ? 9 : i; }, kinds = [...new Set(mods.map(m => m.kind))];
    const first = (k: string) => (HELPERS.includes(k) ? 99 : Math.min(...mods.filter(m => m.kind === k).map(at)));
    return kinds.sort((a, b) => first(a) - first(b)).flatMap(k => mods.filter(m => m.kind === k).sort((a, b) => at(a) - at(b) || players(b.rated).n - players(a.rated).n));
  }, [mods, picks]);
  const [q, setQ] = useState(''), [ver, setVer] = useState('');
  const [sheet, setSheet] = useState<{ id: string; from: readonly Mod[]; pack?: ModPack } | null>(null);
  const top = useRef<HTMLDivElement>(null), inn = useTicks('mods-' + game);
  const list = all.filter(m => (!ver || m.works?.includes(ver)) && matches([m.name, m.by, m.kind, typeof m.does === 'string' ? m.does : ''].join(' '), q));
  const pic = (id: string, sizes: string) => shot(`/aaa/mods/${game}-${id}`, sizes);
  const go = (id: string, from: readonly Mod[], pack?: ModPack) => { setSheet({ id, from, pack }); requestAnimationFrame(() => top.current?.closest('dialog')?.scrollTo(0, 0)); };
  const five = picks.map(x => byId[x[0]]), of = (x: ModPack) => x.mods.map(id => byId[id]).filter(Boolean);
  const tags = (x: Mod) => { const p = picks.find(y => y[0] === x.id); return (
    <span className="aa-aw">{p && <i className={p === picks[0] ? 'is-red' : ''}>{p[1]}</i>}{x.id === loved && <i className="is-loved">Most popular</i>}{x.works && x.works.length < versions.length && <i>{x.works.join(', ')}</i>}{inn.has(x.id) && <i className="is-in"><Icon n="check" />Installed</i>}</span>
  ); };
  const maker = (x: Mod) => { const day = updated(x.version), used = players(x.rated).text; return <small className="aa-by"><span>By {x.by} on {x.site}</span>{(used || day) && <span>{used && <b>{used}</b>}{day && <span>Updated {day}</span>}</span>}</small>; };

  const m = sheet && byId[sheet.id], line = sheet?.from ?? all, i = m ? line.indexOf(m) : -1, why = m && picks.find(p => p[0] === m.id)?.[2];
  return <>
    <Section id="picks" title="My top picks" sub={`Five out of ${mods.length}. If you only try a few, try these.`}>
      <div className="aa-mods">
        <article className="aa-box aa-best">
          <span className="aa-best-bg" aria-hidden="true">{pic(best.id, '320px')}</span>
          <div className="aa-best-p"><button type="button" className="aa-pic" aria-label={'More about ' + best.name} onClick={() => go(best.id, five)}>{pic(best.id, '(max-width: 970px) 100vw, 900px')}</button>{maker(best)}</div>
          <div>{tags(best)}<h3>{camel(best.name)}</h3><p>{best.does}</p><p className="aa-why">{picks[0][2]}</p>
            <div className="aa-best-k"><Key href={best.href} red end="ext">Get it on {best.site}</Key><Key onClick={() => go(best.id, five)}>How to install it</Key></div></div>
        </article>
        <ul className="aa-four">{five.slice(1).map((x, n) => <li key={x.id}>
          <button type="button" className="aa-box aa-cd" onClick={() => go(x.id, five)}><span className="aa-pic">{pic(x.id, '(max-width: 600px) 100vw, 460px')}</span><span className="aa-cd-t">{tags(x)}<b>{camel(x.name)}</b><span>{picks[n + 1][2]}</span>{maker(x)}</span></button>
        </li>)}</ul>
        <p className="aa-box aa-rules"><Icon n="warn" /><span><b>First time with mods?</b> {rules}</span>{how && <Key href={'#' + how} small end="go">Show me how</Key>}</p>
      </div>
    </Section>

    {packs.length > 0 && <Section id="sets" title="Ready sets" sub="A few mods that work well together. Put them in from top to bottom, and tick each one off. The page remembers.">
      <div className="aa-mods aa-sets">{packs.map(x => { const has = of(x), got = inn.count(x.mods as string[]); return (
        <section key={x.id} className={'aa-box aa-set' + (has.length > 6 ? ' is-long' : '')} aria-label={x.name}>
          <header>{pic('pack-' + x.id, '(max-width: 970px) 100vw, 800px')}<div><h3>{x.name}</h3><p>{x.line}</p><span className={'aa-tag' + (got === has.length ? ' is-done' : '')}>{got ? `${got} of ${has.length} installed` : count(has.length)}{x.works && ' for ' + x.works.join(' and ')}</span></div></header>
          <div>
            <ol style={{ '--half': Math.ceil(has.length / 2) } as CSSProperties}>{has.map((y, n) => <li key={y.id}>
              <button type="button" className="aa-in-set" onClick={() => go(y.id, has, x)}><i>{n + 1}</i><span className="aa-pic">{pic(y.id, '132px')}</span><span><b>{camel(y.name)}</b><small>{y.does}</small></span><Icon n="go" /></button>
              <button type="button" className="aa-tick" aria-pressed={inn.has(y.id)} aria-label={y.name + ' is installed'} onClick={() => inn.toggle(y.id)}><Icon n="check" /></button>
            </li>)}</ol>
            <p className="aa-mod-warn"><Icon n="warn" /><span><b>Watch out</b>{x.clashes}</span></p>
          </div>
        </section>
      ); })}</div>
    </Section>}

    <Section id="mods" title={`All ${mods.length} mods`} sub="Sorted by what they change. Press one to see what it needs and how to install it.">
      <div className="aa-mods">
        <div className="aa-tools">
          <Search what={mods.length + ' mods'} value={q} set={setQ} />
          {versions.length > 1 && <Seg label="Your version of the game" items={[['', 'Any version'], ...versions.map(k => [k, k] as const)]} value={ver} pick={setVer} />}
        </div>
        {[...new Set(list.map(x => x.kind))].map(k => (
          <section key={k} className="aa-kind" aria-label={k}>
            <header className="aa-mods-h"><h3>{k}</h3><p>{KIND_LINES[k]}</p></header>
            <Rows of={list.filter(x => x.kind === k)}>{(x, _, wide) => (
              <button type="button" className="aa-box aa-cd" onClick={() => go(x.id, list)}>
                <span className="aa-pic">{pic(x.id, wide ? '(max-width: 600px) 100vw, 600px' : '(max-width: 600px) 100vw, 400px')}</span>
                <span className="aa-cd-t">{tags(x)}<b>{camel(x.name)}</b><span>{x.does}</span>{maker(x)}</span>
              </button>
            )}</Rows>
          </section>
        ))}
        {!list.length && <None clear={() => { setQ(''); setVer(''); }}>No mod fits that.</None>}
        <p className="aa-note aa-mods-f">Every link goes to the maker’s own page, and nothing is hosted here. The picks come from what those pages say and how many players use each mod. We have not played them all ourselves.</p>
      </div>
    </Section>

    <Sheet open={!!m} close={() => setSheet(null)} label={m ? m.name : 'Mod'} wide>{m && (
        <div className="aa-mod" ref={top}>
          <div className="aa-mod-p" key={m.id}>{pic(m.id, '(max-width: 970px) 100vw, 860px')}<div><h3>{camel(m.name)}</h3><p>{sheet.pack && <span className="aa-tag">{sheet.pack.name}: {i + 1} of {line.length}</span>}{tags(m)}<span className="aa-tag">{m.kind}</span></p></div></div>
          <div className="aa-mod-in">
            <div>
              <p className="aa-mod-d">{m.does}</p>{why && <p className="aa-why">{why}</p>}
              <div className="aa-best-k"><Key href={m.href} red end="ext">Get it on {m.site}</Key><Key pressed={inn.has(m.id)} icon="check" className={inn.has(m.id) ? 'is-done' : ''} onClick={() => inn.toggle(m.id)}>{inn.has(m.id) ? 'Installed' : 'I installed it'}</Key></div>
              <dl>
                <div><dt>Made by</dt><dd>{m.by}</dd></div>{m.version && <div><dt>Version</dt><dd>{m.version}</dd></div>}{m.rated && <div><dt>Rated</dt><dd>{m.rated}</dd></div>}
                <div><dt>Needs</dt><dd>{m.needs?.length ? m.needs.map((id, n) => <Fragment key={id}>{n > 0 && ', '}{byId[id] ? <button type="button" className="aa-mod-l" onClick={() => go(id, line.includes(byId[id]) ? line : all)}>{byId[id].name}</button> : id}</Fragment>) : 'Nothing else'}</dd></div>
              </dl>
              {m.warn && <p className="aa-mod-warn"><Icon n="warn" /><span>{m.warn}</span></p>}
            </div>
            <div><h4>How to install it</h4><Steps steps={m.install.map(s => (Array.isArray(s) ? [s[0], soft(s[1])] as const : soft(s as ReactNode)))} />
              <p className="aa-note">{STAND_IN.has(`${game}-${m.id}`) ? 'The picture is from the game. This mod has none that shows it.' : 'The picture is from the mod’s own page.'}</p></div>
          </div>
          {line.length > 1 && <BackNext label="More mods" back={line[i - 1]} next={line[i + 1]} go={x => go(x.id, line, sheet.pack)} />}
        </div>
      )}</Sheet>
  </>;
}
