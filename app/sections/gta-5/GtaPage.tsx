// A GTA 5 page: the shared page with this game's name, its banner picture (Rockstar's own screenshots) and its styles.
import { Page, type PageProps } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { GTA } from './data';
import './gta.css';
import './pages.css';

const STEAM = 'https://store.steampowered.com/app/271590/';
type Props = Omit<PageProps, 'game' | 'art' | 'checked'> & { /** public/aaa/gta-5/art/<pic>.webp */ pic: string; /** The part to keep in view: "50% 30%". */ at?: string; checked?: string };
const fill = ({ pic, at, checked = '2026-12-25', sources = [], ...rest }: Props) => ({
  ...rest, game: GTA, checked, sources: [...sources.filter(x => x[1] !== STEAM), ['Pictures and facts: Rockstar Games, on Steam', STEAM] as const],
  art: <img className="pb-art" src={withBase(`/aaa/gta-5/art/${pic}.webp`)} alt="" decoding="async" fetchPriority="high" style={at ? { objectPosition: at } : undefined} />,
});
export const GtaPage = (p: Props) => <Page {...fill(p)} />;
