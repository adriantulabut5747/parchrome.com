// A titled block of a Valorant page with Jett's line beside the title
// (section() and JETT in scripts/valorant-maps.py).
import type { ReactNode } from 'react';
import { u } from './format';

export function JettSays({ children }: { children: ReactNode }) {
  return (
    <div className="cv-say">
      <img className="cv-face" src={u('/images/valorant/jett/face.webp')} alt="" width={44} height={44} loading="lazy" decoding="async" />
      <p><b>Jett</b>{children}</p>
    </div>
  );
}

export function Section({ id, title, jett, last, children }: { id: string; title: string; jett: ReactNode; last?: boolean; children: ReactNode }) {
  return (
    <section className={'ct-sec' + (last ? ' ct-sec--last' : '')} aria-labelledby={id}>
      <header className="ct-head">
        <h2 className="ct-title" id={id}>{title}</h2>
        <JettSays>{jett}</JettSays>
      </header>
      {children}
    </section>
  );
}
