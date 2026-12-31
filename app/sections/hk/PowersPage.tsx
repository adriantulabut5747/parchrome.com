// Abilities: what each one does, in the order you get them, the way there in words, and its part of a video played in the card. Words in powerData.ts, places from the map.
import { useState } from 'react';
import { withBase } from '~/shell/paths';
import { clock, Cover, Icon, Key, mapLink, Section, to, useSpoilers, useTicks } from '~/sections/aaa';
import { HK, type Which } from './data';
import { groupsOf } from './findData';
import { Clip, NeedList } from './FindsPage';
import { Art, HkPage, useWhich } from './HkPage';
import { late, MAP_SOURCES } from './mapData';
import { MAKERS, POWER_SOURCES, POWERS, type Power } from './powerData';
import { pinOf, Spot, wayOf } from './Spot';

export function Card({ p, no, on, play, had, done }: { p: Power; /** It counts as done for another reason than its tick. */ had?: boolean; /** Called when it is marked or unmarked. */ done?: (now: boolean) => void; /** "3/9" */ no: string; /** Its clip is the one that plays. */ on: boolean; play: (id: string) => void }) {
  const t = useTicks(), at = p.pin ?? p.id, pin = pinOf(at), title = p.name ?? pin.name, has = had || t.has(p.id), { area } = wayOf(pin), c = p.clip, tag = <b className="hk-find-no">{no}</b>;
  const pic = <img src={withBase(`/aaa/hollow-knight/powers/${p.id}.webp`)} alt="" loading="lazy" decoding="async" width="1120" height="560" />;
  return (
    <li id={p.id} className={'aa-box' + (has ? ' is-done' : '')}>
      {!c ? <div className="hk-find-p is-map"><Spot id={at} art={p.art} />{tag}</div>
        : on ? <div className="hk-find-p is-on">{pic}<Clip id={c.video} f={c} title={`${title}, by ${MAKERS[c.by].name}`} done={() => play('')} /></div>
        : <button type="button" className="hk-find-p" onClick={() => play(p.id)} aria-label={`Play the clip here, ${clock(c.end - c.at)}: how to get ${title}`}>{pic}{tag}<i className="hk-find-go"><Icon n="play" /></i><em>{clock(c.end - c.at)}</em></button>}
      <div className="hk-pow-t">
        <header><Art id={p.art ?? p.id} /><h3>{title}</h3><small>{p.kind}, {area}</small></header>
        <p>{p.does}</p>
        <h4>{p.link ? 'Why it matters' : 'Why you want it'}</h4><p>{p.why}</p>
        <h4>How to get there</h4><ol>{p.way.map(w => <li key={w}>{w}</li>)}</ol>
        {p.link && <a className="aa-link" {...to(p.link[1])}>{p.link[0]}<Icon n="go" /></a>}
      </div>
      <NeedList needs={groupsOf(p.needs ?? String(pin.needs ?? ''))} easier={p.easier}>You need no other ability for this one.</NeedList>
      <footer>{c && <Key small className="hk-find-play" icon={on ? 'x' : 'play'} onClick={() => play(on ? '' : p.id)}>{on ? 'Stop' : 'Play'}</Key>}<Key small icon="pin" href={mapLink(HK, at)}>Map</Key><Key small icon={has ? 'check' : undefined} className={'hk-find-got' + (has ? ' is-done' : '')} pressed={has} onClick={() => { if (!had || t.has(p.id)) t.toggle(p.id); done?.(!has); }} label={`${has ? 'Done' : 'Mark as done'}: ${title}`}>{has ? 'Done' : 'Mark as done'}</Key></footer>
    </li>
  );
}

function Book({ which }: { which: Which }) {
  const t = useTicks(), [all] = useSpoilers(), [shown, show] = useState<readonly string[]>([]), [on, play] = useState('');
  const { main, extra } = POWERS[which], list = [...main, ...extra], n = t.count(list.map(p => p.id)), next = list.find(p => !t.has(p.id)), makers = [...new Set(list.flatMap(p => p.clip?.by ?? []))].map(m => MAKERS[m]);
  const shut = (p: Power) => late(pinOf(p.id)) && !all && !shown.includes(p.id), name = (p: Power) => (shut(p) ? 'Hidden, Act 3' : pinOf(p.id).name);
  const cards = (of: readonly Power[], pre = '') => <ul className="hk-find hk-pow">{of.map((p, i) => (shut(p)
    ? <li key={p.id} id={p.id} className="aa-box is-shut"><Cover /><div><h3>{pre}{i + 1}/{of.length} is hidden</h3><p>You get it in Act 3, and its name gives away part of the story.</p></div><Key small icon="eye" onClick={() => show(s => [...s, p.id])}>Show it</Key></li>
    : <Card key={p.id} p={p} no={`${pre}${i + 1}/${of.length}`} on={on === p.id} play={play} />))}</ul>;
  return (
    <div className="hk-powbook">
      <section className="aa-box hk-prize hk-path">
        <h3>What abilities are for</h3>
        <p>They get you to places you could not reach before: up a wall, over a gap, through {which === 'hk' ? 'acid' : 'warm air'}. Start with number 1 and work your way down. Each card says what the ability does, how to get there and what you need first. When you have it, mark it as done.</p>
        <ol>{main.map((p, i) => <li key={p.id} className={t.has(p.id) ? 'is-in' : p === next ? 'is-next' : ''}><a href={'#' + p.id}><span>{shut(p) ? <Cover /> : <Art id={p.id} />}</span><b>{i + 1}</b><em>{name(p)}</em>{t.has(p.id) && <Icon n="check" />}</a></li>)}</ol>
      </section>
      <aside className="aa-box hk-find-by">
        <i><Icon n="play" /></i>
        <p><b>All videos and their pictures are by {makers.map((m, i) => (i ? (i === makers.length - 1 ? ' and ' : ', ') : '') + m.name)}</b><span>If a clip helped you, subscribe to say thanks.</span></p>
        <div>{makers.map(m => <Key key={m.at} small end="ext" href={`https://www.youtube.com/@${m.at}`} label={`${m.name} on YouTube, opens a new tab`}>{makers.length > 1 ? m.name : 'Visit the channel'}</Key>)}</div>
      </aside>
      <div className="hk-pow-bar" aria-live="polite">
        <p><b>{n}</b> of {list.length} done</p>
        {next ? <a href={'#' + next.id}><span>Next: <b>{name(next)}</b>{!shut(next) && <em>, {wayOf(pinOf(next.id)).area}</em>}</span><Icon n="chev" /></a> : <p>You have every ability.</p>}
      </div>
      <Section id="order" title="1. Get these in order" sub="This is the order most players get them in. Many of them help you reach the next one.">{cards(main)}</Section>
      <Section id="extras" title="2. Extras that make you stronger" sub={which === 'hk' ? 'Stronger attacks and spells. You can finish the game without them, so get them when you pass by.' : 'Mostly stronger attacks. You can finish the game without them, so get them when you pass by.'}>{cards(extra, 'Extra ')}</Section>
    </div>
  );
}

export function Abilities() {
  const tabs = useWhich(), [which] = tabs;
  return (
    <HkPage tabs={tabs} checked="2026-12-31" title="Abilities" intro="Which ability to get next, what it does for you and how to get there. The clips play right in the cards, and only the part you need." sources={[...POWER_SOURCES[which], ...MAP_SOURCES]} noButtons noSpoilers={which === 'hk'}>
      <Book key={which} which={which} />
    </HkPage>
  );
}
