// Camo helper (Delta): say where you are and get what to wear, then where the ones lying around are, then every camouflage and face paint to tick off.
import { useState } from 'react';
import { Icon, matches, None, Search, Seg, to, useTicks, Section } from '~/sections/aaa';
import { HOME, MgPage, onMap, src } from '../core';
import { BOARDS, CAMOS, camoPic, FACES, facePic, GOT, old, PICKS, type Board, type Got, type Skin } from '../data/camo';
import { swatch } from '../data/icons';
import { SPOTS } from '../data/spots';
import { Done } from '../parts';
import { PICS, Rows } from '../Rows';
import { G, Shots, Wall, type Tile } from '../show';
import { Ico } from '../signs';

const BEST = ['Snake', 'Moss', 'Spirit', 'Sneaking Suit', 'Fire', 'Animals'], BOSS = ['animals', 'hornet', 'spider', 'moss', 'fire', 'spirit', 'cold-war', 'snake'].map(x => 'd-camo-' + x);
const here = (id: string) => SPOTS.some(s => s.id === id);
const tile = (kind: 'c' | 'f') => (c: Skin): Tile => ({
  id: c.id, name: c.name, pic: kind === 'c' ? camoPic(c.name) : facePic(c.name), ico: <Ico n={swatch(kind, c.name)} />, does: c.does, how: c.how === old ? undefined : c.how,
  link: BOSS.includes(c.id) ? ['How to win it', `${HOME}/tools/bosses#${c.id}`] : here(c.id) ? ['See the spot', '#' + c.id] : c.pin ? ['On the map', onMap(c.pin)] : undefined,
});
const HOW: Record<Got, string> = { start: 'Yours from the start', found: 'Found on the way', clear: 'After one finished story', deluxe: 'Digital Deluxe Edition' };

function All({ list, what, kind }: { list: Skin[]; what: string; kind: 'c' | 'f' }) {
  const [q, setQ] = useState(''), [got, setGot] = useState<string>(''), t = useTicks(), best = kind === 'c' ? BEST.map(n => list.find(c => c.name === n)!) : [], rest = list.filter(c => !best.includes(c));
  const fits = (c: Skin) => (!got || c.got === got) && matches([c.name, c.does, c.how].join(' '), q), groups = [['Six worth the trouble', best] as const, ...(['found', 'start', 'clear', 'deluxe'] as Got[]).map(g => [HOW[g], rest.filter(c => c.got === g)] as const)].map(([n, l]) => [n, l.filter(fits)] as const).filter(g => g[1].length);
  return (
    <>
      <div className="aa-tools"><Search what={`${list.length} ${what}`} value={q} set={setQ} /><Seg label="How you get it" items={GOT} value={got} pick={setGot} /></div>
      <Done n={list.filter(c => t.has(c.id)).length} of={list.length} what={what + ' owned'} />
      {groups.length ? groups.map(([name, l]) => <div key={name}><h3 className="mg-kind">{name}<small>{l.length}</small></h3>{l.some(c => c.how === old) && <p className="aa-note">Eighteen of these were free downloads for the 2004 game. The guides name no special effect for them.</p>}<Wall items={l.map(tile(kind))} square={kind === 'f'} /></div>) : <None clear={() => { setQ(''); setGot(''); }}>Nothing fits that.</None>}
    </>
  );
}

