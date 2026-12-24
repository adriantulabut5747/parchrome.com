// Redeem codes: the ones other lists still carry, how to enter them, a check for any code, and what is free without one. Data: app/data/ml-codes.json.
import { Fragment, useEffect, useRef, useState } from 'react';
import raw from '~/data/ml-codes.json';
import { copyText } from '~/sections/codm/util';
import { withBase } from '~/shell/paths';
import { day, daysTo, lookUp, type Answer, type Code, type Data } from './codes';
import { ix, plural } from './data';
import { Arrow, Face, Head, Say, useToday } from './parts';
import { PartKeys } from './PartKeys';
import { Top } from './tools';
import { useLook } from './useLook';
import './codes.css';

const D = raw as unknown as Data, LISTS = Object.keys(D.lists).length, FORM = 'https://www.mobilelegends.com/redeem', KEY = 'ml-codes';
type Mark = 'yes' | 'no';
const kept = (): Record<string, Mark> => { try { const o: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}'); return o && typeof o === 'object' ? (o as Record<string, Mark>) : {}; } catch { return {}; } };

const STEPS: [title: string, text: string, on: string[]][] = [
  ['Paste the code', 'Copy one from the list and put it in the first box.', ['code']],
  ['Fill in your two IDs', 'Tap your avatar in the game. The long number is your Game ID, the short one behind it is your Zone ID.', ['id', 'zone']],
  ['Get the verification code', 'Press Send. It comes to your mail in the game and works for 30 minutes. You can try all your codes in that time.', ['send']],
  ['Redeem and check your mail', 'The reward comes to the same mailbox in the game.', ['go']],
];
const WHY: [string, string][] = [
  ['It is over', 'Codes end without a word from Moonton.'], ['It ran out', 'Many work only for the first few hundred players.'], ['Not for your region', 'Some codes belong to one country or event.'],
  ['One letter is off', 'Capitals count. Copy the code, do not type it.'], ['You used it before', 'Each account can use a code once.'], ['Your account is new', 'Finish the tutorial and a few matches first.'],
];
const SAID: Record<Answer['kind'], [string, string]> = {
  try: ['Worth a try.', 'It is on the list above.'], long: ['A long shot.', 'It is on the list above, but few others have it.'], dead: ['That one is old.', 'The big lists call it expired. Save your time.'],
  adventure: ['Wrong game.', 'That one is for Mobile Legends: Adventure.'], short: ['Too short.', 'Most codes have nine letters or more.'], odd: ['That is not a code.', 'Codes have only letters and numbers.'], new: ['New to me.', 'No list I read has it. If it came from Moonton, try it soon.'],
};
const SAY: Record<Answer['kind'], string> = { try: 'Oh! I have that one in my notes.', long: 'I w-\u2060would not hope too much.', dead: 'I crossed that one out already.', adventure: 'Same name, different game. It happens to me too.', short: 'Is there more of it?', odd: 'Maybe a space or a sign got in.', new: 'I will write it down. Just in case.' };
const COPY = 'M9 9h11v11H9zM5 15H4V4h11v1', OK = 'M5 12.5l4.5 4.5L19 7.5';
const I = ({ d }: { d: string }) => <svg className="cd-i" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

const PARTS = ['Codes', 'Redeem', 'Check', 'Free'];

export function CodesPage() {
  const { look, root } = useLook('mb'), [part, setPart] = useState(PARTS[0]);
  const [marks, setMarks] = useState<Record<string, Mark>>({}), [said, setSaid] = useState(''), [last, setLast] = useState(D.try[0].code), [step, setStep] = useState(0), [q, setQ] = useState(''), today = useToday(), timer = useRef(0);
  useEffect(() => { setMarks(kept()); return () => clearTimeout(timer.current); }, []);
  const copy = (c: string) => copyText(c, () => { setSaid(c); setLast(c); setStep(0); clearTimeout(timer.current); timer.current = window.setTimeout(() => setSaid(''), 1800); });
  const mark = (c: string, m: Mark) => { const n = { ...marks }; if (n[c] === m) delete n[c]; else n[c] = m; setMarks(n); try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* private window: it lasts until the page closes */ } };
  const old = -daysTo(D.checked, today), free = D.free.filter(f => daysTo(f.to, today) >= 0).sort((a, b) => a.to.localeCompare(b.to)), answer = lookUp(q, D);
  const Row = (c: Code) => (
    <li key={c.code} className={'cd-code' + (marks[c.code] ? ' is-' + marks[c.code] : '')}>
      <div><code>{c.code}</code><small>{c.note ?? `On ${c.on.length} of ${LISTS} lists`}</small></div>
      <div className="cd-did" role="group" aria-label={`Did ${c.code} work for you?`}>{(['yes', 'no'] as Mark[]).map(m => <button key={m} type="button" aria-pressed={marks[c.code] === m} onClick={() => mark(c.code, m)}>{m === 'yes' ? 'Worked' : 'No luck'}</button>)}</div>
      <button type="button" className="mb-key cd-copy" onClick={() => copy(c.code)}><I d={said === c.code ? OK : COPY} /><span>{said === c.code ? 'Copied' : 'Copy'}</span></button>
    </li>
  );
  const at = (k: string) => (STEPS[step][2].includes(k) ? 'is-on' : undefined);
  return (
    <div {...root} data-part={part}>
      <Top title="Redeem codes" art="Harley" sub={`Codes worth a try, checked ${day(D.checked)}. And what is free without one.`} say={'I can\'t promise they work. But I made n-\u2060none of them up.'} />
      {look === 'b' && <PartKeys names={PARTS} at={part} on={setPart} />}
      <div className="cd">
        <section className="cd-list mb-box" aria-labelledby="cdT">
          <h2 className="cd-h" id="cdT">Worth a try</h2>
          <p className="cd-p">{old > 14 ? `We last checked ${plural(old, 'day')} ago, so more of them may be over.` : 'They have been around since September, so some of them may be over by now.'}</p>
          <ul>{D.try.map(Row)}</ul>
          <h2 className="cd-h">Long shots</h2>
          <ul>{D.long.map(Row)}</ul>
          <p className="cd-p cd-src">Many sites promise 1,000 diamonds for these. Don't count on it. Real codes mostly give small things. We read {Object.values(D.lists).map(([n, d, url], k, l) => <Fragment key={n}>{k === l.length - 1 && 'and '}<span><a href={url} target="_blank" rel="noopener">{n}</a> ({day(d)}){k < l.length - 2 ? ',' : k === l.length - 1 ? '.' : ''}</span>{' '}</Fragment>)}</p>
        </section>
        <section className="cd-how mb-box" aria-labelledby="cdH">
          <h2 className="cd-h" id="cdH">How to redeem</h2>
          <div className="cd-form" aria-hidden="true">
            <span className={at('code')}><u key={last}>{last}</u></span><span className={at('id')}>123456789</span><span className={at('zone')}>1234</span><span className={at('send')}>Verification code<b>Send</b></span><b className={at('go')}>Redeem</b>
          </div>
          <ol>{STEPS.map(([t, s], k) => <li key={t}><button type="button" aria-pressed={k === step} onClick={() => setStep(k)} onPointerEnter={e => { if (e.pointerType === 'mouse') setStep(k); }} onFocus={() => setStep(k)}><i className="mb-num">{k + 1}</i><span><b>{t}</b><small>{s}</small></span></button></li>)}</ol>
          <a className="mb-key mb-key--red" href={FORM} target="_blank" rel="noopener">Open Moonton's page<Arrow /></a>
          <p className="cd-p">On a phone, turn it sideways. The form is tiny when you hold it upright.</p>
        </section>
      </div>

      <section className="mb-sec cd-two" aria-label="Check a code">
        <div>
          <Head id="cdC" title="Found another code?" sub={`Check it here first. We know ${D.dead.length} codes that are over.`} />
          <label className="mb-field cd-check"><span className="sr">Code to check</span><input type="text" value={q} maxLength={40} placeholder="Type or paste a code" autoComplete="off" autoCapitalize="off" spellCheck={false} onChange={e => setQ(e.target.value)} />{q && <button type="button" aria-label="Clear" onClick={() => setQ('')}><I d="M7 7l10 10M17 7 7 17" /></button>}</label>
          <div className={'cd-said' + (answer ? ' is-' + answer.kind : '')} aria-live="polite"><p><b>{answer ? SAID[answer.kind][0] : 'Nothing typed yet.'}</b> {answer ? SAID[answer.kind][1] : 'I look through every list at once.'}{answer?.code && answer.code !== q.replace(/\s/g, '') && ` Write it as ${answer.code}.`}</p><Say>{answer ? SAY[answer.kind] : 'I am ready. My n-\u2060notebook is open.'}</Say></div>
        </div>
        <div className="cd-why mb-box"><h2 className="cd-h">Why a code fails</h2><dl>{WHY.map(([t, s]) => <div key={t}><dt>{t}</dt><dd>{s}</dd></div>)}</dl></div>
      </section>

      {free.length > 0 && <section className="mb-sec cd-gifts" aria-labelledby="cdF">
        <Head id="cdF" title="Free without a code" sub="These come from events in the game right now. They are worth more than any code." />
        <ul className="cd-free">{free.map(f => { const left = daysTo(f.to, today), wait = daysTo(f.from, today); return (
          <li key={f.name} className="mb-box">{f.hero ? <Face i={ix(f.hero)} s={56} /> : <img src={withBase(`/icons/ml/${f.icon}.svg`)} alt="" width="48" height="48" loading="lazy" />}<div><h3>{f.name}</h3><p>{f.how}</p><small className={left < 4 && wait <= 0 ? 'is-soon' : ''}>{wait > 0 ? `Starts ${day(f.from)}` : left ? `Until ${day(f.to)}, ${plural(left, 'day')} left` : 'Last day today'}</small></div></li>); })}</ul>
        <p className="tl-note">Dates from Moonton's December event notes, as <a href={D.lists.timesaver[2]} target="_blank" rel="noopener">Timesaver</a> and <a href={D.lists.mmr[2]} target="_blank" rel="noopener">MMR Boost</a> list them.</p>
      </section>}
    </div>
  );
}
