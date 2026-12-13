// The line (Nov 1 2026, Adrian): when Henrik's 30-calls-a-minute key is full, the
// player page and the leaderboard wait in a real line instead of showing an
// error. The Worker's Gate (cloudflare/valorant-api/worker.js, THE LINE) counts
// every call for every visitor; this takes a ticket, polls it while it waits and
// hands back a pass. Ported from valorant-line.js.
//   const pass = await ticket(calls, onWait, live)  onWait({ place, line, wait }) while waiting, onWait(null) on go
//   get(url, getJSON, pass, onWait, live)           one Worker call with the pass; Henrik's 429 = back in line, again
//   done(pass)                                      hands unused calls back (cached answers cost nothing)
// No time limit (Adrian): it waits as long as the page is open. Leaving the page
// (live() turns false) stops the polls, and the Gate drops the spot.

const W = 'https://parchrome-valorant.adriantulabut5747.workers.dev/api/valorant?type=ticket';
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
const ask = (q: string) => fetch(W + q, { cache: 'no-store' }).then(r => (r.ok ? r.json() : Promise.reject(new Error('ticket ' + r.status))));

export interface Wait { id: string; state: string; place: number; line: number; wait: number }
export type OnWait = (t: Wait | null) => void;
export type Live = () => boolean;
const stopped = () => Object.assign(new Error('Left the page'), { status: 0 });

export async function ticket(calls: number, onWait: OnWait, live: Live): Promise<string> {
  let t: Wait;
  try {
    t = await ask('&cost=' + calls);
  } catch {
    return ''; // the Gate can't be reached: go without a pass (the Worker lets calls through when there's room)
  }
  while (t.state === 'wait') {
    if (!live()) throw stopped();
    onWait(t);
    await sleep(t.place === 1 ? 2000 : 4000);
    if (!live()) throw stopped();
    t = await ask('&id=' + t.id).catch(() => t); // a failed poll keeps the spot: ask again
  }
  if (t.state === 'gone') return ticket(calls, onWait, live); // dropped (the tab slept past 20 s): back in line
  onWait(null);
  return t.id;
}

export const done = (pass: string) => {
  if (pass) fetch(W + '&done=1&id=' + pass, { cache: 'no-store', keepalive: true }).catch(() => {});
};

export async function get<T>(url: string, getJSON: (u: string) => Promise<T>, pass: string, onWait: OnWait, live: Live): Promise<T> {
  for (;;) {
    try {
      return await getJSON(pass ? url + '&pass=' + pass : url);
    } catch (e) {
      if ((e as { status?: number }).status !== 429) throw e;
      pass = await ticket(1, onWait, live);
    }
  }
}

/** "about 40 s" / "about 3 min", for the line's message. */
export const eta = (s: number) => (s < 60 ? 'about ' + Math.max(5, Math.ceil(s / 5) * 5) + ' s' : 'about ' + Math.ceil(s / 60) + ' min');
