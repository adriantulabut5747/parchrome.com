// The painted signs, the faces and the speech bubbles of the Metal Gear pages. Icons: scripts/mgs-icons.mjs draws them.
import type { ComponentProps, ReactNode } from 'react';
import { PuzzleCard, Section, Tips as Rows } from '~/sections/aaa';
import { withBase } from '~/shell/paths';

export type Who = 'Snake' | 'Miller' | 'EVA';
type Shown = Who | 'Venom';
/** The address of a painted icon: at('frog'). */
export const at = (n: string) => `/aaa/metal-gear/icons/${n}.svg`;
export const Ico = ({ n, className = '' }: { n: string; className?: string }) => <img className={('mg-ic ' + className).trim()} src={withBase(at(n))} alt="" width="48" height="48" loading="lazy" decoding="async" />;
/** Cut from Konami's own pictures (credited on the lobby). Venom is the Snake of The Phantom Pain. */
export const Face = ({ who }: { who: Shown }) => <img className="mg-face" src={withBase(`/aaa/metal-gear/faces/${who.toLowerCase()}.webp`)} alt={who === 'Venom' ? 'Snake' : who} width="192" height="192" loading="lazy" decoding="async" />;

type SecProps = Omit<ComponentProps<typeof Section>, 'sub'> & { /** Who says the line under the title. */ by?: Shown; /** Or the icon beside it. */ ico?: string; say?: ReactNode };
/** A section whose one line under the title is said by somebody, or stands beside an icon. */
export const Sec = ({ by, ico, say, ...rest }: SecProps) => (
  <Section {...rest} sub={say && <span className="mg-say">{by ? <Face who={by} /> : ico && <Ico n={ico} />}<span>{by && <b>{by === 'Venom' ? 'Snake' : by}</b>}{say}</span></span>} />
);
/** Short tips, each with the name of its icon. */
export const Tips = ({ tips }: { tips: readonly (readonly [title: string, text: ReactNode, icon?: string])[] }) => <Rows tips={tips.map(([a, b, n]) => [a, b, n && at(n)] as const)} />;
export const SIGNS = { look: at('pin'), when: at('clock'), need: at('key'), get: at('gift') };
/** A secret or a boss: the picture first and large, and a sign for each fact. */
export const Find = (p: ComponentProps<typeof PuzzleCard>) => <PuzzleCard big {...p} signs={p.signs ?? SIGNS} />;
