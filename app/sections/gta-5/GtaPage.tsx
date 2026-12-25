// A GTA 5 page: the shared page with this game's name, its banner picture (Rockstar's own screenshots) and its styles.
import { Guide, Page, type PageProps } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { Face } from './bits';
import { GTA } from './data';
import { iconAt, LOOKS } from './looks';
import type { Who } from './missionGoals';
import './gta.css';

const STEAM = 'https://store.steampowered.com/app/271590/';
type Props = Omit<PageProps, 'game' | 'art' | 'checked'> & { /** public/aaa/gta-5/art/<pic>.webp */ pic: string; /** The part to keep in view: "50% 30%". */ at?: string; checked?: string };
const fill = ({ pic, at, checked = '2026-12-25', sources = [], ...rest }: Props) => ({
  ...rest, game: GTA, checked, sources: [...sources.filter(x => x[1] !== STEAM), ['Pictures and facts: Rockstar Games, on Steam', STEAM] as const],
  art: <img className="pb-art" src={withBase(`/aaa/gta-5/art/${pic}.webp`)} alt="" decoding="async" fetchPriority="high" style={at ? { objectPosition: at } : undefined} />,
});
export const GtaPage = (p: Props) => <Page {...fill(p)} />;
/** `by` = who says the answer in short. The icon and the picture of each part are in looks.ts. */
export const GtaGuide = ({ parts, lead, after, by, ...p }: Omit<Props, 'children'> & Pick<Parameters<typeof Guide>[0], 'parts' | 'lead' | 'after'> & { by?: Who }) => (
  <Guide {...(fill({ ...p, children: null }))} after={after} lead={by ? <div className="g5-lead"><Face who={by} /><div>{lead}</div></div> : lead}
    parts={parts.map(x => { const [icon, pic] = LOOKS[p.pic]?.[x.id] ?? []; return { ...x, icon: icon && iconAt(icon), pic: pic && `/aaa/gta-5/pics/${pic}.webp` }; })} />
);
