// /valorant/maps/<map>: the minimap with its callouts, how to play it, how
// its mode works and the map file. Same markup as map_page() in
// scripts/valorant-maps.py; the callout lighting, the pool badge and the tray
// scroll were valorant-maps.js.

import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { u } from './format';
import { MapBanner, type MapFact } from './MapBits';
import { MAP_ICON, mapPic, maps, modeInfo, modeName, useRankedPool, when, type CalloutGroup, type VMap } from './maps';
import { Section } from './Section';

const groupCode = (title: string) => (/^[ABC] site$/.test(title) ? title[0] : title);

// Sites and spawns always show on the map (a letter, two faint words); every other callout only while picked.
function Pin({ group, label, keyName, spot, on }: { group: string; label: string; keyName: string; spot: string[]; on: boolean }) {
  const [l, t, pu, pv] = spot;
  const at: Record<string, string> = { left: l + '%', top: t + '%' };
  const big = { ...at, '--u': pu, '--v': pv } as CSSProperties; // valorant-maps.css keeps these inside the map
  const cls = (extra: string) => 'vm-pin' + extra + (on ? ' is-on' : '');
  if ('ABC'.includes(group) && group.length === 1 && label === `${group} Site`)
    return <span className={cls(' vm-pin--site')} data-c={keyName} style={big}><b>{group}</b></span>;
  if (label === 'Attacker Spawn' || label === 'Defender Spawn') {
    const atk = label[0] === 'A';
    return <span className={cls(atk ? ' vm-pin--atk' : ' vm-pin--def')} data-c={keyName} style={big}><span>{atk ? 'Attack' : 'Defend'}</span></span>;
  }
  return <span className={cls('')} data-c={keyName} style={at as CSSProperties}><i></i><span>{label}</span></span>;
}

