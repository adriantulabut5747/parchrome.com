// Door Codes: the number first and big, then where the door is. Nothing to pick, so a search is all it needs.
import { useEffect, useState } from 'react';
import { withBase } from '~/shell/paths';
import { matches, None, Search, Section, Viewer, Watch } from '~/sections/aaa';
import { HzPage } from '../core';
import { DINO, DINO_AT, DOORS } from './doors';

const src = (f: string) => `/aaa/horizon/forbidden-west/g/${f}.webp`, PICS = DOORS.flatMap(d => d.pics ?? []);
export function DoorCodes() {
  const [at, open] = useState(-1);
  const [q, setQ] = useState(''), show = DOORS.filter(d => matches(`${d.name} ${d.group} ${d.where} ${d.code}`, q));
  useEffect(() => setQ(new URLSearchParams(location.search).get('q') ?? ''), []);
  return (
    <HzPage game="forbidden-west" checked="2026-12-30" title="Door Codes" art="door-codes" noButtons noSpoilers intro="Every locked door and its code. They are the same for everyone, so you can skip the search and type them in."
      sources={[['Epic Dope, all door codes (some of the pictures)', 'https://www.epicdope.com/all-console-door-security-codes-in-horizon-forbidden-west/'], ['Epic Dope, Isle of Spires (its pictures)', 'https://www.epicdope.com/how-to-solve-the-isle-of-spires-puzzle-in-forbidden-west/'], ['GamesRadar, relic ruins (the maps)', 'https://www.gamesradar.com/horizon-forbidden-west-relic-ruins-ornaments/'], ['GamesRadar, Death’s Door (its picture)', 'https://www.gamesradar.com/horizon-forbidden-west-deaths-door-code/'], ['Spiel Times, the Spinebreak (its pictures)', 'https://www.spieltimes.io/news/horizon-forbidden-west-spinebreak-door-how-to-unlock'], ['The Nerd Stash, Heaven and Earth (its picture)', 'https://thenerdstash.com/horizon-forbidden-west-burning-shores-door-code'], ['PowerPyx, all door codes', 'https://www.powerpyx.com/horizon-forbidden-west-all-door-codes/'], ['Samurai Gamers, all door codes', 'https://samurai-gamers.com/horizon-forbidden-west/all-door-codes/'], ['Gamepur, the Spinebreak code', 'https://www.gamepur.com/guides/what-is-the-spinebreak-code-in-horizon-forbidden-west'], ['GamesRadar, Heaven and Earth code', 'https://www.gamesradar.com/how-to-get-the-horizon-forbidden-west-burning-shores-heaven-and-earth-door-code/'], ['GamesRadar, Fandom Zone code', 'https://www.gamesradar.com/horizon-forbidden-west-burning-shores-fandom-zone-door-code/'], ['GamesRadar, Murmuring Hollow', 'https://www.gamesradar.com/horizon-forbidden-west-burning-shores-murmuring-hollow-a-friend-in-the-dark-door-code/']]}>
      <Section id="codes" title="All codes" sub="Where it says key module, you need that item as well as the code. It is always in the same ruin.">
        <div className="hz-doors">
          <Search what="a quest or place" value={q} set={setQ} />
          {[...new Set(show.map(d => d.group))].map(g => (
            <section key={g} aria-label={g}><h3>{g}</h3>
              <ul>{show.filter(d => d.group === g).map(d => (
                <li key={d.id} id={d.id} className="aa-box" data-pic={d.pics ? d.pics.length : undefined}>{d.pics && <div className="hz-door-pics">{d.pics.map(p => <button key={p[0]} type="button" aria-label={'Open picture: ' + p[1]} onClick={() => open(PICS.indexOf(p))}><img src={withBase(src(p[0]))} alt="" width={1600} height={900} loading="lazy" decoding="async" /></button>)}</div>}<code>{d.code}</code><div className="hz-door-t"><b>{d.name}</b>{d.module && <span className="aa-tag">Key module too</span>}<p>{d.where}</p>{d.note && <p className="is-note">{d.note}</p>}</div><Watch clip={{ ...d.at, title: `${d.name}: ${d.code}` }}>See the door</Watch></li>))}</ul>
            </section>))}
          {!show.length && <None clear={() => setQ('')}>No door like that. Try the name of the quest.</None>}
          <Viewer pics={PICS.map(p => ({ src: src(p[0]), alt: p[1] }))} at={at} set={open} />
        </div>
      </Section>
      <Section id="dino-digits" title="Dino Digits quiz" sub="Pangea Park in the Burning Shores. The five consoles from left to right." act={<Watch clip={DINO_AT}>See it done</Watch>}>
        <img className="hz-pic" src={withBase(src('dino'))} alt="The hologram in Pangea Park that starts the quiz" width={1280} height={720} loading="lazy" decoding="async" />
        <ol className="aa-box hz-dino">{DINO.map((n, i) => <li key={n}><small>Console {i + 1}</small><code>{n}</code></li>)}</ol>
      </Section>
    </HzPage>
  );
}
