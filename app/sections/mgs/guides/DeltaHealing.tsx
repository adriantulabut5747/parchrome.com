import { L, P, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

const CURE = [
  ['Cut', 'Disinfectant, styptic, suture kit, bandage'], ['Gunshot', 'Knife, disinfectant, styptic, bandage'], ['Burn', 'Ointment, bandage'], ['Broken bone', 'Splint, bandage'],
  ['Arrow from The Fear', 'Serum for the poison, then knife, disinfectant, styptic'], ['Dart from The End', 'Knife'], ['Leeches', 'Cigar'], ['Food poisoning', 'Antidote'], ['Poison from a bite', 'Serum'], ['Stomach ache', 'Digestive medicine'], ['Cold', 'Cold medicine'],
];
export const DeltaHealing = () => (
  <MgGuide title="Food and healing" only="delta" art="d5" at="50% 40%" noSpoilers sources={read('dCure', 'dCure2', 'dTips', 'dBegin', 'd15')}
    intro="Two bars, one stomach and a bag of medicine. What each one does, and what to use on every wound."
    lead={<p><b>In short:</b> keep STAMINA high with fresh food and your health comes back by itself. Treat every wound in the Cure menu, or the bar stays short.</p>}
    parts={[
      { id: 'bars', title: 'The two bars', body: <>
        <p><b>LIFE</b> is your health. It fills up by itself, and faster when you crouch or lie down.</p>
        <p><b>STAMINA</b> goes down with time, and quicker when you hang from a ledge or dive. The higher it is, the faster your health comes back. When it is low, your stomach growls so loud that guards hear it.</p>
      </> },
      { id: 'cure', title: 'What cures what', body: <>
        <p>The clock stops in the Cure menu, so you can do this in the middle of a fight.</p>
        <table><thead><tr><th>You have</th><th>Use</th></tr></thead><tbody>{CURE.map(([a, b]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td></tr>)}</tbody></table>
        <p>The red part of your health bar is a wound. It doesn’t fill up again until you treat it. Poison is worse: your health drops all the time.</p>
      </> },
      { id: 'food', title: 'What to eat', body: <Pts i="noodles snake mushroom rabbit">
        <li><b>Best:</b> <P id="d-food-calorie">Calorie Mates</P> and <P id="d-food-noodles">instant noodles</P>. They never go bad and fill a lot.</li>
        <li><b>Good:</b> most snakes, vultures, mangos and melons. Eat them fresh.</li>
        <li><b>Careful:</b> the bright blue frog, red mushrooms with white spots, scorpions and anything rotten make you ill.</li>
        <li><b>Alive stays fresh:</b> catch an animal with sleep darts and it waits in a cage until you want it.</li>
      </Pts> },
      { id: 'bad', title: 'Bad food is a weapon', body: <p>Don’t throw rotten meat away in the menu. Throw it at a hungry guard, or near <L at="tools/bosses">The Fear</L>: he eats it and gets ill. Food also goes bad when you stop playing for a day or longer.</p> },
      { id: 'run', title: 'Never run out', body: <Pts i="house medic mic food">
        <li>Search every hut. Food and medicine often lie there.</li>
        <li>Call Para-Medic after you catch something new. She knows if you can eat it.</li>
        <li>Eight songs on the radio fill your STAMINA, each of them once. <L at="tools/radio">Healing numbers</L></li>
        <li>All 48 foods and where they are: <L at="tools/food">the food list</L></li>
      </Pts> },
    ]} />
);
