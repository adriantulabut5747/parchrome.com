// Pieces the agent pages share (role_img, icon_img, card in scripts/valorant-agents.py).
import { cardVersion, pic, type Agent } from './agents';
import { day, patchText, u, vars } from './format';

export const AGENT_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4.5 21c0-4.1 3.4-7 7.5-7s7.5 2.9 7.5 7" /></svg>
);

export function RoleImg({ role, size = 20 }: { role: string; size?: number }) {
  return <img src={u(pic(`role-${role.toLowerCase()}.webp`))} alt="" width={size} height={size} loading="lazy" decoding="async" />;
}

export function AgentIcon({ a, size = 40, lazy = true }: { a: Agent; size?: number; lazy?: boolean }) {
  return <img src={u(pic(`${a.slug}-icon.webp`))} alt="" width={size} height={size} loading={lazy ? 'lazy' : undefined} decoding="async" />;
}

export function AgentCard({ a, newest = false, hidden = false }: { a: Agent; newest?: boolean; hidden?: boolean }) {
  return (
    <a className="va-card" href={u(`/valorant/agents/${a.slug}`)} data-role={a.role.toLowerCase()} data-name={a.name.toLowerCase()} data-i={a.i}
      style={vars({ '--ac': a.c1, '--ac2': a.c2 })} hidden={hidden}>
      <span className="va-pic">
        <img className="va-bgtxt" src={u(pic(`${a.slug}-bg.webp`))} alt="" width={420} height={614} loading="lazy" decoding="async" />
        <img className="va-por" src={u(pic(`${a.slug}-card.webp?v=${cardVersion}`))} alt="" width={480} height={640} loading="lazy" decoding="async" />
        <span className="va-role" title={a.role}><RoleImg role={a.role} /></span>
        {newest && <span className="va-new">Newest</span>}
      </span>
      <span className="va-plate">
        <span className="va-head">
          <span className="va-name"><b>{a.name}</b><small>{a.role}</small></span>
          <span className="va-date"><b>{day(a.released)}</b>{patchText(a.patch)}</span>
        </span>
        <span className="va-abs" aria-hidden="true">
          {a.abilities.filter(ab => ab.key).map(ab => (
            <img key={ab.key} src={u(pic(`${a.slug}-${ab.key.toLowerCase()}.webp`))} alt="" width={24} height={24} loading="lazy" decoding="async" />
          ))}
        </span>
      </span>
    </a>
  );
}
