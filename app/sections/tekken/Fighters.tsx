// The cast and the search over every move of every fighter.
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { withBase } from '~/shell/paths';
import { CAST, loadMoves, MOVES_DAY, pageOf, type Game } from './data';
import { search, split, type Move } from './moves';
import { Cmd, first, Frames, pic, Section } from './parts';

function Results({ q, game }: { q: string; game: Game }) {
  const F = CAST[game];
  const [table, setTable] = useState<Record<string, Move[]> | null>(null), [failed, setFailed] = useState(false);
  useEffect(() => {
    let here = true;
    loadMoves(game).then(t => here && setTable(t), () => here && setFailed(true));
    return () => { here = false; };
  }, [game]);
  const hits = useMemo(() => (table ? search(q, F, table) : []), [q, table, F]);
  const who = split(q, F)[0];
  if (failed) return <p>The move list did not load. Check your connection and reload the page.</p>;
  if (!table) return <p>Getting the moves.</p>;
  if (!hits.length) return <p>Nothing called “{q}”. Try a name, a command, or both, like “jin 2,4”.</p>;
  return (
    <>
      <ul>
        {hits.slice(0, 6).map(([f, m], i) => (
          <li key={i}>
            <img src={pic('face', f.id, game)} alt="" width="44" height="44" />
            <div><Cmd cmd={m[0]} /><small>{f.name}{m[1] && ', ' + m[1]}</small></div>
            <span><em>Speed</em><b>{first(m[4])}</b></span><span><em>On block</em><Frames v={m[5]} /></span><span><em>On hit</em><Frames v={m[6]} /></span>
          </li>
        ))}
      </ul>
      <p>{hits.length > 6 ? `6 of ${hits.length.toLocaleString('en-US')} moves. Add more letters to narrow it down.` : `${hits.length} ${hits.length === 1 ? 'move' : 'moves'}.`}</p>
      {who && <a className="tk-key is-red" href={pageOf(who.id, game)}>Open {who.name}’s page</a>}
    </>
  );
}

export const Fighters = ({ game, q, setQ }: { game: Game; q: string; setQ: (q: string) => void }) => { const F = CAST[game]; return (
  <Section id="fighters" title="Fighters" say={`All ${F.length} of them. Tap a face to open their page, or search any move by its name or command.`}>
    <div className="tk-find">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
      <input type="search" value={q} onChange={e => setQ(e.target.value)} aria-label="Search every move" placeholder={game === '8' ? 'Try law 4,3,4 or electric' : 'Try law 4,3,4 or king df+2,1'} autoComplete="off" spellCheck={false} />
    </div>
    <div className={q.trim() ? 'tk-out tk-box' : undefined} aria-live="polite">{q.trim() && <Results q={q.trim()} game={game} />}</div>
    <div className={'tk-cast is-' + game}>
      {F.map(f => <a key={f.id} href={pageOf(f.id, game)} style={{ '--ac': f.ac } as CSSProperties}><img src={pic('face', f.id, game)} alt="" width="256" height="256" loading="lazy" /><b className={f.name.length > 9 ? 'is-long' : undefined}>{f.name}</b></a>)}
      {game === '8' && <button type="button" className="is-any" onClick={() => location.assign(pageOf(F[Math.floor(Math.random() * F.length)].id, game))}><img src={withBase('/icons/tekken-nav/random.svg')} alt="" width="48" height="48" loading="lazy" /><b>Random</b></button>}
      {game === '8' && <p className="is-next"><i lang="ja" aria-hidden="true">鬼</i><b>Yujiro, soon</b></p>}
    </div>
    <p className="tk-note">Move data {game === '8' ? `from wavu.wiki through TekkenDocs, ${MOVES_DAY}` : 'from RBNorway’s sheets through TekkenDocs. The game is finished, so it doesn’t change any more'}.</p>
  </Section>
); };
