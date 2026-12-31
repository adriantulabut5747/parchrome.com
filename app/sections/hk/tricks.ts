// What stands next to a boss guide: how hard the boss is, how many hits stun it, and tricks its guide doesn't say yet.
// Our own words. The numbers of the first game are from Albert's boss notes (BOSS_SOURCES), the rest from TRICK_SOURCES.
import type { Source } from '~/sections/aaa';
import type { Which } from './data';

export const HARD_WORDS = ['', 'Easy', 'Fair', 'Tough', 'Hard', 'Brutal'] as const;
/** 1 to 5. The first game: Game Voyagers' marks out of ten (up to 3, 5.5, 7, 8.25 and more). Silksong: the players' vote on Unduel, S to F.
    A boss that neither of them ranks has no mark. */
export const HARD_LISTS: readonly (readonly [level: 1 | 2 | 3 | 4 | 5, ids: string])[] = [
  [1, 'boss-massive-moss-charger boss-gruz-mother boss-vengefly-king boss-false-knight boss-broken-vessel boss-marmu ss-boss-moss-mother ss-boss-voltvyrm ss-boss-palestag ss-boss-fourth-chorus ss-boss-bell-beast ss-boss-zango ss-boss-summoned-saviour ss-boss-garmond-and-zaza ss-boss-skull-tyrant'],
  [2, 'boss-flukemarm boss-soul-warrior boss-hornet-1 boss-crystal-guardian boss-gorb boss-oblobbles ss-boss-watcher ss-boss-khann ss-boss-cogwork-dancers ss-boss-broodmother ss-boss-father-flame ss-boss-sister-splinter ss-boss-crawfather ss-boss-great-conchflies ss-boss-gurr'],
  [3, 'boss-soul-master boss-xero boss-nosk boss-elder-hu boss-uumuu boss-hollow-knight boss-mantis-lords boss-dung-defender boss-brooding-mawlek boss-enraged-guardian boss-no-eyes winged-nosk ss-boss-trobbio ss-boss-savage-beastfly ss-boss-widow ss-boss-bell-eater ss-boss-silk ss-boss-shakra ss-boss-lace ss-boss-clover-dancers ss-boss-phantom ss-boss-forebrothers ss-boss-pinstress ss-boss-moorwing ss-boss-raging-conchfly ss-boss-unravelled ss-boss-nyleth ss-boss-second-sentinel ss-boss-lugoli ss-boss-lost-garmond'],
  [4, 'boss-galien oro-mato boss-collector boss-god-tamer boss-hive-knight boss-grimm boss-white-defender boss-lost-kin boss-markoth boss-hornet-2 ss-boss-trobbio-2 ss-boss-first-sinner ss-boss-seth ss-boss-groal ss-boss-last-judge'],
  [5, 'sheo boss-soul-tyrant boss-watcher-knights boss-traitor-lord boss-failed-champion sly boss-grey-prince-zote sisters-of-battle boss-radiance pure-vessel boss-nightmare-king absolute-radiance ss-boss-lost-lace ss-boss-karmelita'],
];
export const HARD: Record<string, number> = Object.fromEntries(HARD_LISTS.flatMap(([n, ids]) => ids.split(' ').map(id => [id, n])));

/** Hits until it is stunned: in all, or in a row without a break. Only known for the first game. */
export const STUN: Record<string, readonly [all: number, row: number]> = {
  'boss-hornet-1': [11, 6], 'boss-soul-master': [9, 7], 'boss-broken-vessel': [13, 9], 'boss-hollow-knight': [13, 9], 'boss-hornet-2': [13, 7], 'boss-collector': [14, 11], 'boss-dung-defender': [16, 8], 'boss-hive-knight': [17, 12],
  'boss-grimm': [14, 12], 'boss-nightmare-king': [14, 12], 'boss-lost-kin': [13, 7], 'boss-soul-tyrant': [19, 10], 'boss-grey-prince-zote': [17, 14], sheo: [12, 9], sly: [15, 11], 'pure-vessel': [12, 9],
};

