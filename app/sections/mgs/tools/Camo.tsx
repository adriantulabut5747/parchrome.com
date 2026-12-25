// Camo helper (Delta): say where you are and get what to wear; then every camouflage and face paint to tick off.
import { useState } from 'react';
import { Icon, matches, None, Search, Seg, to, useTicks } from '~/sections/aaa';
import { HOME, MgPage, onMap, src } from '../core';
import { BOARDS, CAMOS, FACES, GOT, PICKS, type Board, type Skin } from '../data/camo';
import { swatch } from '../data/icons';
import { Cards, Done, Lines } from '../parts';
import { Ico, Sec, Tips } from '../signs';

const best = CAMOS.filter(c => ['Snake', 'Moss', 'Spirit', 'Sneaking Suit', 'Fire', 'Animals'].includes(c.name));
const TAG = { start: undefined, found: undefined, clear: 'After the story', deluxe: 'Deluxe' } as const;
const line = (kind: 'c' | 'f') => (c: Skin) => ({ id: c.id, ico: swatch(kind, c.name), name: c.name, tag: TAG[c.got], text: <>{c.does && <>{c.does} </>}<span className="mg-how">{c.how}</span></>, pin: c.pin });

function All({ list, what, kind }: { list: Skin[]; what: string; kind: 'c' | 'f' }) {
  const [q, setQ] = useState(''), [got, setGot] = useState<string>(''), t = useTicks(), rows = list.filter(c => (!got || c.got === got) && matches([c.name, c.does, c.how].join(' '), q));
  return (
    <>
      <div className="aa-tools"><Search what={`${list.length} ${what}`} value={q} set={setQ} /><Seg label="How you get it" items={GOT} value={got} pick={setGot} /></div>
      <Done n={list.filter(c => t.has(c.id)).length} of={list.length} what={what + ' owned'} />
      {rows.length ? <div className="mg-two mg-swatches"><Lines items={rows.map(line(kind))} /></div> : <None clear={() => { setQ(''); setGot(''); }}>Nothing fits that.</None>}
    </>
  );
}

