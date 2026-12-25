// One puzzle or secret spot: the answer first, then a picture or a video of the place, then the nearest landmark.
import type { ReactNode } from 'react';
import { withBase } from '~/shell/paths';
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
  /** More keys beside "Show on the map". */ keys?: ReactNode; /** Any other picture of the spot, above the video. */ pic?: ReactNode; /** What can be lost for good, and until when. */ lose?: { title: string; before?: string; text?: ReactNode };
}
type Sign = 'look' | 'when' | 'need' | 'get';
/** `n` numbers it in a list. `tick` lets the visitor tick it off (kept on the device under its id).
 *  `big` puts the picture first and gives it more room. `signs` = a small picture for each kind of fact. */
export function PuzzleCard({ id, title, answer, landmark, needs, gets, when, steps, video, shot, pic, map, keys, lose, n, tick, big, signs }: Puzzle & { n?: number; tick?: boolean; big?: boolean; signs?: Partial<Record<Sign, string>> }) {
  const t = useTicks(), done = t.has(id), own = useShot()(shot), side = video || pic || own; // an empty slot takes no room
  const fact = (k: Sign, name: string, v: ReactNode) => (v ? <div>{signs?.[k] && <img src={withBase(signs[k])} alt="" loading="lazy" decoding="async" />}<dt>{name}</dt><dd>{v}</dd></div> : null);
  const warn = lose && <Missable title={lose.title} before={lose.before}>{lose.text}</Missable>;
  return (
    <article className={'aa-box aa-puz' + (side ? ' has-pic' : '') + (big ? ' is-big' : '') + (signs ? ' has-signs' : '') + (tick && done ? ' is-done' : '')} id={id}>
      <div className="aa-puz-t">
        <header>{n != null && <i>{n}</i>}<h3>{title}</h3>{tick && <button type="button" className="aa-tick" aria-pressed={done} aria-label={`Done: ${title}`} onClick={() => t.toggle(id)}><Icon n="check" /></button>}</header>
        {!big && warn}
        <div className="aa-puz-a">{answer}</div>
        {(landmark || needs || gets || when) && <dl>
          {fact('look', 'Look for', landmark)}{fact('when', 'When', when)}{fact('need', 'You need', needs)}{fact('get', 'You get', gets)}
        </dl>}
        {steps && !big && <Steps steps={steps} />}
        {(map || keys) && <div className="aa-puz-k">{map && <a className="aa-key is-small" {...to(map)}><Icon n="pin" />Show on the map</a>}{keys}</div>}
      </div>
      {(side || (big && warn)) && <div className="aa-puz-p">{pic}{shot && <Shot name={shot} alt={title} />}{video && <VideoAt {...video} wide={big} />}{big && warn && <div className="aa-puz-w">{warn}</div>}</div>}
      {steps && big && <div className="aa-puz-s"><Steps steps={steps} /></div>}
    </article>
  );
}