export type Trick = readonly [title: string, text: string];
export const TRICKS: Record<string, readonly Trick[]> = {
  // ---------- Hollow Knight ----------
  'boss-false-knight': [['Barrels can knock him down', 'They count against the armor like your own hits. In the rage two or three good ones do more than your nail.'], ['Don’t wait with the head', 'If you leave the head alone for too long he simply gets up again, and that round was for nothing.'], ['The last round is simpler', 'After the second fall he stops hopping around. Only the slams are left.']],
  'boss-hornet-1': [['Six fast hits stun her', 'Hits in a row count more than single ones. When you have her against a wall, stay on her.'], ['Missed the jump?', 'If the needle is already under you, strike down. You bounce off it and take no damage.'], ['She always jumps after a stun', 'Don’t swing at the spot where she kneels. Wait a step away and hit her as she takes off and lands.']],
  'boss-soul-master': [['Hit him upwards from right below', 'While he floats and makes orbs you can swing the whole time, and seven quick hits stun him.'], ['Don’t cheer too early', 'After his first “death” you fall through the floor and the second half starts. Heal before you follow him.']],
  'boss-dung-defender': [['Eight fast hits work too', 'No Desolate Dive yet? Eight hits in a row stun him as well, or sixteen in all.'], ['His health grows with your nail', 'He has 700 health with the first nail and 900 with the last, so waiting for an upgrade helps less than you would think.'], ['Keep a dive for half health', 'That is when the long frenzy starts, and only once. One dive ends it.']],
  'boss-watcher-knights': [['Twenty seconds alone', 'The second knight joins after about twenty seconds, when the music grows. Use that time.'], ['Spells work on the ball', 'Your nail bounces off a rolling knight, but a Vengeful Spirit or a dive goes right through it.'], ['Soul for free', 'While one stands up and roars you can’t hurt it, but the Dream Nail still gives you soul.']],
  'boss-uumuu': [['Come in with full soul', 'It is open for less than four seconds. Three Abyss Shrieks with Shaman Stone win the fight in one go, so rest on the bench first.'], ['The top is a coin toss', 'In the burst, only one side of the upper platforms is safe. Both of the lower ones always are.']],
  'boss-hollow-knight': [['Nine fast hits stun it', 'That only works in the first two parts. Later it can’t be stunned any more.'], ['Your nail means nothing while it stabs itself', 'Every hit is cut down to 1 damage then. Heal, don’t swing.'], ['It gets up once more', 'At the end it takes back 250 health. It barely fights any more, so stay calm.']],
  'boss-radiance': [['The Dream Nail works in the fourth part', 'On the small platforms you can use it to win back soul. In no other part.'], ['Baited orbs are harmless', 'Stand close to the floor, let the orb come, then dash away. It bursts on the ground.'], ['The spikes cost only one mask', 'Everything else costs two. If you have to touch something, touch those.']],
  'boss-gruz-mother': [['Spells end it fast', 'Six Vengeful Spirits are enough, or eighteen hits with the first nail.'], ['The dash makes her harmless', 'If she gives you trouble, get the Mothwing Cloak in Greenpath first and come back.']],
  'boss-vengefly-king': [['He runs out of flies', 'In Greenpath he can call ten pairs. Each fly dies in a hit or two and pays you back in soul.']],
  'boss-brooding-mawlek': [['The big spit is your chance', 'It can’t move until everything has come down. Get behind it early and hit until the last drop lands.'], ['Heal behind it', 'With Baldur Shell on you can heal right next to it while it spits the other way.']],
  'boss-mantis-lords': [['You can come back later', 'You don’t have to win here now. The Mantis Claw lies in their village, and you get it without this fight.'], ['Wait at one side', 'The one far from you likes to throw, the one near you likes to dash. Throws are the easy ones, so keep some distance.'], ['Duck with Shape of Unn', 'As a slug you fit under the dash and keep healing.']],
  'boss-broken-vessel': [['The flood comes three times', 'At 370, 220 and 110 health. Keep soul for a Desolate Dive each time: it hurts and nothing hurts you.'], ['Nine fast hits stun it', 'Push it into a corner with quick hits or Cyclone Slash.']],
  'boss-crystal-guardian': [['He always starts with the beams from above', 'Look for the gap as soon as you wake him.'], ['Shoot him from outside', 'He sleeps on his bench. Hits from outside the room hurt him and don’t start the fight.']],
  'boss-enraged-guardian': [['When he hops close, stay', 'He often fires the wrong way then. That is worth three or four hits.']],
  'boss-nosk': [['It gets harder at the end', 'The rain starts when it has less than 560 health. Until then you hardly have to leave your spot.'], ['It is still there in the rain', 'You can hit it on the ceiling with a long nail, Howling Wraiths or Grimmchild.']],
  'boss-collector': [['Bring the Coiled Nail', 'With it everything that comes out of the jars dies in one hit. The Channelled Nail with Strength does it too.'], ['The jars hurt too', 'They hit you on the way down, before they break. Look up before you swing.']],
  'boss-hornet-2': [['Seven fast hits stun her', 'Push her with quick hits and she never gets to her traps.'], ['Trade hits and win', 'If you can’t learn her, wear Quick Slash, Lifeblood Heart, Grubsong and Stalwart Shell, take the hits, and heal at every stun.'], ['Leave Grimmchild at home', 'It shoots at the traps first, not at her.']],
  'boss-traitor-lord': [['He comes in swinging', 'The leap that starts the fight already costs 2 masks. Dash away at once.'], ['Bring help', 'Meet Cloth on her way through the kingdom and she fights here with you. Each of her blows does 15 damage.'], ['The waves start late', 'Only below 500 health. Use the first part to hit as much as you can.']],
  'boss-flukemarm': [['The nail that makes it easy', 'The Channelled Nail kills a fluke in one hit. So does the Sharpened Nail with Strength.'], ['You can stay in the air', 'Keep striking down on her head and you bounce there all the time. Longnail or Mark of Pride helps.']],
  'boss-hive-knight': [['Move while you hit', 'Cyclone Slash lets you walk while you spin, so you stay on him when he gets pushed away.'], ['Don’t jump out of his slash', 'When he vanishes he finds you in the air as well. Dash instead.']],
  'boss-pale-lurker': [['Dash in, dash out', 'Dash Slash with Nailmaster’s Glory gets you close and away again before it swipes.']],
  'boss-grimm': [['A stun is short', 'After fourteen hits, or twelve in a row, he breaks up into bats for three and a half seconds.'], ['Let him bow', 'If you wait until he has bowed, he starts with one of his normal attacks and not with the pufferfish.']],
  'boss-nightmare-king': [['Losing costs nothing', 'It is a dream: you wake up, and Fragile Strength and Fragile Heart don’t break here. Wear them.'], ['Bats don’t make him weak', 'They fly for two seconds and take only a little damage. Better heal.'], ['Practice on Grimm', 'The moves are the same. Win against him without being hit twice, then come here.']],
  'boss-massive-moss-charger': [['It gets stuck at the edge', 'When it flops at the end of the room it can’t move for a moment.']],
  'boss-soul-warrior': [['The first move is always the dive', 'Stand still, step aside when he vanishes, and you have your first two hits.']],
  'boss-soul-warrior-2': [['The first move is always the dive', 'Step aside as soon as he vanishes. Then clear the Follies.']],
  'boss-zote': [['Fill your soul on him', 'He is the last one of the trial, and he gives soul with every hit.']],
  'boss-oblobbles': [['Nail arts for the wild one', 'The breaks between its shots are short. One strong hit in each is worth more than two quick ones.']],
  'boss-god-tamer': [['The roll aims late', 'The beast lands where you stand when it hits the wall, not where you were before. Move after the bang.'], ['Make it easy', 'Weaversong, and Crystal Heart to stay up on the wall: the spiders win while you wait. It doesn’t work in Godhome.']],
  grimmkin: [['They stop after big attacks', 'Spray, spiral and pillars all leave them open for a few seconds. The charge doesn’t.']],
  'boss-xero': [['Fragile charms are safe here', 'It is a dream, so Fragile Strength never breaks in it. Wear it.'], ['Four nails from half health', 'Then the pause gets shorter too. Save your soul for that part.']],
  'boss-gorb': [['The rings double', 'From 70% health two waves come, from 40% three. Wait for the last one before you go in.'], ['Fragile charms are safe here', 'It is a dream. Fragile Strength makes it shorter.']],
  'boss-elder-hu': [['He never flies high', 'You reach him with your nail from the ground, right after the rings have landed.'], ['Fragile charms are safe here', 'It is a dream, so wear Fragile Strength.']],
  'boss-marmu': [['Walls make it faster', 'It speeds up each time it bounces. Hit it before it touches the next wall.']],
  'boss-no-eyes': [['The end is the hard part', 'The ghosts come faster below 150 health and again below 90. Keep your soul for a last heal.']],
  'boss-galien': [['Fragile charms are safe here', 'He has to go down fast, so wear Fragile Strength. It doesn’t break in a dream.']],
  'boss-markoth': [['The first half is your half', 'From half health he has two shields. Use the time before that.'], ['Fight from the wall', 'He is slow and big. Hold on to a wall and send Shade Soul after him.']],
  'boss-failed-champion': [['The head has little health', '60 the first time, then 40. Heal up completely first, then finish it in one go.'], ['Losing costs nothing', 'It is a dream. Fragile Strength and Fragile Heart don’t break.']],
  'boss-soul-tyrant': [['The second half is short', 'He has only 350 health left there. Go down with full soul and a few strong spells end it.']],
  'boss-lost-kin': [['Seven fast hits stun it', 'Every stun gives you time to heal, so Quick Slash is the best charm here.'], ['Losing costs nothing', 'It is a dream, so use your fragile charms.']],
  'boss-white-defender': [['Each win makes the next one worse', 'His hits cost 1 mask the first time, then 2, and so on up to 5.'], ['Keep him in the air', 'When he is rolled up, hit him from below. He has to touch the floor three times to get out of the ball.']],
  'boss-grey-prince-zote': [['One win is enough', 'You get the essence the first time. From the fourth fight on he only hurts more.'], ['Hit the little ones away', 'You can’t hurt them as they appear, but your nail still pushes them off.']],
  'oro-mato': [['Break their row', 'When they take turns, step between them once. That stops the long chain before its big finish.'], ['Soul from the one who sits', 'When one is out of the fight, the Dream Nail still gets you soul from him.']],
  sheo: [['Nine fast hits stun him', 'Go after him when he rolls away.']],
  sly: [['Heal between the halves', 'When he falls the first time there is room for two masks, three with Quick Focus.']],
  'pure-vessel': [['It charges its big attack in the open', 'When it focuses, it doesn’t heal. A Shade Soul from afar is free damage.'], ['Jumping calls it up', 'Stay in the air too long and it jumps at you. Keep your jumps short.']],
  'winged-nosk': [['After the outbreak comes the swoop', 'Always. Be ready to jump while the blobs still lie on the floor.']],
  'sisters-of-battle': [['When two dash, the third drops', 'It never does anything else then. Jump, land, step aside.']],
  'absolute-radiance': [['One part at a time', 'In the Hall of Gods you can fight her again and again, without the forty bosses before her.']],

  // ---------- Silksong ----------
  'ss-boss-moss-mother': [['Stand where the small ones land', 'They need two hits each and each hit fills your silk. That is your next heal.']],
  'ss-boss-bell-beast': [['She stops at both ends', 'After every run there is a short stop at the wall. Be there first and hit her as she turns.']],
  'ss-boss-lace': [['Heal far away', 'Get to the other end of the platform before you bind. She needs a moment to come.']],
  'ss-boss-fourth-chorus': [['Three falls and it is nearly over', 'After the third time it collapses the last part starts. Then only the rock counts.']],
  'ss-boss-savage-beastfly': [['Let the wall do it', 'Stand next to a wall and dodge late. It flies into the wall and is dazed, and you get a free heal.']],
  'ss-boss-moorwing': [['Lost once? Get help', 'After your first defeat you can ask friends in Greymoor to fight with you.']],
  'ss-boss-widow': [['Heal while you hover', 'If you bind in the air you stay up there until it is done, over whatever crosses the floor.']],
  'ss-boss-last-judge': [['Open the bench first', 'There is one in the Blasted Steps, about forty seconds away. Without it every try costs minutes.'], ['Silkspear, not Thread Storm', 'You rarely stay close long enough for a storm. The spear hits from where you are safe.'], ['You can skip this fight', 'Go through Sinner’s Road and the Mist to the Exhaust Organ. Phantom waits there, and most players find that fight easier.'], ['Tools that help', 'The Plasmium Phial for more health, and the Flea Brew to be quicker.']],
  'ss-boss-phantom': [['It opens the Citadel too', 'Win here and you don’t need the Last Judge.']],
  'ss-boss-lace-2': [['Tools that hit while you dodge', 'Cogfly and Tacks. With the Pollip Pouch they poison her as well.']],
  'ss-boss-groal': [['Better dirty than dead', 'The maggot water is the safest place when it breathes in or fires white blasts. Wash off afterwards.'], ['Tools hit it under water', 'Cogflies and Curveclaw find it while you stay in your corner.']],
  'ss-boss-silk': [['Lay Tacks in the first part', 'She stays near the same place, so they hit again and again.']],
  'ss-boss-nyleth': [['Do your homework in the first part', 'Use up your tools while there is a floor. Later you need your hands for the wall.']],
  'ss-boss-khann': [['Tacks and poison', 'He stands still a lot. Lay Tacks beside him, with the Pollip Pouch if you have it.']],
  'ss-boss-karmelita': [['Two different jobs', 'Her warriors come in groups, so bring one tool that hits many at once, and keep the others for her.']],
  'ss-boss-palestag': [['Let the tools chase her', 'Throw a Cogfly and lay Sting Shards. She runs into them on her own.']],
  'ss-boss-lost-lace': [['A set that wins', 'The Architect Crest with Cogfly, Tacks and Throwing Ring. It refills your tools from silk in the middle of the fight.'], ['Things that save a try', 'The Fractured Mask takes one deadly hit, and Reserve Bind gives you one more heal.'], ['Stay on the wall', 'With Ascendant’s Grip you hang above the waves without sliding down.']],
};

