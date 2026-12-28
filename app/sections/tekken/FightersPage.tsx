// Both casts: who is who in one line, and in Tekken 8 how they are doing in ranked this week.
import { useMemo, useState, type CSSProperties } from 'react';
import { CAST, F, F7, pageOf, type Game } from './data';
import { Find, Page, Seg, useGame } from './Page';
import { day, num, stats, useLive } from './live';
import { pic } from './parts';

const LINES = import.meta.glob<string>('../../data/tekken/*.json', { import: 'line', eager: true });
const lineOf = (game: Game, id: string) => (game === '8' ? LINES[`../../data/tekken/${id}.json`] : F7.find(f => f.id === id)!.line);
type By = 'name' | 'pick' | 'rate';

export function FightersPage() {
  const game = useGame(), live = useLive(), [q, setQ] = useState(''), [by, setBy] = useState<By>('name'), eight = game === '8';
  const st = useMemo(() => new Map(stats(live, 'all').map(s => [s.id, s])), [live]);
  const list = CAST[game].filter(f => `${f.name} ${f.style} ${lineOf(game, f.id)}`.toLowerCase().includes(q.trim().toLowerCase())).sort((a, b) => (eight && by !== 'name' ? st.get(b.id)![by] - st.get(a.id)![by] : a.name.localeCompare(b.name)));
  return (
    <Page id="fighters" both line={`${F.length} fighters in Tekken 8 and ${F7.length} in Tekken 7. Read who they are, then open the one you like.`}
      bar={eight && <Seg<By> label="Order" all={[['name', 'A to Z'], ['pick', 'Most picked'], ['rate', 'Win rate']]} on={by} set={setBy} />}>
      <Find q={q} setQ={setQ} label="Find a fighter" hint="Try boxer or electric" />
      <ul className={'fp is-' + game}>
        {list.map(f => {
          const s = eight ? st.get(f.id) : undefined;
          return (
            <li key={f.id}><a href={pageOf(f.id, game)} style={{ '--ac': f.ac } as CSSProperties}>
              <span className="fp-pic"><img src={pic('face', f.id, game)} alt="" width="256" height="256" loading="lazy" /></span>
              <span className="fp-t"><b>{f.name}</b><small>{f.style}</small><span>{lineOf(game, f.id)}</span>
                {s && <em><i><u>{s.rate.toFixed(1)}%</u> win rate</i><i><u>{s.pick.toFixed(1)}%</u> picked</i></em>}
              </span>
            </a></li>
          );
        })}
        {eight && !q.trim() && <li className="fp-next"><i lang="ja" aria-hidden="true">鬼</i><span className="fp-t"><b>Yujiro Hanma</b><small>From Baki</small><span>The next one to join, in early 2027.</span></span></li>}
      </ul>
      {!list.length && <p className="tp-none">Nobody fits “{q.trim()}”. Try a shorter word.</p>}
      {eight && <p className="tk-note">Win rates and picks: {num(live.games)} ranked games in the {live.days} days up to {day(live.updated)}, from <a href="https://wank.wavu.wiki/" target="_blank" rel="noreferrer">Wavu Wank</a>.</p>}
    </Page>
  );
}
