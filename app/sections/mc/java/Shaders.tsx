// /minecraft/java/shaders: the shaders from /mc-shaders.json with a search and look chips. Shaders
// on Modrinth get their live downloads and the PC their author says they need (one request for all).
// Then Modrinth's ten most downloaded shaders, live, and how to install one.
import { useEffect, useState } from 'react';
import { BoardBody, Chips, Empty, Fail, ModCard, SearchBar, compact, dots, favicon, modrinthTop, two, useJson, StRow, type Hit } from '../hub/parts';
import { JavaPage } from './JavaPage';

interface Shader { name: string; by?: string; desc: string; img: string; tags: string[]; href: string; modrinth?: string; site?: string; source?: string }
interface Data { tags: Record<string, string>; shaders: Shader[] }

const API = 'https://api.modrinth.com/v2/';
// Modrinth's performance categories for shaders, lightest first.
const TIERS = ['potato', 'low', 'medium', 'high', 'screenshot'];
const TIER_LABEL: Record<string, string> = { potato: 'Any PC', low: 'Low-end PC', medium: 'Mid-range PC', high: 'High-end PC', screenshot: 'Screenshots' };
// Authors often tick a range; their main categories say which tier the shader is built for, so
// those win. Extra categories are only a fallback.
const lightest = (cats: string[]) => TIERS.find(t => cats.includes(t)) || '';
const tier = (main?: string[], extra?: string[]) => lightest(main || []) || lightest(extra || []);

interface Live { downloads: number; tier: string }

function ShaderList() {
  const data = useJson<Data>('/mc-shaders.json');
  const [q, setQ] = useState('');
  const [active, setActive] = useState('all');
  const [live, setLive] = useState<Record<string, Live>>({});
  useEffect(() => {
    const slugs = data ? data.shaders.filter(p => p.modrinth).map(p => p.modrinth!) : [];
    if (!slugs.length) return;
    let on = true;
    fetch(API + 'projects?ids=' + encodeURIComponent(JSON.stringify(slugs)))
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((projects: { slug: string; downloads: number; categories?: string[]; additional_categories?: string[] }[]) => {
        if (on) setLive(Object.fromEntries(projects.map(p => [p.slug, { downloads: p.downloads, tier: tier(p.categories, p.additional_categories) }])));
      }, () => {});
    return () => { on = false; };
  }, [data]);

  const list = data ? data.shaders : [];
  const tags = data ? data.tags : {};
  const liveOf = (p: Shader) => (p.modrinth ? live[p.modrinth] : undefined);
  // The search reads the card's text as it shows, so once Modrinth answers "low-end" finds light shaders.
  const text = (p: Shader, i: number) => {
    const l = liveOf(p);
    return two(i) + (l?.tier ? TIER_LABEL[l.tier] : '') + p.name + (p.by ? 'by ' + p.by : '') + p.desc +
      (l ? compact.format(l.downloads) + ' downloads' : '') + p.tags.map(t => tags[t] || t).join('') + (p.modrinth ? 'Modrinth' : p.source);
  };
  const needle = q.trim().toLowerCase();
  const hitQ = list.map((p, i) => !needle || text(p, i).toLowerCase().includes(needle));
  const n = (t: string) => list.filter((p, i) => hitQ[i] && (t === 'all' || p.tags.includes(t))).length;
  const shown = n(active);
  return (
    <>
      <SearchBar id="shFind" label="Search shaders" placeholder="BSL, horror, low-end" value={q} onChange={setQ} countId="shCount"
        count={!data ? '' : shown === list.length ? list.length + ' shaders' : shown + ' of ' + list.length + ' shaders'} />
      <Chips id="shChips" label="Filter shaders" active={active} onPick={setActive}
        chips={!data ? [] : ['all', ...Object.keys(tags)].map(t => ({ key: t, label: t === 'all' ? 'All' : tags[t], n: n(t), disabled: !n(t) && t !== active }))} />
      <div className="mch-mods mch-mods--grid mch-mods--cards" id="shGrid" style={{ '--cols': '5' } as React.CSSProperties}>
        {data === false && <Fail what="shader list" />}
        {list.map((p, i) => {
          const l = liveOf(p);
          return (
            <ModCard key={p.name} href={p.href} img={p.img} rank={two(i)} name={p.name} by={p.by} desc={p.desc} mr={p.modrinth}
              hidden={!(hitQ[i] && (active === 'all' || p.tags.includes(active)))}
              media={<span className="mch-tier" data-tier={l?.tier || undefined} hidden={!l?.tier}>{l?.tier ? TIER_LABEL[l.tier] : ''}</span>}
              tags={dots([...(l ? [compact.format(l.downloads) + ' downloads'] : []), ...p.tags.map(t => tags[t] || t)])}
              site={favicon(p.modrinth ? 'modrinth.com' : p.site || '')} source={p.modrinth ? 'Modrinth' : p.source || ''} />
          );
        })}
      </div>
      <Empty id="sh" noun="shaders" q={q} hidden={!data || shown > 0} onReset={() => { setQ(''); setActive('all'); }} />
    </>
  );
}

