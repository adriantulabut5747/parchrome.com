// Legendary Gear: twelve pieces and sets told in full, every piece in rows, and the seven gold weapons.
import { withBase } from '~/shell/paths';
import { Icon, Section, useTicks } from '~/sections/aaa';
import { AcPage } from '../core';
import { Trail } from '../Trail';
import { GEAR, LEGENDARY } from './finds';
import { PieceView } from './Piece';
import { Rows, src } from './Rows';
import { GOLD, PIECES, TOP } from './trail';
import './shadows.css';

const PP = 'https://www.powerpyx.com/assassins-creed-shadows-', g8 = (n: number) => `https://game8.co/games/Assassins-Creed-Shadows/archives/${n}`, yt = (id: string) => 'https://www.youtube.com/watch?v=' + id;
/** On its own, so its ticks are saved with this game: useTicks only knows the game inside AcPage. */
function GoldList() {
  const t = useTicks();
  return (
    <ul className="ac-sh-gold">{GOLD.map(([f, name, kind, how, does]) => <li key={f} className="aa-box"><img src={withBase(src('i-' + f))} alt="" loading="lazy" decoding="async" /><button type="button" className="aa-tick" aria-pressed={t.has('gold-' + f)} aria-label={`Got it: ${name}`} onClick={() => t.toggle('gold-' + f)}><Icon n="check" /></button><div><h3>{name}</h3><small>{kind}</small><p><b>{how}.</b> {does}.</p></div></li>)}</ul>
  );
}
export function Gear() {
  return (
    <AcPage game="shadows" checked="2026-12-30" title="Legendary gear" art={4} at="50% 30%" noButtons noSpoilers intro={`Pick a piece and get the way to it, step by step. All ${GEAR.length} legendary pieces are below, each with its place.`}
      sources={[['Gear, castle and character pictures: Assassin’s Creed Wiki', 'https://assassinscreedwiki.accesstheanimus.com/wiki/Assassin%27s_Creed:_Shadows'], ['Maps and photos of the chests: Method', 'https://method.gg/assassins-creed-shadows/all-hidden-chest-locations-assassin-s-creed-shadows-full-guide'], ['Koromodako Cave: Gamepressure', 'https://www.gamepressure.com/assassins-creed-shadows/all-secrets-and-collectibles/z611893'], ['PowerPyx, all legendary chests', PP + 'all-legendary-chest-locations/'], ['Game8, all engravings', g8(505080)], ['Game8, legendary weapons', g8(505069)], ['Ubisoft, the gold weapons in update 1.1.4', 'https://www.ubisoft.com/en-us/game/assassins-creed/news/7ccXrsadD0tpX8HYhmXvIb/ac-shadows-title-update-114-release-notes'], ['Backseat Guides, all katana', yt('yLyBnBNRO4I')], ['NN GAMING SHORTS, all trinkets', yt('KhFwMHqzlqs')], ['InGame - Torvalld, Nobutsuna’s Students', yt('aCwu0W__Or0')], ['GosuNoob, legendary chests', yt('tQriCTZt3-c')], ['Assassin’s Creed Series, all castles', yt('O0f-NJMLIvM')]]}>
      <Trail hunts={PIECES} store="pc-aaa-ac-sh-hunt" power="Level" first={TOP} full={h => <PieceView h={PIECES.find(p => p.id === h.id)!} />} />
      <Section id="gear" title="Every legendary piece" sub="The level is the one its region starts at. Pieces of Claws of Awaji are not in this list."><Rows list={LEGENDARY} what="legendary pieces" tick="Got it" /></Section>
      <Section id="gold" title="The seven gold weapons" sub="Each one is a reward for finishing something, and each one spends your money.">
        <GoldList />
      </Section>
    </AcPage>
  );
}
