// A GTA IV or San Andreas page: the shared page with that game's pictures, and GTA V's styles (every class of its own starts with g4-).
import { useLocation } from 'react-router';
import { Page, Section, ToolIndex, useHub, type PageProps } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { GTA_GAMES } from './pages';
import '../ac/ac.css';
import '../gta-5/gta.css';
import './gta.css';

/** The game on Steam. */
const STEAM: Record<string, string> = { 'gta-4': '12210', 'gta-san-andreas': '1547000' };
/** Its pictures are on most pages and on the cards, and its license asks for the name, the link and what was changed. */
const WIKI = ['Some of the pictures, cropped and made brighter: Grand Theft Wiki (CC BY-SA 3.0), of games by Rockstar Games', 'https://www.grandtheftwiki.com/Main_Page'] as const;
export type GtaGameProps = Omit<PageProps, 'game' | 'art' | 'checked'> & { game: string; /** public/aaa/<game>/art/<pic>.webp */ pic: string; /** The part to keep in view: "50% 30%". */ at?: string; checked?: string };
export const GtaGame = ({ game, pic, at, checked = '2026-12-30', sources = [], className = '', ...rest }: GtaGameProps) => (
  <Page {...rest} className={`is-${game} ${className}`} game={game} checked={checked} sources={[...sources, ...(sources.some(x => x[1].includes('grandtheftwiki.com')) ? [] : [WIKI]), ['Banner picture: Rockstar Games, on Steam', `https://store.steampowered.com/app/${STEAM[game]}/`]]}
    art={<img key={pic} className="pb-art" src={withBase(`/aaa/${game}/art/${pic}.webp`)} alt="" decoding="async" fetchPriority="high" style={at ? { objectPosition: at } : undefined} />} />
);

const SAY = { Resources: 'Mods and saves that work today, fixes for the PC version, and every button.', Tools: 'They count for you. What you tick stays on this device.', Archive: 'Everything to look up while you play.' };
/** Resources, Tools and Archive of each game: every page of the group, from its pages.json. */
export function Hub() {
  const at = useLocation().pathname, { id, name } = GTA_GAMES.find(g => at.startsWith(`/${g.id}/`)) ?? GTA_GAMES[0], hub = useHub();
  return (
    <GtaGame game={id} pic={hub.toLowerCase()} title={`${name} ${hub.toLowerCase()}`} intro={SAY[hub]} noButtons noSpoilers>
      <Section id="all" title={`All ${hub === 'Archive' ? 'pages' : hub.toLowerCase()}`}><ToolIndex key={id + hub} group={hub} art={`/aaa/home/${id}/p/`} /></Section>
    </GtaGame>
  );
}
