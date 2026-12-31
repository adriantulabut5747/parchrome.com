import { Missable, Section, to, Watch } from '~/sections/aaa';
import { AcPage } from '../core';
import { Hundred, type Help } from '../Hundred';
import cups from './achievements.json';
import { ARTIFACTS, BOOKS, CHESTS, ENIGMAS, SHARDS, TALES } from './finds';
import { HUNTS } from './hunts';
import { ALULA } from './Valley';

const g = (n: string) => `/aaa/ac/mirage/g/${n}.webp`, ids = (l: readonly { id: string }[]) => l.map(x => x.id), at = '/assassins-creed/mirage/', v = (id: string, title: string, by = 'PowerPyx', s = 0) => ({ id, at: s, title, by });
const HELP: Record<string, Help> = {
  'You Snooze, You Lose': { text: 'The one you can lose. The warning on top of this page says how to be safe.', clip: v('e9o-U3pYRXI', 'You Snooze, You Lose') },
  'Masquerader': { text: 'Two disguises from the story: the White Patient Robe in The Great Symposium and the Eunuch Tunic in The Servant and the Impostor. Put both on when the quest offers them.' },
  'Playback': { text: 'Finish the challenges of every mission you can replay.', clip: v('EpG56A6WvpU', 'All Animus Sequence rewards', 'OverHyped Gamer', 90) },
  'Perfect Memory': { text: 'One mission is enough. The Informant is a short one.', clip: v('zcuwwF_QZ0A', 'The Informant', 'UntilTammaro', 3108) },
  'Give it the Slip': { text: 'Easier after helping the servant in the quest before. You can replay the mission.', clip: v('vIQ8M2mJ5R0', 'Give it the Slip', 'UntilTammaro', 26) },
  'Taste Your Own Medicine': { text: 'Hidden One Sword: hit another guard four times, then the one with the green sword.', clip: v('H75CS4itECA', 'Taste Your Own Medicine', 'UntilTammaro') },
  'Blade in the Crowd': { text: 'Stand with three or more people until you turn white, whistle, and strike when the guard comes. Ten times.' },
  'Gifted Escapist': { text: 'They come back when you travel away. Go to one north of Damascus Gate, break it, fast travel, repeat.', clip: v('RYb8d9CcwI4', 'Gifted Escapist') },
  'Eagle’s Will': { text: 'Stay in one fight for ten minutes without killing anyone or running away.', clip: v('Enjboar6Dh0', 'Eagle’s Will') },
  'Unstoppable': { text: 'Take both skills that add Focus and fill all five bars with stealth kills first.', clip: v('f4cIzbrUNGE', 'Unstoppable') },
  'Silencer': { text: 'The heavy guard in the Metal Factory in Harbiyah has one on his back. Throw the knife from behind.', clip: v('xdGDKjvAUGE', 'Silencer') },
  'Notorious': { text: 'Reach the third red sign and stay alive for ten minutes. Leave the hunters alive, tear down no posters and pay no Munadi.' },
  'The Shadow and the Flame': { text: 'They come when you are fully wanted. Smoke first, then hit from behind.' },
  'Sage': { text: 'There is a seventh book the game never marks, Kitab Al-Zahif in the swamp.' },
  'Patron of the Arts': { text: 'One scholar token each. Any five musicians.' }, 'Patron of Industry': { text: 'One merchant token each.' }, 'Patron of Sell-Swords': { text: 'One power token each. The same group can be paid again later.' },
  'Fearless': { text: 'All of them in one round takes two to three hours.', clip: v('bfos-PdiGWY', 'All viewpoints') },
  'Tools of the Trade': { text: 'It takes 1,460 components. Pay a trader one token first and they cost 3 instead of 5.' },
  'Treasure Seeker': { text: 'Token chests hold more tokens and cost one to open.', clip: v('wpdzbo08UBY', 'Open a token chest') },
};
export function Checklist() {
  return (
    <AcPage game="mirage" checked="2026-12-30" title="Mirage 100% checklist" art="checklist" at="50% 41%" noButtons noSpoilers intro="How much you have left, and all 61 achievements with help for the tricky ones."
      sources={[['Steam, achievements and their shares', 'https://steamcommunity.com/stats/3035570/achievements'], ['PowerPyx, trophy guide', 'https://www.powerpyx.com/assassins-creed-mirage-trophy-guide-roadmap/'], ['UntilTammaro, Animus Sequence challenges', 'https://www.youtube.com/watch?v=zcuwwF_QZ0A'], ['Steam guide, the achievements you can lose', 'https://steamcommunity.com/sharedfiles/filedetails/?id=3608567326'], ['Pictures and maps: Assassin’s Creed Wiki and Sportskeeda', 'https://assassinscreedwiki.accesstheanimus.com/wiki/Assassin%27s_Creed:_Mirage']]}>
      <Section id="lose" title="The one you can lose">
        <Missable title="You Snooze, You Lose: steal from a sleeping guard while you still can"><p>Only a guard with a key or a carrier of a mysterious shard counts. Most guards with a key are in one mission each, and there are only ten carriers. Keep one carrier for this: shoot a blowdart, then steal the shard while they sleep.</p><p className="ac-from"><a {...to(at + 'mysterious-shards')}>Where the ten carriers are</a></p><Watch clip={HELP['You Snooze, You Lose'].clip!}>Watch it</Watch></Missable>
      </Section>
      <Hundred game="mirage" cups={cups} help={HELP} lists={[
        { name: 'Gear chests', href: at + 'gear-chests', ids: ids(CHESTS), pic: g('chest-1-b') }, { name: 'Mysterious shards', href: at + 'mysterious-shards', ids: ids(SHARDS), pic: g('chest-29-b') }, { name: 'Enigmas', href: at + 'enigmas', ids: ids(ENIGMAS), pic: g('enigma-1-c') }, { name: 'Rostam set', href: at + 'weapons-and-outfits?want=rostam', ids: ids(HUNTS.find(h => h.id === 'rostam')!.legs), pic: g('job-marked-coins') },
        { name: 'Lost books', href: at + 'books-and-artifacts#books', ids: ids(BOOKS), pic: g('q-books-a') }, { name: 'Dervis’ artifacts', href: at + 'books-and-artifacts#artifacts', ids: ids(ARTIFACTS), pic: g('artifact-1-b') }, { name: 'Tales of Baghdad', href: at + 'books-and-artifacts#tales', ids: ids(TALES), pic: g('tale-1-b1') },
        { name: 'Valley of Memory', href: at + 'valley-of-memory#find', ids: ids(ALULA), pic: '/aaa/home/mirage/p/valley-of-memory.webp' },
      ]} />
    </AcPage>
  );
}
