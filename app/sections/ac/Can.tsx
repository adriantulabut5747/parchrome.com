// Can I...? Four topics, every question open, the answer large at the right (Adrian's pick 2A, Dec 29 2026).
import { useState } from 'react';
import { withBase } from '~/shell/paths';
import { Cover, Icon, Key, to, useSpoilers } from '~/sections/aaa';
import './valhalla/resources.css';

/** `tells`: the answer gives the story away, so it stays covered. */
export interface Ask { q: string; a: 'Yes' | 'No'; why: string; tells?: true; more?: readonly [text: string, href: string] }
export interface Topic { id: string; name: string; asks: readonly Ask[] }
function Row({ q, a, why, tells, more }: Ask) {
  const [all] = useSpoilers(), [one, show] = useState(false), shut = tells && !all && !one;
  return (
    <li>
      <h3>{q}</h3>
      {shut ? <><p className="va-hid"><Cover />The answer gives the story away.</p><Key small icon="eye" onClick={() => show(true)} label={`Show the answer: ${q}`}>Show</Key></>
        : <><p>{why}{more && <> <a {...to(more[1])}>{more[0]}<Icon n="go" /></a></>}</p><strong data-a={a}>{a}</strong></>}
    </li>
  );
}
export const Can = ({ topics, pic }: { topics: readonly Topic[]; /** The picture over a topic, by its id. */ pic: (id: string) => string }) => (
  <div className="va-can">{topics.map(t => <section key={t.id} id={t.id} className="aa-box"><header><img src={withBase(pic(t.id))} alt="" decoding="async" /><h2>{t.name}</h2></header><ul>{t.asks.map(x => <Row key={x.q} {...x} />)}</ul></section>)}</div>
);
