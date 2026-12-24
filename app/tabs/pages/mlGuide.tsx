// The frame and the small parts the Mobile Legends lane articles share (articles__mobile-legends__*.tsx beside it).
// The advice is Adrian's own (Dec 23 2026): short, plain, one map, nothing said twice. Timers and the 5:00 rules are from
// patch 2.2.38. Read them again when a patch moves the Turtle. Pictures still to be taken are marked SHOT.
import type { ReactNode } from 'react';
import { ix } from '~/sections/ml/data';
import { splash } from '~/sections/ml/parts';
import { u } from '~/sections/valorant/format';
import { Guide, type GuideProps } from './valorantGuide';

export const LaneArticle = ({ id, ...p }: Omit<GuideProps, 'pic' | 'game' | 'icons'> & { id: string }) =>
  <Guide {...p} pic={`/images/mobile-legends/articles/${id}/banner.webp`} game="Mobile Legends" icons="/icons/ml/" />;

export const Heroes = ({ names }: { names: string[] }) => (
  <div className="ap-chips lm-heroes">{names.map(n => <span key={n} className="ap-chip"><img src={splash(ix(n))} alt="" width="36" height="36" loading="lazy" decoding="async" />{n}</span>)}</div>
);
export const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="ap-table"><table>
    <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{j ? c : <strong>{c}</strong>}</td>)}</tr>)}</tbody>
  </table></div>
);
export const Start = ({ steps }: { steps: string[] }) => <div className="ap-note"><b>Quick Start</b>{' '}<ol>{steps.map(s => <li key={s}>{s}</li>)}</ol></div>;
/** A link in the text to one of our pages: plain words, no icon or box (Adrian, Dec 23 2026). */
export const To = ({ href, children }: { href: string; children: ReactNode }) => <a href={u(href)}>{children}</a>;

export const MORE = {
  builds: { href: '/mobile-legends/heroes', icon: 'heroes', name: 'Heroes', text: 'Builds, skills and a video for every hero.' },
  tier: { href: '/mobile-legends/tier-list', icon: 'tier', name: 'Tier list', text: 'Who is strong right now, by rank.' },
  counter: { href: '/mobile-legends/counter-picks', icon: 'counter', name: 'Counter picks', text: 'Who beats the hero in front of you.' },
  draft: { href: '/mobile-legends/draft-helper', icon: 'draft', name: 'Draft helper', text: 'The best next pick for your lane.' },
};

// ---- The map: 100 by 100, your base bottom left. The river runs corner to corner, the Turtle pit is on the EXP side.
export const JUNGLE = { left: '15,35 24,35 41,52 15,78', bottom: '22,85 65,85 65,76 48,59', enemyRight: '85,22 85,65 76,65 59,48' };
const TURRETS = [[9, 32], [9, 52], [9, 72], [68, 91], [48, 91], [28, 91], [42, 58], [33, 67], [24, 76]];
const SIDE = ['#6aaef7', '#e0605f']; // yours, theirs
/** spots: where each pin points, its name and one line about it. zones: areas to light up, red unless they are safe. heroes: a dot each, 1 = enemy. */
export const LaneMap = ({ label, spots, zones = [], safe, heroes = [], route }: { label: string; spots: [x: number, y: number, name: string, text: ReactNode][]; zones?: string[]; safe?: boolean; heroes?: [x: number, y: number, enemy: 0 | 1][]; route?: string }) => (
  <figure className="ap-viz lm">
    <svg viewBox="0 0 100 100" role="img" aria-label={label}>
      <path fill="#161d25" d="M0 0h100v100H0z" /><path fill="#221a1e" d="M0 0h100v100z" />
      <path d="M14 14l72 72" stroke="#1f4058" strokeWidth="10" /><path d="M14 14l72 72" stroke="#2b5674" strokeWidth="5" />
      {zones.map(z => <polygon key={z} points={z} fill={SIDE[safe ? 0 : 1]} fillOpacity=".26" stroke={SIDE[safe ? 0 : 1]} strokeWidth=".8" strokeLinejoin="round" />)}
      {['#0d0f12', '#555b66'].map((c, i) => <path key={c} d="M9 91V9h82M9 91h82V9M9 91L91 9" fill="none" stroke={c} strokeWidth={i ? 3.4 : 5.4} strokeLinejoin="round" />)}
      {SIDE.map((c, foe) => <g key={c} transform={foe ? 'rotate(180 50 50)' : undefined}>
        {TURRETS.map(([x, y]) => <rect key={x + '-' + y} x={x - 2} y={y - 2} width="4" height="4" rx=".6" transform={`rotate(45 ${x} ${y})`} fill={c} stroke="#0d0f12" strokeWidth=".9" />)}
        <circle cx="9" cy="91" r="5" fill={c} stroke="#0d0f12" strokeWidth="1.4" />
      </g>)}
      {[[18, 29], [82, 80]].map(([x, y]) => <path key={x} transform={`translate(${x} ${y})`} d="M-4.6 2.6L-3.8-1.6-1.9.4 0-3.4 1.9.4 3.8-1.6 4.6 2.6z" fill="#5aa662" stroke="#0d0f12" strokeWidth=".9" strokeLinejoin="round" />)}
      <g transform="translate(33 33)"><circle r="5.6" fill="#12283a" stroke="#6fa9cf" strokeWidth=".9" /><path d="M0-2.9l2.6 1.5v2.800L0 2.9l-2.6-1.5v-2.800z" fill="#8fd0c0" /></g>
      <text x="50" y="3.4">EXP LANE</text><text x="50" y="97">GOLD LANE</text><text x="59" y="30">MID</text>
      {route && <path className="lm-route" d={route} fill="none" stroke="#fff" strokeWidth="1.3" strokeDasharray="2.6 2.2" strokeLinecap="round" />}
      {heroes.map(([x, y, foe]) => <circle key={x + '-' + y} cx={x} cy={y} r="2.3" fill={SIDE[foe]} stroke="#0d0f12" strokeWidth=".9" />)}
      {/* the pin stands over its spot; near the top edge it hangs under it */}
      {spots.map(([x, y, name], i) => { const d = y < 14 ? 1 : -1; return (
        <g key={name} transform={`translate(${x} ${y + d * 9.5})`}>
          <path d={`M-2.8 ${-d * 3.5}L0 ${-d * 7.5}L2.8 ${-d * 3.5}z`} fill="#e8dcd6" stroke="#0d0f12" strokeWidth="1.3" strokeLinejoin="round" />
          <rect x="-4.4" y="-4.4" width="8.8" height="8.8" rx="2" fill="#e8dcd6" stroke="#0d0f12" strokeWidth="1.3" /><text className="lm-pin" y=".3">{i + 1}</text>
        </g>
      ); })}
    </svg>
    <ol>{spots.map(([, , name, text]) => <li key={name}><b>{name}</b>{text}</li>)}</ol>
    <figcaption>Blue is your team, red is the enemy. The gold and EXP lanes swap when you start on the other side.</figcaption>
  </figure>
);
