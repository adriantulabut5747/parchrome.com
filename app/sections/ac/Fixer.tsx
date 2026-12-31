// Fix my game: pick what is wrong and get one step at a time (Adrian's pick 1C, Dec 29 2026).
import { useEffect, useRef, useState } from 'react';
import { withBase } from '~/shell/paths';
import { isCalm, Key, Paste } from '~/sections/aaa';
import './valhalla/resources.css';

export interface FixStep { do: string; how: string; /** To copy. */ paste?: string }
export interface Fix { id: string; name: string; when: string; steps: readonly FixStep[] }
export function Fixer({ fixes, pic, help, last }: { fixes: readonly Fix[]; /** The picture behind a problem, by its id. */ pic: (id: string) => string; /** Where to write when no step helped. */ help: readonly [text: string, href: string]; /** What to say then. */ last: string }) {
  const [on, pick] = useState(fixes[0].id), [at, go] = useState(0), [works, setWorks] = useState(false), box = useRef<HTMLDivElement>(null);
  const f = fixes.find(x => x.id === on)!, n = f.steps.length, step = f.steps[at], out = at >= n; // out: no step helped
  const open = (id: string) => { pick(id); go(0); setWorks(false); };
  const tap = (id: string) => { // on a phone the step is under the list: bring it up
    open(id); history.replaceState(history.state, '', '#' + id); requestAnimationFrame(() => box.current?.scrollIntoView({ block: 'nearest', behavior: isCalm() ? 'auto' : 'smooth' }));
  };
  useEffect(() => { const h = location.hash.slice(1); if (fixes.some(x => x.id === h)) open(h); }, []);
  const again = () => { go(0); setWorks(false); };
  return (
    <div className="aa-box va-fix">
      <ul>{fixes.map(x => <li key={x.id}><button type="button" aria-pressed={x.id === on} onClick={() => tap(x.id)}>{x.name}</button></li>)}</ul>
      <div className="va-fix-s" ref={box}>
        <img key={on} src={withBase(pic(on))} alt="" decoding="async" />
        <div className="va-fix-t" aria-live="polite">
          <p className="va-fix-n">{f.when}</p>
          <ol className="va-fix-d" aria-hidden="true">{f.steps.map((_, i) => <li key={i} data-on={works || i <= at || undefined} />)}</ol>
          <div key={`${on}${at}${works}`} className="va-fix-w">
            {works ? <><h3>Good, it works</h3><p>If it comes back, start with “{step.do}”.</p></>
              : out ? <><h3>That was every step</h3><p>{last}</p></>
                : <><h3><small>Step {at + 1} of {n}</small>{step.do}</h3><p>{step.how}</p>{step.paste && <Paste text={step.paste} />}</>}
          </div>
          <div className="va-fix-k">
            {works || out ? <>{out && <Key red href={help[1]} end="ext">{help[0]}</Key>}<Key onClick={again}>Start again</Key></>
              : <><Key red onClick={() => go(at + 1)}>Still broken</Key><Key onClick={() => setWorks(true)}>It works now</Key>{at > 0 && <Key onClick={() => go(at - 1)}>Back</Key>}</>}
          </div>
        </div>
      </div>
    </div>
  );
}