function ShaderBoard() {
  const res = useJson<{ hits: Hit[] }>(modrinthTop('shader'));
  return (
    <BoardBody hits={res === null ? null : res ? res.hits : false}>
      {list => list.map((h, i) => {
        const t = tier(h.display_categories, h.categories);
        return <StRow key={h.slug} h={h} i={i} type="shader" sub={h.author} max={list.length ? list[0].downloads : 1}
          mode={t ? <span className="mch-tier is-inline" data-tier={t}>{TIER_LABEL[t]}</span> : '\u2014'} />;
      })}
    </BoardBody>
  );
}

export function Shaders() {
  return (
    <JavaPage sub="Shaders." sora>
      <div className="mch-ch mch-ch--surface" id="ch-shaders" role="region" aria-label="Shaders">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-shaders" aria-labelledby="mc-shaders-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-shaders-t">
                  Curated{' '}
                  <em>shaders.</em>
                </h3>
                <p className="mch-sec-sub">Shaders add real lighting, shadows and reflections on top of vanilla. Filter by look; the tier on each card is the PC the shader author says it needs, from Modrinth.</p>
              </div>
            </header>
            <ShaderList />
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--play" id="ch-shaderhelp" role="region" aria-label="Most downloaded on Modrinth">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-modrinth" aria-labelledby="mc-modrinth-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-modrinth-t">
                  Most downloaded on{' '}
                  <em>Modrinth.</em>
                </h3>
                <p className="mch-sec-sub">The ten most downloaded shaders of all time, pulled from Modrinth when you open the page.</p>
              </div>
              <span className="mch-sec-meta">
                <i className="mch-live" aria-hidden="true" />
                Live
              </span>
            </header>
            <div className="mch-standings mch-standings--mr" role="table" aria-label="Most downloaded shaders on Modrinth">
              <div className="mch-st-head" role="row">
                <span role="columnheader">#</span>
                <span role="columnheader">Shader</span>
                <span role="columnheader" className="mch-st-mode">Runs on</span>
                <span role="columnheader">Downloads</span>
                <span role="columnheader" className="mch-st-when">Updated</span>
              </div>
              <ShaderBoard />
            </div>
            <div className="mch-panel-foot mch-mr-foot">
              <a className="art-all" href="https://modrinth.com/shaders?s=downloads" target="_blank" rel="noopener">
                All shaders on Modrinth
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 4h6v6M20 4l-9 9M10 6H4v14h14v-6" />
                </svg>
              </a>
            </div>
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--solid mch-ch--cont" id="ch-shaderinstall" role="region" aria-label="Install a shader">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-install" aria-labelledby="mc-install-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-install-t">
                  Install a{' '}
                  <em>shader.</em>
                </h3>
                <p className="mch-sec-sub">Java needs a shader loader first. Pick one, then add packs.</p>
              </div>
            </header>
            <div className="mch-vs">
              <a className="mch-vs-col is-pick" href="https://www.irisshaders.dev/download" target="_blank" rel="noopener">
                <img src="https://www.google.com/s2/favicons?domain=irisshaders.dev&sz=128" alt="" loading="lazy" />
                {' '}
                <h4>Iris</h4>
                <ul>
                  <li>Runs with Sodium, so frame rates are usually higher.</li>
                  <li>One installer sets up Iris and Sodium together.</li>
                  <li>All 18 Modrinth shaders on this page list Iris support.</li>
                </ul>
                {' '}
                <span className="mch-launcher-go">
                  Get Iris
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 4h6v6M20 4l-9 9M10 6H4v14h14v-6" />
                  </svg>
                </span>
              </a>
              {' '}
              <a className="mch-vs-col" href="https://optifine.net/downloads" target="_blank" rel="noopener">
                <img src="https://www.google.com/s2/favicons?domain=optifine.net&sz=128" alt="" loading="lazy" />
                {' '}
                <h4>OptiFine</h4>
                <ul>
                  <li>Works on its own, without a mod loader.</li>
                  <li>Adds zoom, connected textures and more video settings.</li>
                  <li>Slower than Iris and Sodium in most worlds.</li>
                </ul>
                {' '}
                <span className="mch-launcher-go">
                  Get OptiFine
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 4h6v6M20 4l-9 9M10 6H4v14h14v-6" />
                  </svg>
                </span>
              </a>
            </div>
            <ol className="mch-steps">
              <li>
                <b>Install the loader</b>
                <p>Run the Iris installer, or the OptiFine installer, and start the game with that profile.</p>
              </li>
              <li>
                <b>Add the shader</b>
                <p>Options, Video Settings, Shader Packs, then Open Shader Pack Folder. Drop the .zip in. Keep it zipped.</p>
              </li>
              <li>
                <b>Turn it on</b>
                <p>Pick the shader in the same list and press Apply. Lower the shader settings there if the frame rate drops.</p>
              </li>
            </ol>
          </section>
        </div>
      </div>
    </JavaPage>
  );
}
