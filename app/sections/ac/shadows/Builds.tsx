// Builds: pick the hero and how you fight. The set with a picture and the place of every piece (ticks shared with Legendary Gear), the skills, the fight and the video.
import { Section, Steps, useStored, VideoAt } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { AcPage } from '../core';
import { LEGENDARY } from './finds';
import { Rows, type Row } from './Rows';
import { BUILDS, type Build } from './sets';
import './shadows.css';

const HEROES = [['Naoe', 5, 'Shinobi. Quick, quiet, dies fast'], ['Yasuke', 2, 'Samurai. Slow, loud, hard to kill']] as const;
const rows = (b: Build): Row[] => b.pieces.map(({ gear, engrave }) => { const r = LEGENDARY.find(x => x.id === gear.id)!; return { ...r, group: '', facts: [...(engrave ? [['Engrave', engrave] as const] : []), ...r.facts!] }; });
export function Builds() {
  const [id, save] = useStored('pc-aaa-ac-sh-build', BUILDS[0].id), b = BUILDS.find(x => x.id === id) ?? BUILDS[0];
  return (
    <AcPage game="shadows" checked="2026-12-30" title="Builds" art="builds" at="50% 14%" noButtons noSpoilers intro="Six sets for Naoe and Yasuke: what to wear, what to learn, how to fight, and where every piece is."
      sources={[...BUILDS.filter((x, i) => BUILDS.findIndex(y => y.href === x.href) === i).map(x => [`${x.by}, ${x.name}`, x.href] as const), ['Ubisoft, what changed in update 1.1.8', 'https://www.ubisoft.com/en-us/game/assassins-creed/news/QjNpr1eaoM8NtmzqGt4Gb/ac-shadows-title-update-118-release-notes'], ['Pictures of the gear: Assassin’s Creed Wiki', 'https://assassinscreedwiki.accesstheanimus.com/wiki/Assassin%27s_Creed:_Shadows'], ['Maps and photos of the chests: Method', 'https://method.gg/assassins-creed-shadows/all-hidden-chest-locations-assassin-s-creed-shadows-full-guide']]}>
      <Section id="pick" title="How do you want to play?">
        <div className="ac-heroes">{HEROES.map(([hero, pic, line]) => (
          <div key={hero} className="aa-box" data-on={b.hero === hero || undefined}>
            <img src={withBase(`/aaa/home/shadows/${pic}.webp`)} alt="" decoding="async" /><div><h3>{hero}</h3><p>{line}</p></div>
            <ul>{BUILDS.filter(x => x.hero === hero).map(x => <li key={x.id}><button type="button" aria-pressed={x.id === b.id} onClick={() => save(x.id)}><b>{x.style}</b><small>{x.name}</small></button></li>)}</ul>
          </div>))}</div>
      </Section>
      <Section id="set" title={b.name} sub={`${b.why} ${b.stage}`}><Rows key={b.id} list={rows(b)} what="pieces" tick="Got it" /></Section>
      <Section id="play" title="How to play it">
        <div className="ac-sh-two">
          <div className="aa-box ac-skills"><h3>What to learn</h3><dl>{b.skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
          <div className="aa-box ac-skills"><h3>How to fight</h3><Steps steps={b.fight} /></div>
        </div>
      </Section>
      {b.clip && <Section id="video" title="Watch it"><div className="aa-box ac-watch" data-parts={1}><VideoAt key={b.id} {...b.clip} /></div></Section>}
    </AcPage>
  );
}
