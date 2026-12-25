// A creator's video, played in YouTube's own player from the exact second. Nothing of YouTube's loads until it is tapped,
// apart from the video's own small picture.
import { useState } from 'react';
import { withBase } from '~/shell/paths';
import { clock, Icon } from './ui';

export interface Clip { /** YouTube's id of the video. */ id: string; /** The second it starts at. */ at?: number; /** and ends at. */ end?: number; /** The channel's name. */ by: string; /** What it shows. */ title: string }
export function VideoAt({ id, at = 0, end, by, title, poster, wide, auto }: Clip & { poster?: string; wide?: boolean; /** The tap that opened it already asked for it, so it plays at once. */ auto?: boolean }) {
  const [on, play] = useState(!!auto), [pic, setPic] = useState(poster ? withBase(poster) : `https://i.ytimg.com/vi/${id}/${wide ? 'maxresdefault' : 'mqdefault'}.jpg`), [bare, setBare] = useState(false);
  const lost = () => { if (pic.includes('maxres')) setPic(`https://i.ytimg.com/vi/${id}/mqdefault.jpg`); else setBare(true); };
  return (
    <figure className="aa-vid">
      <div className="aa-vid-box">
        {on ? <iframe title={title} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&start=${Math.floor(at)}${end ? '&end=' + Math.ceil(end) : ''}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          : <button type="button" onClick={() => play(true)} aria-label={`Play ${title}, from ${clock(at)}`}>
              {/* YouTube answers a missing picture with a grey one 120 wide */}
              {!bare && <img src={pic} alt="" loading="lazy" decoding="async" onError={lost} onLoad={e => { if (e.currentTarget.naturalWidth <= 120) lost(); }} />}
              <i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></i>{at > 0 && <em>from {clock(at)}</em>}
            </button>}
      </div>
      <figcaption><b>{title}</b><a href={`https://www.youtube.com/watch?v=${id}${at ? `&t=${Math.floor(at)}s` : ''}`} target="_blank" rel="noopener">{by} on YouTube<Icon n="ext" /></a></figcaption>
    </figure>
  );
}
