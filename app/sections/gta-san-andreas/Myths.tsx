// The myths: the four that aren't in the game, and twelve odd things you can go and see, with a tick for each.
import { Icon, Key, Missable, Section, useTicks } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { GtaGame } from '../gta/GtaGame';
import { MapCut } from '../gta/MapCut';
import { FALSE, REAL, type Myth } from './mythList';
import { PINS, SHEETS } from './places';

const SOURCES = [['GTA Myths Wiki', 'https://gta-myths.fandom.com/wiki/Myths_and_Legends_in_GTA_San_Andreas'], ['Obbe Vermeij, who worked on the game, on the moon', 'https://web.archive.org/web/20231122113236/https://insiderockstarnorth.blogspot.com/2023/11/why-does-moon-change-size-when-you.html'], ['Grand Theft Wiki: myths, and some pictures (CC BY-SA 3.0, cropped)', 'https://www.grandtheftwiki.com/Myths_in_GTA_San_Andreas'], ['GTA Wiki: the places, and most pictures (Rockstar Games)', 'https://www.gta.wiki/w/Easter_Eggs_in_GTA_San_Andreas']] as const;

export function Myths() {
  const t = useTicks();
  const cards = (list: Myth[], real?: boolean) => <ul className={'g4-cars is-myths' + (real ? '' : ' is-wide')}>{list.map(m => { const id = 'y-' + m.id, seen = real && t.has(id), pin = PINS.find(p => p.id === id); return (
    <li key={id} id={id} className={'aa-box' + (seen ? ' is-done' : '')}><figure><img className="g4-pic is-tall" src={withBase(`/aaa/gta-san-andreas/myths/${m.id}.webp`)} alt="" width="640" height="360" loading="lazy" decoding="async" />
      {pin && <MapCut game="gta-san-andreas" sheet={SHEETS[0]} pin={id} x={pin.x} y={pin.y} z={0.45} name={m.name} />}</figure>
      <div><b>{m.name}</b><small>{m.at}.</small><p>{m.say}</p><p>{m.fact}</p></div>
      {real && <button type="button" className="aa-tick" aria-pressed={!!seen} aria-label={'Seen: ' + m.name} onClick={() => t.toggle(id)}><Icon n="check" /></button>}</li>
  ); })}</ul>;
  return (
    <GtaGame game="gta-san-andreas" pic="myths" at="50% 50%" title="Myths" intro="Which myths are true, and where to see the strange things that are really in the game." sources={SOURCES} noButtons noSpoilers>
      <Section id="false" title="Not in the game" sub="People have looked for these four since 2004.">
        {cards(FALSE)}
        <div className="g5-gap"><Missable title="A photo or a video is no proof">Mods can put Bigfoot, ghosts and killers into the game, and most videos use one. If you want to meet them, add such a mod yourself.</Missable></div>
        <div className="g5-keys g5-gap"><Key href="/gta-san-andreas/mods" end="go">How to add a mod</Key></div>
      </Section>
      <Section id="real" title="You can go and see these" sub={`A tap on the small map shows the place. ${t.count(REAL.map(m => 'y-' + m.id))} of ${REAL.length} seen so far.`}>
        {cards(REAL, true)}
        <div className="g5-keys g5-gap"><Key href="/gta-san-andreas/cars#rides" end="go">Where the jetpack is</Key><Key href="/gta-san-andreas/cheats" end="go">Codes for a jetpack</Key></div>
      </Section>
    </GtaGame>
  );
}