function Wear() {
  const [board, setBoard] = useState<Board>('jungle'), [area, setArea] = useState(PICKS[0].area), list = PICKS.filter(p => p.board === board), p = list.find(x => x.area === area) ?? list[0];
  const camo = p.camo.split(', then ').at(-1)!, face = p.face.split(', then ').at(-1)!, any = p.camo.startsWith('Any'), spot = p.get && PICS[p.get], fp = face !== 'Any' ? facePic(face) : undefined;
  return (
    <>
      <div className="mg-bar"><Seg label="Part of the map" items={BOARDS} value={board} pick={setBoard} /></div>
      <ul className="mg-areas">{list.map(x => <li key={x.area}><button type="button" aria-pressed={x === p} onClick={() => setArea(x.area)}><Ico n={swatch('c', x.camo)} />{x.area}</button></li>)}</ul>
      <article className="aa-box mg-win" aria-live="polite" data-bare={spot ? undefined : ''}>
        <G n={any ? 'steam-croc-cap' : camoPic(camo)} alt={any ? 'Snake in the swamp under the Crocodile Cap' : `Snake in ${camo}`} />
        <div className="mg-win-t">
          <h4>{p.area}</h4>
          <dl className="mg-set"><div><dt>Wear</dt><Ico n={swatch('c', p.camo)} /><dd>{p.camo}</dd></div><div><dt>Face</dt>{fp ? <G n={fp} /> : <Ico n={swatch('f', p.face)} />}<dd>{p.face}</dd></div></dl>
          <p>{p.why}</p>
          {p.or && <p>Or: {p.or}</p>}
          <p className="aa-note">{p.sure ? 'A walkthrough names it for this place.' : 'Our pick, from the ground there.'}</p>
          {p.get && <footer>{here(p.get) ? <a className="aa-key is-small" href={'#' + p.get}><Icon n="pin" />Where to get it</a> : <a className="aa-key is-small" {...to(onMap(p.get))}><Icon n="pin" />Where to get it</a>}</footer>}
        </div>
        {spot && <div className="mg-win-p">{spot.slice(0, 2).map(([n, alt]) => <G key={n} n={n} alt={alt} />)}</div>}
      </article>
    </>
  );
}

const LIKE = [['I like MGS1', 'Auscam and DPM camouflage', 'mgs1'], ['I like MGS2', 'Desert Tiger camouflage', 'mgs2'], ['I like MGS3', 'Flecktarn camouflage', 'mgs3'], ['I like MGS4', 'Green and Brown face paint', 'mgs4'], ['I like Peace Walker', 'Banana camouflage', 'pw'], ['I like MGSV', 'Nine flag face paints', 'mgs5'], ['I like them all', 'Grenade camouflage', 'all'], ['This is my first one', 'Mummy camouflage', 'first']];

