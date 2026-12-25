// Trophies and achievements: the platinum in short, what is found so far (the map's own ticks), and every one to tick off.
import { useState } from 'react';
import { Hush, Icon, matches, None, Search, Seg, to, useTicks } from '~/sections/aaa';
import { HOME, MgPage, src, Tabs, useWhich } from '../core';
import PINS_D from '../data/map-delta.json';
import PINS_V from '../data/map-v.json';
import { trophyIcon } from '../data/icons';
import { DELTA, DELTA_GROUPS, PAIN, V_GROUPS } from '../data/trophies';
import { Done, Lines } from '../parts';
import { Ico, Sec, Tips } from '../signs';

const COUNT = {
  delta: [['kerotan', 'Kerotan frogs', 'It Ain’t Easy Being Green'], ['gako', 'GA-KO ducks', 'It’s Duck Season'], ['food', 'Food on the map', 'Gastronome'], ['camo', 'Camouflage on the map', 'A Snake Has Many Skins'], ['face', 'Face paints on the map', 'A Snake Has Many Skins'], ['film', 'Film reels', 'No trophy, but fun']],
  v: [['animal', 'Kinds of animals', 'Conservation'], ['blueprint', 'Blueprints on the map', 'Collector'], ['key', 'Key items on the map', 'Collector'], ['photo', 'Memento photos', 'Reminiscence'], ['invoice', 'Invoices', 'Not needed, but they open fast travel'], ['prisoner', 'Prisoners', 'Not needed, but good staff']],
} as const;
const FOUND = { kerotan: 'frog', gako: 'duck', food: 'food', camo: 'camo', face: 'paint', film: 'film', animal: 'bear', blueprint: 'blueprint', key: 'key', photo: 'photo', invoice: 'invoice', prisoner: 'prisoner' } as const;
const TIPS = {
  delta: [['Plan two runs', 'One to learn the story and collect. One without killing, and FOXHOUND on Extreme if you feel ready. Most people need 20 to 25 hours in all.', 'play-order'], ['Never kill a person', 'Do it from your first run on. Two of the gold trophies ask for it, and so do most camouflages from bosses.', 'hand'], ['Tick frogs and ducks as you go', 'What you shot stays shot in your next run too, so you only have to find the rest.', 'frog'], ['Keep three saves', 'One before the warehouse where The End appears, one before The Pain, one before The Boss.', 'save-files']],
  v: [['Nothing can be missed', 'Every mission and Side Op can be played again, and animals and blueprints come back.', 'again'], ['Tasks and S ranks can be apart', 'Get the rank in one run, the tasks in another. They add up.', 's-rank'], ['Start the slow ones early', 'Send dispatch teams out all the time, and put cages down in every place you visit.', 'stopwatch'], ['A few need the internet', 'Intruder needs FOB missions, and the two about nuclear weapons need an FOB.', 'dish']],
} as const;
const SRC = {
  delta: src(['PowerPyx: trophy guide', 'https://www.powerpyx.com/metal-gear-solid-3-delta-snake-eater-ps5-remake-trophy-guide-roadmap/'], ['Game8: all trophies', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/544502'], ['Push Square: trophy guide', 'https://www.pushsquare.com/guides/metal-gear-solid-delta-trophy-guide-all-trophies-and-how-to-get-the-platinum'], ['Steam: achievements', 'https://steamcommunity.com/stats/2417610/achievements']),
  v: src(['PowerPyx: trophy guide', 'https://www.powerpyx.com/guides/metal-gear-solid-v-the-phantom-pain-trophy-guide.html'], ['Gamer Guides: trophies', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/trophiesachievements-10/guide-part-1'], ['Gamepressure: achievements', 'https://www.gamepressure.com/mgs5thephantompain/achievements-trophies/ze7bda'], ['Steam: achievements', 'https://steamcommunity.com/stats/287700/achievements']),
};
const ORDER = [['', 'By grade'], ['hard', 'Hardest first'], ['easy', 'Easiest first']] as const;

export function Trophies() {
  const [which, pick] = useWhich(), found = useTicks(), mine = useTicks('trophies'), d = which === 'delta';
  const [g, setG] = useState(''), [by, setBy] = useState<'' | 'hard' | 'easy'>(''), [q, setQ] = useState(''), [open, setOpen] = useState(false);
  const all = d ? DELTA : PAIN, pins = d ? PINS_D : PINS_V, groups: readonly (readonly [string, string])[] = d ? DELTA_GROUPS : V_GROUPS, on = groups.some(x => x[0] === g) ? g : '';
  let list = all.filter(t => (!on || t.group === on) && (!open || !mine.has(t.id)) && matches(t.name + ' ' + (t.hush ? '' : t.text) + ' ' + t.grade, q));
  if (by) list = list.filter(t => t.pct != null).sort((a, b) => (by === 'hard' ? 1 : -1) * (a.pct! - b.pct!));
  return (
    <MgPage title="Trophies" art={d ? 'd9' : 'v10'} at={d ? '50% 45%' : '50% 35%'} tabs={<Tabs which={which} pick={pick} />} sources={SRC[which]}
      intro={d ? 'All 46, what the platinum really asks for, and how far you are. Your ticks stay on this device.' : 'All 43, what the platinum really asks for, and how far you are. On Xbox and PC it is 42: there is no platinum there.'}>
      <Sec id="short" title="The platinum in short"><Tips tips={TIPS[which]} /></Sec>
      <Sec id="count" title="What you found so far" ico="map" say="These are your own ticks from the map.">
        <ul className="mg-found">{COUNT[which].map(([k, name, tr]) => {
          const ids = pins.filter(p => p.kind === k).map(p => p.id), n = found.count(ids);
          return <li key={k} className={'aa-box' + (n === ids.length ? ' is-done' : '')}><a {...to(`${HOME}/map?kind=${k}`)}><Ico n={FOUND[k]} /><b>{name}</b><span>{n} of {ids.length}</span><i aria-hidden="true"><u style={{ width: n / ids.length * 100 + '%' }} /></i><small>{tr}</small><Icon n="go" /></a></li>;
        })}</ul>
      </Sec>
      <Sec id="all" title="Every trophy" ico="achievements" say={d ? 'The percent is the share of Steam players who have it. Steam shows it for 26 of them.' : 'The percent is the share of Steam players who have it.'}>
        <div className="aa-tools"><Search what="trophies" value={q} set={setQ} /><Seg label="Which ones" items={groups} value={on} pick={setG} /></div>
        <div className="mg-bar"><Seg label="Order" items={ORDER} value={by} pick={setBy} /><Seg label="Show" items={[['0', 'All'], ['1', 'Still to get']] as const} value={open ? '1' : '0'} pick={v => setOpen(v === '1')} /></div>
        <Done n={mine.count(all.map(t => t.id))} of={all.length} what="ticked" />
        {list.length ? <div className="mg-two"><Lines list="trophies" items={list.map(t => ({ id: t.id, name: t.name, ico: trophyIcon(t.id), tag: t.grade, text: t.hush ? <Hush>{t.text}</Hush> : t.text, href: t.tool && `${HOME}/tools/${t.tool}`, link: 'How to do it', side: t.pct != null ? <span className="mg-num" title="Share of Steam players who have it">{t.pct}%</span> : undefined }))} /></div>
          : <None clear={() => { setQ(''); setG(''); setBy(''); setOpen(false); }}>Nothing left here with that filter.</None>}
      </Sec>
    </MgPage>
  );
}
