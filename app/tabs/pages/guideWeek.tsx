// The week in the resin guide: which days share the same talent books and weapon materials, with today's marked. Today is
// the game's day on the server picked on the Genshin pages (it flips at 04:00). Each day opens the Daily domains page on it.
import { gameDay, useNow, useServer } from '~/sections/gi/core';
import { u } from '~/sections/valorant/format';
import { useEffect, useState } from 'react';

const DAYS: Array<[id: string, name: string, days: number[]]> = [
  ['monday', 'Mon · Thu', [1, 4]], ['tuesday', 'Tue · Fri', [2, 5]], ['wednesday', 'Wed · Sat', [3, 6]], ['sunday', 'Sunday', [0]],
];
const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SERVER = { asia: 'Asia', america: 'America', europe: 'Europe' };

export function GuideWeek() {
  const server = useServer(), [shown, setShown] = useState(false);
  useNow(60_000);
  useEffect(() => setShown(true), []); // the day is the visitor's, so it isn't in the built page
  const today = shown ? gameDay().getUTCDay() : -1;
  const when = (days: number[]) => {
    if (today < 0) return '\u00a0';
    if (!today || days.includes(today)) return 'Open today';
    const n = Math.min(...days.concat(0).map(d => (d - today + 7) % 7)); // Sunday opens them all
    return n === 1 ? 'Open tomorrow' : `Open in ${n} days`;
  };
  return (
    <figure className="ap-week">
      <div>{DAYS.map(([id, name, days]) => <a key={id} href={u('/genshin-impact/farm?day=' + id)} className={when(days) === 'Open today' ? 'is-open' : undefined}><b>{name}</b><span>{when(days)}</span></a>)}</div>
      <figcaption>{today < 0 ? '\u00a0' : `It is ${WD[today]} on the ${SERVER[server]} server.`}</figcaption>
    </figure>
  );
}