export const Camo = () => (
  <MgPage only="delta" checked="2026-12-30" title="Camo helper" art="d5" at="50% 40%" intro="Say where you are and see what to put on. Then find the ones lying around, and tick off all 59 camouflages and 25 face paints." sources={src(
    ['Maps, photos of the spots and the face paints: Gameranx', 'https://gameranx.com/features/id/546916/article/metal-gear-solid-delta-snake-eater-all-camo-and-face-paint-locations/'], ['Pictures of the uniforms: Into Indie Games', 'https://intoindiegames.com/walkthroughs/metal-gear-solid-delta-walkthrough-part-6-the-fury/'],
    ['Push Square: all uniforms', 'https://www.pushsquare.com/guides/metal-gear-solid-delta-all-uniforms-and-how-to-get-them'], ['Push Square: all face paints', 'https://www.pushsquare.com/guides/metal-gear-solid-delta-all-face-paints-and-how-to-get-them'], ['PowerPyx: camo and face paint locations', 'https://www.powerpyx.com/metal-gear-solid-3-delta-all-camo-face-paint-locations/'],
    ['GamingBolt: how to unlock all camos', 'https://gamingbolt.com/metal-gear-solid-delta-snake-eater-guide-how-to-unlock-all-camos'], ['Game8: best camos', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/546045'], ['Game8: walkthrough', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/536721'],
    ['Gamer Guides: every uniform', 'https://www.gamerguides.com/metal-gear-solid-delta-snake-eater/database/camouflage/uniforms'], ['Gamer Guides: every face paint', 'https://www.gamerguides.com/metal-gear-solid-delta-snake-eater/database/camouflage/face-paints'],
    ['Samurai Gamers: camouflage list by ground', 'https://samurai-gamers.com/metal-gear-solid-3-snake-eater/camouflage-list/'], ['GameRevolution: Snake Eater walkthrough', 'https://www.gamerevolution.com/guides/30496-metal-gear-solid-3-snake-eater-faq'], ['Gamer Guides: how camouflage works', 'https://www.gamerguides.com/metal-gear-solid-delta-snake-eater/guide/getting-started/introduction/how-camouflage-works'])}>
    <Section id="wear" title="Where are you?" sub="In story order. Pick the part of the jungle, then the area."><Wear /></Section>
    <Section id="index" title="How hiding works" sub="Three things decide whether they see you.">
      <Shots small items={[
        ['Look at the number', 'Top right is your camo index. At 100% nobody sees you, at 0% or less everyone does. The quick menu shows what each uniform would add.', 'steam-camo-index'],
        ['Lie down, then stop', 'Standing still counts for more than the color. Lying still in grass counts most, and moving takes it away.', 'mgs-film1-view'],
        ['The uniform first', 'Face paint only adds a little. Change the uniform first, and the paint when you have a second.', 'mgs-camo-leaf'],
      ]} />
      <p className="aa-note mg-gap">For the 90% trophy, wear Leaf and Woodland and lie in tall grass. Moss in the same spot gets you to 100%.</p>
    </Section>
    <Section id="spots" title="Lying around" sub="Seventeen to pick up on the way, in story order, each with its place on the game’s own map. The other eight come from the bosses.">
      <p className="aa-note mg-lead-t">For those eight, see <a className="aa-link" {...to(HOME + '/tools/bosses')}>Boss Rewards</a>.</p>
      <Rows list={SPOTS} what="spots" tick="Found" flat />
    </Section>
    <Section id="special" title="Three rewards for collectors" sub="For all the frogs, all the ducks and one very rare snake.">
      <Shots items={[
        ['Stealth Camo', <>Shoot all 64 Kerotan frogs. Guards can’t see you with it. It is an item, not a uniform, and it blocks the top ranks. A FOXHOUND rank gives it too. <a className="aa-link" {...to(`${HOME}/map?game=delta&kind=kerotan`)}>All 64 frogs on the map</a></>, 'mgs-frog28'],
        ['Ghillie Suit', <>Shoot all 64 GA-KO ducks. This AT-Camo doubles the bonus of what you wear, and it doesn’t block ranks. Wear the GA-KO camo and you hear a frog or duck when it is near. <a className="aa-link" {...to(`${HOME}/map?game=delta&kind=gako`)}>All 64 ducks on the map</a></>, 'steam-ghillie'],
        ['Infinity face paint', <>Bring a live Tsuchinoko to the end. Ammo never runs out with it, but it blocks the top ranks too. A FOXHOUND rank gives it too. <a className="aa-link" {...to(HOME + '/tools/food#d-food-tsuchinoko')}>How to catch it</a></>, 'mgs-tsuchinoko-recapture'],
      ]} />
    </Section>
    <Section id="like" title="Which game do you like?" sub="The game asks this when you start. Your answer gives you one of these at once. One finished story gives you the rest.">
      <ul className="mg-likes">{LIKE.map(([a, b, n]) => <li key={a} className="aa-box"><G n={'like-' + n} /><div><h4>{a}</h4><b>{b}</b></div></li>)}</ul>
      <p className="aa-note mg-gap">Our pick for a first run is MGS4 for Brown, which saves your air under water, or MGS3 for Flecktarn, which is good in every forest.</p>
    </Section>
    <Section id="camos" title="All 59 camouflages" sub="The ticks are the same ones as on the map. The seven Deluxe ones are not needed for the trophy."><All list={CAMOS} what="camouflages" kind="c" /></Section>
    <Section id="faces" title="All 25 face paints" sub="Where nobody has a picture of the paint on his face, you see our drawing of its pattern."><All list={FACES} what="face paints" kind="f" /></Section>
  </MgPage>
);
