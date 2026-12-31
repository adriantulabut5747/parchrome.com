// One weapon or set of Shadows in full: what it does, how to use it, every step with its pictures, and one video at the end.
// ../WeaponView is not used here: it always prints a "Fully upgraded" column, and this page shows what a piece does, not its numbers.
import { useState } from 'react';
import { withBase } from '~/shell/paths';
import { clock, Icon, Key, Section, useTicks, VideoAt } from '~/sections/aaa';
import { src } from './Rows';
import type { Piece } from './trail';

const Img = ({ f, alt = '' }: { f: string; alt?: string }) => <img src={withBase(src(f))} alt={alt} loading="lazy" decoding="async" />;
export function PieceView({ h }: { h: Piece }) {
  const t = useTicks(), next = h.legs.find(l => !t.has(l.id)), [at, play] = useState<readonly [string, number, string] | null>(null);
  // the castles of a set come from one long video, so each step has its own second
  const parts = h.legs.flatMap(l => (l.at ? [[l.name, l.at] as const] : [])), clip = at ?? parts[0][1];
  return (
    <>
      <Section id="way" title={h.name}>
        <div className="aa-box ac-weapon">
          {h.show.length > 1 ? <div className="ac-weapon-two">{h.show.map(([f, n]) => <Img key={f} f={f} alt={`${h.name}: ${n.toLowerCase()}`} />)}</div> : <Img f={h.show[0][0]} alt={h.name} />}
          <div className="ac-weapon-t"><h3>What it does</h3>{h.does.map(d => <p key={d}>{d}</p>)}<h3 style={{ marginTop: 18 }}>How to use it</h3><p>{h.use}</p>
            <table><tbody>{h.facts.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table></div>
        </div>
      </Section>
      <Section id="steps" title="How to get it" sub={`${t.count(h.legs.map(l => l.id))} of ${h.legs.length} steps done. ${h.when}.`}>
        <ol className="ac-maps" data-two={h.legs.some(l => l.pics.length > 1) || undefined}>{h.legs.map((l, i) => { const done = t.has(l.id), [one, two] = l.pics; return (
          <li key={l.id} className="aa-box" data-done={done || undefined} data-next={l === next || undefined}>
            <div className="ac-maps-pic"><Img f={one[0]} alt={one[1]} /></div>{two && <div className="ac-maps-pic" data-spot><Img f={two[0]} alt={two[1]} /></div>}
            <button type="button" className="ac-leg-n" aria-pressed={done} aria-label={`Done: ${l.name}`} onClick={() => t.toggle(l.id)}>{done ? <Icon n="check" /> : i + 1}</button>
            <div className="ac-maps-t"><h3>{l.name}</h3><p className="ac-maps-at">{l.where}</p>{l.how && <p>{l.how}</p>}{l.gets && <p className="ac-maps-gets"><Img f={l.icon!} />{l.gets}</p>}</div>
          </li>); })}</ol>
      </Section>
      <Section id="video" title="Watch how to get it">
        <div className="aa-box ac-watch" data-parts={parts.length > 5 ? 'many' : parts.length}>
          <VideoAt key={clip[0] + clip[1] + !!at} id={clip[0]} by={clip[2]} at={clip[1]} auto={!!at} title={`${h.name}: how to get it`} />
          {parts.length > 1 && <div><h3>Jump to a part</h3>{parts.map(([name, p]) => <Key key={name} icon="play" pressed={at === p} onClick={() => play(p)}>{name}, {clock(p[1])}</Key>)}</div>}
        </div>
      </Section>
    </>
  );
}