export function Camo() {
  const [board, setBoard] = useState<Board>('jungle'), [area, setArea] = useState(PICKS[0].area), here = PICKS.filter(p => p.board === board), p = here.find(x => x.area === area) ?? here[0];
  return (
    <MgPage only="delta" title="Camo helper" art="d5" at="50% 40%" intro="Say where you are and see what to put on. Then tick off all 59 camouflages and 25 face paints." sources={src(
      ['Push Square: all uniforms', 'https://www.pushsquare.com/guides/metal-gear-solid-delta-all-uniforms-and-how-to-get-them'], ['Push Square: all face paints', 'https://www.pushsquare.com/guides/metal-gear-solid-delta-all-face-paints-and-how-to-get-them'], ['PowerPyx: camo and face paint locations', 'https://www.powerpyx.com/metal-gear-solid-3-delta-all-camo-face-paint-locations/'],
      ['Gameranx: camo and face paint locations', 'https://gameranx.com/features/id/546916/article/metal-gear-solid-delta-snake-eater-all-camo-and-face-paint-locations/'], ['GamingBolt: how to unlock all camos', 'https://gamingbolt.com/metal-gear-solid-delta-snake-eater-guide-how-to-unlock-all-camos'], ['Game8: best camos', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/546045'], ['Game8: walkthrough', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/536721'],
      ['Gamer Guides: every uniform', 'https://www.gamerguides.com/metal-gear-solid-delta-snake-eater/database/camouflage/uniforms'], ['Gamer Guides: every face paint', 'https://www.gamerguides.com/metal-gear-solid-delta-snake-eater/database/camouflage/face-paints'],
      ['Samurai Gamers: camouflage list by ground', 'https://samurai-gamers.com/metal-gear-solid-3-snake-eater/camouflage-list/'], ['GameRevolution: Snake Eater walkthrough', 'https://www.gamerevolution.com/guides/30496-metal-gear-solid-3-snake-eater-faq'], ['Gamer Guides: how camouflage works', 'https://www.gamerguides.com/metal-gear-solid-delta-snake-eater/guide/getting-started/introduction/how-camouflage-works'])}>
      <Sec id="wear" title="Where are you?" by="EVA" say="In story order. Pick the part of the jungle, then the area.">
        <div className="mg-bar"><Seg label="Part of the map" items={BOARDS} value={board} pick={setBoard} /></div>
        <div className="mg-wear">
          <ul className="aa-item-l">{here.map(x => <li key={x.area}><button type="button" aria-pressed={x === p} onClick={() => setArea(x.area)}><Ico n={swatch('c', x.camo)} />{x.area}<small>{x.camo}</small></button></li>)}</ul>
          <article className="aa-box mg-wear-c" aria-live="polite">
            <header><small>{p.boss ? 'Boss fight' : 'Area'}</small><b>{p.area}</b></header>
            <dl><div><Ico n={swatch('c', p.camo)} /><dt>Wear</dt><dd>{p.camo}</dd></div><div><Ico n={swatch('f', p.face)} /><dt>Face</dt><dd>{p.face}</dd></div></dl>
            <p>{p.why}</p>
            {p.or && <p className="mg-or"><b>Or</b> {p.or}</p>}
            <footer>{p.get && <a className="aa-key is-small" {...to(onMap(p.get))}><Icon n="pin" />Where to get it</a>}<span className="aa-note">{p.sure ? 'Named for this place by a walkthrough.' : 'Our pick, from the ground there.'}</span></footer>
          </article>
        </div>
      </Sec>
      <Sec id="index" title="How hiding works" by="Snake" say="Three things decide whether they see you.">
        <Tips tips={[
          ['Look top right', 'The number there is your camo index. At 100% nobody sees you, at 0% or less everyone does.', 'camo'],
          ['Lie down, then stop', 'Standing still counts for more than the color. Lying still in grass counts most, and moving takes it away.', 'plant'],
          ['The uniform matters most', 'Face paint only adds a little. Change the uniform first, and the paint when you have a second.', 'jacket'],
        ]} />
        <p className="aa-note mg-gap">For the 90% trophy, wear Leaf and Woodland and lie in tall grass. Moss in the same spot gets you to 100%.</p>
      </Sec>
      <Sec id="best" title="Six worth the trouble" ico="gift" say="Most come from bosses you beat without killing, and they carry over to your next run.">
        <Cards items={best.map(c => ({ name: c.name, ico: swatch('c', c.name), text: c.does, rows: [['Get it', c.how]] as const, href: c.pin && onMap(c.pin) }))} />
      </Sec>
      <Sec id="special" title="The three rewards for collectors" ico="achievements" say="For all the frogs, all the ducks and one very rare snake.">
        <Cards items={[
          { name: 'Stealth Camo', ico: 'stealth', tag: '64 Kerotans', text: 'Guards can’t see you. It is an item, not a uniform, and it blocks the top ranks.', rows: [['Also', 'Finishing with no alert, or with a FOXHOUND rank.']], href: `${HOME}/map?game=delta&kind=kerotan`, link: 'All 64 frogs on the map' },
          { name: 'Ghillie Suit', ico: 'ghillie', tag: '64 GA-KOs', text: 'The AT-Camo. It doubles the bonus of what you wear, and it doesn’t block ranks.', rows: [['Tip', 'Wear the GA-KO camo and you hear a duck or frog when it is near.']], href: `${HOME}/map?game=delta&kind=gako`, link: 'All 64 ducks on the map' },
          { name: 'Infinity face paint', ico: 'f-infinity', tag: 'Live Tsuchinoko', text: 'Ammo never runs out. It blocks the top ranks too.', rows: [['Also', 'Finishing with a FOXHOUND rank.']], href: onMap('d-food-tsuchinoko'), link: 'Where to catch it' },
        ]} />
      </Sec>
      <Sec id="like" title="Which game do you like?" ico="cap" say="The game asks this when you start. Your answer gives you one of these at once. One finished story gives you the rest.">
        <ul className="aa-box mg-like">{[
          ['Metal Gear Solid', 'Auscam and DPM', 'c-auscam', 'c-dpm'], ['MGS2', 'Desert Tiger', 'c-desert-tiger'], ['MGS3', 'Flecktarn', 'c-flecktarn'], ['MGS4', 'Green and Brown face paint', 'f-green', 'f-brown'], ['Peace Walker', 'Banana', 'c-banana'], ['MGSV', 'Nine flag face paints', 'f-japan', 'f-france'], ['I like them all', 'Grenade', 'c-grenade'], ['This is my first one', 'Mummy', 'c-mummy'],
        ].map(([a, b, ...n]) => <li key={a}><span>{a}</span><b>{b}</b><i>{n.map(x => <Ico key={x} n={x} />)}</i></li>)}</ul>
        <p className="aa-note mg-gap">Our pick for a first run is MGS4 for Brown, which saves your air under water, or MGS3 for Flecktarn, which is good in every forest.</p>
      </Sec>
      <Sec id="camos" title="All 59 camouflages" ico="c-tiger-stripe" say="The ticks are the same ones as on the map. The seven Deluxe ones are not needed for the trophy."><All list={CAMOS} what="camouflages" kind="c" /></Sec>
      <Sec id="faces" title="All 25 face paints" ico="f-woodland" say="Seven are found on the way. The rest come with the start, a finished story or the Deluxe Edition."><All list={FACES} what="face paints" kind="f" /></Sec>
    </MgPage>
  );
}
