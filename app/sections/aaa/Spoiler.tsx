// Spoilers stay shut until the visitor wants them: all of them with the switch in the bar, or one at a time.
import { useState, type ReactNode } from 'react';
import { useSpoilers } from './store';
import { Icon } from './ui';

export function SpoilerSwitch() {
  const [on, set] = useSpoilers();
  return <button type="button" className="aa-spoil-key" role="switch" aria-checked={on} onClick={() => set(!on)}><Icon n={on ? 'eye' : 'hide'} />Spoilers<b>{on ? 'shown' : 'hidden'}</b></button>;
}

/** `what` names it without giving it away: "How the story ends". */
export function Spoiler({ what, children }: { what: string; children: ReactNode }) {
  const [all] = useSpoilers(), [one, show] = useState(false);
  if (all || one) return <div className="aa-spoil is-open">{children}</div>;
  return <div className="aa-spoil"><Icon n="hide" /><p><b>{what}</b>This gives away part of the story.</p><button type="button" className="aa-key" onClick={() => show(true)}>Show it</button></div>;
}

/** A few words inside a sentence. */
export function Hush({ children }: { children: ReactNode }) {
  const [all] = useSpoilers(), [one, show] = useState(false);
  return all || one ? <>{children}</> : <button type="button" className="aa-hush" onClick={() => show(true)}>Show spoiler</button>;
}
