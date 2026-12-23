// The lineup clips (lineups.json, scripts/valorant-lineups.mjs) and the YouTube frame that plays one: Lineups and AgentGuide.
import { useEffect, useRef, useState } from 'react';

export type Row = [title: string, start: number, end: number, key: string, side: '' | 'A' | 'D', site: '' | 'A' | 'B' | 'C' | 'M'];
export interface Video { id: string; map: string; agent: string; by: string; date: string; rows: Row[] }
export interface ClipData { updated: string; videos: Video[] }

/** undefined = loading, null = failed */
export function useClips(): ClipData | null | undefined {
  const [data, setData] = useState<ClipData | null>();
  useEffect(() => { import('~/data/valorant/lineups.json').then(m => setData(m.default as unknown as ClipData), () => setData(null)); }, []);
  return data;
}

const YOUTUBE = 'https://www.youtube-nocookie.com';

/** The loading screen stays until YouTube says the video plays, or 4 seconds after its player opened (it may wait for a tap). */
export function ClipFrame({ video, row }: { video: Video; row: Row }) {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const heard = (e: MessageEvent) => {
      if (e.origin !== YOUTUBE || e.source !== frame.current?.contentWindow || typeof e.data !== 'string') return;
      if (/"playerState":1\b|"event":"onStateChange","info":1\b/.test(e.data)) setReady(true);
    };
    addEventListener('message', heard);
    return () => removeEventListener('message', heard);
  }, []);
  useEffect(() => {
    if (!open) return;
    frame.current?.contentWindow?.postMessage('{"event":"listening"}', YOUTUBE);
    const t = setTimeout(() => setReady(true), 4000);
    return () => clearTimeout(t);
  }, [open]);
  return (
    <>
      <iframe ref={frame} title={`${row[0]}, by ${video.by}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" onLoad={() => setOpen(true)}
        src={`${YOUTUBE}/embed/${video.id}?start=${row[1]}&end=${row[2]}&autoplay=1&rel=0&playsinline=1&enablejsapi=1`} />
      {!ready && <ClipLoading />}
    </>
  );
}

export const ClipLoading = () => <div className="vln-load" role="status"><i aria-hidden="true" />Loading the YouTube clip…</div>;