function Callouts({ m, groups }: { m: VMap; groups: CalloutGroup[] }) {
  // Hover or focus a name to light its spots; a click keeps it lit (phones: the only way).
  const [hover, setHover] = useState<string | null>(null);
  const [kept, setKept] = useState<string | null>(null);
  const lit = hover ?? kept;
  const all = groups.flatMap(g => g.items);
  const placed = all.some(c => c.spots.length);
  const n = all.reduce((k, c) => k + Math.max(c.spots.length, 1), 0);
  const off = placed ? all.filter(c => !c.spots.length).length : 0;
  return (
    <div className="vm-co" id="vmCallouts">
      <div className="vm-mapbox">
        <div className="vm-map">
          <img src={u(mapPic(`${m.slug}-minimap.webp`))} alt={`${m.name} minimap`} width={1024} height={1024} loading="lazy" decoding="async" />
          {groups.map(g => g.items.map(c => c.spots.map((s, i) => (
            <Pin key={c.key + i} group={groupCode(g.title)} label={c.label} keyName={c.key} spot={s} on={lit === c.key} />
          ))))}
        </div>
      </div>
      <div className="vm-colist">
        <p className="vm-count"><b>{n}</b> callouts{off ? ` · ${off} not drawn: ${off === 1 ? 'its spot' : 'their spots'} in the game data ${off === 1 ? "doesn't" : "don't"} match this minimap` : ''}</p>
        {groups.map(g => (
          <div key={g.title} className="vm-cg">
            <h3>{g.title}</h3>
            <ul>
              {g.items.map(c => (
                <li key={c.label}>
                  {c.spots.length ? (
                    <button type="button" data-c={c.key} className={lit === c.key ? 'is-on' : undefined}
                      aria-pressed={kept === c.key ? 'true' : undefined}
                      onMouseEnter={() => setHover(c.key)} onFocus={() => setHover(c.key)}
                      onMouseLeave={() => setHover(null)} onBlur={() => setHover(null)}
                      onClick={() => setKept(k => (k === c.key ? null : c.key))}>{c.label}</button>
                  ) : <span>{c.label}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MapPage({ m }: { m: VMap }) {
  const live = useRankedPool();
  const same = maps.filter(o => o.mode === m.mode);
  const comp = m.mode === 'competitive';
  const name = m.name;
  const inPool = live ? live.has(name) : undefined;

  const facts: MapFact[] = [];
  if (comp) facts.push({ label: 'Sites', value: m.sites.replace(' sites', ''), sub: `${m.sites.replace(' sites', '').split('/').length} sites` });
  else facts.push({ label: 'Mode', value: m.kind || modeName(m), sub: m.place || '' });
  if (when(m)) facts.push({ label: 'Released', value: when(m), sub: /^\d/.test(m.patch || '') ? `Patch ${m.patch}` : m.patch || '' });
  if (comp) facts.push({
    label: 'Ranked pool', value: inPool === undefined ? ' ' : inPool ? 'In the pool' : 'Out', sub: 'Live from the game',
    attrs: { id: 'vmPool', 'data-pool': name, 'data-state': inPool === undefined ? undefined : inPool ? 'in' : 'out', hidden: inPool === undefined },
  });

  // The tray of maps scrolls itself so this map's tab is in view (Ascent sits far right).
  const tray = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    // Again once the web fonts are in, since they change the tabs' widths (today's
    // page measured before that, so it stopped short of the middle).
    const centre = () => {
      const here = tray.current?.querySelector<HTMLElement>(':scope > [aria-current="page"]');
      if (here) here.parentElement!.scrollLeft = here.offsetLeft - (here.parentElement!.clientWidth - here.offsetWidth) / 2;
    };
    centre();
    let on = true;
    document.fonts?.ready.then(() => on && centre());
    return () => { on = false; };
  }, [m]);

  const groups = m.callouts;
  const placed = groups.some(g => g.items.some(c => c.spots.length));
  const g = m.guide;
  const infoKey = m.mode === 'tdm' ? 'tdm' : m.slug === 'skirmish' ? 'skirmish' : null;

  const rows: Array<[string, string]> = [['Mode', m.kind || modeName(m)]];
  if (m.place) rows.push(['Location', m.place]);
  if (m.coordinates) rows.push(['In-game coordinates', m.coordinates]);
  if (m.real) rows.push(['Real coordinates', m.real]);
  if (m.sites) rows.push(['Sites', m.sites]);
  if (when(m)) rows.push(['Released', when(m)]);
  if (m.patch) rows.push(['Patch', m.patch]);
  if (comp) rows.push(['Codename', m.codename]);
  if (m.feature) rows.push(['Known for', m.feature]);

  return (
    <>
      <MapBanner kicker="Valorant maps" title={name} text={m.blurb} art={mapPic(`${m.slug}.webp`)}
        icon={m.minimap ? mapPic(`${m.slug}-minimap.webp`) : MAP_ICON} facts={facts} />
      <nav className="cb-tabs cb-tabs--many" aria-label={`${modeName(m)} maps`} ref={tray}>
        <a href={u('/valorant/maps/')}>{MAP_ICON}All maps</a>
        {same.map(o => <a key={o.slug} href={u(`/valorant/maps/${o.slug}`)} aria-current={o === m ? 'page' : undefined}>{o.name}</a>)}
      </nav>

      {groups.length ? (
        <Section id="vmCoTitle" title="Callouts"
          jett={placed ? "Hover a callout in the list to find it on the map, or tap it on your phone. Learn these and nobody has to yell 'over there'!"
            : `Every callout name the game gives ${name}. The files don't say where each one is, so learn them by playing. Fast learner? Like me.`}>
          <Callouts key={m.slug} m={m} groups={groups} />
        </Section>
      ) : m.minimap ? (
        <Section id="vmCoTitle" title="Minimap" jett={`The whole of ${name} from above. No callouts in the game files for this one, so point and shout.`}>
          <div className="vm-mapbox vm-mapbox--solo"><div className="vm-map"><img src={u(mapPic(`${m.slug}-minimap.webp`))} alt={`${name} minimap`} width={1024} height={1024} loading="lazy" decoding="async" /></div></div>
        </Section>
      ) : null}

      {g && (
        <Section id="vmGuideTitle" title={`How to play ${name}`} jett={`Attack and defend tips for every site, plus the tricks ${name} hides. Read fast, I'm already on site!`}>
          <p className="vm-intro">{g.intro}</p>
          <div className="vm-guide">
            <div className="vm-tricks"><h3>Map tricks</h3><ul>{g.tricks.map(t => <li key={t}>{t}</li>)}</ul></div>
            <div className="vm-sites">
              {g.sites.map(s => {
                const big = s.name.length === 1;
                return (
                  <article key={s.name} className="vm-site">
                    <h3>{big && <b>{s.name}</b>}{big ? 'Site' : s.name}</h3>
                    {(['attack', 'defend'] as const).filter(k => s[k]?.length).map(k => (
                      <div key={k} className={`vm-side vm-side--${k}`}><h4>{k === 'attack' ? 'Attack' : 'Defend'}</h4><ul>{s[k]!.map(t => <li key={t}>{t}</li>)}</ul></div>
                    ))}
                  </article>
                );
              })}
            </div>
          </div>
        </Section>
      )}

      {infoKey && (
        <Section id="vmModeTitle" title={`How ${m.kind || modeName(m)} works`} jett="The mode in one breath. Then go get some kills, I'll be right behind you. Okay, in front.">
          <p className="vm-note">{modeInfo[infoKey]}</p>
        </Section>
      )}

      <Section id="vmFactsTitle" title="Map file" last
        jett={`Where ${name} is, when it dropped and what Riot called it in the game files. Loading-screen trivia, you're welcome.`}>
        <dl className="vm-facts">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </Section>
    </>
  );
}
