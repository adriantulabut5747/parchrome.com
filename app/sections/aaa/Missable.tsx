// The warning that stands before anything a player can lose for good.
import type { ReactNode } from 'react';
import { Icon } from './ui';

/** `title` says what can be lost, `before` the moment it is gone ("you finish Meltdown"), the text what to do about it. */
export const Missable = ({ title, before, children }: { title: string; before?: string; children?: ReactNode }) => (
  <aside className="aa-miss" role="note"><Icon n="warn" /><div><b>{title}</b>{before && <p>Do it before {before}.</p>}{children && <div>{children}</div>}</div></aside>
);
