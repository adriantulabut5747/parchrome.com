// Archive: the nine legendary weapons of the achievement and six more that players ask for, each with its map, the steps and what it needs.
import { Page, Section, Tips } from '~/sections/aaa';
import { at, L } from './bits';
import { BOSSES } from './bossList';
import { ELD } from './data';
import { photoOf } from './fightPics';
import { GEAR, needs } from './gear';
import { PinRows, type Want } from './pinRows';

const SOURCES = [
  ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'], ['MapGenie: Elden Ring', 'https://mapgenie.io/elden-ring'], ['PowerPyx: all legendary armaments', 'https://www.powerpyx.com/elden-ring-all-legendary-armament-locations/'],
  ['SegmentNext: Cave of the Forlorn', 'https://segmentnext.com/elden-ring/dungeons/cave-of-the-forlorn'], ['PC Gamer: Rivers of Blood', 'https://www.pcgamer.com/elden-ring-rivers-of-blood-location'], ['The Loadout: Rivers of Blood', 'https://www.theloadout.com/elden-ring/rivers-of-blood-location'],
  ['GameSpot: Moonveil', 'https://www.gamespot.com/articles/elden-ring-where-to-get-the-moonveil-katana/1100-6501479'], ['PC Gamer: Moonveil', 'https://www.pcgamer.com/elden-ring-moonveil-katana-location-guide'], ['Windows Central: Milady', 'https://www.windowscentral.com/gaming/the-elden-ring-dlcs-coolest-new-weapon-type-is-just-a-quick-ride-away-how-to-get-milady-early'],
  ['Prima Games: Milady', 'https://primagames.com/tips/how-to-get-milady-in-elden-ring-shadow-of-the-erdtree-dlc'], ['Twinfinite: Blasphemous Blade', 'https://twinfinite.net/guides/elden-ring-how-to-get-the-blasphemous-blade/'], ['Dexerto: Hand of Malenia', 'https://dexerto.com/elden-ring/elden-ring-hand-of-malenia-katana-location-haligtree-secret-medallion-ordina-liturgical-town-puzzle-1781048'],
  ['Elden Ring Wiki: Rellana', 'https://eldenring.wiki.gg/wiki/Rellana,_Twin_Moon_Knight'],
] as const;
const NINE = 'The nine for the achievement', MORE = 'Six more worth the trip';
const LINES = { [NINE]: 'Legendary Armaments: have all nine in your bag or in the chest.', [MORE]: 'Not in the achievement, but the ones everybody asks about.' };
const photo = (id: string) => photoOf(BOSSES.find(b => b.id === id)!);
const how = (to: string, say: string) => <p className="eld-more"><L at={to}>{say}</L></p>;
type Told = Omit<Want, 'id' | 'name'> & { name: string };
const TOLD: readonly Told[] = [
  { group: NINE, name: 'Grafted Blade Greatsword', pin: 'iw-grafted-blade-greatsword', sub: 'Castle Morne, early', what: 'The first one you can get. Its skill raises all your stats for a while.', steps: ['Ride south to the Weeping Peninsula, and on to Castle Morne at the very end.', 'Go through the castle and down to the beach at the back.', 'Beat the Leonine Misbegotten there.'], more: how('tools/bosses#b1043300800', 'More about this boss') },
  { group: NINE, name: 'Sword of Night and Flame', sub: 'Caria Manor, Liurnia', what: 'One stance, two attacks: a long beam of magic, or a wave of flame.', steps: ['Rest at the Manor Upper Level grace.', 'Go back out to the rooftops.', 'Climb down the ladder on the west side. The chest stands in the room below.'] },
  { group: NINE, name: 'Marais Executioner’s Sword', sub: 'The Shaded Castle, Altus Plateau', photo: photo('b1039540800'), what: 'It flies forward and spins like a drill.', steps: ['Cross the poisoned castle. Bring Neutralizing Boluses.', 'Climb to the Castellan’s Hall grace.', 'Beat Elemer of the Briar in the hall.'], more: how('tools/bosses#b1039540800', 'More about this boss') },
  { group: NINE, name: 'Ruins Greatsword', sub: 'Redmane Castle, Caelid', what: 'It slams the ground and sends a wave of gravity forward.', steps: ['Beat Radahn at the festival.', 'Go back to the castle’s church and talk to the old man in the chair until he repeats himself.', 'Travel away and come back.', 'Go through the fog into the square and beat the Misbegotten Warrior and the Crucible Knight.'], more: how('tools/bosses#b1051360800', 'More about these two') },
  { group: NINE, name: 'Bolt of Gransax', sub: 'Leyndell, Royal Capital', what: 'Throws a long bolt of lightning, far across a room.', steps: ['Start at the Erdtree Sanctuary grace and take the lift behind the west door down.', 'Follow the path until you see the giant golden spear in the wall.', 'Jump over the railing and walk up the spear to its tip.'], warn: ['You can lose this for good', 'Take it before you beat the last boss of Crumbling Farum Azula. After that fight the city is gone.'] },
  { group: NINE, name: 'Devourer’s Scepter', sub: 'Crumbling Farum Azula', what: 'Its skill hits everything around you and gives you health back.', steps: ['Do Bernahl’s requests at Volcano Manor before you beat its lord.', 'In Farum Azula, rest at the Beside the Great Bridge grace and go down the ladder.', 'Bernahl invades you there. Beat him.'], warn: ['Do his quest first', 'Guides don’t agree if he still comes when you beat Rykard first.'], more: how('tools/quests#bernahl', 'Bernahl’s quest, step by step') },
  { group: NINE, name: 'Eclipse Shotel', sub: 'Castle Sol, Mountaintops of the Giants', what: 'The only weapon with death blight in its skill. It works on players and on people who fight like you.', steps: ['Climb through Castle Sol and beat Commander Niall.', 'Go on to the Church of the Eclipse behind him.', 'It lies at the altar.'] },
  { group: NINE, name: 'Golden Order Greatsword', sub: 'Cave of the Forlorn, Consecrated Snowfield', what: 'Sends out waves of holy light.', steps: ['Ride along the frozen river to the cave. A big octopus sits in front of it.', 'Open the seal at the door with Stonesword Keys.', 'Slide down to the bottom and beat the Misbegotten Crusader.'], warn: ['Bring two Stonesword Keys', 'Guides don’t agree if the door takes one or two.'], more: how('tools/bosses#b31120800', 'More about this boss') },
  { group: NINE, name: 'Dark Moon Greatsword', sub: 'Cathedral of Manus Celes, Liurnia', what: 'Hold the skill, and every heavy swing shoots a cold wave of moonlight.', steps: ['Follow Ranni’s quest to its end.', 'Go down under the cathedral and put the ring on her finger.', 'Pick up the sword where she stood.'], more: how('tools/quests#ranni', 'Ranni’s quest, step by step') },
  { group: MORE, name: 'Moonveil', pin: 'b32070800', sub: 'Gael Tunnel, Caelid', what: 'A fast katana whose skill cuts the air with magic. The favorite of everyone with Intelligence.', steps: ['Start at the Rotview Balcony grace, just inside Caelid.', 'Go south over the rocks and drop down, ledge by ledge, to the entrance.', 'Beat the Magma Wyrm at the end of the mine. Stay at its side, away from its mouth.'], more: how('tools/bosses#b32070800', 'More about this boss') },
  { group: MORE, name: 'Blasphemous Blade', pin: 'b16000800', sub: 'From Rykard, Volcano Manor', photo: photo('b16000800'), what: 'Every hit of its flame gives you health back. That makes long fights much easier.', steps: ['Beat Rykard under Volcano Manor.', 'Take his Remembrance to Enia at Roundtable Hold and choose the sword.'], warn: ['The house empties after him', 'Finish the quests at Volcano Manor first.'], more: how('tools/bosses#rykard', 'How to beat Rykard') },
  { group: MORE, name: 'Rivers of Blood', sub: 'Church of Repose, Mountaintops', what: 'Its skill throws long cuts of blood that make almost everything bleed.', steps: ['Ride to the Church of Repose, on the way to the Fire Giant.', 'The Bloody Finger Okina invades you as you come close.', 'Beat him.'], warn: ['Before the Fire Giant', 'Two guides say Okina doesn’t come any more once the Fire Giant is dead.'] },
  { group: MORE, name: 'Hand of Malenia', pin: 'b15000800', sub: 'From Malenia, the Haligtree', photo: photo('b15000800'), what: 'Her own katana, with the dance that has killed all of us.', steps: ['Beat Malenia at the roots of the Haligtree.', 'Take her Remembrance to Enia at Roundtable Hold and choose the katana.'], more: how('tools/bosses#malenia', 'How to beat Malenia') },
  { group: MORE, name: 'Milady', sub: 'Castle Ensis, Land of Shadow', what: 'A light greatsword you can have within the first hour of the expansion. You can put any fitting Ash of War on it.', steps: ['Cross the bridge to the Castle Front grace and go into the castle.', 'Look for the ladder at the west end of the wall.', 'The chest stands at the top of the tower.'] },
  { group: MORE, name: 'Rellana’s Twin Blades', pin: 'b2048440800', sub: 'From Rellana, Castle Ensis', photo: photo('b2048440800'), what: 'Two blades at once. A light attack in its stance sends waves of magic, a heavy one spins with fire.', steps: ['Beat Rellana at the end of Castle Ensis.', 'Take her Remembrance to Enia at Roundtable Hold and choose the blades.'], more: how('tools/bosses#rellana', 'How to beat Rellana') },
];
const LIST: readonly Want[] = TOLD.map(x => { const g = GEAR.find(y => y.kind === 'weapon' && y.n === x.name)!; return { ...x, id: g.id, i: g.i, tag: g.k, note: `Needs ${needs(g.q)}`, facts: [['Skill', g.s!], ['Upgrade', g.u === 1 ? 'Normal stones, up to +25' : 'Somber stones, up to +10']] }; });

export const LegendaryWeapons = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" noButtons title="Legendary weapons" art="/aaa/elden-ring/photos/sun-leap.webp" intro="Fifteen weapons worth going out of your way for. Where each one lies, how to get there, and which ones you can lose." sources={SOURCES}>
    <Section id="all" title="All fifteen" sub="In the order you can reach them. What you tick here is ticked on the map and in the checklist too."><PinRows list={LIST} what="weapons, by name or place" tick="Owned" lines={LINES} /></Section>
    <Section id="tips" title="Before you use one">
      <Tips tips={[
        ['Can you hold it?', <>Holding it with both hands counts your Strength one and a half times. <L at="tools/weapons">Best Weapon</L> shows how hard each one hits with your stats.</>, at(10120)],
        ['Save your somber stones', <>There are only a few of the best ones. Pick one weapon before you spend them. <L at="tools/areas#bells">Where to buy the rest</L></>, at('stone')],
        ['Two from one boss', <>A Remembrance buys one thing. A walking mausoleum makes a copy, so you can have both. <L at="tools/puzzles#zmausoleums">All of them</L></>, at('church')],
      ]} />
    </Section>
  </Page>
);
