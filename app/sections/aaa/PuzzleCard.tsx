// One puzzle or secret spot: the answer first, then a picture or a video of the place, then the nearest landmark.
import type { ReactNode } from 'react';
import { Missable } from './Missable';
import { Shot, useShot } from './Shot';
import { useTicks } from './store';
import { Icon, Steps, to, type Step } from './ui';
import { VideoAt, type Clip } from './VideoAt';

export interface Puzzle {
  id: string; title: string; /** What to do, in one or two sentences. It comes first. */ answer: ReactNode;
  /** The nearest thing you can't miss: "Beside the orange car, under the bridge." */ landmark?: ReactNode;
  /** What you must have or have done first. */ needs?: ReactNode; /** What you get. */ gets?: ReactNode; /** When it can be done: "Between 3 AM and 4 AM". */ when?: ReactNode;
  steps?: readonly Step[]; video?: Clip; /** The name of our own screenshot (Shot.tsx). */ shot?: string; /** Its pin on the map: "/gta-5/map?pin=hatch". */ map?: string;
  /** Any other picture of the spot, above the video. */ pic?: ReactNode; /** What can be lost for good, and until when. */ lose?: { title: string; before?: string; text?: ReactNode };
}
/** `n` numbers it in a list. `tick` lets the visitor tick it off (kept on the device under its id). */
export function PuzzleCard({ id, title, answer, landmark, needs, gets, when, steps, video, shot, pic, map, lose, n, tick }: Puzzle & { n?: number; tick?: boolean }) {
  const t = useTicks(), done = t.has(id), side = video || pic || useShot()(shot); // an empty slot takes no room
  return (
    <article className={'aa-box aa-puz' + (side ? ' has-pic' : '') + (tick && done ? ' is-done' : '')} id={id}>
      <div className="aa-puz-t">
        <header>{n != null && <i>{n}</i>}<h3>{title}</h3>{tick && <button type="button" className="aa-tick" aria-pressed={done} aria-label={`Done: ${title}`} onClick={() => t.toggle(id)}><Icon n="check" /></button>}</header>
        {lose && <Missable title={lose.title} before={lose.before}>{lose.text}</Missable>}
        <div className="aa-puz-a">{answer}</div>
        {(landmark || needs || gets || when) && <dl>
          {landmark && <div><dt>Look for</dt><dd>{landmark}</dd></div>}{when && <div><dt>When</dt><dd>{when}</dd></div>}
          {needs && <div><dt>You need</dt><dd>{needs}</dd></div>}{gets && <div><dt>You get</dt><dd>{gets}</dd></div>}
        </dl>}
        {steps && <Steps steps={steps} />}
        {map && <a className="aa-key is-small" {...to(map)}><Icon n="pin" />Show on the map</a>}
      </div>
      {side && <div className="aa-puz-p">{pic}{shot && <Shot name={shot} alt={title} />}{video && <VideoAt {...video} />}</div>}
    </article>
  );
}
