// What is on right now: the world championship and the patch. Dates from Moonton.
import { withBase } from '~/shell/paths';
import { finalIn, ix, PATCH, plural } from './data';
import { Arrow, Face, Head, Say, toolLink, useToday } from './parts';
import './events.css';

const D0 = Date.UTC(2026, 11, 17), D1 = Date.UTC(2027, 0, 23);
const STOPS: [string, string, number][] = [['Bangkok', 'Wild Card', D0], ['Istanbul', 'Knockouts', Date.UTC(2027, 0, 14)], ['Ora Arena', 'Grand final', D1]];
const day = (t: number) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
/** How far along the three stops today is; each leg is half the line. */
const along = (t: number) => { const [a, b, c] = STOPS.map(s => s[2]); return t <= a ? 0 : t >= c ? 100 : t < b ? ((t - a) / (b - a)) * 50 : 50 + ((t - b) / (c - b)) * 50; };
const MAJOR: [string, string][] = [['Ruby', 'Buffed'], ['Lancelot', 'Buffed'], ['Masha', 'Nerfed']];

export function Events() {
  const now = useToday(), left = finalIn(now);
  return (
    <section className="mb-sec" id="events" aria-labelledby="evT">
      <Head id="evT" title="On right now." say={<Say>There is a real stage in Istanbul this time. A big one.</Say>} />
      <div className="ev">
        <article className="ev-c ev-m8 mb-box">
          <img className="ev-cup" src={withBase('/icons/ml/m8.svg')} alt="" width="120" height="120" loading="lazy" />
          <small className="mb-lab">Dec 17 to Jan 23</small>
          <h3>M8 World Championship</h3>
          <p>23 teams, one million dollars, and the first M Series held in Europe.</p>
          <div className="ev-line" aria-hidden="true"><i style={{ width: along(now) + '%' }} />{STOPS.map(([, , t], k) => <u key={t} className={now >= t ? 'is-past' : ''} style={{ left: k * 50 + '%' }} />)}</div>
          <ol>{STOPS.map(([where, what, t]) => <li key={what}><b>{what}</b><span>{where}, {day(t)}</span></li>)}</ol>
          <span className="ev-go">{left >= 0 ? `The final is ${left ? `in ${plural(left, 'day')}` : 'today'}` : 'The final has been played'}<a className="mb-key" href={toolLink('m8')}>Matches and teams<Arrow /></a></span>
        </article>
        <article className="ev-c ev-patch mb-box">
          <small className="mb-lab">Since Dec 16</small>
          <h3>Patch {PATCH}</h3>
          <p>The EXP Lane gives more EXP and junglers earn less. Three heroes changed the most.</p>
          <ul>{MAJOR.map(([n, w]) => <li key={n}><Face i={ix(n)} s={38} /><b>{n}</b><span className={w === 'Nerfed' ? 'is-down' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={w === 'Nerfed' ? 'M12 5v14M6 13l6 6 6-6' : 'M12 19V5M6 11l6-6 6 6'} /></svg>{w}</span></li>)}</ul>
        </article>
      </div>
    </section>
  );
}
