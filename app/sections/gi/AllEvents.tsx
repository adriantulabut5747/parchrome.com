// /genshin-impact/all-events (ported from genshin-events.js + genshin-endgame.js). Top: everything running this
// version on one chart: wishes (this version's phases from /genshin-history.json + the live weapon wish), events
// and endgame (the feed), in three lanes on a shared date axis with a red "today" line. Hover / tap a bar for its
// details. Phones get a list, ending soonest first. Under it: this period's Spiral Abyss floors 9 to 12, the
// Imaginarium Theater season and Stygian Onslaught. #abyss or ?go=abyss in the address jumps there once filled.
import { Fragment, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { MONTHS, SERVERS, elIcon, feed as getFeed, fresh, now, pad, srvEnd, charHref, useServer, getServer, type Feed } from './core';
import { AbyssFloor, Cd, More, Primo, Tile, useSrv, type Floor } from './parts';
import { GiMain } from './skeleton';

/* eslint-disable @typescript-eslint/no-explicit-any */
const DAY = 86400;
const ROW = 48; // px per bar row, matches .ev-bar's height + gap in genshin-events.css
// seelie.me's traces of the in-game menu icons: planner = Events, tracker = Wishes, weapons = Endgame.
const ICON: Record<string, string> = {
  planner:
    '<path opacity=".5" d="M4 22.5C3.5 22.4 3.5 23.2 3.5 13.7C3.5 5.3 3.5 5.3 3.4 5.1C3.2 4.9 3.2 4.9 2.6 4.7C2.2 4.5 2.1 4.3 2.1 3.7C2 2.7 2.2 2.3 2.9 2.2C3.2 2.1 3.5 2 3.7 1.9C3.8 1.8 4 1.7 4.1 1.6C4.4 1.5 19.6 1.5 19.9 1.6C20 1.7 20.2 1.8 20.4 1.9C20.6 2 20.9 2.1 21.1 2.2C21.9 2.3 22 2.7 22 3.7C21.9 4.3 21.8 4.5 21.4 4.7C20.9 4.9 20.8 4.9 20.7 5.1C20.6 5.3 20.6 5.3 20.6 13.7C20.5 23.3 20.6 22.4 20.1 22.5C19.7 22.6 19.9 22.7 14.7 20.1C11.9 18.7 12.2 18.7 9.3 20.1C4.2 22.7 4.3 22.6 4 22.5Z"/><path d="M4.2 22.2C3.9 22.1 3.9 22.4 3.9 13.3C3.8 4.8 3.8 4.8 3.7 4.6C3.6 4.5 3.3 4.4 3 4.3C2.4 4.2 2.1 3.6 2.3 3.1C2.5 2.8 2.6 2.7 3.1 2.6C3.4 2.5 3.5 2.4 3.9 2C4.3 1.7 4.4 1.6 4.7 1.6C5.4 1.5 19.5 1.6 19.6 1.7C19.7 1.7 20 1.9 20.2 2.1C20.5 2.4 20.6 2.5 21 2.6C22 2.9 22 4.1 21 4.2C20.6 4.3 20.4 4.4 20.3 4.7C20.2 4.9 20.2 5.6 20.1 13.4C20.1 21.5 20.1 21.9 20 22C19.8 22.3 19.4 22.2 18.6 21.6C18.5 21.5 18.2 21.4 17.9 21.3C16.9 20.9 16.3 20.6 16 20.4C15.7 20.2 14.8 19.7 13.8 19.3C12.5 18.7 11.5 18.6 10.5 19.2C10.2 19.3 9.8 19.5 9.6 19.6C9.3 19.7 8.6 20.1 8.1 20.4C7.9 20.5 7.6 20.7 7.5 20.7C7.4 20.7 7.1 20.9 6.8 21C6.6 21.1 6.2 21.2 6 21.3C5.8 21.4 5.4 21.6 5.2 21.8C4.6 22.2 4.4 22.3 4.2 22.2ZM12.4 15.7C13 15.5 13.4 14.6 13.1 14.1C12.7 13.1 11.4 13 10.9 14C10.4 14.9 11.4 16.1 12.4 15.7ZM12.3 11.4C12.5 11.3 12.5 11.1 12.8 10.2C12.9 9.7 13.1 9.1 13.2 8.8C14.3 6.3 14.3 5.1 13.3 4.2C12.3 3.4 10.8 3.6 10.3 4.8C9.8 5.7 9.9 6.6 10.7 8.5C10.9 8.9 11.1 9.7 11.2 10.2C11.6 11.5 11.8 11.7 12.3 11.4Z"/>',
  tracker:
    '<path opacity=".5" d="M16.9 22.5C16.7 22.4 16.5 22.3 16.5 22.2C16.5 22.1 16.4 21.9 16.3 21.7C16.2 21.5 16.1 21.3 16.1 21.2C16.1 21 16 20.8 15.9 20.7C15.9 20.5 15.8 20.3 15.8 20.1C15.6 19.5 15.4 19.2 14.7 18.9C14.2 18.7 14.1 18.6 13.9 18.7C13.8 18.8 13.7 18.9 13.3 20C12.9 21.5 12.7 21.8 12.3 21.9C11.7 22.1 11.2 21.8 10.9 21.2C10.6 20.6 10.5 20.4 10.5 20.1C10.4 20 10.3 19.7 10.3 19.6C10.2 19.5 10.2 19.3 10.1 19.1C10.1 18.9 10 18.7 9.9 18.5C9.8 18.3 9.4 17 9.4 17C9.4 17 9.3 16.7 9.2 16.5C9.1 16.1 8.9 15.9 8.5 15.4C8.2 15 7.5 14.6 6.9 14.4C6.7 14.4 6.5 14.3 6.4 14.3C6.2 14.2 6 14.1 5.8 14.1C5.7 14 5.5 14 5.4 13.9C5.3 13.9 5 13.8 4.8 13.7C4.6 13.7 4.3 13.6 4.2 13.5C4.1 13.4 3.8 13.3 3 13.1C2.2 12.8 1.9 12.5 1.9 11.9C1.9 11.5 2.1 11.3 2.4 11C2.6 10.9 3.4 10.6 3.7 10.5C3.9 10.4 4.1 10.4 4.3 10.3C4.4 10.2 4.6 10.2 4.8 10.1C4.9 10.1 5.1 10 5.3 10C5.4 9.9 5.7 9.8 5.8 9.8C6 9.7 6.2 9.6 6.4 9.6C6.5 9.5 6.7 9.5 6.8 9.4C8.2 9.1 9 8.2 9.4 6.9C9.5 6.7 9.5 6.4 9.6 6.3C9.7 6.2 9.7 6 9.8 5.8C9.9 5.5 10.2 4.5 10.3 4.2C10.3 4.1 10.4 3.9 10.5 3.8C10.8 2.4 11.3 1.8 12 1.9C12.5 1.9 12.8 2.3 13 2.9C13.2 3.3 13.4 4 13.5 4.3C13.6 4.4 13.7 4.7 13.7 4.8C13.8 5 13.8 5.2 13.9 5.4C14 5.5 14 5.7 14.1 5.8C14.1 5.9 14.2 6.2 14.2 6.4C14.3 6.6 14.4 6.8 14.5 7C14.8 8.2 15.7 9.1 17 9.4C17.1 9.5 17.4 9.5 17.5 9.6C17.6 9.6 17.8 9.7 18 9.8C18.2 9.8 18.4 9.9 18.6 10C18.7 10 18.9 10.1 19 10.1C19.2 10.1 19.4 10.2 19.6 10.3C19.7 10.4 20 10.4 20.1 10.5C20.8 10.6 21.7 11.1 21.8 11.4C22.1 12 21.8 12.6 21.2 12.9C20.7 13.2 20.4 13.3 20.1 13.4C19.9 13.4 19.7 13.5 19.6 13.6C19.5 13.6 19.3 13.7 19.2 13.7C18.5 13.9 18.5 13.9 18.9 14.7C19.2 15.4 19.6 15.7 20.1 15.8C20.2 15.8 20.4 15.8 20.6 15.9C20.8 16 21 16.1 21.2 16.1C21.4 16.2 21.6 16.2 21.7 16.3C21.8 16.4 22 16.4 22.1 16.5C22.6 16.7 22.7 17.4 22.3 17.9C22 18.1 21.8 18.2 21.5 18.3C21.4 18.3 21.1 18.4 21 18.5C20.8 18.5 20.6 18.6 20.4 18.6C20 18.7 19.3 19.1 19 19.4C18.8 19.6 18.7 19.7 18.7 20.1C18.6 20.2 18.5 20.5 18.5 20.6C18.4 20.7 18.3 21 18.3 21.2C18.2 21.4 18.2 21.6 18.1 21.7C18 21.8 18 22 17.9 22.1C17.8 22.5 17.4 22.6 16.9 22.5ZM4.7 8.5C4.3 8.3 4.2 8.2 4.1 7.7C3.9 6.6 3.8 6.5 2.6 6.1C1.8 5.8 1.8 5.8 1.6 5.4C1.3 4.9 1.7 4.3 2.3 4.2C3.5 3.8 3.7 3.6 3.8 3C3.9 2.7 4.3 1.9 4.4 1.8C4.7 1.5 5.1 1.4 5.4 1.6C5.8 1.7 5.9 1.9 6 2.4C6.2 3 6.4 3.4 6.5 3.6C6.7 3.7 7.3 4 7.8 4.1C8.1 4.2 8.2 4.3 8.4 4.4C8.9 5 8.6 5.8 7.8 6C7.4 6.1 6.7 6.4 6.6 6.6C6.4 6.8 6.1 7.4 6 8C5.9 8.2 5.7 8.4 5.5 8.5C5.2 8.7 5 8.7 4.7 8.5Z"/><path d="M11.8 21.1C11.5 21 11.1 19.8 10.6 18.4C10.6 18.2 10.5 18 10.5 17.9C10.4 17.8 10.3 17.6 10.3 17.4C10.2 17.2 10.2 17 10.1 16.8C10 16.7 9.9 16.4 9.9 16.3C9.6 15.2 8.6 14.2 7.3 13.8C7.1 13.8 6.9 13.7 6.8 13.6C6.7 13.6 6.5 13.5 6.3 13.5C5.9 13.3 4.9 13 4.5 12.8C4.2 12.7 3.9 12.6 3.8 12.6C3.5 12.5 2.9 12.2 2.8 12.1C2.5 11.8 2.9 11.5 3.9 11.2C4.1 11.1 4.5 11 4.7 10.9C4.8 10.9 5.2 10.7 5.4 10.7C5.6 10.6 6 10.5 6.4 10.3C6.8 10.2 7.2 10 7.5 10C8.7 9.5 9.5 8.7 9.9 7.6C10 7.3 10.2 6.9 10.3 6.6C10.4 6.3 10.5 5.8 10.6 5.6C10.6 5.4 10.7 5.2 10.8 5C10.8 4.9 10.9 4.7 10.9 4.6C11.2 3.5 11.7 2.7 11.9 2.7C12.1 2.7 12.4 3.1 12.6 3.7C12.6 3.9 12.7 4.1 12.8 4.3C12.9 4.6 13.2 5.4 13.7 7.1C14.2 8.3 14.2 8.4 14.8 9C15.4 9.6 15.7 9.8 16.6 10.1C18.6 10.7 20.6 11.4 20.8 11.5C21.5 12 21.2 12.3 19.7 12.7C19.4 12.8 18.1 13.3 17.9 13.4C17.8 13.4 17.7 13.5 17.6 13.7C17.2 14 17 14 16.5 14.1C15.9 14.1 15.7 14.2 15.1 14.7C14.8 14.9 14.6 15.1 14.3 15.5C14.1 15.9 14 16 14 16.4C14 17.1 13.9 17.3 13.6 17.5C13.4 17.7 13.4 17.8 13.3 18C13.2 18.1 13.2 18.3 13.1 18.4C13.1 18.6 13 18.8 12.9 19C12.9 19.1 12.8 19.4 12.8 19.5C12.7 19.7 12.6 19.9 12.6 20.1C12.5 20.6 12.1 21.2 11.9 21.2C11.9 21.2 11.8 21.1 11.8 21.1ZM5 7.4C5 7.4 4.9 7.1 4.8 6.8C4.5 6 4.2 5.7 3.4 5.5C2.4 5.2 2.4 5 3.4 4.6C4.1 4.4 4.5 4 4.7 3.3C4.9 2.3 5.1 2.3 5.4 3.3C5.7 4.1 6 4.5 6.7 4.7C7 4.8 7.5 4.9 7.5 5C7.6 5.1 7.4 5.2 6.6 5.5C6.1 5.7 5.8 6.1 5.6 6.5C5.4 7.1 5.2 7.5 5.1 7.5C5.1 7.5 5 7.5 5 7.4Z"/>',
  weapons:
    '<path opacity=".5" d="M10.4 22.1C8.7 21.2 8.2 20.5 8.6 19.8C8.9 19.4 15.3 13.1 15.5 12.9C15.9 12.7 16.2 12.8 16.9 13.4C17.6 14.2 18.1 14.3 18.7 13.8C19.1 13.6 19.3 13.6 19.5 13.8C19.7 14 19.7 14.6 19.5 15.1C19.4 15.2 19.3 15.6 19.3 15.8C19 16.9 18.7 17.3 17 19C15.7 20.3 15.5 20.5 15 20.8C14.7 20.9 14.3 21.2 14.1 21.4C13.9 21.5 13.6 21.8 13.4 21.8C12.8 22.1 12.5 22.2 12.2 22.4C11.7 22.7 11.5 22.6 10.4 22.1ZM1.8 22.2C1.3 21.8 1.7 20.6 3.2 17.9C3.4 17.5 3.6 17.2 4.1 16.7C4.5 16.3 4.9 15.9 5 15.7C5.3 15.4 11.2 9.4 11.8 9C12.7 8.2 12.7 8 11.6 6.9C10.9 6.1 10.8 6 10.9 5.6C11 5.3 11 5.3 10.8 5.3C10.5 5.4 10.4 6.8 10.7 7.2C11.2 7.9 11.3 8.4 11 9.1C10.8 9.5 5.1 15.2 4.8 15.3C4 15.5 3.7 15.1 3.7 14C3.6 13.4 3.6 13.2 3.4 12.8C3.1 12.1 3.1 11.5 3.4 10.9C3.6 10.5 3.6 10.5 3.6 7.4C3.7 3.6 3.6 3.9 5 3.8C5.6 3.8 5.7 3.7 6.1 3.5C6.4 3.3 6.4 3.3 8.2 3.3C9.9 3.3 9.9 3.3 10.3 3.1C10.7 2.9 10.8 2.9 11.5 2.8C12.4 2.8 12.4 2.8 13.3 3.2C13.5 3.3 13.8 3.3 15 3.3C16.6 3.3 16.7 3.4 17 3.8C17.2 4.2 17.1 4.5 16.6 5.1C15.8 5.9 16.1 6 16.9 5.2C17.1 5 17.3 4.9 17.6 4.8C18.3 4.5 19 3.8 19.1 3.1C19.5 1.5 21 1 22 2.1C22.9 3.1 22.4 4.5 20.9 4.8C20.2 5 19.5 5.6 19.1 6.3C19 6.6 18.7 7 18.3 7.4C17.5 8.3 17.3 8.5 17.3 9.1C17.3 9.9 17.5 10.2 17.8 10.2C18.1 10.1 18.1 9.9 18.2 9.4C18.3 8.2 19.3 7.5 19.6 8.4C19.8 8.7 19.7 10 19.5 10.4C19.4 10.6 19.3 10.9 19.3 11.1C19.2 11.5 18.7 12.6 18.5 12.8C18.1 13.2 17.8 13.1 17 12.3C16.6 11.9 16.2 11.6 16.1 11.6C15.7 11.4 15.8 11.3 11 16.1C6.8 20.3 6.6 20.5 6.1 20.8C4 21.9 3.1 22.3 2.3 22.4C2 22.4 1.9 22.4 1.8 22.2ZM13.7 5.1C13.6 5 13.4 4.8 13.3 4.8C13.3 4.8 13.3 5 13.5 5.2C13.6 5.5 13.8 5.4 13.7 5.1Z"/><path d="M11.4 22C11 21.9 10.8 21.9 10.4 21.6C10.2 21.5 9.9 21.3 9.7 21.2C8.8 20.7 8.7 20.3 9.3 19.6C9.5 19.4 9.7 19.1 9.8 18.9C10 18.7 10.3 18.5 10.5 18.3C10.6 18.2 11.2 17.7 11.6 17.2C12.1 16.7 12.6 16.1 12.9 15.9C13.2 15.7 13.6 15.3 13.7 15.1C14.2 14.5 14.4 14.3 14.9 13.9C15.8 13.2 16 13.2 16.7 13.8C17.2 14.3 17.4 14.4 18.1 14.3C19.2 14.2 19.4 14.3 19.1 15C19 15.2 18.9 15.5 18.8 15.8C18.8 16 18.6 16.4 18.5 16.5C18.5 16.7 18.3 17 18.2 17.2C18 17.7 16.2 19.5 15.5 20C14.7 20.6 13.8 21.1 13.4 21.3C13.2 21.4 12.8 21.7 12.6 21.8C12.4 22 12.2 22.1 12.1 22.1C12 22.1 11.9 22.1 11.9 22.1C11.9 22.1 11.6 22.1 11.4 22ZM2.4 21.8C2 21.6 2 21.2 2.6 20C2.8 19.5 3.1 19 3.2 18.9C3.3 18.6 3.5 18.2 3.9 17.6C4.1 17.3 10.8 10.5 12 9.4C13.1 8.3 13.1 8.2 12.1 7C11.3 6.2 11.3 6 11.8 5.6C12.5 5.1 12.9 5.2 13.2 6C13.5 6.9 13.7 7 14.6 7C15.3 7.1 15.5 7 16.2 6.3C16.5 6.1 17.1 5.6 17.5 5.4C18.6 4.7 19.3 3.9 19.4 3.5C19.6 2.8 19.7 2.6 20 2.3C20.5 1.7 20.9 1.6 21.6 2.2C22.4 2.9 22.3 3.5 21.4 4.1C21.2 4.3 20.9 4.4 20.6 4.5C20.2 4.6 20.2 4.6 19.6 5.2C19.3 5.6 18.8 6.1 18.6 6.5C18.3 6.9 17.9 7.4 17.6 7.7C16.9 8.4 16.8 8.8 16.9 9.6C17 10.3 17.3 10.5 17.9 10.7C18.9 10.8 19 11.6 18.3 12.3C17.9 12.7 17.8 12.7 16.8 11.8C15.8 10.9 15.5 10.9 14.6 11.9C14.4 12.2 12.5 14.1 10.4 16.2C6.4 20.2 6.2 20.4 5.2 20.8C5 20.8 4.5 21.1 4 21.4C2.9 21.9 2.7 21.9 2.4 21.8ZM4.2 14.6C3.8 14.4 3.8 14.2 3.8 11.9C3.8 6.2 3.8 4.7 3.9 4.5C4.1 4.1 4.2 4.1 6.2 3.9C8.2 3.8 9.2 3.7 10.1 3.5C11 3.4 11.8 3.3 12.2 3.5C12.6 3.6 12.6 3.7 12.1 3.9C10.4 4.7 9.9 5.2 9.8 6.1C9.8 6.7 9.9 7 10.3 7.4C10.9 8.1 11 8.3 10.6 8.8C10.4 9.1 7.2 12.4 6.4 13.1C6.1 13.4 5.7 13.7 5.5 14C4.9 14.7 4.6 14.9 4.2 14.6ZM18.7 9.7C18.2 9.5 18.4 8.8 19 8.6C19.3 8.6 19.5 9 19.3 9.4C19.2 9.7 18.9 9.9 18.7 9.7ZM14.5 5.1C13.5 4 13.6 3.7 14.8 3.8C16.7 3.8 17 4.4 15.7 5.2C15.1 5.5 14.8 5.5 14.5 5.1Z"/>'
};
const Ico = ({ k }: { k: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor" stroke="none" dangerouslySetInnerHTML={{ __html: ICON[k] }} /></svg>;
const LANES = [
  { id: 'wish', name: 'Wishes', icon: 'tracker' },
  { id: 'event', name: 'Events', icon: 'planner' },
  { id: 'end', name: 'Endgame', icon: 'weapons' },
];
const LANE_NAME: Record<string, string> = Object.fromEntries(LANES.map(l => [l.id, l.name]));
const LANE_ICON: Record<string, string> = Object.fromEntries(LANES.map(l => [l.id, l.icon]));
const ENDGAME_ART: Record<string, string> = { ActTypeTower: '/images/genshin/endgame/abyss.webp', ActTypeRoleCombat: '/images/genshin/endgame/theater.webp' };

interface Face { icon: string; rarity: number; name: string }
interface Item { lane: string; name: string; s: number; e: number; art?: string; faces?: Face[]; desc?: string; primos?: number; weapon?: boolean }
interface Phase { start: number; end: number; kind: string; version: string; five: string[]; four: string[] }

// Feed and history times are the Asia server's clock (UTC+8). Most things start and end at the same *server*
// time everywhere (srvEnd moves them to the picked server); a version update starts at the same moment
// worldwide, and those are the only ones at 06:00 / 07:00 Asia time.
const isUpdate = (t: number) => [6, 7].includes(new Date((t + 8 * 3600) * 1000).getUTCHours());
const local = (t: number) => (isUpdate(t) ? +t : srvEnd(t));
const clock = (t: number) => new Date((t + SERVERS[getServer()] * 3600) * 1000);
const when = (t: number) => {
  const d = clock(t);
  return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes());
};
const dayOf = (t: number) => {
  const d = clock(t);
  return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate();
};
// Endgame dates: a reset is 04:00 server time everywhere, so they read the same on every server.
const asiaDay = (t: number) => {
  const d = new Date((t + 8 * 3600) * 1000);
  return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate();
};
const lastDay = (t: number) => asiaDay(t - 4 * 3600); // modes end at 03:59, which still belongs to the day before

/** Everything dated, as one list (Asia times). */
function collect(feed: Feed, hist: { banners?: Phase[] }) {
  const roster = Object.fromEntries((feed.characters || []).map(c => [c.name, c]));
  const live = feed.banners || [];
  const splash: Record<string, string> = {};
  live.forEach((b: any) => (b.characters || []).forEach((c: any) => c.splash && (splash[c.name] = c.splash)));
  const out: Item[] = [];
  (feed.events || []).filter((e: any) => e.start && e.end).forEach((e: any) =>
    out.push({ lane: e.type === 'ActTypeHardChallenge' ? 'end' : 'event', name: e.name, s: e.start, e: e.end, art: e.image, desc: e.description }));
  (feed.challenges || []).forEach(c => out.push({ lane: 'end', name: c.name, s: c.start, e: c.end, art: ENDGAME_ART[c.type] || '', primos: c.primos }));
  // The version's window = what the feed knows about; wish phases from the history that overlap it.
  const start = Math.min(...out.map(x => x.s), ...live.map((b: any) => b.start));
  const phases = (hist.banners || []).filter(b => b.end > start);
  phases.forEach(b => {
    const five = b.five.map(n => roster[n]).filter(Boolean);
    out.push({
      lane: 'wish', name: (b.kind === 'chronicled' ? 'Chronicled Wish: ' : '') + b.five.join(' & '), s: b.start, e: b.end,
      art: b.five.map(n => splash[n]).find(Boolean) || '', faces: five.map(c => ({ icon: c.icon, rarity: 5, name: c.name })),
      desc: `5★ ${b.five.join(', ')}${b.four.length ? ' · 4★ ' + b.four.join(', ') : ''}`,
    });
  });
  // History has no weapon wishes: the live one only.
  live.filter((b: any) => (b.weapons || []).length && !(b.characters || []).length).forEach((b: any) => {
    const five = b.weapons.filter((w: any) => w.rarity === 5);
    out.push({
      lane: 'wish', name: 'Weapon Wish: ' + five.map((w: any) => w.name).join(' & '), s: b.start, e: b.end,
      art: (five.find((w: any) => w.splash) || {}).splash || '', weapon: true, faces: five.map((w: any) => ({ icon: w.icon, rarity: 5, name: w.name })),
      desc: `5★ ${five.map((w: any) => w.name).join(', ')} · 4★ ${b.weapons.filter((w: any) => w.rarity === 4).map((w: any) => w.name).join(', ')}`,
    });
  });
  return { raw: out, phases };
}

const Faces = ({ list }: { list: Face[] }) => <span className="ev-faces">{list.map((f, i) => <img key={i} src={f.icon} alt="" title={f.name} loading="lazy" />)}</span>;
/** The item's picture; it goes away if it fails to load. */
function Art({ x, cls, eager }: { x: Item; cls: string; eager?: boolean }) {
  const [bad, setBad] = useState('');
  if (!x.art || bad === x.art) return null;
  return <img className={cls || undefined} src={x.art} alt="" loading={eager ? undefined : 'lazy'} decoding="async" onError={() => setBad(x.art!)} />;
}
const state = (x: Item, t: number) => (t < x.s ? 'next' : t >= x.e ? 'ended' : 'live');
// "Ends in 3d 4h" / "Starts in ..." / "Ended".
const Left = ({ x, t }: { x: Item; t: number }) => (state(x, t) === 'next'
  ? <><span className="ev-in">Starts in</span><Cd className="gi-ends" end={x.s} /></>
  : <Cd className="gi-ends" end={x.e} />);

function useTimeline(raw: Item[], phases: Phase[]) {
  const server = useServer();
  const v = useMemo(() => {
    if (!raw.length) return null;
    const t = now();
    const items = raw.map(x => ({ ...x, s: local(x.s), e: local(x.e) }));
    const T0 = Math.min(...items.map(x => x.s)) - DAY / 2;
    const T1 = Math.max(...items.map(x => x.e)) + DAY / 2;
    const pct = (tt: number) => (((tt - T0) / (T1 - T0)) * 100).toFixed(3) + '%';
    const order = items.map((_, i) => i).sort((a, b) => items[a].s - items[b].s || items[a].e - items[b].e);
    const running = items.filter(x => state(x, t) === 'live');
    const first = [...running].sort((a, b) => a.e - b.e)[0];
    return { t, items, T0, T1, pct, order, running, week: running.filter(x => x.e - t < 7 * DAY), first: first ? items.indexOf(first) : order[0] };
  }, [raw, server]); // eslint-disable-line react-hooks/exhaustive-deps
  const [pick, setPick] = useState<{ i: number; v: unknown } | null>(null);
  if (!v) return null;
  const shown = pick && pick.v === v ? pick.i : v.first; // a server change starts over on what ends soonest
  return { ...v, phases, shown, show: (i: number) => { if (i !== shown) setPick({ i, v }); } };
}

type TL = NonNullable<ReturnType<typeof useTimeline>>;
/** The chart: the axis (a tick per server day, a date every Monday, the version / phase starts) and three lanes. */
function TimelineChart({ tl }: { tl: TL }) {
  const { t, items, T0, T1, pct, order, phases } = tl;
  const off = SERVERS[getServer()] * 3600;
  const scale: ReactNode[] = [];
  for (let d = Math.ceil((T0 + off) / DAY) * DAY - off; d < T1; d += DAY) {
    const mon = clock(d).getUTCDay() === 1 && d < T1 - 3 * DAY; // no date squeezed against the right edge
    scale.push(<i key={'d' + d} className={'ev-day' + (mon ? ' is-mon' : '')} style={{ left: pct(d) }} />);
    if (mon) scale.push(<span key={'n' + d} className="ev-date" style={{ left: pct(d) }}>{dayOf(d)}</span>);
  }
  const marks = phases.filter(b => local(b.start) > T0).map(b => {
    const first = !phases.some(p => p.version === b.version && p.start < b.start);
    return { t: local(b.start), label: first ? 'v' + b.version : 'Phase 2' };
  });
  marks.forEach((m, i) => scale.push(<span key={'v' + i} className="ev-ver" style={{ left: pct(m.t) }}>{m.label}</span>));
  if (t > T0 && t < T1) scale.push(<span key="today" className="ev-today" style={{ left: pct(t) }}>Today</span>);
  const lines = marks.map((m, i) => <i key={'m' + i} className="ev-mark" style={{ left: pct(m.t) }} />);
  return (
    <>
      <div className="ev-row ev-axis"><span className="ev-lane-h" /><div className="ev-track">{scale}</div></div>
      {LANES.map(lane => {
        // Pack bars into rows: each goes in the first row it doesn't overlap.
        const ends: number[] = [];
        const bars = order.filter(i => items[i].lane === lane.id).map(i => {
          const x = items[i];
          let r = ends.findIndex(end => end <= x.s);
          if (r < 0) r = ends.push(0) - 1;
          ends[r] = x.e;
          const st = state(x, t);
          const done = st === 'live' ? ((t - x.s) / (x.e - x.s)) * 100 : st === 'ended' ? 100 : 0;
          return (
            <button key={i} type="button" className={`ev-bar is-${st}${x.art ? ' has-art' : ''}${i === tl.shown ? ' is-picked' : ''}`} data-i={i} style={{ left: pct(x.s), width: `calc(${pct(x.e)} - ${pct(x.s)})`, top: r * ROW + 'px' }}>
              <Art x={x} cls="ev-bar-art" /><i className="ev-bar-done" style={{ width: done.toFixed(1) + '%' }} />
              {x.faces ? <Faces list={x.faces} /> : null}<span className="ev-bar-name">{x.name}</span><span className="ev-bar-left"><Left x={x} t={t} /></span>
            </button>
          );
        });
        return (
          <div key={lane.id} className="ev-row ev-lane"><div className="ev-lane-h"><Ico k={lane.icon} /><span>{lane.name}</span></div>
            <div className="ev-track" style={{ height: Math.max(1, ends.length) * ROW + 8 + 'px' }}>{lines}{bars}</div></div>
        );
      })}
    </>
  );
}

export function AllEvents() {
  const [data, setData] = useState<{ feed: Feed; raw: Item[]; phases: Phase[] } | null | false>(null);
  const [egFloor, setEgFloor] = useState(0);
  const srv = useSrv();
  useEffect(() => {
    Promise.all([getFeed(), fresh<{ banners?: Phase[] }>('/genshin-history.json')]).then(([feed, hist]) => {
      const { raw, phases } = collect(feed, hist);
      setData({ feed, raw, phases });
    }, err => { console.error('Events timeline failed to load:', err); setData(false); });
  }, []);
  const wait = data === null;
  const feed = data ? data.feed : null;
  const tl = useTimeline(data ? data.raw : [], data ? data.phases : []);
  const t0 = now();
  const eg = (feed && feed.endgame) || {};
  const icons: Record<string, string> = eg.icons || {};
  const roster = Object.fromEntries(((feed && feed.characters) || []).map(c => [c.name, c]));
  const ch = (type: string) => feed ? (feed.challenges || []).find(c => c.type === type && c.end > t0) : undefined;
  const tower = ch('ActTypeTower');
  const role = ch('ActTypeRoleCombat');
  const sty = feed ? (feed.events || []).find((e: any) => e.type === 'ActTypeHardChallenge' && (!e.end || e.end > t0)) : undefined;
  const abyss = eg.abyss as { floors?: Floor[]; version?: string } | undefined;
  const floors = (abyss && abyss.floors) || [];
  const th = eg.theater;
  const extra = feed ? (feed.events || []).filter((e: any) => !e.start || !e.end) : [];
  const failed = data === false || (!!data && !data.raw.length);
  useEffect(() => {
    if (!floors.length) return;
    setEgFloor((floors.find(f => f.floor === 9) || floors[0]).floor); // Floor 9 first (Adrian's call)
    // A #section or ?go=section in the address (old /endgame links arrive as ?go=abyss): jump now that it's filled.
    const go = new URLSearchParams(location.search).get('go') || location.hash.slice(1);
    const el = go ? document.getElementById(go) : null;
    if (el) el.scrollIntoView();
    if (location.search) history.replaceState(history.state, '', location.pathname + (go ? '#' + go : ''));
  }, [data]); // eslint-disable-line react-hooks/exhaustive-deps
  const reset = (c: { end: number; primos?: number }) => <>
    <div><span className="gi-label">Resets in</span><Cd className="gi-ends" srv end={+c.end} /></div>
    {c.primos ? <div><span className="gi-label">Reward</span><span className="gi-primo"><Primo />{c.primos.toLocaleString()}</span></div> : null}
  </>;
  const who = (n: string, i: number) => {
    const c = roster[n];
    const fig = <figure className="eg-who">{c ? <Tile icon={c.icon} rarity={c.rarity} name={n} /> : <span className="gi-tile" />}<figcaption>{n}</figcaption></figure>;
    return c ? <a key={i} className="eg-who-a" href={charHref(n)}>{fig}</a> : <Fragment key={i}>{fig}</Fragment>;
  };
  const x = tl && tl.items[tl.shown];
  const pickBar = (e: React.SyntheticEvent) => {
    const b = (e.target as Element).closest<HTMLElement>('.ev-bar');
    if (b && tl) tl.show(+b.dataset.i!);
  };
  const label = x && state(x, now()) === 'next' ? 'Starts in' : 'Ends in';
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee">
        <div className="gi-frame">
          {/* ALL EVENTS (Oct 27 2026, Adrian: the Events timeline renamed + the Endgame page put inside it;
               was /genshin-impact/timeline and /genshin-impact/endgame, both 301 here). The timeline =
               genshin-events.js/.css, the three mode sections = genshin-endgame.js/.css (unchanged layouts).
               HEADER: the shared .gi-tb (genshin.css). Facts filled by genshin-events.js. */}
          <header className="gi-tb">
            <img className="gi-tb-art" src="/images/genshin/namecard/live.webp" alt="" fetchPriority="high" />
            {' '}
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/timeline.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  All{' '}
                  <em>events</em>
                </h1>
                <p className="gi-tb-desc">Every wish, event and endgame mode this version, the Abyss floors and the Theater season, and when each ends on your server.</p>
                <ul className="gi-tb-facts" id="evFacts">
                  {wait ? GK1 : tl ? <>
                    <li><b>{tl.running.length}</b>running now</li><li><b>{tl.week.length}</b>end this week</li>
                    {tl.phases.length ? <li>version <b>{tl.phases[tl.phases.length - 1].version}</b></li> : null}
                  </> : null}
                </ul>
              </div>
            </div>
          </header>
          {/* The one server switch: every countdown on the page follows it. (The jump keys went Oct 29 2026, Adrian.) */}
          <div className="gi-bar">
            <div className="gi-tray gi-tray--sm" id="evServer" role="tablist" aria-label="Server">
              <button {...srv('asia')} role="tab">Asia</button>
              {' '}
              <button {...srv('america')} role="tab">NA</button>
              {' '}
              <button {...srv('europe')} role="tab">EU</button>
            </div>
          </div>
          {/* THIS VERSION: the timeline. Desktop: the chart (lanes, date axis, today line) + the picked bar's
               details. Phones: the list, ending soonest first. Undated extras (double rewards) above it. */}
          <section className="gi-sec ev-first" id="timeline" aria-labelledby="evTimeT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="evTimeT">
                  This{' '}
                  <em>version.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
              <p>
                <b>Klee</b>
                <span id="evKlee">
                  {wait ? GK2 : tl ? `Klee counted ${tl.running.length} things running right now! ` + (tl.week.length ? `${tl.week.length} of them end this week, so hurry.` : 'None of them end this week.') : 'Klee is lining up this version\u2019s events…'}
                </span>
              </p>
            </div>
            <p className="ev-extra" id="evExtra" hidden={!wait && !extra.length} data-gk-show="">
              {wait ? GK3 : extra.length ? <><span className="gi-label">Also running</span>{extra.map((e: any, i: number) => <b key={i}>{e.name}</b>)}<small>no end date given</small></> : null}
            </p>
            <div className="gi-box ev-chart" id="evChart" data-gk-style="--now: 50.079%" style={wait ? ({ '--now': '50.079%' } as CSSProperties) : tl ? ({ '--now': tl.t > tl.T0 && tl.t < tl.T1 ? tl.pct(tl.t) : '-10%' } as CSSProperties) : undefined} onMouseOver={pickBar} onFocus={pickBar} onClick={pickBar}>
              {wait ? GK4 : failed ? <p className="gi-empty">Couldn't load this version's events right now. Try again in a bit.</p> : tl ? <TimelineChart tl={tl} /> : null}
            </div>
            <div className="gi-box ev-detail" id="evDetail" aria-live="polite" hidden={!wait && !x} data-gk-show="">
              {wait ? GK5 : x ? <>
                <div className={'ev-d-art' + (x.lane === 'wish' ? ' is-wish' : '') + (x.weapon ? ' is-weapon' : '')}>
                  {/* The lane icon always rides along: CSS shows it (on a namecard) only when there's no picture, or it failed to load. */}
                  {x.art ? <Art x={x} cls="ev-d-img" eager /> : x.faces ? <Faces list={x.faces} /> : null}<Ico k={LANE_ICON[x.lane]} />
                </div>
                <div className="ev-d-body"><span className="gi-label">{LANE_NAME[x.lane]}</span><h2 className="ev-d-name">{x.name}</h2>
                  <p className="ev-d-when">{when(x.s)} – {when(x.e)} <small>server time</small></p>
                  {x.desc ? <p className="ev-d-desc">{x.desc}</p> : null}
                  <div className="ev-d-foot"><div><span className="gi-label">{label}</span><Cd className="gi-ends" end={label === 'Ends in' ? x.e : x.s} /></div>
                    {x.primos ? <div><span className="gi-label">Reward</span><span className="gi-primo"><Primo />{x.primos.toLocaleString()}</span></div> : null}</div>
                </div>
              </> : null}
            </div>
            <div className="ev-list" id="evList">
              {tl ? tl.order.filter(i => state(tl.items[i], tl.t) !== 'ended').sort((a, b) => tl.items[a].e - tl.items[b].e).map(i => {
                const it = tl.items[i];
                const done = state(it, tl.t) === 'live' ? ((tl.t - it.s) / (it.e - it.s)) * 100 : 0;
                return (
                  <article key={i} className="gi-box ev-item">
                    <div className={'ev-item-art' + (it.weapon ? ' is-weapon' : '')}>{it.faces ? <Faces list={it.faces} /> : <><Art x={it} cls="" /><Ico k={LANE_ICON[it.lane]} /></>}</div>
                    <div className="ev-item-body"><b>{it.name}</b><small>{LANE_NAME[it.lane]} · {dayOf(it.s)} – {dayOf(it.e)}</small></div>
                    <div className="ev-item-left"><Left x={it} t={tl.t} /></div><i className="ev-item-bar" style={{ width: done.toFixed(1) + '%' }} />
                  </article>
                );
              }) : null}
            </div>
          </section>
          {/* SPIRAL ABYSS: floors 9-12 of this period (feed endgame.abyss, from the wiki). One tab
               per floor; every floor sits in the same grid cell, so switching never moves the page. */}
          <section className="gi-sec" id="abyss" aria-labelledby="egAbyssT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="egAbyssT">
                  Spiral{' '}
                  <em>Abyss.</em>
                </h2>
                <p className="mch-sec-sub" id="egAbyssSub">
                  {wait ? GK6 : tower && floors.length ? `The Abyssal Moon Spire, floors 9 to 12, ${asiaDay(tower.start)} to ${lastDay(tower.end)}${abyss!.version ? ' (version ' + abyss!.version + ')' : ''}.` : 'The Abyssal Moon Spire, floors 9 to 12.'}
                </p>
              </div>
              <div className="eg-reset" id="egAbyssReset">
                {wait ? GK7 : tower ? reset(tower) : null}
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Claim your star Primogems before the reset. Nothing gets mailed after!</span>
              </p>
            </div>
            <div className="gi-tray eg-floor-tabs" id="egFloors" role="tablist" aria-label="Floor">
              {wait ? GK8 : floors.map(f => <button key={f.floor} type="button" className={'gi-tab' + (f.floor === egFloor ? ' active' : '')} role="tab" data-floor={f.floor} aria-selected={f.floor === egFloor} onClick={() => setEgFloor(f.floor)}>Floor {f.floor}</button>)}
            </div>
            <div className="eg-floors" id="egAbyss">
              {wait ? GK9 : !feed ? <p className="gi-empty">Couldn't load this right now. Try again in a bit.</p>
                : !floors.length ? <p className="gi-box gi-empty">This period's floors aren't listed yet.</p>
                : floors.map(f => <AbyssFloor key={f.floor} f={f} icons={icons} on={f.floor === egFloor} />)}
            </div>
            <p className="eg-more">
              <a className="gi-key gi-all" href="/genshin-impact/abyss">
                Spiral Abyss page
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </p>
          </section>
          {/* IMAGINARIUM THEATER: the season's elements, opening and guest characters, blessing and
               featured enemies (feed endgame.theater, from the wiki). */}
          <section className="gi-sec" id="theater" aria-labelledby="egTheaterT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="egTheaterT">
                  Imaginarium{' '}
                  <em>Theater.</em>
                </h2>
                <p className="mch-sec-sub" id="egTheaterSub">
                  {wait ? GK10 : th && th.characters && role ? `Season ${th.season}, ${asiaDay(role.start)} to ${lastDay(role.end)}${th.version ? ' (version ' + th.version + ')' : ''}.` : 'This month\u2019s season.'}
                </p>
              </div>
              <div className="eg-reset" id="egTheaterReset">
                {wait ? GK11 : role ? reset(role) : null}
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Bring more friends than you need: every extra one makes the whole team stronger!</span>
              </p>
            </div>
            <div className="gi-box eg-theater" id="egTheater">
              {wait ? GK12 : !feed ? <p className="gi-empty">Couldn't load this right now. Try again in a bit.</p>
                : !th || !th.characters ? <p className="gi-empty">This season isn't listed yet.</p>
                : <>
                  <div className="eg-th-main">
                    <div><span className="gi-label">Elements</span><div className="eg-els">{th.elements.map((e: string, i: number) => <span key={i} className="eg-el"><img src={elIcon(e.toLowerCase())} alt="" />{e}</span>)}</div></div>
                    <div><span className="gi-label">Opening characters</span><div className="eg-whos">{th.characters.map(who)}</div>{th.blessing ? <p className="eg-bless">{th.blessing}</p> : null}</div>
                    {th.guests.length ? <div><span className="gi-label">Special guest stars</span><div className="eg-whos">{th.guests.map(who)}</div></div> : null}
                  </div>
                  <div className="eg-th-foes"><span className="gi-label">Featured enemies</span><ul>{th.enemies.map((e: any, i: number) => <li key={i}>{icons[e.name] ? <img src={icons[e.name]} alt="" loading="lazy" /> : <i />}<b>{e.name}</b><span>Lv. {e.level}</span></li>)}</ul></div>
                </>}
            </div>
          </section>
          {/* STYGIAN ONSLAUGHT: period, art and description from the feed's events (no boss list:
               no reliable source yet). */}
          <section className="gi-sec" id="stygian" aria-labelledby="egStyT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="egStyT">
                  Stygian{' '}
                  <em>Onslaught.</em>
                </h2>
                <p className="mch-sec-sub" id="egStySub">
                  {wait ? GK13 : sty && sty.start ? `The boss challenge domain in Liyue's Sal Terrae, ${asiaDay(sty.start)} to ${lastDay(sty.end)}.` : 'The boss challenge domain in Liyue\u2019s Sal Terrae.'}
                </p>
              </div>
              <div className="eg-reset" id="egStyReset">
                {wait ? GK14 : sty && sty.end ? reset(sty) : null}
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Bosses against the clock! Klee says bring a team that blows things up fast.</span>
              </p>
            </div>
            <div id="egSty">
              {wait ? GK15 : !feed ? <p className="gi-empty">Couldn't load this right now. Try again in a bit.</p>
                : !sty ? <p className="gi-box gi-empty">Stygian Onslaught isn't running right now.</p>
                : <article className="gi-box eg-sty">{sty.image ? <div className="eg-sty-art"><img src={sty.image} alt="" loading="lazy" /></div> : null}
                  <div className="eg-sty-body">{sty.description ? <p>{sty.description}</p> : null}</div></article>}
            </div>
          </section>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="evQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="evQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee keeps a calendar of all of these! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/abyss.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">When do the Abyss and the Theater reset?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>The Spiral Abyss resets on the 16th of every month and the Imaginarium Theater on the 1st, both at 04:00 server time. Each section above counts down to its own reset.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/codes.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">How many Primogems do they give?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>
                    Up to{' '}
                    <b>800</b>
                    {' '}a month from the Spiral Abyss and{' '}
                    <b>1,000</b>
                    {' '}from the Imaginarium Theater, so 1,800 for clearing both.
                  </p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why does everything end later on my server?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Wishes and events end at the same clock time on every server, so America's end 13 hours after Asia's and Europe's 7. A new version is different: it starts at the same moment worldwide.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timeline.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why isn't the next version here?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>HoYoverse doesn't list events before they're announced, so this page only shows what's running this version. New ones show up within three hours of going live.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/all-events">
            <a className="gi-box gi-card" href="/genshin-impact/banners">
              <div>
                <b>Current banners</b>
                <p>Who's on the wishes right now, the real rates, and when they end.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/codes">
              <div>
                <b>Redeem codes</b>
                <p>Every working code right now and what it gives, with how to redeem.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">Times are your server's. Resets are at 04:00 server time, so they move with the server you pick. Enemy counts are only shown where they're known; "×3" means three of that enemy in that wave.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Live data: ennead.cc and Project Amber (yatta.moe), refreshed every three hours. Banner history: paimon.moe (MIT License, © 2021 Made Baruna). Abyss floors, the Abyss emblem, Theater seasons, enemy pictures and the tips: the Genshin Impact Fandom wiki (CC BY-SA).</p>
        </div>
      </GiMain>
    </div>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <li data-gk="" inert>
    <b>8</b>
    running now
  </li>
  <li data-gk="" inert>
    <b>1</b>
    end this week
  </li>
  <li data-gk="" inert>
    version{' '}
    <b>7.2</b>
  </li>
</>
);
const GK2 = (
<>
  <span>Klee counted 8 things running right now! 1 of them end this week, so hurry.</span>
</>
);
const GK3 = (
<>
  <span className="gi-label" data-gk="" inert>Also running</span>
  <b data-gk="" inert>Frames of Fierce Splendor</b>
  <b data-gk="" inert>Stress Block Smashing Project</b>
  <b data-gk="" inert>Ley Line Overflow</b>
  <b data-gk="" inert>Heated Battle Mode: Sprinting Stratagems</b>
  <small data-gk="" inert>no end date given</small>
</>
);
const GK4 = (
<>
  <div className="ev-row ev-axis" data-gk="" inert>
    <span className="ev-lane-h" />
    <div className="ev-track">
      <i className="ev-day" style={{ left: "1.162%" }} />
      <i className="ev-day" style={{ left: "2.711%" }} />
      <i className="ev-day" style={{ left: "4.261%" }} />
      <i className="ev-day" style={{ left: "5.810%" }} />
      <i className="ev-day" style={{ left: "7.360%" }} />
      <i className="ev-day is-mon" style={{ left: "8.909%" }} />
      <span className="ev-date" style={{ left: "8.909%" }}>Oct 19</span>
      <i className="ev-day" style={{ left: "10.458%" }} />
      <i className="ev-day" style={{ left: "12.008%" }} />
      <i className="ev-day" style={{ left: "13.557%" }} />
      <i className="ev-day" style={{ left: "15.107%" }} />
      <i className="ev-day" style={{ left: "16.656%" }} />
      <i className="ev-day" style={{ left: "18.205%" }} />
      <i className="ev-day is-mon" style={{ left: "19.755%" }} />
      <span className="ev-date" style={{ left: "19.755%" }}>Oct 26</span>
      <i className="ev-day" style={{ left: "21.304%" }} />
      <i className="ev-day" style={{ left: "22.853%" }} />
      <i className="ev-day" style={{ left: "24.403%" }} />
      <i className="ev-day" style={{ left: "25.952%" }} />
      <i className="ev-day" style={{ left: "27.502%" }} />
      <i className="ev-day" style={{ left: "29.051%" }} />
      <i className="ev-day is-mon" style={{ left: "30.600%" }} />
      <span className="ev-date" style={{ left: "30.600%" }}>Nov 2</span>
      <i className="ev-day" style={{ left: "32.150%" }} />
      <i className="ev-day" style={{ left: "33.699%" }} />
      <i className="ev-day" style={{ left: "35.249%" }} />
      <i className="ev-day" style={{ left: "36.798%" }} />
      <i className="ev-day" style={{ left: "38.347%" }} />
      <i className="ev-day" style={{ left: "39.897%" }} />
      <i className="ev-day is-mon" style={{ left: "41.446%" }} />
      <span className="ev-date" style={{ left: "41.446%" }}>Nov 9</span>
      <i className="ev-day" style={{ left: "42.995%" }} />
      <i className="ev-day" style={{ left: "44.545%" }} />
      <i className="ev-day" style={{ left: "46.094%" }} />
      <i className="ev-day" style={{ left: "47.644%" }} />
      <i className="ev-day" style={{ left: "49.193%" }} />
      <i className="ev-day" style={{ left: "50.742%" }} />
      <i className="ev-day is-mon" style={{ left: "52.292%" }} />
      <span className="ev-date" style={{ left: "52.292%" }}>Nov 16</span>
      <i className="ev-day" style={{ left: "53.841%" }} />
      <i className="ev-day" style={{ left: "55.391%" }} />
      <i className="ev-day" style={{ left: "56.940%" }} />
      <i className="ev-day" style={{ left: "58.489%" }} />
      <i className="ev-day" style={{ left: "60.039%" }} />
      <i className="ev-day" style={{ left: "61.588%" }} />
      <i className="ev-day is-mon" style={{ left: "63.138%" }} />
      <span className="ev-date" style={{ left: "63.138%" }}>Nov 23</span>
      <i className="ev-day" style={{ left: "64.687%" }} />
      <i className="ev-day" style={{ left: "66.236%" }} />
      <i className="ev-day" style={{ left: "67.786%" }} />
      <i className="ev-day" style={{ left: "69.335%" }} />
      <i className="ev-day" style={{ left: "70.884%" }} />
      <i className="ev-day" style={{ left: "72.434%" }} />
      <i className="ev-day is-mon" style={{ left: "73.983%" }} />
      <span className="ev-date" style={{ left: "73.983%" }}>Nov 30</span>
      <i className="ev-day" style={{ left: "75.533%" }} />
      <i className="ev-day" style={{ left: "77.082%" }} />
      <i className="ev-day" style={{ left: "78.631%" }} />
      <i className="ev-day" style={{ left: "80.181%" }} />
      <i className="ev-day" style={{ left: "81.730%" }} />
      <i className="ev-day" style={{ left: "83.280%" }} />
      <i className="ev-day is-mon" style={{ left: "84.829%" }} />
      <span className="ev-date" style={{ left: "84.829%" }}>Dec 7</span>
      <i className="ev-day" style={{ left: "86.378%" }} />
      <i className="ev-day" style={{ left: "87.928%" }} />
      <i className="ev-day" style={{ left: "89.477%" }} />
      <i className="ev-day" style={{ left: "91.026%" }} />
      <i className="ev-day" style={{ left: "92.576%" }} />
      <i className="ev-day" style={{ left: "94.125%" }} />
      <i className="ev-day" style={{ left: "95.675%" }} />
      <i className="ev-day" style={{ left: "97.224%" }} />
      <i className="ev-day" style={{ left: "98.773%" }} />
      <span className="ev-ver" style={{ left: "0.775%" }}>v7.1</span>
      <span className="ev-ver" style={{ left: "34.087%" }}>v7.2</span>
      <span className="ev-ver" style={{ left: "34.151%" }}>Phase 2</span>
      <span className="ev-today" style={{ left: "50.079%" }}>Today</span>
    </div>
  </div>
  <div className="ev-row ev-lane" data-gk="" inert>
    <div className="ev-lane-h">
      <svg viewBox="0 0 24 24" aria-hidden="true" />
      <span>Wishes</span>
    </div>
    <div className="ev-track" style={{ height: "152px" }}>
      <i className="ev-mark" style={{ left: "0.775%" }} />
      <i className="ev-mark" style={{ left: "34.087%" }} />
      <i className="ev-mark" style={{ left: "34.151%" }} />
      <button type="button" className="ev-bar is-ended" data-i="5" style={{ left: "0.775%", width: "calc(33.118% - 0.775%)", top: "0px" }}>
        <i className="ev-bar-done" style={{ width: "100.0%" }} />
        {' '}
        <span className="ev-faces">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <span className="ev-bar-name">Skirk & Escoffier</span>
        <span className="ev-bar-left">
          <span className="gi-ends" data-end="1793689199">Ended</span>
        </span>
      </button>
      <button type="button" className="ev-bar is-live has-art" data-i="6" style={{ left: "34.087%", width: "calc(65.849% - 34.087%)", top: "0px" }}>
        <img className="ev-bar-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1600' height='800'/%3E" alt="" />
        <i className="ev-bar-done" style={{ width: "50.4%" }} />
        {' '}
        <span className="ev-faces">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <span className="ev-bar-name">Furina</span>
        <span className="ev-bar-left">
          <span className="gi-ends" data-end="1795514399">10d 4h</span>
        </span>
      </button>
      <button type="button" className="ev-bar is-live has-art" data-i="7" style={{ left: "34.151%", width: "calc(65.848% - 34.151%)", top: "48px" }}>
        <img className="ev-bar-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1600' height='800'/%3E" alt="" />
        <i className="ev-bar-done" style={{ width: "50.3%" }} />
        {' '}
        <span className="ev-faces">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <span className="ev-bar-name">Mitya & Furina</span>
        <span className="ev-bar-left">
          <span className="gi-ends" data-end="1795514340">10d 4h</span>
        </span>
      </button>
      <button type="button" className="ev-bar is-live has-art" data-i="8" style={{ left: "34.151%", width: "calc(65.848% - 34.151%)", top: "96px" }}>
        <img className="ev-bar-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='800'/%3E" alt="" />
        <i className="ev-bar-done" style={{ width: "50.3%" }} />
        {' '}
        <span className="ev-faces">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
        <span className="ev-bar-name">Weapon Wish: Starsealed Edict & Splendor of Tranquil Waters</span>
        <span className="ev-bar-left">
          <span className="gi-ends" data-end="1795514340">10d 4h</span>
        </span>
      </button>
    </div>
  </div>
  <div className="ev-row ev-lane" data-gk="" inert>
    <div className="ev-lane-h">
      <svg viewBox="0 0 24 24" aria-hidden="true" />
      <span>Events</span>
    </div>
    <div className="ev-track" style={{ height: "104px" }}>
      <i className="ev-mark" style={{ left: "0.775%" }} />
      <i className="ev-mark" style={{ left: "34.087%" }} />
      <i className="ev-mark" style={{ left: "34.151%" }} />
      <button type="button" className="ev-bar is-live" data-i="1" style={{ left: "34.151%", width: "calc(99.225% - 34.151%)", top: "0px" }}>
        <i className="ev-bar-done" style={{ width: "24.5%" }} />
        {' '}
        <span className="ev-bar-name">The Grand Defense: Defy the Unjust Judgment</span>
        <span className="ev-bar-left">
          <span className="gi-ends" data-end="1797375600">31d 17h</span>
        </span>
      </button>
      <button type="button" className="ev-bar is-live" data-i="2" style={{ left: "34.151%", width: "calc(99.225% - 34.151%)", top: "48px" }}>
        <i className="ev-bar-done" style={{ width: "24.5%" }} />
        {' '}
        <span className="ev-bar-name">The Forge Realm's Temper: Endless Swarm</span>
        <span className="ev-bar-left">
          <span className="gi-ends" data-end="1797375600">31d 17h</span>
        </span>
      </button>
    </div>
  </div>
  <div className="ev-row ev-lane" data-gk="" inert>
    <div className="ev-lane-h">
      <svg viewBox="0 0 24 24" aria-hidden="true" />
      <span>Endgame</span>
    </div>
    <div className="ev-track" style={{ height: "152px" }}>
      <i className="ev-mark" style={{ left: "0.775%" }} />
      <i className="ev-mark" style={{ left: "34.087%" }} />
      <i className="ev-mark" style={{ left: "34.151%" }} />
      <button type="button" className="ev-bar is-live has-art is-picked" data-i="4" style={{ left: "4.519%", width: "calc(52.550% - 4.519%)", top: "0px" }}>
        <img className="ev-bar-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='444'/%3E" alt="" />
        <i className="ev-bar-done" style={{ width: "94.9%" }} />
        {' '}
        <span className="ev-bar-name">Abyssal Moon Spire</span>
        <span className="ev-bar-left">
          <span className="gi-ends" data-end="1794772799">1d 14h</span>
        </span>
      </button>
      <button type="button" className="ev-bar is-live has-art" data-i="3" style={{ left: "29.309%", width: "calc(75.791% - 29.309%)", top: "48px" }}>
        <img className="ev-bar-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='820' height='304'/%3E" alt="" />
        <i className="ev-bar-done" style={{ width: "44.7%" }} />
        {' '}
        <span className="ev-bar-name">Imaginarium Theater</span>
        <span className="ev-bar-left">
          <span className="gi-ends" data-end="1796068799">16d 14h</span>
        </span>
      </button>
      <button type="button" className="ev-bar is-live has-art" data-i="0" style={{ left: "45.190%", width: "calc(97.482% - 45.190%)", top: "96px" }}>
        <img className="ev-bar-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1080' height='390'/%3E" alt="" />
        <i className="ev-bar-done" style={{ width: "9.3%" }} />
        {' '}
        <span className="ev-bar-name">Stygian Onslaught</span>
        <span className="ev-bar-left">
          <span className="gi-ends" data-end="1797278399">30d 14h</span>
        </span>
      </button>
    </div>
  </div>
</>
);
const GK5 = (
<>
  <div className="ev-d-art" data-gk="" inert>
    <img className="ev-d-img" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='444'/%3E" alt="" />
  </div>
  <div className="ev-d-body" data-gk="" inert>
    <span className="gi-label">Endgame</span>
    <h2 className="ev-d-name">Abyssal Moon Spire</h2>
    <p className="ev-d-when">
      Oct 16, 04:00 – Nov 16, 03:59{' '}
      <small>server time</small>
    </p>
    <div className="ev-d-foot">
      <div>
        <span className="gi-label">Ends in</span>
        <span className="gi-ends" data-end="1794772799">1d 14h</span>
      </div>
      <div>
        <span className="gi-label">Reward</span>
        <span className="gi-primo">
          <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
          800
        </span>
      </div>
    </div>
  </div>
</>
);
const GK6 = (
<>
  <span>The Abyssal Moon Spire, floors 9 to 12, Oct 16 to Nov 15 (version 7.1).</span>
</>
);
const GK7 = (
<>
  <div data-gk="" inert>
    <span className="gi-label">Resets in</span>
    <span className="gi-ends" data-end-srv="1794772799">1d 14h</span>
  </div>
  <div data-gk="" inert>
    <span className="gi-label">Reward</span>
    <span className="gi-primo">
      <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
      800
    </span>
  </div>
</>
);
const GK8 = (
<>
  <button type="button" className="gi-tab active" role="tab" data-floor="9" aria-selected="true" data-gk="" inert>Floor 9</button>
  <button type="button" className="gi-tab" role="tab" data-floor="10" aria-selected="false" data-gk="" inert>Floor 10</button>
  <button type="button" className="gi-tab" role="tab" data-floor="11" aria-selected="false" data-gk="" inert>Floor 11</button>
  <button type="button" className="gi-tab" role="tab" data-floor="12" aria-selected="false" data-gk="" inert>Floor 12</button>
</>
);
const GK9 = (
<>
  <div className="eg-floor is-on" data-floor="9" role="tabpanel" data-gk="" inert>
    <div className="gi-box eg-dis">
      <span className="gi-label">Ley line disorder</span>
      <ul>
        <li>Stellar Swirl DMG dealt by all characters increased by 50%.</li>
      </ul>
    </div>
    <div className="eg-chambers">
      <article className="gi-box eg-ch" data-n="I">
        <header>
          <b>Chamber 1</b>
          <span>Lv. 72</span>
        </header>
        <div className="eg-stars">
          <span className="gi-label">Time left</span>
          <ul>
            <li>
              <span aria-hidden="true">★</span>
              60s
            </li>
            <li>
              <span aria-hidden="true">★★</span>
              180s
            </li>
            <li>
              <span aria-hidden="true">★★★</span>
              300s
            </li>
          </ul>
        </div>
        <div className="eg-half">
          <span className="gi-label">First half</span>
          <div className="eg-waves">
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                  <b>×5</b>
                </span>
                <figcaption>Winged Halberd-Knight</figcaption>
              </figure>
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                  <b>×10</b>
                </span>
                <figcaption>Winged Soarer Knight</figcaption>
              </figure>
            </div>
          </div>
          <p className="eg-spawn">Initially spawns Winged Halberd-Knight ×1 and Winged Soarer Knight ×2; more spawn as the previous are defeated.</p>
        </div>
        <div className="eg-half">
          <span className="gi-label">Second half</span>
          <div className="eg-waves">
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                </span>
                <figcaption>Cutting Edge All-Purpose Storm Landcruiser</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </article>
      <article className="gi-box eg-ch" data-n="II">
        <header>
          <b>Chamber 2</b>
          <span>Lv. 74</span>
        </header>
        <div className="eg-stars">
          <span className="gi-label">Time left</span>
          <ul>
            <li>
              <span aria-hidden="true">★</span>
              60s
            </li>
            <li>
              <span aria-hidden="true">★★</span>
              180s
            </li>
            <li>
              <span aria-hidden="true">★★★</span>
              300s
            </li>
          </ul>
        </div>
        <div className="eg-half">
          <span className="gi-label">First half</span>
          <div className="eg-waves">
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                  <b>×4</b>
                </span>
                <figcaption>Winged Halberd-Knight</figcaption>
              </figure>
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                  <b>×8</b>
                </span>
                <figcaption>Volkodlak Basher</figcaption>
              </figure>
            </div>
          </div>
          <p className="eg-spawn">Initially spawns Winged Halberd-Knight ×1 and Volkodlak Basher ×2; more spawn as the previous are defeated.</p>
        </div>
        <div className="eg-half">
          <span className="gi-label">Second half</span>
          <div className="eg-waves">
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                </span>
                <figcaption>Cutting Edge Fire Support Ground Effect Landcruiser</figcaption>
              </figure>
            </div>
            <i className="eg-then" aria-hidden="true" />
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                </span>
                <figcaption>Cutting Edge Fire Support Ground Effect Landcruiser</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </article>
      <article className="gi-box eg-ch" data-n="III">
        <header>
          <b>Chamber 3</b>
          <span>Lv. 76</span>
        </header>
        <div className="eg-stars">
          <span className="gi-label">Time left</span>
          <ul>
            <li>
              <span aria-hidden="true">★</span>
              180s
            </li>
            <li>
              <span aria-hidden="true">★★</span>
              300s
            </li>
            <li>
              <span aria-hidden="true">★★★</span>
              420s
            </li>
          </ul>
        </div>
        <div className="eg-half">
          <span className="gi-label">First half</span>
          <div className="eg-waves">
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                  <b>×2</b>
                </span>
                <figcaption>Juvenile Tree Segment</figcaption>
              </figure>
            </div>
            <i className="eg-then" aria-hidden="true" />
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                  <b>×2</b>
                </span>
                <figcaption>Juvenile Tree Segment</figcaption>
              </figure>
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                </span>
                <figcaption>Rugged Elder Leshy</figcaption>
              </figure>
            </div>
          </div>
        </div>
        <div className="eg-half">
          <span className="gi-label">Second half</span>
          <div className="eg-waves">
            <div className="eg-wave">
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                </span>
                <figcaption>Cutting Edge Fire Support Ground Effect Landcruiser</figcaption>
              </figure>
              <figure className="eg-foe">
                <span className="eg-foe-pic">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
                </span>
                <figcaption>Cutting Edge All-Purpose Storm Landcruiser</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </article>
    </div>
  </div>
  <div className="eg-floor" data-floor="10" role="tabpanel" data-gk="" inert />
  <div className="eg-floor" data-floor="11" role="tabpanel" data-gk="" inert />
  <div className="eg-floor" data-floor="12" role="tabpanel" data-gk="" inert />
</>
);
const GK10 = (
<>
  <span>Season 29, Nov 1 to Nov 30 (version 7.1).</span>
</>
);
const GK11 = (
<>
  <div data-gk="" inert>
    <span className="gi-label">Resets in</span>
    <span className="gi-ends" data-end-srv="1796068799">16d 14h</span>
  </div>
  <div data-gk="" inert>
    <span className="gi-label">Reward</span>
    <span className="gi-primo">
      <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
      1,000
    </span>
  </div>
</>
);
const GK12 = (
<>
  <div className="eg-th-main" data-gk="" inert>
    <div>
      <span className="gi-label">Elements</span>
      <div className="eg-els">
        <span className="eg-el">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          Hydro
        </span>
        <span className="eg-el">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          Electro
        </span>
        <span className="eg-el">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          Geo
        </span>
      </div>
    </div>
    <div>
      <span className="gi-label">Opening characters</span>
      <div className="eg-whos">
        <a className="eg-who-a">
          <figure className="eg-who">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
            <figcaption>Yelan</figcaption>
          </figure>
        </a>
        <a className="eg-who-a">
          <figure className="eg-who">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
            <figcaption>Aino</figcaption>
          </figure>
        </a>
        <a className="eg-who-a">
          <figure className="eg-who">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
            <figcaption>Flins</figcaption>
          </figure>
        </a>
        <a className="eg-who-a">
          <figure className="eg-who">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
            <figcaption>Fischl</figcaption>
          </figure>
        </a>
        <a className="eg-who-a">
          <figure className="eg-who">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
            <figcaption>Zhongli</figcaption>
          </figure>
        </a>
        <a className="eg-who-a">
          <figure className="eg-who">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
            <figcaption>Kachina</figcaption>
          </figure>
        </a>
      </div>
      <p className="eg-bless">After the above characters join your party, Max HP, ATK, and DEF are increased by 20%.</p>
    </div>
    <div>
      <span className="gi-label">Special guest stars</span>
      <div className="eg-whos">
        <a className="eg-who-a">
          <figure className="eg-who">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </figure>
        </a>
        <a className="eg-who-a">
          <figure className="eg-who">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </figure>
        </a>
        <a className="eg-who-a">
          <figure className="eg-who">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </figure>
        </a>
        <a className="eg-who-a">
          <figure className="eg-who">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </figure>
        </a>
      </div>
    </div>
  </div>
  <div className="eg-th-foes" data-gk="" inert>
    <span className="gi-label">Featured enemies</span>
    <ul>
      <li>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
        <b>Jadeplume Terrorshroom</b>
        <span>Lv. 90</span>
      </li>
      <li>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
        <b>Lord of the Hidden Depths: Whisperer of Nightmares</b>
        <span>Lv. 92</span>
      </li>
      <li>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
        <b>Battle-Hardened Samachurl</b>
        <span>Lv. 95</span>
      </li>
      <li>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
        <b>Radiant Moonfly</b>
        <span>Lv. 100</span>
      </li>
    </ul>
  </div>
</>
);
const GK13 = (
<>
  <span>The boss challenge domain in Liyue's Sal Terrae, Nov 11 to Dec 14.</span>
</>
);
const GK14 = (
<>
  <div data-gk="" inert>
    <span className="gi-label">Resets in</span>
    <span className="gi-ends" data-end-srv="1797278399">30d 14h</span>
  </div>
</>
);
const GK15 = (
<>
  <article className="gi-box eg-sty" data-gk="" inert>
    <div className="eg-sty-art">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1080' height='390'/%3E" alt="" />
    </div>
    <div className="eg-sty-body">
      <p>A strange Ley Line Disturbance has once again appeared, this time in Liyue's Sal Terrae. You must breach the depths of this unpredictable Domain, for only by defeating powerful foes can the turmoil be quelled... Of course, where danger awaits, so too do extraordinary treasures...</p>
    </div>
  </article>
</>
);
