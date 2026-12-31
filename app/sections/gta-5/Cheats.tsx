// Every cheat, drawn with your own buttons, as a word for the PC console or as a number for the phone in the game.
import { useState } from 'react';
import { Fold, Key, Section, Seg, Steps, usePad } from '~/sections/aaa';
import { CheatList, PADS } from '../gta/CheatList';
import { buttons, CHEATS, dial, GROUPS, type Group } from './cheatList';
import { GtaPage } from './GtaPage';

const SOURCES = [
  ['The game’s own scripts: every button code was tested against them', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['PC Gamer: GTA 5 cheats', 'https://www.pcgamer.com/uk/gta-5-cheats/'], ['GamesRadar: GTA 5 cheats', 'https://www.gamesradar.com/gta-5-cheats'], ['PCGamesN: GTA 5 cheats on PC', 'https://www.pcgamesn.com/grand-theft-auto-v/gta-5-cheats-pc'],
] as const;
const GROUP_ICON: Record<Group, string> = { You: 'gunman', Fighting: 'guns', 'Wanted level': 'police', World: 'weather', 'Cars and bikes': 'sports', 'Aircraft and boats': 'plane', Extras: 'director' };
type Way = 'ps' | 'xbox' | 'pc' | 'phone';
const OFF = ['Enter it again to turn it off', 'That works for the ones that stay on, like Drunk.'] as const, FREE = 'Walk or drive, not in a mission.';
const HOW: Record<'pad' | 'pc' | 'phone', { line: string; steps: readonly (readonly [string, string])[] }> = {
  pad: { line: 'Press the buttons quickly, from left to right, while you walk or drive.', steps: [['Start playing', FREE], ['Press the buttons', 'Quickly, from left to right.'], OFF] },
  pc: { line: 'Press the key left of 1 (~), type the word and press Enter.', steps: [['Press the key left of 1', 'It is the ~ key. A box opens.'], ['Type the word', 'Then press Enter.'], OFF] },
  phone: { line: 'Take out the phone in the game, open the dial pad and call the number.', steps: [['Take out the phone', 'The one in the game. Open the contacts.'], ['Open the dial pad', 'Its button is at the bottom of the screen.'], ['Call the number', 'On PC, PS4, PS5, Xbox One and Xbox Series.']] },
};

export function Cheats() {
  const [pad, setPad] = usePad(), [phone, setPhone] = useState(false), way = phone ? 'phone' : pad === 'pc' ? 'pc' : 'pad';
  const groups = GROUPS.map(g => [g, GROUP_ICON[g], CHEATS.filter(c => c.group === g).map(c => ({
    id: c.word, icon: c.icon, name: c.name, does: c.does, find: `${c.word} ${c.also}`, note: [c.first, way === 'pad' && !c.code && 'It has no buttons. Call this number on the phone in the game.'].filter(Boolean).join(' '),
    ...(way === 'pad' && c.code ? { keys: buttons(c.code) } : { code: way === 'pc' && !c.dial ? c.word : dial(c) }),
  }))] as const);
  return (
    <GtaPage pic="cheats" at="50% 20%" title="Cheats" intro="Every cheat for PlayStation, Xbox and PC, and for the phone in the game." sources={SOURCES} noButtons noSpoilers>
      <CheatList sub="Story mode only. Save first, because cheats turn off achievements." groups={groups} {...HOW[way]}
        picks={<Seg<Way> label="What do you play on" items={[...PADS, ['phone', 'In-game phone']]} value={phone ? 'phone' : pad} pick={w => { setPhone(w === 'phone'); if (w !== 'phone') setPad(w); }} />} />
      <Section id="how" title="Good to know">
        <Fold title="Do I lose my achievements" sub="Only until you load the save from before.">Save before the first cheat. When you are done, close the game and load that save: achievements and trophies work again. A mission with cheats never gives more than bronze.</Fold>
        <Fold title="My cheat doesn’t work" sub="Four things to try."><Steps steps={[['Wait until you are free', 'Not in a mission, a cutscene, a shop or a building.'], ['Stand still and try again', 'One slow or wrong press and you start over.'], ['Cars need room', 'Stand in the open. A plane or a helicopter needs a wide street or a field.'], ['Three of them are locked at first', 'For the Duke O’Death, the Dodo and the Kraken, do their event first. On some older versions only returning players have them.']]} /></Fold>
        <Fold title="Is there a money cheat" sub="No, and every site that promises one is wrong.">All three can become billionaires at the end of the story with five missions and the stock market. Before that, the nuclear waste in the sea pays $940,000.<div className="g5-keys"><Key href="/gta-5/tools/stocks" red end="go">Stock market</Key><Key href="/gta-5/map?kind=waste">Waste on the map</Key></div></Fold>
      </Section>
    </GtaPage>
  );
}
