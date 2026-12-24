// Three checked facts at a time from the Clash of Clans and Genshin pages. Each game's file says when they were checked.
import { useEffect, useState } from 'react';
import { json, u } from '../../codm/util';
import { shuffled } from './rules';

interface Fact { text: string; game: string; icon: string }
const FROM = [['/coc-dyk.json', 'Clash of Clans', '/icons/cocicon.jpg'], ['/genshin-dyk.json', 'Genshin Impact', '/icons/genshin.jpg']];

export default function Facts() {
  const [list, setList] = useState<Fact[]>(), [at, setAt] = useState(0);
  useEffect(() => {
    let on = true;
    // one pile a game, dealt in turn, so three from one game never come together
    Promise.all(FROM.map(([path, game, icon]) => json<{ facts: { text: string }[] }>(path).then(d => shuffled(d?.facts ?? []).map(f => ({ text: f.text, game, icon })))))
      .then(piles => on && setList(Array.from({ length: Math.max(...piles.map(p => p.length)) }, (_, i) => piles.flatMap(p => p[i] ?? [])).flat()));
    return () => { on = false; };
  }, []);
  if (list && !list.length) return <p className="hq-lost">The facts didn't load. Reload the page to try again.</p>;
  return (
    <div className={'hq-facts' + (list ? '' : ' is-wait')} aria-live="polite">
      <ul key={at}>{list ? [0, 1, 2].map(i => list[(at + i) % list.length]).map(f => <li key={f.text}><p>{f.text}</p><small><img className="hh-gi" src={u(f.icon)} alt="" width={26} height={26} />{f.game}</small></li>) : [0, 1, 2].map(i => <li key={i} />)}</ul>
      <button type="button" className="hh-key" onClick={() => setAt(at + 3)}>Three more</button>
    </div>
  );
}
