// Every cheat, drawn with your own buttons, as a word for the PC console or as a number for the phone in the game.
import { useState } from 'react';
import { Btn, CopyKey, Icon, Key, matches, Missable, None, Search, Seg, Sheet, Steps, usePad } from '~/sections/aaa';
import { Ico, Sec } from './bits';
import { buttons, CHEATS, dial, GROUPS, type Cheat, type Group } from './cheatList';
import { GtaPage } from './GtaPage';

const SOURCES = [
  ['The game’s own scripts: every button code was tested against them', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['PC Gamer: GTA 5 cheats', 'https://www.pcgamer.com/uk/gta-5-cheats/'], ['GamesRadar: GTA 5 cheats', 'https://www.gamesradar.com/gta-5-cheats'], ['PCGamesN: GTA 5 cheats on PC', 'https://www.pcgamesn.com/grand-theft-auto-v/gta-5-cheats-pc'],
] as const;
type Way = 'pad' | 'phone';
const GROUP_ICON: Record<Group, string> = { You: 'gunman', Fighting: 'guns', 'Wanted level': 'police', World: 'weather', 'Cars and bikes': 'sports', 'Aircraft and boats': 'plane', Extras: 'director' };

/** The code itself: keys of the pad, the word, or the number. */
const Code = ({ c, way, pc }: { c: Cheat; way: Way; pc: boolean }) => (way === 'phone' ? <b className="g5-word">{dial(c)}</b> : pc ? <b className="g5-word">{c.word}</b> : <Btn ps={buttons(c.code!)} />);
const fits = (c: Cheat, way: Way, pc: boolean) => (way === 'phone' ? true : pc ? !c.dial : !!c.code);

export function Cheats() {
  const [pad] = usePad(), pc = pad === 'pc', [way, setWay] = useState<Way>('pad'), [q, setQ] = useState(''), [group, setGroup] = useState<'' | Group>(''), [big, setBig] = useState<Cheat | null>(null);
  const usable = CHEATS.filter(c => fits(c, way, pc)), left = CHEATS.length - usable.length;
  const list = usable.filter(c => (!group || c.group === group) && matches([c.word, c.name, c.does, c.group, c.also].join(' '), q));
  const text = (c: Cheat) => (way === 'phone' ? dial(c) : c.word);
  return (
    <GtaPage pic="cheats" at="50% 20%" title="Cheats" intro="Every code for PlayStation, Xbox, PC and the phone in the game. Pick your buttons once and all of them change." sources={SOURCES} noSpoilers>
      <Sec id="codes" title="Every code" by="Trevor" say="For the story only. They don’t work in GTA Online or during most missions.">
        <Missable title="Cheats switch off achievements and trophies">Save before the first one. Close the game and load that save when you are done, and they work again. A mission with cheats never gives more than bronze.</Missable>
        <div className="aa-tools g5-cheat-tools">
          <Search what={usable.length + ' cheats'} value={q} set={setQ} />
          <Seg label="How you enter it" items={[['pad', pc ? 'Type it' : 'Buttons'], ['phone', 'Phone']] as const} value={way} pick={setWay} />
          <Seg label="Kind of cheat" items={[['', 'All'], ...GROUPS.filter(g => usable.some(c => c.group === g)).map(g => [g, g] as const)]} value={group} pick={setGroup} />
        </div>
        <p className="g5-how"><Icon n="info" />{way === 'phone' ? 'Take out the phone, open the contacts, press the button for the dial pad and call the number. It works on PC, PS4, PS5, Xbox One and Xbox Series.' : pc ? 'Press the key left of 1 (~) to open the console, type the word and press Enter.' : 'Press them quickly, one after the other, while you walk or drive.'}</p>
        {GROUPS.map(g => {
          const rows = list.filter(c => c.group === g);
          return rows.length > 0 && (
            <section key={g} className="aa-box g5-cheats" aria-label={g}>
              <h3><Ico n={GROUP_ICON[g]} />{g}<small>{rows.length}</small></h3>
              <ul>{rows.map(c => (
                <li key={c.word}>
                  <Ico n={c.icon} /><div className="g5-ch-t"><b>{c.name}</b><p>{c.does}{c.off && ' Enter it again to turn it off.'}{c.first && <em>{c.first}</em>}</p></div>
                  <div className="g5-ch-c"><Code c={c} way={way} pc={pc} /></div>
                  {way === 'pad' && !pc ? <Key small icon="full" label={'Show big: ' + c.name} onClick={() => setBig(c)}><span>Show big</span></Key> : <CopyKey text={text(c)} small />}
                </li>
              ))}</ul>
            </section>
          );
        })}
        {!list.length && <None clear={() => { setQ(''); setGroup(''); }}>No cheat fits that.</None>}
        {left > 0 && !group && !q && <p className="aa-note g5-left">{left} more cheats have no buttons. {way === 'pad' && !pc ? <button type="button" className="aa-link" onClick={() => setWay('phone')}>See them as phone numbers</button> : <button type="button" className="aa-link" onClick={() => setWay('phone')}>See it as a phone number</button>}</p>}
      </Sec>
      <Sec id="money" title="Is there a money cheat" by="Michael" say="No, and every site that promises one is wrong.">
        <div className="g5-two">
          <div className="aa-box g5-pad"><h3><Ico n="cash" />What gives you money instead</h3><p>All three can become billionaires at the end of the story with five missions and the stock market. Before that, the nuclear waste in the sea pays $940,000.</p><div className="g5-keys"><Key href="/gta-5/tools/stocks" red end="go">Stock market</Key><Key href="/gta-5/map?kind=waste">Waste on the map</Key></div></div>
          <div className="aa-box g5-pad"><h3><Ico n="fix" />When a cheat doesn’t work</h3><Steps steps={[['Wait until you are free', 'Not in a mission, a cutscene, a shop or a building.'], ['Stand still and try again', 'One slow or wrong press and you start over.'], ['Cars need room', 'Stand in the open. A plane or a helicopter needs a wide street or a field.']]} /></div>
        </div>
      </Sec>
      <Sheet open={!!big} close={() => setBig(null)} label={big?.name ?? 'Cheat'} wide>
        {big && <div className="g5-big"><Ico n={big.icon} /><h2>{big.name}</h2><p>{big.does}</p><div><Btn ps={buttons(big.code!)} /></div></div>}
      </Sheet>
    </GtaPage>
  );
}
