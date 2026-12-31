// The free expansion: how to start it, everything to find in AlUla, and what the update changed in Baghdad.
import { Section, Steps, Tips, Watch } from '~/sections/aaa';
import { AcPage } from '../core';
import { withBase } from '~/shell/paths';
import { Rows, type Row } from './Rows';
import './mirage.css';

const good = (n: number, name: string, group: string, clue: string, at: [number, number], what: string): Row => ({ id: `goods-${n}`, group: 'Stolen goods', name, sub: group, at: { id: 'VwV61CbRh64', at: at[1], title: name, by: 'Assassin’s Creed Series' }, what, facts: [['The clue is in', clue]], more: <Watch clip={{ id: 'VwV61CbRh64', at: at[0], title: `${name}, the clue`, by: 'Assassin’s Creed Series' }}>Where the clue is</Watch> });
const oud = (n: number, name: string, sub: string, at: number): Row => ({ id: `oud-${n}`, group: 'Oud melodies', name, sub, at: { id: 'HvQUaiU_j9k', at, title: name, by: 'UntilTammaro' }, what: 'The page flies off when you come near. Run after it until you catch it.' });
const folk = (n: number, name: string, sub: string, at: number, what: string): Row => ({ id: `folk-${n}`, group: 'Folktales', name, sub, at: { id: 'L7oHL3FfVJU', at, title: name, by: 'Argandalf Games' }, what });
const tale = (n: number, name: string, sub: string, at: number, what: string): Row => ({ id: `alula-${n}`, group: 'Tales of AlUla', name, sub, at: { id: 'FRqhnMSvQqY', at, title: name, by: 'Argandalf Games' }, what });
export const ALULA: Row[] = [
  good(1, 'Sentinel of the Ruins', 'Northern Wilds', 'Southern Wilds', [0, 55], 'Between the roots of a dead tree, by the boulders at the stone mountains.'),
  good(2, 'A Fine Day’s Take', 'Ramm Valley', 'AlUla Oasis', [85, 128], 'On top of the big stone arch in the north-east, near the leap of faith. Climb it from the right.'),
  good(3, 'Drawing of a Facade', 'Hegra', 'AlUla', [167, 206], 'On the wall of Al-Banat Mountain. Take the stairs on the right to the ledge just above the carved steps.'),
  good(4, 'To the Necropolis', 'Hegra', 'AlUla', [242, 273], 'Under the viewpoint by the Tomb of Hayyan, in the ground in front of the hay you land in.'),
  good(5, 'A Robber’s Note', 'Southern Wilds', 'Ramm Valley', [296, 326], 'At AlUla Cemetery, left of the path with wooden planks, below the big rock.'),
  good(6, 'A Mark it Bears', 'AlUla', 'Ramm Valley', [352, 380], 'In the two-story house by the big rock, north of the market. Climb in through the upper window.'),
  good(7, 'The Treasure’s Location', 'AlUla Oasis', 'Hegra', [416, 453], 'South-east of Nimlot’s Estate, in a clearing between the trees. A shovel stands in the sand.'),
  good(8, 'A House Marked by Misfortune', 'AlUla', 'Hegra', [473, 512], 'In a marked house just south of the market. Take the narrow way down beside the trader.'),
  oud(1, 'The oasis melody', 'AlUla Oasis', 0), oud(2, 'The town melody', 'AlUla', 49), oud(3, 'The northern melody', 'Northern Wilds', 102), oud(4, 'First melody of Hegra', 'Hegra', 149), oud(5, 'Second melody of Hegra', 'Hegra', 236),
  { id: 'oud-6', group: 'Oud melodies', name: 'Is’haq’s Lullaby', sub: 'Story', what: 'You get it for finishing the main quests of the expansion.' },
  folk(1, 'The Storyteller', 'AlUla', 0, 'In the town, close to a fountain. Sit down and listen to the end.'), folk(2, 'The Young Woman', 'AlUla Oasis', 112, 'Two women sit under a shed by the road, north of the Farmer’s Quarters.'), folk(3, 'The Merchant', 'Northern Wilds', 215, 'With a small group at the western edge of the map, below a tree next to a trader.'), folk(4, 'The Pilgrim', 'Northern Wilds', 320, 'By a fire in a small camp, on the border with Ramm Valley.'), folk(5, 'The Old Sage', 'Hegra', 406, 'At the eastern edge of Hegra, near the Ithlib Mountains. Look for an open cave with candles.'),
  tale(1, 'Wine of the Bean', 'Southern Wilds', 0, 'Talk to the merchant and try the new drink.'), tale(2, 'Obscure Deeds', 'AlUla', 97, 'Help the crying woman in front of her house. Get her journal from the courtyard, then decide what happens to her.'), tale(3, 'The Sand Artist', 'Ramm Valley', 282, 'Look at the picture from above: climb the rock, or send your eagle. Then come back quickly, leopards attack the artist.'), tale(4, 'Creative Interpretations', 'Northern Wilds, Jabal Ikmah', 402, 'A teacher from Baghdad misses three students. Find them at the carvings in the rocks and talk to each one.'),
];
const HOME = [['gear/nimlot', 'Nimlot’s Sword', 'The last main quest, In the Vulture’s Nest'], ['gear/abis', 'The Abis Dagger', 'The main quest The Heart of Corruption'], ['gear/toxic-o', 'Toxic Shroud', 'The contract Player of Games. Its upgrade plans: Free the Animals and Managed Misfortunes'], ['looks/prisoner', 'Prisoner Costume', 'The main quest The Heart of Corruption'], ['looks/astrologer', 'Astrologer Costume', 'Near the end of the story'], ['looks/warlord', 'Sandstorm Warlord Costume', 'Finish the story']] as const;
export function Valley() {
  return (
    <AcPage game="mirage" checked="2026-12-30" title="Valley of Memory" art="valley-of-memory" at="50% 20%" noButtons noSpoilers intro="The free expansion in AlUla: how to start it, everything to find there, and what it changed in Baghdad."
      sources={[['Ubisoft, everything about Valley of Memory', 'https://news.ubisoft.com/en-us/article/6u1EdX9NzTVqxke0bfIZw1/assassins-creed-mirage-valley-of-memory-everything-you-need-to-know'], ['Pictures: Assassin’s Creed Wiki', 'https://assassinscreedwiki.accesstheanimus.com/wiki/Valley_of_Memory'], ['Maps and photos of the folktales: NoobFeed', 'https://noobfeed.com/articles/assassins-creed-mirage-valley-of-memory-all-folktale-locations'], ['Sportskeeda, stolen goods', 'https://www.sportskeeda.com/esports/all-stolen-goods-locations-assassin-s-creed-mirage-valley-memory'], ['Sportskeeda, folktales', 'https://www.sportskeeda.com/esports/all-folktale-locations-assassin-s-creed-mirage-valley-memory'], ['Maps and photos of the stolen goods: janix07 on Steam', 'https://steamcommunity.com/sharedfiles/filedetails/?id=3608567326'], ['UntilTammaro, oud melodies', 'https://www.youtube.com/watch?v=HvQUaiU_j9k']]}>
      <Section id="start" title="How to start it" sub="It is free for everyone who has Mirage, and about six hours long.">
        <ul className="ac-ways">{[
          ['You finished the story', 'Load your save, open the investigation board and go to Dervis’ shop.'],
          ['You are still playing', 'It opens with the case The Head of the Snake. A boy waits for you at the bureau in Harbiyah.'],
          ['You want only the expansion', 'Start a new game and choose to begin with Valley of Memory. You get skills, money and tools to start with.'],
          ['New Game Plus', 'It is there right after the caravanserai, when you report to Roshan.'],
        ].map(([a, b]) => <li key={a} className="aa-box"><b>{a}</b><p>{b}</p></li>)}</ul>
      </Section>
      <Section id="find" title="Everything to find in AlUla" sub="Stolen goods can be picked up without their clue. Bring them, and the melodies, to Hind."><Rows list={ALULA} what="things to find" tick="Found" lines={{ 'Stolen goods': 'Eight things the robbers took. Each has a clue, but you can go straight to the spot.', 'Oud melodies': 'Six songs that Basim can play. The videos show where each page starts to fly.', Folktales: 'Five people tell a story. Sit down with them and stay to the end.', 'Tales of AlUla': 'Four short side stories.' }} /></Section>
      <Section id="gear" title="What you bring home" sub="A new sword, a dagger and an outfit that work in Baghdad too, and three costumes.">
        <ul className="ac-mi-looks ac-mi-six">{HOME.map(([p, name, from]) => <li key={p} className="aa-box"><img src={withBase(`/aaa/ac/mirage/${p}.webp`)} alt="" loading="lazy" decoding="async" /><b>{name}</b><span>{from}</span></li>)}</ul>
      </Section>
      <Section id="hard" title="Its two hard achievements">
        <div className="ac-two">
          <article className="aa-box"><h3>Give it the Slip</h3><p>Leave the AlUla prison without being seen, in the quest The Heart of Corruption.</p><Steps steps={['Help the servant in the quest before it. It puts many of the guards to sleep.', 'If somebody sees you, load the last checkpoint.', 'Too late? Replay the mission from the investigation board.']} /><Watch clip={{ id: 'vIQ8M2mJ5R0', at: 26, title: 'Leave the prison unseen', by: 'UntilTammaro' }}>See the whole way</Watch></article>
          <article className="aa-box"><h3>Taste Your Own Medicine</h3><p>Poison a poisoner, a Viper Swordsman with a green sword.</p><Steps steps={['Bring the Hidden One Sword. Every fifth hit poisons.', 'Go to the camp at the very north of the map. One stands at the back.', 'Hit another guard four times, then the poisoner.']} /><Watch clip={{ id: 'H75CS4itECA', at: 0, title: 'Poison a poisoner', by: 'UntilTammaro' }}>Watch it</Watch></article>
        </div>
      </Section>
      <Section id="new" title="What changed in the whole game" sub="All of this works in Baghdad too."><Tips tips={[
        ['Free Jump', 'Jump whenever you want, not only where the game expects it. Switch it on in the options.'],
        ['Eject anywhere', 'With ejects set to Free, Basim jumps back or sideways off a wall even with nothing to land on.'],
        ['Replay missions', 'Finished missions and contracts can be played again from the investigation board, with challenges and rewards.'],
        ['A third upgrade for every tool', 'Knives explode, smoke makes bodies vanish, darts go through heavy armor, noisemakers put guards to sleep, traps turn them on each other.'],
        ['Two new difficulties', 'Hardened Assassin and Ultimate Assassin, plus a mode where one death ends the game.'],
      ]} /></Section>
    </AcPage>
  );
}
