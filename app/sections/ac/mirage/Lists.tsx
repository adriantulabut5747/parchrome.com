// Mirage's look-ups: gear chests, mysterious shards, enigmas, and the books, artifacts and tales (finds.ts).
import { withBase } from '~/shell/paths';
import { Missable, Section } from '~/sections/aaa';
import { AcPage } from '../core';
import { ARTIFACTS, BOOKS, CHESTS, ENIGMAS, SHARDS, TALES } from './finds';
import { pic } from './gear';
import { Rows } from './Rows';
import './mirage.css';

const PP = 'https://www.powerpyx.com/assassins-creed-mirage-', day = '2026-12-30', WIKI = ['Photos: Assassin’s Creed Wiki', 'https://assassinscreedwiki.accesstheanimus.com/wiki/Baghdad'] as [string, string], maps = (slug: string) => ['Maps: Sportskeeda', 'https://www.sportskeeda.com/esports/' + slug] as [string, string];
export const Chests = () => (
  <AcPage game="mirage" checked={day} title="Gear chests" art="gear-chests" at="50% 24%" noButtons noSpoilers intro="All 30, each with a map. The locked ones show the way in, step by step."
    sources={[['PowerPyx, all gear chests', PP + 'all-gear-chest-locations/'], maps('all-assassin-s-creed-mirage-gear-chest-locations'), WIKI, ['HarryNinetyFour, the Four Markets chest', 'https://www.youtube.com/watch?v=YEIus9hYZpQ'], ['JorRaptor, things to get early', 'https://www.youtube.com/watch?v=EzfgVLnEI9o']]}>
    <Section id="chests" title="Where they are" sub="Every piece of gear has three chests. The first you open gives the piece, the next two its upgrade plans, in any order. Press a picture to see it large."><Rows list={CHESTS} what="gear chests" video={{ id: 'LBfSBIG-wVQ', by: 'PowerPyx' }} tick="Opened" lines={{ Harbiyah: 'North of the Round City. Open from your first hour.', Abbasiyah: 'South-west of the Round City, full of scholars.', Karkh: 'South and east of the Round City, full of merchants.', 'Round City': 'Inside the big wall. The whole Hidden One Outfit is here.', Wilderness: 'Outside the city. Take a horse or a camel.', 'Hidden chamber': 'Three chests side by side. They cost shards, not keys.' }} /></Section>
  </AcPage>
);
export const Shards = () => (
  <AcPage game="mirage" checked={day} title="Mysterious shards" art="mysterious-shards" at="50% 33%" noButtons noSpoilers intro="Ten people dressed in black carry one each. Together they open the three best chests in the game."
    sources={[['PowerPyx, all mysterious shards', PP + 'all-mysterious-shard-locations/'], maps('all-assassin-s-creed-mirage-mysterious-shards-locations'), WIKI, ['ConCon, all ten shards', 'https://www.youtube.com/watch?v=_dl6qgSXgt4'], ['PowerPyx, trophy guide', PP + 'trophy-guide-roadmap/']]}>
    <Section id="shards" title="Who carries them" sub="They walk around, so look inside the ring. In the options, Guaranteed Pickpocket makes every steal work.">
      <Missable title="Keep one for the achievement “You Snooze, You Lose”">Put the last carrier to sleep with a blowdart and steal the shard from them while they sleep. Only guards with a key or a shard count, and there are few of them.</Missable>
      <div className="ac-gap"><Rows list={SHARDS} what="shards" video={{ id: 'q3YswfnT3x4', by: 'PowerPyx' }} tick="Stolen" /></div>
    </Section>
    <Section id="use" title="What the shards buy" sub="Swim down into the Northern Oasis, east of Anbar, and follow the tunnel. You can go there before the story sends you.">
      <ul className="ac-buy ac-mi-buy">{[['2', 'samsaama', 'The Samsaama', 'Dagger, left chest', 'Every fifth hit gives back 10% of your health.'], ['3', 'shamshir', 'Shamshir-e Zomorrodnegar', 'Sword, right chest', 'You hit 50% harder, with half the health.'], ['5', 'milad', 'Milad’s Outfit', 'Outfit, middle chest', 'An air assassination sets off lightning that confuses everyone within 15 meters.']].map(([n, id, name, kind, what]) => (
        <li key={name} className="aa-box"><img src={withBase(pic(id))} alt="" loading="lazy" decoding="async" /><em>{n}<small>shards</small></em><div><h3>{name}</h3><small>{kind}</small><p>{what}</p></div></li>))}</ul>
    </Section>
  </AcPage>
);
export const Enigmas = () => (
  <AcPage game="mirage" checked={day} title="Enigma solutions" art={7} at="50% 45%" noButtons noSpoilers intro="Twelve scrolls, twelve buried treasures. Where each one is, and what is in it."
    sources={[['PowerPyx, all enigmas', PP + 'all-enigma-locations-treasure-solutions/'], maps('all-assassin-s-creed-mirage-enigma-locations'), WIKI, ['PC Gamer, enigma solutions', 'https://www.pcgamer.com/ac-mirage-enigma-locations/'], ['Gameranx, all enigmas', 'https://gameranx.com/features/id/477750/']]}>
    <Section id="enigmas" title="The twelve enigmas" sub="Search by the name on your scroll. The treasure shows up without the scroll too, so you can go straight there."><Rows list={ENIGMAS} what="enigmas" video={{ id: '_Oc-qiQlrZw', by: 'PowerPyx' }} tick="Solved" /></Section>
  </AcPage>
);
export const Books = () => (
  <AcPage game="mirage" checked={day} title="Books, artifacts and tales" art="books-and-artifacts" at="50% 45%" noButtons noSpoilers intro="The seven lost books, the 18 things Dervis wants back, and the tales of Baghdad."
    sources={[['PowerPyx, all lost books', PP + 'all-lost-book-locations/'], maps('all-assassin-s-creed-mirage-lost-book-locations'), WIKI, ['PowerPyx, Dervis’ artifacts', PP + 'all-dervis-artifacts-locations/'], ['PowerPyx, tales of Baghdad', PP + 'all-tales-of-baghdad-locations/'], ['Ultimate GamePlay, the Green Dome book', 'https://www.youtube.com/watch?v=2aGwqj4gClc']]}>
    <Section id="books" title="The seven lost books" sub="Bring them to Al-Jahiz in the House of Wisdom. Each one gives a skill point, and all of them his Scholar costume."><Rows list={BOOKS} what="books" tick="Found" /></Section>
    <Section id="artifacts" title="The 18 artifacts for Dervis" sub="People in the street carry them, so steal them. Dervis waits in Harbiyah and gives you the Treasure Hunter costume for all of them."><Rows list={ARTIFACTS.map(a => ({ ...a, group: a.sub as string, sub: undefined }))} what="artifacts" tick="Stolen" /></Section>
    <Section id="tales" title="The six tales of Baghdad" sub="Short stories in the street. Every one counts for its territory."><Rows list={TALES} what="tales" tick="Done" /></Section>
  </AcPage>
);