/** Works on every boss: [picture, title, text]. */
export const BASICS: Record<Which, readonly (readonly [art: string, title: string, text: string])[]> = {
  hk: [
    ['boss-hornet-1', 'Only watch, the first time', 'Go in and don’t attack. Just look at what it does until you fall. After two such tries you know its moves, and that is most of the fight.'],
    ['nail-1', 'Two hits, then away', 'Most hits you take come from one swing too many. Hit twice after an attack and step back, even when you think there is time for more.'],
    ['item-vessel-fragment', 'Heal when it is busy', 'One mask takes about a second. So don’t heal because you are low, heal because the boss has just started something long. Each guide says when.'],
    ['boss-soul-master', 'Fast hits stun', 'Many bosses kneel after a number of hits, and hits in a row count more. It is the number that counts, not the damage. Then heal, or hit it again.'],
    ['boss-xero', 'Dreams are free', 'If you lose a fight you entered with the Dream Nail, you just wake up. No shade, no lost geo, and fragile charms don’t break.'],
    ['charm-2', 'Fetch your shade first', 'While your shade is out there you hold less soul. If it waits in the boss room, stay by the door and let it come to you.'],
    ['item-mask-shard', 'Come back stronger', 'Stuck after ten tries? One nail upgrade or a few mask shards do more than ten more tries. No boss but the ones in the story has to be done today.'],
  ],
  ss: [
    ['ss-boss-lace', 'Only watch, the first time', 'Go in and don’t attack. Just look at what it does until you fall. After two such tries you know its moves, and that is most of the fight.'],
    ['needle-1', 'Two hits, then away', 'Most hits you take come from one swing too many. Hit twice after an attack and step back, even when you think there is time for more.'],
    ['ss-silkspear', 'Always keep one heal', 'A full spool gives you three masks at once. Don’t spend the last of it on a silk skill.'],
    ['ss-drift', 'Heal in the air', 'If you bind while you jump, you hang in the air until it is done. That gets you over charges, waves and spikes.'],
    ['ss-tool-tacks', 'Use your tools', 'They come back at every bench. Lay Tacks or let a Cogfly out at the start, and the boss loses health while you only dodge.'],
    ['item-ss-shell-shard', 'Your cocoon fills your silk', 'Break it in the middle of the fight, when you need to heal. If it lies in the boss room, leave it until then.'],
    ['item-ss-mask-shard', 'Come back stronger', 'Stuck after ten tries? One needle upgrade or a mask more does more than ten more tries. Go somewhere else first and come back.'],
  ],
};

export const TRICK_SOURCES: Record<Which, readonly Source[]> = {
  hk: [['Game Voyagers: how hard each boss is', 'https://gamevoyagers.com/?p=9345']],
  ss: [['Unduel: how hard the bosses are, voted by players', 'https://unduel.com/t/silksong/silksong-bosses-difficulty-6wWMRIpVMm7kN2M2aCzlJo/tier-list'], ['PCGamesN: every Silksong boss', 'https://www.pcgamesn.com/hollow-knight-silksong/bosses'], ['Pocket Tactics: Silksong bosses', 'https://www.pockettactics.com/hollow-knight-silksong/bosses'], ['Space4Games: tips for tough battles', 'https://space4games.com/en/?p=63423']],
};
