// Every phone cheat of GTA IV and its two episodes.
import { Fold, Key, Section } from '~/sections/aaa';
import { CheatList } from '../gta/CheatList';
import { GtaGame } from '../gta/GtaGame';
import { CHEATS } from './cheatList';

const SOURCES = [['GTA Wiki: every cheat, and what it blocks', 'https://www.gta.wiki/w/Cheats_in_GTA_IV'], ['GTA Wiki: money', 'https://www.gta.wiki/w/Money']] as const;
const GROUPS = CHEATS.map(([g, icon, rows]) => [g, icon, rows.map(c => ({ id: c.num + c.name, icon: c.icon, name: c.name, does: c.does, note: c.blocks && 'Blocks an achievement', code: c.num, find: c.word + ' ' + c.num.replaceAll('-', '') }))] as const);

export const Cheats = () => (
  <GtaGame game="gta-4" pic="cheats" at="50% 30%" title="Cheats" intro="Call a number on the phone in the game, and it happens. The numbers are the same on PC, PlayStation and Xbox." sources={SOURCES} noButtons noSpoilers>
    <CheatList sub="Save first. A few of them block an achievement." groups={GROUPS} line="Press up twice, type the number on the phone and call."
      steps={[['Press up twice', 'On the arrow keys or the D-pad. The phone shows its number keys.'], ['Type the number and call', 'For a car, stand in the open.'], ['Next time it is quicker', 'Open Cheats in the phone’s menu. Every number you used is there.']]} />
    <Section id="how" title="Good to know">
      <Fold title="Which achievements do they block" sub="Only in the game you play now. Load your old save and they count again.">Both health cheats block Cleaned the Mean Streets, Finish Him and One Man Army. Both weapon cheats block Cleaned the Mean Streets. No wanted level and the Annihilator block Walk Free and One Man Army. No cheat stops you from reaching 100%.</Fold>
      <Fold title="Do they work in the episodes" sub="Yes, and each episode has a few of its own.">The numbers of GTA IV work in The Lost and Damned and in The Ballad of Gay Tony too. In Gay Tony, 486-555-0100 gives you the weapons of that episode.</Fold>
      <Fold title="Is there a money cheat" sub="No, and no site has one.">The bank job Three Leaf Clover pays $250,000, and Stevie pays almost $400,000 for thirty cars.<div className="g5-keys"><Key href="/gta-4/cars" end="go">Stevie’s cars</Key><Key href="/gta-4/missions">What each mission pays</Key></div></Fold>
    </Section>
  </GtaGame>
);
