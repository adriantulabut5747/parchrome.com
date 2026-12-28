// /valorant/quiz: ten questions a round, made from the site's own data (quizRound.ts). The best score stays on the device.
// The first question is there as soon as the page is: no start screen. Styles: crosshairs.css (the bench), tools.css.
import { useEffect, useRef, useState } from 'react';
import { agents, pic } from './agents';
import { Banner } from './Banner';
import { u } from './format';
import { maps } from './maps';
import { makeRound, ROUND, type Question, type QuizGun } from './quizRound';
import { JettSays } from './Section';

const KEY = 'vl-quiz-best';
const LINES: Array<[number, string]> = [[10, "Ten out of ten? Fine. You can be on my team."], [8, "Okay, that's actually good. Don't let it go to your head."], [5, 'Half right. Half of my kills would still be a lot. Go again.'], [0, "We'll call that a warm-up. Nobody saw. I saw."]];
const face = new Map(agents.map(a => [a.name, u(pic(`${a.slug}-icon.webp`))]));

export function Quiz() {
  const guns = useRef<QuizGun[]>([]);
  const [round, setRound] = useState<Question[] | null>(null);
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<string[]>([]);
  const [best, setBest] = useState<number | null>(null);
  const next = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);

  const start = () => { setRound(makeRound(agents, maps, guns.current)); setAt(0); setPicks([]); };
  useEffect(() => {
    let on = true;
    // no gun list = no price questions, the round still has ten
    fetch(u('/valorant-weapons.json')).then(r => r.json()).then((d: { guns: QuizGun[] }) => { guns.current = d.guns; }).catch(() => {}).then(() => { if (on) start(); });
    try { const b = localStorage.getItem(KEY); if (b !== null) setBest(Number(b) || 0); } catch { /* storage blocked: no best score */ }
    return () => { on = false; };
  }, []);

  const q = round?.[at];
  const picked = picks[at];
  const score = round ? picks.filter((p, i) => p === round[i].answer).length : 0;
  const over = !!round && at >= round.length;

  const answer = (o: string) => {
    if (!q || !round || picked) return;
    const all = [...picks, o];
    setPicks(all);
    const s = all.filter((p, i) => p === round[i].answer).length;
    if (all.length === ROUND && (best === null || s > best)) {
      setBest(s);
      try { localStorage.setItem(KEY, String(s)); } catch { /* storage blocked */ }
    }
  };
  useEffect(() => {
    if (!picked) return;
    next.current?.focus({ preventScroll: true });
    next.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); // short phones: it sits under the bottom bar
  }, [picked]);
  useEffect(() => { if (over) card.current?.scrollIntoView({ block: 'nearest' }); }, [over]);
  useEffect(() => {
    if (!q || picked) return;
    const key = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest?.('input, textarea, select')) return;
      const o = q.options[Number(e.key) - 1];
      if (o) answer(o);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  });

  return (
    <>
      <Banner agent="cypher" color="#2f5078" title="Valo Quiz">Ten questions on agents, maps and guns. New ones every round.</Banner>

      <div className="xm xq">
        <div className="xm-bench">
          <div className="xq-top" ref={card}>
            <p><b>{over ? 'Your score' : `Question ${at + 1}`}</b>{!over && ` of ${ROUND}`}</p>
            <div className="xq-bar" aria-hidden="true">
              {Array.from({ length: ROUND }, (_, i) => <i key={i} data-s={round && picks[i] ? (picks[i] === round[i].answer ? 'ok' : 'no') : i === at ? 'now' : undefined} />)}
            </div>
            <p>{best === null ? 'No best score yet' : <>Your best <b>{best}/{ROUND}</b></>}</p>
          </div>

          {!over && (
            <div className="xq-play" aria-busy={!q}>
              <div className="xq-pic" data-kind={q?.kind}>
                {q?.pic ? <img key={q.pic} src={q.pic.startsWith('/') ? u(q.pic) : q.pic} alt="" decoding="async" /> : q && <b key={q.ask}>{q.after.split(': ')[1]?.replace(/\.$/, '')}</b>}
              </div>
              <div className="xq-side">
                <h2>{q?.ask ?? ' '}</h2>
                <div className="xq-opts">
                  {q ? q.options.map((o, i) => (
                    <button key={o} type="button" aria-disabled={!!picked} data-s={picked ? (o === q.answer ? 'ok' : o === picked ? 'no' : 'off') : undefined} onClick={() => answer(o)}>
                      {face.has(o) ? <img src={face.get(o)} alt="" width="40" height="40" decoding="async" /> : <kbd>{i + 1}</kbd>}<span>{o}</span>
                    </button>
                  )) : [0, 1, 2, 3].map(i => <span key={i} />)}
                </div>
                <div className="xq-foot">
                  <p role="status">{picked && q && <><b>{picked === q.answer ? 'Right.' : 'Not quite.'}</b> {q.after}</>}</p>
                  {picked && <button type="button" ref={next} className="xm-copy" onClick={() => setAt(at + 1)}>{at + 1 === ROUND ? 'See your score' : 'Next'}</button>}
                </div>
              </div>
            </div>
          )}

          {over && (
            <div className="xq-end">
              <div className="xq-score">
                <p><b>{score}</b>/{ROUND}</p>
                <JettSays>{LINES.find(([n]) => score >= n)![1]}</JettSays>
                <button type="button" className="xm-copy" onClick={start}>Play again</button>
              </div>
              <ol>
                {round.map((x, i) => (
                  <li key={i} data-kind={x.kind} data-s={picks[i] === x.answer ? 'ok' : 'no'}>
                    <img src={x.kind === 'agent' || x.kind === 'text' ? face.get(x.who!) : x.pic!.startsWith('/') ? u(x.pic!) : x.pic} alt="" loading="lazy" decoding="async" />
                    <p><b>{x.ask}</b>{x.after}{picks[i] !== x.answer && <em>You said {picks[i]}.</em>}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
