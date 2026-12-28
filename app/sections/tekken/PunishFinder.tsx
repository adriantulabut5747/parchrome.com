// You blocked something. Pick what it was and who you play: here is the best answer.
import { useState } from 'react';
import { pageOf, who } from './data';
import { blockOf, isLow, readyOf, unsafe } from './facts';
import { inGame, known } from './FrameData';
import { answersOf } from './Matchup';
import { Find, Page, Picker, useGame, useParam } from './Page';
import { Cmd, first, show } from './parts';
import { useGuide, useMoves } from './useMoves';

const START = 'f,n,d,df+4,1'; // Kazuya's Hell Sweep: the example everybody has been hit by
export function PunishFinder() {
  const game = useGame(), [p1, setMe] = useParam('me', 'jin', known), [p2, setVs] = useParam('vs', 'kazuya', known), [cmd, setCmd] = useParam('move', START, v => v.length < 40), [q, setQ] = useState('');
  const me = inGame(game, p1), vs = inGame(game, p2, 'kazuya'), a = who(game, me)!, b = who(game, vs)!, table = useMoves(game), guide = useGuide(game === '8' ? me : null);
  if (table === 'fail' || guide === 'fail') return <Page id="punish-finder" both line="Pick what you blocked."><p className="tp-none">The moves did not load. Check your connection and reload the page.</p></Page>;
  const all = table ? unsafe(table[vs], 999, -10) : [], move = all.find(m => m[0] === cmd) ?? all.find(isLow) ?? all[0], list = all.filter(m => `${m[0]} ${m[1]}`.toLowerCase().replace(/\s/g, '').includes(q.toLowerCase().replace(/\s/g, '')));
  const gap = move ? -blockOf(move) : 0, low = !!move && isLow(move), fits = table && move && (game === '7' || guide) ? answersOf(game, guide, table[me])(gap, low).slice(0, 4) : null;
  return (
    <Page id="punish-finder" both pad line="Pick the move you blocked, and hit back with the best thing you have.">
      <div className="pf">
        <Picker game={game} id={me} set={setMe} label="You play" />
        <Picker game={game} id={vs} set={id => { setVs(id); setQ(''); }} label="You fight" />
        <section className="pf-out tk-box" id="answer" aria-live="polite">
          {!fits || !move ? <p className="tp-none tp-wait">Getting the moves.</p> : <>
            <p className="pf-was">You blocked <Cmd cmd={move[0]} /></p>
            <p className="pf-gap">{b.name} is open for <b>{gap}</b> frames{low && ', and you are crouching'}.</p>
            {fits.length ? <ol>{fits.map((x, i) => (
              <li key={x.m[0]} className={i ? undefined : 'is-best'}>
                <Cmd cmd={x.m[0]} big={!i} />
                <p>{x.m[1] && <b>{x.m[1]}</b>}<span>{x.lifts ? (x.dmg && game === '8' ? <><strong>{x.dmg}</strong> damage with a combo</> : 'Launches them for a combo') : <><strong>{x.dmg}</strong> damage</>}, hits in {game === '7' ? readyOf(x.m) : first(x.m[4]).replace(/\D/g, '') || 'time'}</span></p>
              </li>))}</ol>
              : <p className="tp-none">{a.name} has nothing fast enough{low ? ' while standing up' : ''}. Take your turn back instead.</p>}
            <a className="tk-key" href={pageOf(me, game) + '#combos'}>{a.name}’s combos</a>
          </>}
        </section>
        <section className="pf-in">
          <Find q={q} setQ={setQ} label={`Search ${b.name}’s moves`} hint="Search their moves" />
          <ul>{list.map(m => <li key={m[0]}><button type="button" aria-pressed={m === move} onClick={() => { setCmd(m[0]); if (innerWidth <= 970) show(document.getElementById('answer'), 'center'); }}><strong>{blockOf(m)}</strong><span><Cmd cmd={m[0]} />{m[1] && <small>{m[1]}</small>}</span>{isLow(m) && <em>Low</em>}</button></li>)}</ul>
          {table && !list.length && <p className="tp-none">Nothing unsafe of {b.name} is called that. If it isn’t here, you can’t punish it.</p>}
        </section>
      </div>
      <p className="tk-note">Only moves that are -10 or worse on block are listed, one per string. {game === '8' ? 'Punishes written down on wavu.wiki, moves through TekkenDocs.' : 'Worked out from RBNorway’s Tekken 7 sheets. Electrics and dash moves count the time the stick needs.'}</p>
    </Page>
  );
}
