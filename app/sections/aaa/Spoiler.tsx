// Spoilers stay covered until the visitor wants them: all of them with the switch in the bar, or one at a time. Whatever hides
// story in a Triple A game wears the same cover: a dark plate with a crossed-out eye. Nothing is blurred.
import { useState, type ReactNode } from 'react';
import { useSpoilers } from './store';
import { Icon } from './ui';

export function SpoilerSwitch() {
  const [on, set] = useSpoilers();
  return <button type="button" className="aa-spoil-key" role="switch" aria-checked={on} onClick={() => set(!on)}><Icon n={on ? 'eye' : 'hide'} />Spoilers<b>{on ? 'shown' : 'hidden'}</b></button>;
}

/** The crossed-out eye that stands in place of a picture. It fills a frame made for one (.hk-face), or is a round plate of its own. */
export const Cover = () => <span className="aa-cover" aria-hidden="true"><Icon n="hide" /></span>;

/** `what` names it without giving it away: "How the story ends". */
export function Spoiler({ what, children }: { what: string; children: ReactNode }) {
  const [all] = useSpoilers(), [one, show] = useState(false);
  if (all || one) return <div className="aa-spoil is-open">{children}</div>;
  return <button type="button" className="aa-spoil" onClick={() => show(true)}><Cover /><span><b>{what}</b>This gives away part of the story.</span><span className="aa-key"><Icon n="eye" />Show it</span></button>;
}

/** A few words inside a sentence. */
export function Hush({ children }: { children: ReactNode }) {
  const [all] = useSpoilers(), [one, show] = useState(false);
  return all || one ? <>{children}</> : <button type="button" className="aa-hush" onClick={() => show(true)}><Icon n="hide" />Show spoiler</button>;
}
