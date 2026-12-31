// Every cheat of San Andreas, typed or on your own buttons.
import { Fold, Section, Seg, Steps, usePad, type Pad } from '~/sections/aaa';
import { CheatList, PADS } from '../gta/CheatList';
import { buttons } from '../gta-5/cheatList';
import { GtaGame } from '../gta/GtaGame';
import { CHEATS, TROUBLE, type Cheat, type Version } from './cheatList';
import { useVersion, VersionSeg } from './version';

const SOURCES = [['The game’s own check, which every PC code went through', 'https://github.com/gta-reversed/gta-reversed'], ['GTA Wiki: every cheat, and what goes wrong', 'https://www.gta.wiki/w/Cheats_in_GTA_San_Andreas'], ['GTABase: what the Definitive Edition dropped', 'https://www.gtabase.com/grand-theft-auto-san-andreas/cheats/playstation'], ['GamesRadar: buttons for Xbox', 'https://www.gamesradar.com/gta-san-andreas-cheats/']] as const;
/** The Xbox 360 game has the shoulder buttons and the triggers the other way round. */
const turn = (keys: string) => keys.replace(/[lr][12]/g, k => k[0] + (k[1] === '1' ? '2' : '1'));
const keysOf = (code: string, v: Version, pad: Pad) => (v === 'og' && pad === 'xbox' ? turn(buttons(code).toLowerCase()) : buttons(code));
const works = (c: Cheat, v: Version, pad: Pad) => (!c.only || c.only === v) && (pad === 'pc' ? !(c.late && v === 'og') : !!c.code);
const ALL = CHEATS.flatMap(l => l[2]), NAMES = Object.fromEntries(ALL.map(c => [c.word, c.name])), GONE = ALL.filter(c => c.only === 'og').length;

export function Cheats() {
  const [pad, setPad] = usePad(), pc = pad === 'pc', [v] = useVersion();
  const groups = CHEATS.map(([g, icon, rows]) => [g, icon, rows.filter(c => works(c, v, pad)).map(c => ({
    id: c.word, icon: c.icon, name: c.name, does: c.does, note: c.unsure && v === 'de' ? 'May not work in the Definitive Edition' : undefined, find: `${c.word} ${c.say ?? ''}`, ...(pc ? { code: c.word } : { keys: keysOf(c.code!, v, pad) }),
  }))] as const);
  return (
    <GtaGame game="gta-san-andreas" pic="cheats" at="50% 45%" title="Cheats" intro="Every cheat for PlayStation, Xbox and PC, for the old game and the Definitive Edition." sources={SOURCES} noButtons noSpoilers>
      <CheatList sub="Save first. A save with a cheat in it earns no achievements any more." groups={groups}
        picks={<><Seg label="What do you play on" items={PADS} value={pad} pick={setPad} /><VersionSeg /></>}
        line={pc ? 'Type the word while you walk or drive. There is no box for it.' : 'Press the buttons quickly, from left to right, while you walk or drive.'}
        steps={[['Start playing', 'Walk or drive. Not in a menu.'], pc ? ['Type the word', 'Just type it. There is no box for it.'] : ['Press the buttons', 'Quickly, from left to right.'], ['Look for “Cheat activated”', 'Enter it again to turn it off.']]}
        extra={v === 'og' && !pc ? (pad === 'ps' ? 'These are the PS2 buttons. On PS3, L1 and L2 trade places, and so do R1 and R2.' : 'These are the Xbox 360 buttons. On the first Xbox, LB is the white button and RB the black one.') : undefined}
        foot={pc ? undefined : 'A few more can only be typed. Pick PC to see them.'} />
      <Section id="how" title="Good to know">
        <Fold title="What can go wrong" sub="Achievements, and five cheats that stay on.">A cheat turns off the achievements and trophies of that save for good. The riots and the cheats that make everyone attack you can’t be turned off after you save.</Fold>
        <Fold title="My cheat doesn’t work" sub="Four things to try."><Steps steps={[['Wait until you walk or drive', 'Not in a menu, a cutscene or on the phone.'], ['Don’t stop halfway', 'One wrong key and you start over.'], ['Cars need room', 'Stand in the open, on land. A plane needs a wide street.'], ['It may be gone', `The Definitive Edition dropped ${GONE} cheats, such as the one against bullets. Pick Original above to see them.`]]} /></Fold>
        <Fold title="Don’t use these in these missions" sub="They make the mission fail."><ul className="sa-bad">{TROUBLE.map(([cheat, where, what]) => <li key={where}><b>{where}</b><p>{what}</p><small>{pc ? cheat : cheat.replace(/[A-Z]{6,8}/g, w => NAMES[w])}</small></li>)}</ul></Fold>
        <Fold title="Is there a money cheat" sub="Yes, the first one in the list.">It pays $250,000 each time. Four of them make a million, in about a minute.</Fold>
      </Section>
    </GtaGame>
  );
}
