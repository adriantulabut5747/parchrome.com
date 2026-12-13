// /minecraft/java/resource-packs: the packs from /mc-packs.json in one grid per category, with a
// search and category chips; Modrinth's ten most downloaded packs, live; then how to install one.
import { useState } from 'react';
import { BoardBody, Chips, Empty, Fail, ModCard, SearchBar, favicon, modrinthTop, two, useJson, StRow, type Hit } from '../hub/parts';
import { JavaPage } from './JavaPage';

interface Pack { name: string; by?: string; desc: string; img: string; cat: string; source: string; site: string; href: string }
interface Data { categories: { key: string; label: string; sub: string }[]; packs: Pack[] }

function PackList() {
  const data = useJson<Data>('/mc-packs.json');
  const [q, setQ] = useState('');
  const [active, setActive] = useState('all');
  const packs = data ? data.packs : [];
  const cats = data ? data.categories.filter(c => packs.some(p => p.cat === c.key)) : [];
  const needle = q.trim().toLowerCase();
  // the search reads the card's whole text, as it shows
  const hit = (p: Pack, i: number, label: string) => !needle || (two(i) + p.name + (p.by ? 'by ' + p.by : '') + p.desc + label + p.source).toLowerCase().includes(needle);
  const mine = (key: string) => packs.filter(p => p.cat === key);
  const n = (c: { key: string; label: string }) => mine(c.key).filter((p, i) => hit(p, i, c.label)).length;
  const total = cats.reduce((t, c) => t + n(c), 0);
  const shown = cats.reduce((t, c) => t + (active === 'all' || active === c.key ? n(c) : 0), 0);
  const reset = () => {
    setQ('');
    setActive('all');
    document.getElementById('packFind')?.focus();
  };
  return (
    <>
      <SearchBar id="packFind" label="Search resource packs" placeholder="Leaves, villagers, x-ray" value={q} onChange={setQ} countId="packCount"
        count={!data ? '' : shown === packs.length ? packs.length + ' packs' : shown + ' of ' + packs.length + ' packs'} />
      <Chips id="packChips" label="Filter packs" attr="cat" active={active} onPick={setActive}
        chips={!data ? [] : [{ key: 'all', label: 'All', n: total }, ...cats.map(c => ({ key: c.key, label: c.label, n: n(c), disabled: !n(c) && active !== c.key }))]} />
      <div id="packGroups">
        {data === false && <Fail what="pack list" />}
        {cats.map(c => (
          <section key={c.key} className="mch-pgroup" id={'cat-' + c.key} aria-labelledby={'cat-' + c.key + '-t'} hidden={!(active === 'all' || active === c.key) || !n(c)}>
            <header className="mch-pgroup-head"><h4 id={'cat-' + c.key + '-t'}>{c.label}<span data-n="">{n(c)}</span></h4><p>{c.sub}</p></header>
            <div className="mch-mods mch-mods--grid mch-mods--cards" style={{ '--cols': 5 } as React.CSSProperties}>
              {mine(c.key).map((p, i) => (
                <ModCard key={p.name} href={p.href} img={p.img} rank={two(i)} name={p.name} by={p.by} desc={p.desc} tags={c.label}
                  site={favicon(p.site)} source={p.source} hidden={!hit(p, i, c.label)} />
              ))}
            </div>
          </section>
        ))}
      </div>
      <Empty id="pack" noun="packs" q={q} hidden={!data || shown > 0} onReset={reset} reset="Clear search" />
    </>
  );
}

// Modrinth lists language packs (locale) and add-ons for mods (modded) as resource packs too: not
// what this page is about, so it asks for 25 and keeps the first 10 of the rest.
const RES = /^(\d+x\+?|8x-|512x\+)$/;
const LABEL: Record<string, string> = { 'vanilla-like': 'Vanilla-like', 'core-shaders': 'Core shaders', gui: 'GUI' };
function style(cats: string[]) {
  const res = cats.filter(c => RES.test(c));
  const rest = cats.filter(c => c !== 'minecraft' && !RES.test(c)).slice(0, 2).map(c => LABEL[c] || c.charAt(0).toUpperCase() + c.slice(1));
  if (res.length === 1) rest.unshift(res[0]); // one resolution is worth showing; a pack listing all of them says "any"
  return rest.join(' · ');
}

