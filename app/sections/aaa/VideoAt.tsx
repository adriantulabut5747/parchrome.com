// A creator's video, played in YouTube's own player from the exact second. Nothing of YouTube's loads until it is tapped,
// apart from the video's own small picture.
import { useRef, useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { clock, Icon, Key, Sheet } from './ui';

export interface Clip { /** YouTube's id of the video. */ id: string; /** The second it starts at. */ at?: number; /** and ends at. */ end?: number; /** How many seconds the whole video runs, shown on its picture. */ len?: number; /** The channel's name. */ by: string; /** What it shows. */ title: string; /** Its owner doesn't let other sites play it: a tap opens YouTube. */ out?: boolean }
const still = (id: string, size: string) => `https://i.ytimg.com/vi/${id}/${size}.jpg`;
/** The video's own picture. One that is missing makes room for the next smaller one, and at last for nothing. */
export function Still({ id, poster, size = 'sddefault' }: { id: string; poster?: string; size?: 'maxresdefault' | 'sddefault' | 'mqdefault' }) {
  const sizes = ['maxresdefault', 'sddefault', 'mqdefault'], [n, setN] = useState(sizes.indexOf(size)), next = () => setN(n + 1);
  if (!poster && !sizes[n]) return null;
  // YouTube answers a missing picture with a grey one 120 wide
  return <img src={poster ? withBase(poster) : still(id, sizes[n])} alt="" loading="lazy" decoding="async" onError={poster ? undefined : next} onLoad={poster ? undefined : e => { if (e.currentTarget.naturalWidth <= 120) next(); }} />;
}
const PLAY = <i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></i>;

/** `wide` = the sharpest picture, for one that fills the page. `auto` = the tap that opened it already asked for it, so it plays at once. */
export function VideoAt({ id, at = 0, end, len, by, title, out, poster, wide, auto }: Clip & { poster?: string; wide?: boolean; auto?: boolean }) {
  const [on, play] = useState(!!auto), page = `https://www.youtube.com/watch?v=${id}${at ? `&t=${Math.floor(at)}s` : ''}`;
  return (
    <figure className="aa-vid">
      <div className="aa-vid-box">
        {on && !out ? <iframe title={title} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&start=${Math.floor(at)}${end ? '&end=' + Math.ceil(end) : ''}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          : <button type="button" onClick={() => (out ? window.open(page, '_blank', 'noopener') : play(true))} aria-label={`Play ${title}, from ${clock(at)}${out ? ', on YouTube' : ''}`}>
              <Still id={id} poster={poster} size={wide ? 'maxresdefault' : 'sddefault'} />{PLAY}{at > 0 ? <em>from {clock(at)}</em> : len && <em>{clock(len)}</em>}
            </button>}
      </div>
      <figcaption><b>{title}</b><a href={page} target="_blank" rel="noopener">{by} on YouTube<Icon n="ext" /></a></figcaption>
    </figure>
  );
}

/** Opens a video over the page: [open it, the sheet to put in the page]. */
export function useClip(clip: Clip, under?: ReactNode): [() => void, ReactNode] {
  const [open, setOpen] = useState(false), [here, setHere] = useState(false), t = useRef(0);
  const close = () => { setOpen(false); t.current = window.setTimeout(() => setHere(false), 350); }; // gone for good once it has slid away, so the sound stops
  return [() => { clearTimeout(t.current); setHere(true); setOpen(true); }, here && <Sheet open={open} close={close} label={clip.title} wide><VideoAt {...clip} wide auto />{under && <div className="aa-peek-t">{under}</div>}</Sheet>];
}
/** A small picture of a video for a row in a list. A tap opens the video over the page, with `children` under it. */
export function Peek({ clip, children, className = '' }: { clip: Clip; children?: ReactNode; className?: string }) {
  const [show, sheet] = useClip(clip, children);
  return <><button type="button" className={('aa-peek ' + className).trim()} aria-label={`Play ${clip.title}`} onClick={show}><Still id={clip.id} size="mqdefault" />{PLAY}</button>{sheet}</>;
}
/** The same behind a small key, where the picture beside it is a better one: "Watch it". */
export function Watch({ clip, children = 'Watch it' }: { clip: Clip; children?: ReactNode }) {
  const [show, sheet] = useClip(clip);
  return <><Key small icon="play" onClick={show} label={`${typeof children === 'string' ? children : 'Watch'}: ${clip.title}`}>{children}</Key>{sheet}</>;
}
