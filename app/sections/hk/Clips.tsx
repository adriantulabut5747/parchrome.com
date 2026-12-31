// The video box of a guide: one that plays, and the others under it to switch to.
import { useState } from 'react';
import { clock, Icon, VideoAt } from '~/sections/aaa';

/** `from` stands with a part of a longer video: it starts there and stops after its seconds. */
export interface Video { id: string; by: string; seconds: number; from?: number; title: string; /** In the list, after the channel's name. */ about?: string }
export function Clips({ list }: { list: readonly Video[] }) {
  const [n, pick] = useState(0), v = list[n];
  return (
    <div className="aa-box hk-watch">
      <VideoAt key={v.id} id={v.id} by={v.by} at={v.from} end={v.from ? v.from + v.seconds : undefined} title={v.title} />
      {list.length > 1 && <ul>{list.map((x, i) => <li key={x.id}><button type="button" aria-pressed={i === n} onClick={() => pick(i)}><Icon n="play" /><b>{x.by}{x.about && `: ${x.about}`}</b><span>{clock(x.seconds)}</span></button></li>)}</ul>}
    </div>
  );
}
