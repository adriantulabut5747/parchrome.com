// /valorant/agents/<agent>: the guide when there is one (AgentGuide.tsx), or else what every ability does, then a short agent file.
import { AGENT_ICON, AgentIcon, RoleImg } from './AgentBits';
import { AgentGuide } from './AgentGuide';
import { agents, pic, roleText, type Agent } from './agents';
import { Banner } from './Banner';
import { day, patchText, u, vars } from './format';
import type { Guide } from './guides/types';
import { Section, useTray } from './Section';

export function AgentPage({ a, guide }: { a: Agent; guide?: Guide }) {
  const tray = useTray(a);
  return (
    <>
      <Banner agent={a.slug} color={a.c1} icon={pic(`${a.slug}-icon.webp`)} title={a.name}>
        {a.role}. {guide ? 'How to play, the lineups to learn and a plan for each round.' : 'What every ability does, and who they are.'}
      </Banner>
      <nav className="cb-tabs cb-tabs--many va-tray" aria-label={`${a.role}s`} ref={tray}>
        <a href={u('/valorant/agents/')}>{AGENT_ICON}All agents</a>
        {agents.filter(x => x.role === a.role).map(x => (
          <a key={x.slug} href={u(`/valorant/agents/${x.slug}`)} aria-current={x === a ? 'page' : undefined}>
            <AgentIcon a={x} size={22} lazy={false} />{x.name}
          </a>
        ))}
      </nav>
      {guide ? <AgentGuide key={a.slug} a={a} g={guide}><AgentFile a={a} /></AgentGuide> : <><Abilities a={a} /><AgentFile a={a} /></>}
    </>
  );
}

function Abilities({ a }: { a: Agent }) {
  return (
    <Section id="vaAbTitle" title="Abilities"
      jett={a.name === 'Jett' ? 'My kit: Cloudburst, Updraft, Tailwind and Blade Storm. Red words hurt them, white words are the tools. Try to keep up!'
        : 'Red words hurt the enemy, white words are the tool itself. Learn it before they do.'}>
      <div className="va-abs-grid" style={vars({ '--ac': a.c1 })}>
        {a.abilities.map(ab => (
          <article key={ab.name} className={`va-ab va-ab--${ab.kind.toLowerCase()}`}>
            <div className="va-ab-top">
              <span className="va-ab-ico"><img src={u(pic(`${a.slug}-${(ab.key || 'P').toLowerCase()}.webp`))} alt="" width={64} height={64} loading="lazy" decoding="async" /></span>
              <div>
                <p className="va-ab-slot">{ab.key ? <kbd>{ab.key}</kbd> : <kbd className="va-kbd-p">Passive</kbd>}{ab.key && `${ab.kind} ability`}</p>
                <h3>{ab.name}</h3>
              </div>
            </div>
            {/* Riot's ability text, already turned into our markup (bold names, red/teal effects, key words) by the page script. */}
            <div className="va-ab-desc" dangerouslySetInnerHTML={{ __html: ab.html }} />
          </article>
        ))}
      </div>
    </Section>
  );
}

function AgentFile({ a }: { a: Agent }) {
  const facts = [
    ['Real name', a.realName], ['From', a.origin], ['Released', `${day(a.released, true)}, ${patchText(a.patch)}`], ['Codename', a.codename], ['English voice', a.voice],
  ].filter(([, v]) => v);
  return (
    <Section id="vaFileTitle" title="Agent file" last>
      <div className="ag-file" style={vars({ '--ac': a.c1, '--ac2': a.c2 })}>
        <figure className="va-stage">
          <img className="va-stage-bg" src={u(pic(`${a.slug}-bg.webp`))} alt="" width={420} height={614} loading="lazy" decoding="async" />
          <img className="va-stage-por" src={u(pic(`${a.slug}.webp`))} alt={`${a.name}, full portrait`} width={1000} height={a.portraitHeight} loading="lazy" decoding="async" />
        </figure>
        <div>
          <p className="ag-bio">{a.bio}</p>
          <p className="ag-role"><RoleImg role={a.role} size={28} /><span><b>{a.role}</b> {roleText[a.role]}</span></p>
          <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
    </Section>
  );
}