function PackBoard() {
  const res = useJson<{ hits: Hit[] }>(modrinthTop('resourcepack', 'downloads', 25));
  const hits = res && res.hits.filter(h => !(h.categories || []).some(c => c === 'locale' || c === 'modded')).slice(0, 10);
  return (
    <BoardBody hits={res === null ? null : hits || false}>
      {list => list.map((h, i) => <StRow key={h.slug} h={h} i={i} type="resourcepack" sub={h.description} mode={style(h.categories || [])} max={list.length ? list[0].downloads : 1} />)}
    </BoardBody>
  );
}

export function ResourcePacks() {
  return (
    <JavaPage sub="Packs." sora>
      <div className="mch-ch mch-ch--surface" id="ch-packs" role="region" aria-label="Resource packs">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-packs" aria-labelledby="mc-packs-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-packs-t">
                  Curated{' '}
                  <em>resource packs.</em>
                </h3>
                <p className="mch-sec-sub">Resource packs change how the game looks and sounds, not how it plays. Grouped by what they change: filter to one group or search them all.</p>
              </div>
            </header>
            <PackList />
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--play" id="ch-packhelp" role="region" aria-label="Most downloaded on Modrinth">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-modrinth" aria-labelledby="mc-modrinth-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-modrinth-t">
                  Most downloaded on{' '}
                  <em>Modrinth.</em>
                </h3>
                <p className="mch-sec-sub">The ten resource packs with the most downloads of all time, pulled from Modrinth when you open the page.</p>
              </div>
              <span className="mch-sec-meta">
                <i className="mch-live" aria-hidden="true" />
                Live
              </span>
            </header>
            <div className="mch-standings mch-standings--mr" role="table" aria-label="Most downloaded resource packs on Modrinth">
              <div className="mch-st-head" role="row">
                <span role="columnheader">#</span>
                <span role="columnheader">Pack</span>
                <span role="columnheader" className="mch-st-mode">Style</span>
                <span role="columnheader">Downloads</span>
                <span role="columnheader" className="mch-st-when">Updated</span>
              </div>
              <PackBoard />
            </div>
            <div className="mch-panel-foot mch-mr-foot">
              <a className="art-all" href="https://modrinth.com/resourcepacks?s=downloads" target="_blank" rel="noopener">
                All resource packs on Modrinth
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 4h6v6M20 4l-9 9M10 6H4v14h14v-6" />
                </svg>
              </a>
            </div>
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--solid mch-ch--cont" id="ch-packinstall" role="region" aria-label="Install a pack">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-install" aria-labelledby="mc-install-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-install-t">
                  Install a{' '}
                  <em>pack.</em>
                </h3>
                <p className="mch-sec-sub">Three steps on Java Edition, then put them in the right order.</p>
              </div>
            </header>
            <ol className="mch-steps">
              <li>
                <b>Download the .zip</b>
                <p>Keep it zipped. Minecraft reads the .zip file as it is.</p>
              </li>
              <li>
                <b>Open the pack folder</b>
                <p>Options, then Resource Packs, then Open Pack Folder. Drop the .zip in there.</p>
              </li>
              <li>
                <b>Select it</b>
                <p>Back in the game, click the pack to move it to the Selected side, then press Done.</p>
              </li>
            </ol>
            <div className="mch-order">
              <div className="mch-order-text">
                <h4>Order matters</h4>
                <p>Packs higher in the Selected list win. When two packs change the same texture, you see the one on top.</p>
                <p>Put small packs (a new lantern, better leaves) above your full pack, or the full pack will cover them.</p>
              </div>
              <ol className="mch-order-list" aria-label="Example Selected list, top first">
                <li>
                  <span>Better Lanterns</span>
                  <small>Tweak, wins over both</small>
                </li>
                <li>
                  <span>Stay True</span>
                  <small>Foliage</small>
                </li>
                <li>
                  <span>Faithless</span>
                  <small>Full pack, fills in the rest</small>
                </li>
                <li className="is-default">
                  <span>Default</span>
                  <small>Always last</small>
                </li>
              </ol>
            </div>
          </section>
        </div>
      </div>
    </JavaPage>
  );
}
