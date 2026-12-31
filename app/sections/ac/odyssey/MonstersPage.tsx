// Monsters: the six big ones with their picture, how to win and the way there; the Sphinx's answers with their signs; the animals; and the
// big fights of The Fate of Atlantis.
import { useState } from 'react';
import { withBase } from '~/shell/paths';
import { Icon, Key, matches, None, Search, Section, Tips, to, useTicks, Viewer, Watch } from '~/sections/aaa';
import { AcPage } from '../core';
import { ANIMALS, ANSWERS, ATLANTIS, BEASTS, sign } from './beasts';
import type { Pic } from '../Rows';
import { picsOf, Rows, src, type Pics } from './Rows';

const yt = (id: string) => 'https://www.youtube.com/watch?v=' + id, GP = 'https://www.gamepressure.com/assassins-creed-odyssey';
/** A picture by its file: its row is the name without the last number. */
const pic = (file: string): Pic => picsOf(file.replace(/-\d+$/, '')).find(p => p[0] === file)!;
const ALL = BEASTS.flatMap(b => [pic(b.big + '-1'), ...b.way.map(w => pic(w.pic))]);
/** The animal first, then where it lives; its weapon belongs to the gear page. */
const PICS: Pics = Object.fromEntries([...ANIMALS, ...ATLANTIS].map(x => { const l = picsOf(x.id).filter(p => !/^(The weapon|In your hands)$/.test(p[1])), map = l.filter(p => p[1].startsWith('Map')), rest = l.filter(p => !map.includes(p)); return [x.id, [rest[0], ...map, ...rest.slice(1)]]; }));

export function MonstersPage() {
  const [q, setQ] = useState(''), [at, open] = useState(-1), t = useTicks(), hit = ANSWERS.filter(r => matches(r.join(' '), q));
  const shot = (file: string) => { const p = pic(file); return <button type="button" className="ac-maps-pic" aria-label={'Open picture: ' + p[1]} onClick={() => open(ALL.indexOf(p))}><img src={withBase(src(file))} alt="" loading="lazy" decoding="async" /></button>; };
  return (
    <AcPage game="odyssey" checked="2026-12-30" title="Monsters" art="monsters" at="50% 24%" noButtons noSpoilers intro="How to find and beat every monster: six from the myths, the eight animals of Artemis and the big fights of The Fate of Atlantis."
      sources={[['Assassin’s Creed Wiki, places, quests and pictures', 'https://assassinscreedwiki.accesstheanimus.com/'], ['gamepressure, the animals', GP + '/list-of-all-legendary-beasts/zf10743'], ['gamepressure, how to beat Medusa', GP + '/medusa/zfb71e'], ['gamepressure, Cerberos', GP + '/cerberos/zfc4f2'], ['gamepressure, Hades', GP + '/hades/z0c4f3'], ['PowerPyx, all riddles', 'https://www.powerpyx.com/assassins-creed-odyssey-all-sphinx-riddle-solutions/'], ['IGN, the Daughters of Artemis', 'https://www.ign.com/wikis/assassins-creed-odyssey/The_Daughters_of_Artemis'], ['Dan Allen Gaming, all animals', yt('FMpSZYbPaiU')], ['Sixburn Gaming, the four guardians', yt('SHcMb_eXLzo')], ['KenseiOtaku, the Hekatonchires', yt('Ig2tzheo6s4')]]}>
      <div className="ac-od-beasts">{BEASTS.map(b => { const has = t.has(b.id); return [
        <Section key={b.id} id={b.id} title={b.name} sub={b.where} act={<Key small icon="check" pressed={has} onClick={() => t.toggle(b.id)} label={`Beaten: ${b.name}`}>{has ? 'Beaten' : 'Mark as beaten'}</Key>}>
          <div className="aa-box ac-od-beast">
            {shot(b.big + '-1')}
            <div className="ac-od-win"><h3>{b.id === 'myth-sphinx' ? 'What happens' : 'How to win'}</h3>
              <ul>{b.win.map(([a, c]) => <li key={a}><b>{a}</b><p>{c}</p></li>)}</ul>
              <dl><div><dt>Level</dt><dd>{b.level}</dd></div><div><dt>Quest</dt><dd>{b.quest}</dd></div></dl>
              <Watch clip={b.at}>Watch it</Watch></div>
            <ol>{b.way.map((w, i) => <li key={w.pic}>{shot(w.pic)}<h4>{i < 3 && <span>{i + 1}</span>}{w.name}</h4><p>{w.text}</p>{w.href && <a {...to('/assassins-creed/odyssey/weapons-and-armor' + w.href)}>What it does<Icon n="go" /></a>}</li>)}</ol>
          </div>
        </Section>,
        b.id === 'myth-sphinx' && <Section key="riddles" id="riddles" title="All twelve answers" sub="She picks three. Type one word of hers, or look for it here. The sign is what you press at the end.">
          <div className="ac-fly-find"><Search what="a word: thumb, roots, cold" value={q} set={setQ} /></div>
          <ul className="ac-riddles ac-od-signs" aria-live="polite">{hit.map(([a, k, w]) => <li key={a}><img src={withBase(sign(a))} alt="" width="96" height="96" loading="lazy" decoding="async" /><div><small>“…{k}…”</small><b>{a}</b><p>{w}</p></div></li>)}</ul>
          {!hit.length && <None clear={() => setQ('')}>None of her riddles has that word.</None>}
        </Section>]; })}</div>
      <Section id="animals" title="The eight animals of Artemis" sub="Daphnae sends you, at the Temple of Artemis in Phokis. The boar next to it comes first, then the other seven in any order."><Rows list={ANIMALS} pics={PICS} what="animals" tick="Beaten" /></Section>
      <Section id="atlantis" title="The Fate of Atlantis" sub="The big fights of the second expansion. Chapter 1 has none like these. Our names here say who you fight, so skip this part if you want to be surprised."><Rows list={ATLANTIS} pics={PICS} what="fights" tick="Beaten" /></Section>
      <Section id="know" title="Good to know"><Tips tips={[
        ['When the first four open', 'Finish A Family’s Legacy on Thera, level 27. Turn the light from mirror to mirror until it hits the door. The Sphinx, Medusa, the Minotaur and Brontes open after that.'],
        ['The bow wins most of these', 'Devastating Shot to the head, then run. Only the Minotaur, Brontes and the Nemean Lion are easier up close.'],
        ['Hand in the skins late', 'What Daphnae gives you has the level you are on when you give her the skin, not when you kill the animal.'],
        ['The last choice with Daphnae', 'With all the skins you meet her on Chios. Fight her and you lead the huntresses. Refuse and she sends you away. The quest counts either way.'],
        ['Too hard?', 'Lower the difficulty for the fight and turn it back after. The prize is the same.'],
      ]} /></Section>
      <Viewer pics={ALL.map(p => ({ src: src(p[0]), alt: p[1] }))} at={at} set={open} />
    </AcPage>
  );
}
