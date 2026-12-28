// Mirage's look-ups: gear chests, mysterious shards, enigmas, and the books, artifacts and tales (finds.ts).
import { Missable, Section } from '~/sections/aaa';
import { AcPage } from '../core';
import { Finder } from '../Finder';
import { ARTIFACTS, BOOKS, CHESTS, ENIGMAS, SHARDS, TALES } from './finds';

const PP = 'https://www.powerpyx.com/assassins-creed-mirage-', day = '2026-12-28';
export const Chests = () => (
  <AcPage game="mirage" checked={day} title="Gear chests" art={2} at="50% 30%" noButtons noSpoilers intro="All 30, with the way in for the locked ones and the video from the right second."
    sources={[['PowerPyx, all gear chests', PP + 'all-gear-chest-locations/'], ['HarryNinetyFour, the Four Markets chest', 'https://www.youtube.com/watch?v=YEIus9hYZpQ'], ['JorRaptor, things to get early', 'https://www.youtube.com/watch?v=EzfgVLnEI9o']]}>
    <Section id="chests" title="Where they are" sub="Every piece has three chests. The first you open gives the piece, the next two its upgrades, in any order."><Finder list={CHESTS} what="gear chests" video={{ id: 'LBfSBIG-wVQ', by: 'PowerPyx' }} tick="Opened" /></Section>
  </AcPage>
);
export const Shards = () => (
  <AcPage game="mirage" checked={day} title="Mysterious shards" art={3} at="50% 40%" noButtons noSpoilers intro="Ten people in black robes carry one each. Together they open the three best chests in the game."
    sources={[['PowerPyx, all mysterious shards', PP + 'all-mysterious-shard-locations/'], ['ConCon, all ten shards', 'https://www.youtube.com/watch?v=_dl6qgSXgt4'], ['PowerPyx, trophy guide', PP + 'trophy-guide-roadmap/']]}>
    <Section id="shards" title="Who carries them" sub="They walk around, so look near the spot. In the options, Guaranteed Pickpocket makes every steal work.">
      <Missable title="Keep one for the achievement “You Snooze, You Lose”">Put the last carrier to sleep with a blowdart and steal the shard from them while they sleep. Only guards with a key or a shard count, and there are few of them.</Missable>
      <div className="ac-gap"><Finder list={SHARDS} what="shards" video={{ id: 'q3YswfnT3x4', by: 'PowerPyx' }} tick="Stolen" /></div>
    </Section>
    <Section id="use" title="What the shards buy" sub="Swim down into the Northern Oasis, east of Anbar, and follow the tunnel. You can go there before the story sends you.">
      <ul className="ac-buy">{[['2', 'The Samsaama', 'Dagger, left chest', 'Every fifth hit gives back 10% of your health.'], ['3', 'Shamshir-e Zomorrodnegar', 'Sword, right chest', 'You hit 50% harder, with half the health.'], ['5', 'Milad’s Outfit', 'Outfit, middle chest', 'An air assassination sets off lightning that confuses everyone within 15 meters.']].map(([n, name, kind, what]) => (
        <li key={name} className="aa-box"><em>{n}<small>shards</small></em><div><h3>{name}</h3><small>{kind}</small><p>{what}</p></div></li>))}</ul>
    </Section>
  </AcPage>
);
export const Enigmas = () => (
  <AcPage game="mirage" checked={day} title="Enigma solutions" art={7} at="50% 45%" noButtons noSpoilers intro="Twelve scrolls, twelve buried treasures. Where each one is, and what is in it."
    sources={[['PowerPyx, all enigmas', PP + 'all-enigma-locations-treasure-solutions/'], ['PC Gamer, enigma solutions', 'https://www.pcgamer.com/ac-mirage-enigma-locations/'], ['Gameranx, all enigmas', 'https://gameranx.com/features/id/477750/']]}>
    <Section id="enigmas" title="The twelve enigmas" sub="Search by the name on your scroll. The treasure shows up without the scroll too, so you can go straight there."><Finder list={ENIGMAS} what="enigmas" video={{ id: '_Oc-qiQlrZw', by: 'PowerPyx' }} tick="Solved" /></Section>
  </AcPage>
);
const REST = [...BOOKS, ...ARTIFACTS, ...TALES];
export const Books = () => (
  <AcPage game="mirage" checked={day} title="Books, artifacts and tales" art={1} at="50% 45%" noButtons noSpoilers intro="The seven lost books, the 18 things Dervis wants back, and the tales of Baghdad."
    sources={[['PowerPyx, all lost books', PP + 'all-lost-book-locations/'], ['PowerPyx, Dervis’ artifacts', PP + 'all-dervis-artifacts-locations/'], ['PowerPyx, tales of Baghdad', PP + 'all-tales-of-baghdad-locations/'], ['Ultimate GamePlay, the Green Dome book', 'https://www.youtube.com/watch?v=2aGwqj4gClc']]}>
    <Section id="all" title="Where they are" sub="Books go to Al-Jahiz in the House of Wisdom for his Scholar costume. Artifacts go to Dervis in Harbiyah for the Treasure Hunter costume."><Finder list={REST} what="things to find" tick="Done" by="Kind" /></Section>
  </AcPage>
);
