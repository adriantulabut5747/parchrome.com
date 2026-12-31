// Choices: what each answer really leads to, in the order you meet them, and everyone you can love. The family has its own page.
import { Key, Section, Spoiler, Tips } from '~/sections/aaa';
import { AcPage } from '../core';
import { Rows, type Row } from './Rows';

const v = (id: string, by: string, title: string, at = 0) => ({ id, at, title, by }), gr = (at: number, title: string) => v('693TXOt1WXw', 'Graenolf', title, at), yt = (id: string) => 'https://www.youtube.com/watch?v=' + id;
const K = 'Kephallonia and Megaris', P = 'Phokis to Euboea', C = 'Keos, Korinth, Argolis', S = 'Later in the story', END = '/assassins-creed/odyssey/endings';
export const CHOICES: Row[] = [
  { id: 'say-duris', name: 'Debt Collector', group: K, sub: 'Kephallonia', k: 'duris markos vases', what: 'Tell Duris that double is too much. You get his sword.', facts: [['Leave him alone', 'Duris’s Sword, the best blade of the first hour'], ['Make him pay', 'The money for Markos, and no sword']] },
  { id: 'say-fever', name: 'The Blood Fever', group: K, sub: 'Kausos, Kephallonia', k: 'plague priest family villagers phoibe', at: gr(45, 'The Blood Fever'), what: 'Walk away and the island lives. Save the family and the plague comes for everyone.', facts: [['Save them', 'Phoibe is glad. Weeks later, on your ship, you hear that Kephallonia is dying'], ['Let the priest do it', 'The family dies and the sickness ends there']] },
  { id: 'say-wolf', name: 'The Wolf of Sparta', group: K, sub: 'End of chapter 2', k: 'nikolaos stentor father kill spare', at: v('EdNcTGIJMFw', 'Zanar Aesthetics', 'Spare or kill'), what: 'Spare him. He comes back, brings quests with him, and the best ending needs him.', facts: [['Spare him', 'You meet him again in Boeotia and Lakonia'], ['Kill him', 'Stentor attacks you at once, and a few later quests are gone']], more: <Key small href={END} end="go">The nine endings</Key> },
  { id: 'say-praxithea', name: 'The Unkindest Cut', group: P, sub: 'Lykaon, Phokis', k: 'praxithea lykaon oracle helping a healer sins of the past romance', what: 'Free Praxithea and say that violence won’t solve anything. Only then Lykaon is yours to romance.', facts: [['Spare her', 'Opens the romance'], ['Kill her, or let him do it', 'No romance. The reward is the same']] },
  { id: 'say-kingfisher', name: 'The Kingfisher and the Robin', group: P, sub: 'Euboea and Skyros', k: 'agapios neritos', at: gr(404, 'The Kingfisher and the Robin'), what: 'Say that Neritos is beyond saving. That saves Agapios.', facts: [['Beyond saving', 'Agapios lives and you deal with Neritos'], ['Let Agapios talk to him', 'Neritos pushes him to his death']] },
  { id: 'say-misfortune', name: 'Island of Misfortune', group: C, sub: 'Xenia, Keos', k: 'pay 15000 drachmae pirates money', what: 'Be honest and leave her pirates alone. It costs 15,000 drachmae.', facts: [['Polite', '15,000 drachmae'], ['You lied or hurt a pirate', '17,000 drachmae']], warn: ['Save up before you go', 'You can’t go on in this part of the story without paying.'] },
  { id: 'say-boat', name: 'Follow That Boat', group: C, sub: 'Korinthia', k: 'woman mykonos anthousa', what: 'Agree to take the woman to Mykonos. She comes along and gives you one more quest.' },
  { id: 'say-girl', name: 'To Help a Girl', group: C, sub: 'Korinth', k: 'phoibe pig farm deinomenes', what: 'Listen to Phoibe first. Three right answers and nobody has to fight.', steps: ['He is going to the pig farm.', 'He is after a deed to some land.', 'Deinomenes.'], facts: [['One wrong', 'His guards attack, and you have to kill them all']] },
  { id: 'say-monger', name: 'Monger Down', group: C, sub: 'Korinth', k: 'brasidas anthousa lagos theater cave warehouse', at: v('YkcsCBF7pC0', 'CompletionCore Gaming', 'Monger Down'), what: 'Go with Brasidas and do it quietly in the cave. This one comes back much later.', facts: [['In the cave', 'Brasidas trusts you, and you can save Lagos later'], ['In the theater, for Anthousa', 'Lagos has to die']] },
  { id: 'say-doctor', name: 'The Doctor Will See You Now', group: C, sub: 'Argolis', k: 'hippokrates dymas patient bribe', what: 'Pay Dymas 10,000 drachmae. Then both patients live.', facts: [['Pay', 'Both live'], ['Wait for him', 'Hippokrates’s patient dies'], ['Drag him along', 'Dymas’s patient dies']] },
  { id: 'say-stone', name: 'Written in Stone', group: C, sub: 'Argolis', k: 'priest mikion pleistos bath', what: 'Lie. Say you were looking for a bath.', facts: [['The lie', 'You meet the priest at the olive tree in peace'], ['The truth', 'They wait for you there and the priest dies']] },
  { id: 'say-ashes', name: 'Ashes to Ashes', group: C, sub: 'Argolis', k: 'chrysis baby', what: 'Save the baby. You lose nothing.', facts: [['Save it', 'Chrysis gets away and waits in Death Comes for Us All, north-west of Argos'], ['Go after her', 'She dies now, and the baby with her']] },
  { id: 'say-lagos', name: 'Judge, Jury, Executioner', group: S, sub: 'Arkadia', k: 'lagos archon to kill or not to kill gluten free brasidas', at: v('ST43fEjS-94', 'Gaming with Abyss', 'Lagos lives'), what: 'Free his family with Brasidas first, then talk to him. He leaves the cult and gives you proof you need in Sparta.', facts: [['Save him', 'Counts as a dead cultist, and you still get his belt'], ['Kill him', 'Brasidas is angry, and you have no proof']], warn: ['Only if the Monger died in the cave', 'Did you do it in the theater? Then you can’t save him any more.'] },
  { id: 'say-kings', name: 'A Bloody Feast', group: S, sub: 'Sparta', k: 'which king cultist pausanias archidamos', what: 'One of the two kings is in the cult. Name the wrong one and he throws you out, but you can go on.', more: <Spoiler what="Which king?">Pausanias.</Spoiler> },
  { id: 'say-podarkes', name: 'Kyra or Thaletas', group: S, sub: 'Mykonos', k: 'podarkes rebels trouble in paradise', what: 'You can only have one of them. Side with the one you like, and flirt every time.', warn: ['Leave Podarkes alone until the quest asks', 'His death ends their story, and both romances with it.'] },
  { id: 'say-daphnae', name: 'Artemis’s Request', group: S, sub: 'Daphnae, Chios', k: 'daughters of artemis goddesses hunt', at: v('813zHiDb7Ms', 'ScereBro', 'The last choice with Daphnae'), what: 'Both ways finish the quest. If you love her, refuse.', facts: [['Fight', 'She dies and you lead the huntresses'], ['Refuse', 'She lives and sends you away']] },
];
const L = 'Assassin’s Creed Series', love = (at: number, title: string) => v('f9WsAmVWhGY', L, title, at), N = 'Early', M = 'Middle', D = 'Late';
export const ROMANCES: Row[] = ([
  ['odessa', 'Odessa', N, 'Ithaka, then Megaris', 5, 'Free her on Ithaka, then find her north-east of Megara and do all her quests.', undefined, 'penelope shroud family ordeal'],
  ['auxesia', 'Auxesia', N, 'Sanctuary of Delphi, Phokis', 513, 'Do Age Is Just a Number. It is worth it for the laugh alone.', undefined, 'supideo'],
  ['lykaon', 'Lykaon', N, 'Delphi, Phokis', 741, 'Tell him that violence won’t solve anything, and let Praxithea live.', ['His quests start after Memories Awoken.', 'Helping a Healer, Sins of the Past, The Unkindest Cut.'], 'praxithea'],
  ['daphnae', 'Daphnae', N, 'Temple of Artemis, Phokis', 2423, 'Bring her the skins of two or three animals and pick the heart each time.', undefined, 'daughters of artemis'],
  ['kosta', 'Kosta', N, 'Red Lake Bay, Lokris', 3836, 'The blacksmith. Do Family Values and flirt with him.', undefined, 'kostas'],
  ['alkibiades', 'Alkibiades', M, 'Athens, then Korinth and Elis', 2900, 'He says yes at the party already. Three chances in all.', ['Oil and Love, at Perikles’s Symposium.', 'Handle with Care, at the Temple of Aphrodite in Korinth.', 'Rock Hard.'], ''],
  ['aikaterine', 'Aikaterine', M, 'Athens', 3291, 'In the main story, in A-Musing Tale.', undefined, 'phryne'],
  ['roxana', 'Roxana', M, 'Hydrea, level 18', 4334, 'Train with her in Sparring with Roxana. You don’t have to win the race.', undefined, 'hundred hands melos'],
  ['xenia', 'Xenia', M, 'Keos', 4795, 'Finish her treasure hunts and pick the heart.', undefined, 'pirate'],
  ['thaletas', 'Thaletas', M, 'Mykonos', 1082, 'Take his side in his quarrels with Kyra. You can’t have both.', ['Trouble in Paradise opens after Athens’s Last Hope.', 'Do his quests before you kill Podarkes.'], 'spartan silver islands'],
  ['kyra', 'Kyra', M, 'Mykonos', 1648, 'Take her side, go to the beach with her, and stay away from Thaletas.', ['Trouble in Paradise opens after Athens’s Last Hope.', 'Do her quests before you kill Podarkes.'], 'rebel silver islands'],
  ['zopheras', 'Zopheras', D, 'Lakonia, level 32', 4984, 'In Not My Mother’s Daughter. Two others open it.', ['Training Days.', 'Brothers in Arms.', 'Not My Mother’s Daughter.'], ''],
  ['diona', 'Diona', D, 'Kythera, level 35', 3423, 'Do her quests from I, Diona on and flirt each time.', undefined, 'twin'],
  ['mikkos', 'Mikkos', D, 'Lemnos, level 42', 3984, 'In Tough Love, pick “Try a gentle approach”.', undefined, 'servant'],
] as const).map(([id, name, group, sub, at, what, steps, k]) => ({ id: 'love-' + id, name, group, sub, k, what, steps, at: love(at, name) }));
export const StoryChoices = () => (
  <AcPage game="odyssey" checked="2026-12-30" title="Choices" art="choices" at="50% 16%" noButtons noSpoilers intro="Stuck at an answer? Find the quest and see what each one leads to. Below it: everyone you can love, and how."
    sources={[['gamepressure, all important choices', 'https://www.gamepressure.com/assassins-creed-odyssey/list-of-all-important-choices/ze10742'], ['Gamers Heroes, choices and consequences', 'https://www.gamersheroes.com/game-guides/assassins-creed-odyssey-choices-and-consequences-guide/'], ['IGN, romances', 'https://www.ign.com/wikis/assassins-creed-odyssey/Sex_and_Romance'], ['GosuNoob, Praxithea', 'https://www.gosunoob.com/?p=122176'], ['Graenolf, the hard choices', yt('693TXOt1WXw')], [L + ', all romances', yt('f9WsAmVWhGY')], ['Assassin’s Creed Wiki, quests and pictures', 'https://assassinscreedwiki.accesstheanimus.com/']]}>
    <Section id="choices" title="What should you say?" sub="In the order you meet them. Who sits at your table in the end is decided by six other answers.">
      <div className="ac-gap-b"><Key href={END} end="go">Which ending do you get?</Key></div><div className="ac-od-say"><Rows list={CHOICES} what="choices" /></div>
    </Section>
    <Section id="nothing" title="These change nothing" sub="Pick what feels right and play on."><Tips tips={[
      ['Your first horse', 'All three are equally fast. Only the color is different.'],
      ['The two thugs at your door', 'Let them go and they come back with two friends. One more easy fight.'],
      ['The thieves in Portion Control', 'Let them live and tell the Spartan they are dead. He believes you.'],
      ['The men with the snakes, Athens', 'Kill them or let them go. You never hear of them again.'],
      ['The witch in Heart of Stone', 'The reward is the same either way.'],
      ['Asking for money', 'Most people pay, and hardly anyone holds it against you.'],
    ]} /></Section>
    <Section id="romance" title="Everyone you can love" sub="With Kassandra or Alexios, it makes no difference. The answers with a heart are the ones to pick."><Rows list={ROMANCES} what="romances" tick="Done" lines={{ Early: 'Before you reach Athens.', Middle: 'From Athens on, up to level 25.', Late: 'Far regions, from level 32.' }} /></Section>
  </AcPage>
);
