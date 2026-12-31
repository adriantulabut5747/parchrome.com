// Small things the guides share: a link inside the text, and a list with painted icons.
import type { ReactNode } from 'react';
import { mapLink, to } from '~/sections/aaa';
import { Face, Ico } from '../bits';
import { GTA } from '../data';
import type { Who } from '../missionGoals';


export const L = ({ at, children }: { at: string; children: ReactNode }) => <a {...to(at.startsWith('/') || at.startsWith('#') ? at : '/gta-5/' + at)}>{children}</a>;
export const pin = (id: string) => mapLink(GTA, id);

/** Points of a list, each with its painted icon (or a face): <Pts><P i="heart"><b>Bold.</b> Text</P></Pts> */
export const Pts = ({ children }: { children: ReactNode }) => <ul className="g5-pts">{children}</ul>;
export const P = ({ i, who, children }: { i?: string; who?: Who; children: ReactNode }) => <li>{who ? <Face who={who} /> : <Ico n={i!} />}<div>{children}</div></li>;

