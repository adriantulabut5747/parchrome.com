// /valorant/agents/<agent>: the file, the abilities, the release order and
// the other agents of the same role. Same markup as agent_page() in
// scripts/valorant-agents.py; the release rail centring was valorant-agents.js.

import { Fragment, useLayoutEffect, useRef } from 'react';
import { AGENT_ICON, AgentCard, AgentIcon, RoleImg } from './AgentBits';
import { AgentGuide } from './AgentGuide';
import { agents, pic, roleText, type Agent } from './agents';
import { Banner } from './Banner';
import { day, patchText, u, vars } from './format';
import type { Guide } from './guides/types';
import { Section } from './Section';

const NA = 'Not revealed';
const slugOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function AgentPage({ a, guide }: { a: Agent; guide?: Guide }) {
  const n = agents.length;
  const prev = a.i > 1 ? agents[a.i - 2] : null;
  const next = a.i < n ? agents[a.i] : null;
  const same = agents.filter(x => x.role === a.role);
  const me = a.name === 'Jett';
  const names = a.abilities.filter(ab => ab.key).map(ab => ab.name).join(', ');
  const when = a.patch === 'Closed beta' ? 'in the closed beta, one of the first ten' : `on ${day(a.released, true)}, ${patchText(a.patch)}`;

  const facts: Array<[string, string]> = [
    ['Real name', a.realName || NA], ['Origin', a.origin || NA], ['Role', a.role],
    ['Released', day(a.released, true)], ['Patch', a.patch],
    ...(a.act !== a.patch ? [['Act', a.act] as [string, string]] : []),
    ['Release order', `#${a.i} of ${n}`], ['Protocol number', a.number ? `Agent ${a.number}` : NA],
    ['Codename', a.codename], ['Voice (English)', a.voice || NA],
  ];

  // The release rail starts with this agent in the middle.
  const rail = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const r = rail.current;
    const cur = r?.querySelector<HTMLElement>('[aria-current="page"]');
    if (r && cur) r.scrollLeft = cur.offsetLeft - r.clientWidth / 2 + cur.offsetWidth / 2;
  }, [a]);

  let year = '';
  return (
    <>
      <Banner agent={a.slug} color={a.c1} icon={pic(`${a.slug}-icon.webp`)} title={a.name}>
        {a.role}. {guide ? 'Every ability, the clips to learn and a plan for each round.' : 'Every ability, real name, origin and release date.'}
      </Banner>
      <nav className="cb-tabs cb-tabs--many va-tray" aria-label={`${a.role}s`}>
        <a href={u('/valorant/agents/')}>{AGENT_ICON}All agents</a>
        {same.map(x => (
          <a key={x.slug} href={u(`/valorant/agents/${x.slug}`)} aria-current={x === a ? 'page' : undefined}>
            <AgentIcon a={x} size={22} lazy={false} />{x.name}
          </a>
        ))}
      </nav>

      <AgentGuide key={a.slug} a={a} g={guide}>
        <Section id="vaFileTitle" title="Agent file"
          jett={me ? 'My file. Real name, home town and the day I showed up and made everyone else look slow.'
            : `${a.name}'s file: real name, home, the patch that brought ${a.name} in and the codename Riot used. Good intel, I'd still win the duel.`}>
          <div className="va-dossier" style={vars({ '--ac': a.c1, '--ac2': a.c2 })}>
            <figure className="va-stage">
              <img className="va-stage-bg" src={u(pic(`${a.slug}-bg.webp`))} alt="" width={420} height={614} decoding="async" />
              <img className="va-stage-por" src={u(pic(`${a.slug}.webp`))} alt={`${a.name}, full portrait`} width={1000} height={a.portraitHeight} decoding="async" />
              <figcaption><span className="va-role"><RoleImg role={a.role} size={22} /></span>{a.role}</figcaption>
            </figure>
            <div className="va-file">
              <blockquote className="va-bio"><p>{a.bio}</p><cite>Riot's agent bio</cite></blockquote>
              <div className="va-roleline"><RoleImg role={a.role} size={26} /><p><b>{a.role}</b>{roleText[a.role]}</p></div>
              <dl className="va-facts">
                {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd className={v === NA ? 'va-na' : undefined}>{v}</dd></div>)}
              </dl>
            </div>
          </div>
        </Section>

        <Section id="vaAbTitle" title="Abilities"
          jett={me ? 'My kit: Cloudburst, Updraft, Tailwind and Blade Storm. Red words hurt them, white words are the tools. Try to keep up!'
            : `What every key does: ${names}. Red words hurt the enemy, white words are the tool itself. Learn it before they do.`}>
          <div className="va-abs-grid" style={vars({ '--ac': a.c1 })}>
            {a.abilities.map(ab => (
              <article key={ab.name} className={`va-ab va-ab--${ab.kind.toLowerCase()}`} id={`ability-${slugOf(ab.name)}`}>
                <div className="va-ab-top">
                  <span className="va-ab-ico"><img src={u(pic(`${a.slug}-${(ab.key || 'P').toLowerCase()}.webp`))} alt="" width={64} height={64} loading="lazy" decoding="async" /></span>
                  <div>
                    <p className="va-ab-slot">{ab.key ? <kbd>{ab.key}</kbd> : <kbd className="va-kbd-p">Passive</kbd>}{ab.kind}{ab.kind !== 'Passive' ? ' ability' : ''}</p>
                    <h3>{ab.name}</h3>
                  </div>
                </div>
                {/* Riot's ability text, already turned into our markup (bold names, red/teal effects, key words) by the page script. */}
                <div className="va-ab-desc" dangerouslySetInnerHTML={{ __html: ab.html }} />
              </article>
            ))}
          </div>
        </Section>
      </AgentGuide>

      <Section id="vaRailTitle" title="Release order"
        jett={`${a.name} joined ${when}. Here's where that sits in the whole roster. Scroll it, it's quick.`}>
        <div className="va-rail" id="vaRail" ref={rail}>
          {agents.map(x => {
            const y = x.released.slice(0, 4);
            const newYear = y !== year;
            year = y;
            return (
              <Fragment key={x.slug}>
                {newYear && <span className="va-rail-yr">{y}</span>}
                <a href={u(`/valorant/agents/${x.slug}`)} title={`${x.name} · ${day(x.released)}`} aria-current={x === a ? 'page' : undefined} style={vars({ '--ac': x.c1 })}>
                  <AgentIcon a={x} size={40} /><span>{x.name}</span>
                </a>
              </Fragment>
            );
          })}
        </div>
        <div className="va-steps">
          {prev && (
            <a className="va-step" href={u(`/valorant/agents/${prev.slug}`)}>
              <AgentIcon a={prev} size={36} /><span><small>Before {a.name}</small><b>{prev.name}</b><em>{day(prev.released)}</em></span>
            </a>
          )}
          {next && (
            <a className="va-step va-step--next" href={u(`/valorant/agents/${next.slug}`)}>
              <span><small>After {a.name}</small><b>{next.name}</b><em>{day(next.released)}</em></span><AgentIcon a={next} size={36} />
            </a>
          )}
        </div>
      </Section>

      <Section id="vaMoreTitle" title={`More ${a.role}s`} last
        jett={`The other ${a.role}s, newest first. Same job, different tricks. None of them are me, though.`}>
        <div className="va-grid va-grid--more">
          {same.slice().reverse().filter(x => x !== a).map(x => <AgentCard key={x.slug} a={x} />)}
        </div>
      </Section>
    </>
  );
}
