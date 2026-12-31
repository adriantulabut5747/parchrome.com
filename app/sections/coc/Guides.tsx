// Clash guides on /coc/: one guide big, every other one listed beside and under it, in a new order each visit.
// The guides come from data/articles.json; a new one shows up here by itself.

import { useEffect, useState } from 'react';
import articles from '~/data/articles.json';
import { withBase } from '~/shell/paths';
import './guides.css';

const LIVE = articles.articles.filter(a => a.game === 'coc' && a.status === 'live');

export function Guides() {
  const [list, setList] = useState(LIVE); // the server's order first, so both draw the same page
  useEffect(() => setList(LIVE.map(a => ({ a, at: Math.random() })).sort((x, y) => x.at - y.at).map(x => x.a)), []);
  return (
    <section className="cpg" id="coc-articles" aria-labelledby="cpgT">
      <header>
        <h2 id="cpgT">Clash guides</h2>
        <a className="art-all" href={withBase('/articles/coc/')}>All articles<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
      </header>
      <ul>
        {list.map(a => (
          <li key={a.id}>
            <a href={withBase(`/articles/coc/${a.id}`)}>
              <img src={withBase(a.image)} alt="" width={800} height={450} loading="lazy" decoding="async" />
              <span><h3>{a.title}</h3><small>{a.category}, {a.read} min read</small></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
