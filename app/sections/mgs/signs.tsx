// The painted signs, and the faces of the Metal Gear pages. Icons: scripts/mgs-icons.mjs draws them.
import type { ComponentProps, ReactNode } from 'react';
import { PuzzleCard, Tips as Rows } from '~/sections/aaa';
import { withBase } from '~/shell/paths';

/** The address of a painted icon: at('frog'). */
export const at = (n: string) => `/aaa/metal-gear/icons/${n}.svg`;
export const Ico = ({ n, className = '' }: { n: string; className?: string }) => <img className={('mg-ic ' + className).trim()} src={withBase(at(n))} alt="" width="48" height="48" loading="lazy" decoding="async" />;
/** Cut from Konami's own pictures (credited on the lobby). Venom is the Snake of The Phantom Pain. */
export const Face = ({ who }: { who: 'Snake' | 'Venom' }) => <img className="mg-face" src={withBase(`/aaa/metal-gear/faces/${who.toLowerCase()}.webp`)} alt={who === 'Venom' ? 'Snake' : who} width="192" height="192" loading="lazy" decoding="async" />;

/** Short tips, each with the name of its icon. */
export const Tips = ({ tips }: { tips: readonly (readonly [title: string, text: ReactNode, icon?: string])[] }) => <Rows tips={tips.map(([a, b, n]) => [a, b, n && at(n)] as const)} />;
export const SIGNS = { look: at('pin'), when: at('clock'), need: at('key'), get: at('gift') };
/** A secret or a boss: the picture first and large, and a sign for each fact. */
export const Find = (p: ComponentProps<typeof PuzzleCard>) => <PuzzleCard big {...p} signs={p.signs ?? SIGNS} />;
