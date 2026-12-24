// A YouTube video inside a guide: its picture with a play button, then the player in the same place, so nothing but the
// picture loads until someone presses it. It starts at the second the text is about (the look is articles.css's).
import { useEffect, useRef, useState, type ReactNode } from 'react';

export interface GuideVideoProps {
  id: string;
  /** The second it starts at. */
  start: number;
  title: string; by: string;
  /** The month it came out, as shown. */
  date: string;
  /** What this part of the video shows, in our words. */
  children: ReactNode;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
/** Largest first. With none of them (YouTube blocked or down), the video's title stands in for its picture. */
const PICS = ['hq720', 'hqdefault'];

export function GuideVideo({ id, start, title, by, date, children }: GuideVideoProps) {
  const [play, setPlay] = useState(false), [pic, setPic] = useState(0);
  const img = useRef<HTMLImageElement>(null);
  const src = pic < PICS.length ? `https://i.ytimg.com/vi/${id}/${PICS[pic]}.jpg` : null;
  // YouTube answers for a size it doesn't have with a grey 120 by 90 picture, which is no error.
  const check = () => { const i = img.current; if (i?.complete && i.naturalWidth <= 120) setPic(n => n + 1); };
  // It can fail before React is listening. A lazy picture that hasn't started isn't complete yet.
  useEffect(() => { if (img.current?.currentSrc) check(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <figure className="ap-video">
      {play
        ? <iframe ref={f => f?.focus({ preventScroll: true })} style={src ? { backgroundImage: `url(${src})` } : undefined} src={`https://www.youtube-nocookie.com/embed/${id}?start=${start}&autoplay=1&rel=0&playsinline=1`} title={title} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
        : <button type="button" aria-label={`Play ${title}, by ${by}`} onClick={() => setPlay(true)}>
          {src ? <img ref={img} src={src} alt="" width="1280" height="720" loading="lazy" decoding="async" onLoad={check} onError={() => setPic(n => n + 1)} /> : <b>{title}</b>}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg>
        </button>}
      <figcaption>{children}{' '}<span>By <a href={`https://www.youtube.com/watch?v=${id}&t=${start}s`} target="_blank" rel="noopener">{by}</a> on YouTube, {date}. <i>Starts at {clock(start)}.</i></span></figcaption>
    </figure>
  );
}
