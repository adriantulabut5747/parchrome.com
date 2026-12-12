// The big header at the top of a Valorant page (banner() in scripts/valorant-agents.py).
import { u, vars } from './format';

export interface Fact { label: string; value: string; sub: string }

export function Banner({ kicker, title, text, color, art, icon, iconClass, facts }: {
  kicker: string; title: string; text: string; color: string; art: string; icon: string; iconClass?: string; facts: Fact[];
}) {
  return (
    <header className="cb" aria-labelledby="cbTitle" style={vars({ '--ac': color })}>
      <span className="cb-art" aria-hidden="true" style={vars({ '--art': `url('${u(art)}')` })} />
      <span className="cb-ico" aria-hidden="true"><img className={iconClass} src={u(icon)} alt="" width={160} height={160} decoding="async" /></span>
      <div className="cb-copy">
        <p className="cb-kicker">{kicker}</p>
        <h1 className="cb-title" id="cbTitle">{title}</h1>
        <p className="cb-text">{text}</p>
        <div className="cb-strip">
          {facts.map(f => <span key={f.label} className="cb-fact"><small>{f.label}</small><b>{f.value}</b><em>{f.sub}</em></span>)}
        </div>
      </div>
    </header>
  );
}
