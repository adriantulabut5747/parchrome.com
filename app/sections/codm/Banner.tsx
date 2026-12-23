// The big header at the top of each CODM page ("Target lock", Oct 29 2026; look = codm-banner.css).
// Its count fact comes from the page, which has the data; its season fact is the live season.
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { liveSeason, type SeasonEvent } from './seasonData';
import { u } from './util';

const NBSP = ' ';

/** An outlined icon in the banner's corner (24x24 SVG paths). */
export const Icon = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 24 24">{children}</svg>;
/** A gun picture in the banner's corner. */
export const GunIcon = ({ src }: { src: string }) => <img src={u(src)} alt="" decoding="async" />;

function SeasonFact() {
  const [s, setS] = useState<SeasonEvent | null>(null);
  useEffect(() => {
    let live = true;
    liveSeason().then(x => live && setS(x));
    return () => { live = false; };
  }, []);
  const days = s ? Math.ceil((+s.end - Date.now()) / 864e5) : 0;
  if (!s || days <= 0) return <span className="cb-fact" id="cbSeason" hidden><small>Season</small><b></b><em></em></span>;
  return (
    <span className="cb-fact" id="cbSeason">
      <small>{s.num ? 'Season ' + s.num : 'Season'}</small>
      <b>{s.title || s.name}</b>
      {/* .cb-end = the end date, hidden on phones (one compact row there) */}
      <em><i>{days}d left</i><span className="cb-end"> · ends {s.est ? 'around ' : ''}{s.end.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span></em>
    </span>
  );
}

export function Banner({ icon, title, text, label, count, sub, seasonFirst }: {
  icon: ReactNode; title: string; text: string; label: string; count?: ReactNode; sub?: ReactNode; seasonFirst?: boolean;
}) {
  const fact = <span className="cb-fact"><small>{label}</small><b id="cbCount">{count ?? NBSP}</b><em id="cbCountSub">{sub ?? NBSP}</em></span>;
  return (
    <header className="cb" aria-labelledby="cbTitle">
      <span className="cb-art" aria-hidden="true"></span>{' '}
      <span className="cb-ico" aria-hidden="true">{icon}</span>{' '}
      <div className="cb-copy">
        <p className="cb-kicker">Call of Duty: Mobile</p>
        <h1 className="cb-title" id="cbTitle">{title}</h1>
        <p className="cb-text">{text}</p>
        <div className="cb-strip">
          {seasonFirst ? <><SeasonFact />{' '}{fact}</> : <>{fact}{' '}<SeasonFact /></>}
        </div>
      </div>
    </header>
  );
}
