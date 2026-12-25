// The small pictures of these pages: a painted icon, the three faces, and a section whose one line is said by one of them.
import type { ComponentProps, ReactNode } from 'react';
import { PuzzleCard, Section } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import type { Who } from './missionGoals';

/** One of the painted icons (scripts/gta-icons.mjs draws them into public/aaa/gta-5/icons). */
export const Ico = ({ n, className = '' }: { n: string; className?: string }) => <img className={('g5-ic ' + className).trim()} src={withBase(`/aaa/gta-5/icons/${n}.svg`)} alt="" width="48" height="48" loading="lazy" decoding="async" />;
/** Michael, Franklin or Trevor, cut from Rockstar's own key art. */
export const Face = ({ who, className = '' }: { who: Who; className?: string }) => <img className={('g5-face ' + className).trim()} src={withBase(`/aaa/gta-5/faces/${who.toLowerCase()}.webp`)} alt={who} title={who} width="192" height="192" loading="lazy" decoding="async" />;
export const Faces = ({ who }: { who: readonly Who[] }) => <span className="g5-faces">{who.map(w => <Face key={w} who={w} />)}</span>;

type SecProps = Omit<ComponentProps<typeof Section>, 'sub'> & { /** Who says the line. */ by?: Who; /** or the icon in front of it. */ ico?: string; say?: ReactNode };
/** A section, and its one line in a bubble beside a face or an icon. */
export const Sec = ({ by, ico, say, ...rest }: SecProps) => (
  <Section {...rest} sub={say && <span className="g5-say">{by ? <Face who={by} /> : ico && <Ico n={ico} />}<span>{by && <b>{by}</b>}{say}</span></span>} />
);

const at = (n: string) => `/aaa/gta-5/icons/${n}.svg`, SIGNS = { look: at('pin'), when: at('clock'), need: at('key'), get: at('gift') };
/** A secret or a find: its picture first and large, then the answer, then the facts with their signs. */
export const Find = (p: ComponentProps<typeof PuzzleCard>) => <PuzzleCard big signs={SIGNS} {...p} />;
