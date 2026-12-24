// Match videos: a picture until you press play, then YouTube's own player in its place (as on the Genshin pages).
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { VIDEOS, type Game, type Video } from './data';
import { pic, Rest, Section, show } from './parts';

const Words = ({ v }: { v: Video }) => <span className="vd-t"><b>{v.title}</b><small>{v.from}</small></span>;
const Card = ({ v, big, on }: { v: Video; big?: boolean; on: () => void }) => {
  // a real link, so opening it in a new tab still works
  const click = (e: MouseEvent) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); on(); };
  return (
    <a className={big ? 'vd-big' : 'vd-c'} href={'https://www.youtube.com/watch?v=' + v.id} target="_blank" rel="noopener" onClick={click}>
      <span className="vd-p"><img src={pic('vid', v.id)} alt="" width="880" height="495" loading="lazy" /><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.500v13l10.500-6.500z" /></svg></i></span>
      <Words v={v} />
    </a>
  );
};

/** Give it key={game}: the other game starts with its own first video. */
export function Highlights({ game }: { game: Game }) {
  const list = VIDEOS[game], [at, setAt] = useState(0), [play, setPlay] = useState(false), v = list[at];
  const player = useRef<HTMLIFrameElement>(null);
  useEffect(() => { if (!play) return; player.current!.focus({ preventScroll: true }); show(player.current!.closest('.vd-big'), 'nearest'); }, [play, at]);
  const start = (i: number) => { setAt(i); setPlay(true); };
  return (
    <Section id="highlights" title="Highlights" say={game === '7' ? 'The matches that made Tekken 7. Press play on any of them.' : 'The best of Tekken 8. Watch one, then go steal the combo.'}>
      <div className="vd">
        {play ? (
          <div className="vd-big">
            <span className="vd-p"><iframe key={v.id} ref={player} src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></span>
            <Words v={v} />
          </div>
        ) : <Card v={v} big on={() => start(at)} />}
        <div className="vd-list">{list.map((x, i) => i !== at && <Card key={x.id} v={x} on={() => start(i)} />)}</div>
        <Rest>All {list.length} videos</Rest>
      </div>
    </Section>
  );
}
