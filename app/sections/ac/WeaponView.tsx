// One weapon or armor set in full: what it does, its numbers, what you need first, every step with its map, and one video at the end.
import { useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { clock, Icon, Key, Section, useTicks, VideoAt } from '~/sections/aaa';
import type { Hunt, Leg } from './Trail';
import type { Weapon } from './valhalla/weapons';
import './ac.css';

export function WeaponView({ h, w, pic, more }: { h: Hunt; w: Weapon; /** The address of a picture, by its name. */ pic: (name: string) => string; more?: (l: Leg) => ReactNode }) {
  const img = (name: string, alt = '', key?: string) => <img key={key} src={withBase(pic(name))} alt={alt} loading="lazy" decoding="async" />;
  const t = useTicks(), next = h.legs.find(l => !t.has(l.id)), [at, play] = useState(-1), upgrades = w.stats.some(s => s[2] !== undefined);
  // every step with a second of its own is a part of the video
  const seen = h.legs.flatMap(l => l.at ? [[l.name, ...l.at] as const] : []), clip = { id: seen[0][1], by: seen[0][3], title: `${h.name}: how to get it` };
  const parts = w.parts ?? seen.map(s => [s[0], s[2]] as const).sort((a, b) => a[1] - b[1]);
  return (
    <>
      <Section id="way" title={h.name}>
        <div className="aa-box ac-weapon">
          {typeof w.photo === 'string' ? img(w.photo, w.alt) : <div className="ac-weapon-two">{w.photo.map((p, i) => img(p, i ? '' : w.alt, p))}</div>}
          <div className="ac-weapon-t"><h3>What it does</h3><p>{w.does ?? h.gives}</p>{h.tip && <p>{h.tip}</p>}
            <table><thead><tr><td />{upgrades && <th scope="col">Not upgraded</th>}<th scope="col">Fully upgraded</th></tr></thead>
              <tbody>{w.stats.map(([name, from, to]) => <tr key={name}><th scope="row">{name}</th><td>{from}</td>{upgrades && <td>{to}</td>}</tr>)}</tbody></table>
            <p className="ac-weapon-note">{w.note}</p></div>
        </div>
      </Section>
      {w.need && <Section id="need" title={w.need.title} sub={w.need.sub}>
        <ul className="ac-parts">{w.need.pieces.map(p => <li key={p.name} className="aa-box" data-done={t.has(p.leg) || undefined}>{img(p.pic)}<h3>{p.name}</h3><p>{t.has(p.leg) ? 'You have it' : p.from}</p><p>Armor {p.armor}</p></li>)}</ul>
      </Section>}
      <Section id="steps" title="How to get it" sub={`${t.count(h.legs.map(l => l.id))} of ${h.legs.length} steps done. ${h.when}.`}>
        <ol className="ac-maps" data-two={h.legs.some(l => w.steps[l.id].spot) || undefined}>{h.legs.map((l, i) => { const s = w.steps[l.id], done = t.has(l.id); return (
          <li key={l.id} className="aa-box" data-done={done || undefined} data-next={l === next || undefined}>
            <div className="ac-maps-pic" data-whole={s.whole}>{img(s.pic, s.whole ? '' : s.alt ?? `Map: ${l.where}`)}</div>{s.spot && <div className="ac-maps-pic" data-spot>{img(s.spot, `The place: ${l.name}`)}</div>}
            <button type="button" className="ac-leg-n" aria-pressed={done} aria-label={`Done: ${l.name}`} onClick={() => t.toggle(l.id)}>{done ? <Icon n="check" /> : i + 1}</button>
            <div className="ac-maps-t"><h3>{l.name}{l.power && <em>Power {l.power}</em>}</h3><p className="ac-maps-at">{l.where}</p>{l.how && <p>{l.how}</p>}{more?.(l)}
              <p className="ac-maps-gets">{img(s.icon)}{s.gets}</p></div>
          </li>); })}</ol>
      </Section>
      <Section id="video" title="Watch how to get it">
        <div className="aa-box ac-watch" data-parts={parts.length > 5 ? 'many' : parts.length}>
          <VideoAt key={at} {...clip} at={at < 0 ? parts[0][1] : at} auto={at >= 0} poster={pic(w.poster)} />
          {parts.length > 1 && <div><h3>Jump to a part</h3>{parts.map(([name, s]) => <Key key={s} icon="play" pressed={at === s} onClick={() => play(s)}>{name}, {clock(s)}</Key>)}</div>}
        </div>
      </Section>
    </>
  );
}
