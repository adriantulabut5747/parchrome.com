// Level and Money: which regions fit your level, the fastest XP, and where the drachmae come from.
import { Section, Tips, useTicks, Watch } from '~/sections/aaa';
import { AcPage } from '../core';
import { Reg } from '../Reg';
import { Level, useLevel } from './Level';
import './odyssey.css';
import { plan, REGIONS, type Region } from './regions';

const yt = (id: string) => 'https://www.youtube.com/watch?v=' + id;
export function LevelUp() {
  const [level] = useLevel(), t = useTicks(), { now, later, over } = plan(level, t.has);
  const Row = ({ r, wait }: { r: Region; wait?: boolean }) => <Reg id={r.id} name={r.name} what={r.what} need={r.level} unit="and up" mine={level} top={r === now[0]} wait={wait} pic={`/aaa/ac/odyssey/reg/${r.id.slice(4)}.webp`} />;
  return (
    <AcPage game="odyssey" checked="2026-12-30" title="Level and money" art="level-and-money" at="50% 33%" noButtons noSpoilers intro="Set your level and see which regions fit, what each one is worth going for, and how to level up and get rich without grinding."
      sources={[['IGN, regions and their levels', 'https://www.ign.com/wikis/assassins-creed-odyssey/Regions'], ['IGN, level up fast', 'https://www.ign.com/wikis/assassins-creed-odyssey/How_to_Level_Up_Fast'], ['JorRaptor, level up fast', yt('5J1JbltFJB8')], ['Shappy Plays, level and money', yt('N13Yf2hXIpA')], ['Assassin’s Creed Wiki, pictures', 'https://assassinscreedwiki.accesstheanimus.com/']]}>
      <Section id="you" title="What level are you?" sub="Tick a region when you are finished with it.">
        <Level><div className="ac-fits"><p><b>{now.length + over.length}</b> of {REGIONS.length} places are open to you</p><p>{later[0] ? <>Next one: {later[0].name}, from level {later[0].level}.</> : 'You can go everywhere.'}</p></div></Level>
      </Section>
      <Section id="now" title={now.length ? 'You can go there now' : 'Nothing at your level is left'} sub={now.length ? 'The hardest first. The easy ones never get too easy: enemies stay at most two levels under you.' : 'Level up a bit, and the next places open.'}>
        {now.length > 0 && <ul className="ac-regs ac-od-regs">{now.map(r => <Row key={r.id} r={r} />)}</ul>}
      </Section>
      {later.length > 0 && <Section id="later" title="Later"><ul className="ac-regs ac-od-regs">{later.map(r => <Row key={r.id} r={r} wait />)}</ul></Section>}
      {over.length > 0 && <Section id="over" title="Finished"><ul className="ac-regs ac-od-regs">{over.map(r => <Row key={r.id} r={r} />)}</ul></Section>}
      <Section id="fast" title="The fastest XP" sub="Best first.">
        <Tips tips={[
          ['Contracts from every message board', 'Take them all. Gold ones pay the most. Many finish by themselves while you play: sink five pirates, win three battles.'],
          ['Conquest battles', 'Weaken a region and fight on the attacking side, which pays more. Go for the captains, and it is over in minutes.'],
          ['The Arena on Pephka', 'The first champion waits at level 22 and gives 16,000 XP. You can fight them again for half of it, or for all of it from level 50.'],
          ['One fort in Boeotia', 'Leader, treasure and supplies are in the same place, and the battle is next door. Clear it, win, start over.'],
          ['The free two hours', 'Ubisoft Connect gives you a booster with 50% more XP. It starts right away, so pause it and turn it on before you hand things in.'],
          ['Side quests, purple and gold first', 'They grow with your level, so waiting costs nothing. The color of the XP in your quest menu shows which ones pay.'],
        ]} />
        <div className="ac-gap"><Watch clip={{ id: '5J1JbltFJB8', at: 212, title: 'Contracts, battles, the arena and the fort', by: 'JorRaptor' }}>Watch all four ways</Watch></div>
      </Section>
      <Section id="money" title="Drachmae">
        <Tips tips={[
          ['Sell what you never look at', 'Every blacksmith buys all your trade goods with one button. Do it at each visit.'],
          ['Sell or take apart?', 'Bows, staffs and spears bring the most money. Swords, daggers and armor give better materials.'],
          ['Nation chests', 'One in every big fort, with thousands of drachmae in it. Your eagle marks it.'],
          ['Say what you cost', 'You are a mercenary. Ask for payment whenever the game lets you.'],
          ['Keep 25,000 for the story', 'Xenia wants 15,000 in Keos, and a doctor in Argolis 10,000 if everyone is to live.'],
          ['Then spend it on weapons', 'Lift them every ten levels: 11, 21, 31. Armor can wait twice as long, it hardly matters.'],
        ]} />
      </Section>
    </AcPage>
  );
}
