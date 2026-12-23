// /genshin-impact/all-events (redone Dec 22 2026, Adrian: informative like the Lobby's Farm board). One board: every
// wish, event and endgame mode running now, soonest to end first, each with its span on a shared date line; a row
// opens its details. Under it, this month's Imaginarium Theater. The Abyss floors have their own page.
// #abyss, #stygian, #theater (or ?go=...: old /endgame links) jump to the row or section once it's filled.
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { MONTHS, SERVERS, charHref, elIcon, feed as getFeed, fresh, getServer, now, pad, srvEnd, u, useServer, type Feed } from './core';
import { Head, Cd, More, Primo, Tile, useSrv } from './parts';
import { GiMain } from './skeleton';
import './allevents.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
const DAY = 86400;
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
const LANE_ICON: Record<string, string> = Object.fromEntries(LANES.map(l => [l.id, l.icon]));

interface Face { icon: string; rarity: number; name: string }
interface Item { id: string; lane: string; kind: string; name: string; s: number; e: number; art?: string; faces?: Face[]; desc?: string; four?: string[]; primos?: number; href?: string; go?: string }
interface Phase { start: number; end: number; kind: string; version: string; five: string[]; four: string[] }

// Feed and history times are the Asia server's clock (UTC+8). Most things start and end at the same *server*
// time everywhere (srvEnd moves them to the picked server); a version update starts at the same moment
// worldwide, and those are the only ones at 06:00 / 07:00 Asia time.
const isUpdate = (t: number) => [6, 7].includes(new Date((t + 8 * 3600) * 1000).getUTCHours());
const local = (t: number) => (isUpdate(t) ? +t : srvEnd(t));
const clock = (t: number) => new Date((t + SERVERS[getServer()] * 3600) * 1000);
const dayOf = (t: number) => {
  const d = clock(t);
  return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate();
};
const when = (t: number) => dayOf(t) + ', ' + pad(clock(t).getUTCHours()) + ':' + pad(clock(t).getUTCMinutes());

/** Everything the feed has, as one list (Asia times; 0 = no date given). */
function collect(feed: Feed, hist: { banners?: Phase[] }) {
  const live = feed.banners || [];
  // The live banners first: a brand-new character isn't in the list yet.
  const roster = Object.fromEntries([...live.flatMap((b: any) => b.characters || []), ...(feed.characters || [])].map((c: any) => [c.name, c]));
  const out: Item[] = [];
  (feed.events || []).forEach((e: any, i: number) => {
    const hard = e.type === 'ActTypeHardChallenge';
    const dated = e.start && e.end;
    out.push({ id: hard ? 'on-stygian' : 'on-event' + i, lane: hard ? 'end' : 'event', kind: hard ? 'Endgame' : 'Event', name: e.name, s: dated ? e.start : 0, e: dated ? e.end : 0, art: e.image, desc: (e.description || '').replace(/\\n/g, '\n') });
  });
  (feed.challenges || []).forEach(c => {
    const tower = c.type === 'ActTypeTower';
    out.push({ id: tower ? 'on-abyss' : 'on-' + c.type, lane: 'end', kind: 'Endgame', name: tower ? 'Spiral Abyss' : c.name, s: c.start, e: c.end, primos: c.primos,
      art: tower ? '/images/genshin/endgame/abyss.webp' : c.type === 'ActTypeRoleCombat' ? '/images/genshin/endgame/theater.webp' : '',
      desc: tower ? 'Floors 9 to 12, two teams, a time limit in every chamber. Claim the star rewards before the reset: nothing is mailed after.' : 'Clear acts with a cast of characters from this season\u2019s elements.',
      href: tower ? '/genshin-impact/abyss' : c.type === 'ActTypeRoleCombat' ? '#theater' : undefined, go: tower ? 'See every floor' : 'See this season' });
  });
  (hist.banners || []).forEach((b, i) => out.push({
    id: 'wish' + i, lane: 'wish', kind: b.kind === 'chronicled' ? 'Chronicled Wish' : 'Character wish', name: b.five.join(' & '), s: b.start, e: b.end,
    faces: b.five.map(n => roster[n]).filter(Boolean).map(c => ({ icon: c.icon, rarity: 5, name: c.name })), four: b.four, href: '/genshin-impact/banners', go: 'See the banners',
  }));
  // History has no weapon wishes: the live one only.
  live.filter((b: any) => (b.weapons || []).length && !(b.characters || []).length).forEach((b: any, i: number) => {
    const five = b.weapons.filter((w: any) => w.rarity === 5);
    out.push({ id: 'weapon' + i, lane: 'wish', kind: 'Weapon wish', name: five.map((w: any) => w.name).join(' & '), s: b.start, e: b.end,
      faces: five.map((w: any) => ({ icon: w.icon, rarity: 5, name: w.name })), four: b.weapons.filter((w: any) => w.rarity === 4).map((w: any) => w.name), href: '/genshin-impact/banners', go: 'See the banners' });
  });
  return out;
}

/** The row's small picture: the event's art, else the wish's faces, else its kind's icon on a namecard. */
function Pic({ x }: { x: Item }) {
  const [bad, setBad] = useState(false);
  if (x.faces?.length) return <span className="ae-pic ae-pic--faces">{x.faces.slice(0, 2).map(f => <img key={f.name} src={f.icon} alt="" loading="lazy" decoding="async" />)}</span>;
  if (x.art && !bad) return <span className="ae-pic"><img src={x.art} alt="" loading="lazy" decoding="async" onError={() => setBad(true)} /></span>;
  return <span className="ae-pic ae-pic--none" style={{ '--card': `url('${u('/images/genshin/namecard/live.webp')}')` } as CSSProperties}><Ico k={LANE_ICON[x.lane]} /></span>;
}

function Board({ items }: { items: Item[] }) {
  const server = useServer();
  const [lane, setLane] = useState('all');
  const [open, setOpen] = useState('');
  const v = useMemo(() => {
    const t = now();
    const all = items.map(x => (x.e ? { ...x, s: local(x.s), e: local(x.e) } : x)).filter(x => !x.e || x.e > t)
      .sort((a, b) => (a.e ? 0 : 1) - (b.e ? 0 : 1) || a.e - b.e);
    // The date line: two weeks back at most, on to the last end.
    const dated = all.filter(x => x.e);
    const T0 = Math.max(Math.min(...dated.map(x => x.s)), t - 14 * DAY) - DAY / 2;
    const T1 = Math.max(...dated.map(x => x.e)) + DAY;
    return { t, all, T0, T1 };
  }, [items, server]);
  useEffect(() => {
    const go = new URLSearchParams(location.search).get('go') || location.hash.slice(1);
    if (!go) return;
    // The row ids start with "on-": today's genshin-endgame.css still dresses #abyss as a whole section.
    const row = items.some(x => x.id === 'on-' + go);
    if (row) setOpen('on-' + go);
    document.getElementById(row ? 'on-' + go : go)?.scrollIntoView(row ? { block: 'center' } : undefined);
    if (location.search) history.replaceState(history.state, '', location.pathname + '#' + go);
  }, [items]);
  const { t, all, T0, T1 } = v;
  const pct = (x: number) => (Math.min(1, Math.max(0, (x - T0) / (T1 - T0))) * 100).toFixed(2) + '%';
  const off = SERVERS[getServer()] * 3600;
  const weeks: number[] = [];
  for (let d = Math.ceil((T0 + off) / DAY) * DAY - off; d < T1 - 6 * DAY; d += DAY) if (clock(d).getUTCDay() === 1 && (d - t > 2 * DAY || t - d > 9 * DAY)) weeks.push(d);
  const shown = lane === 'all' ? all : all.filter(x => x.lane === lane);
  const noDate = shown.findIndex(x => !x.e);
  return (
    <>
      <div className="gi-tray ae-lanes" role="tablist" aria-label="Show">
        {[{ id: 'all', name: 'All' }, ...LANES].map(l => (
          <button key={l.id} type="button" role="tab" aria-selected={lane === l.id} className={'gi-tab' + (lane === l.id ? ' active' : '')} onClick={() => setLane(l.id)}>
            {l.name}<small>{l.id === 'all' ? all.length : all.filter(x => x.lane === l.id).length}</small>
          </button>
        ))}
      </div>
      <div className="gi-sheet ae-sheet" style={{ '--now': pct(t) } as CSSProperties}>
        <div className="ae-top" aria-hidden="true">
          <span>Name</span>
          <span className="ae-axis">{weeks.map(d => <i key={d} style={{ left: pct(d) }}>{dayOf(d)}</i>)}<b>Today</b></span>
          <span>Time left</span>
        </div>
        <ul>
          {shown.map((x, i) => {
            const on = open === x.id;
            const next = x.e > 0 && x.s > t;
            const done = x.e && !next ? (t - x.s) / (x.e - x.s) : 0;
            const from = Math.max(x.s, T0); // the bar is cut at the board's left edge, so its shaded part is measured from there
            return (
              <li key={x.id} id={x.id} className={i === noDate ? 'is-first-open' : undefined}>
                <button type="button" className="ae-row" aria-expanded={on} aria-controls={x.id + '-more'} onClick={() => setOpen(on ? '' : x.id)}>
                  <Pic x={x} />
                  <span className="ae-name"><b>{x.name}</b><small>{x.kind}{x.e ? <> · <span><span className="ae-from">{dayOf(x.s)} to </span><span className="ae-until">until </span>{dayOf(x.e)}</span></> : null}</small></span>
                  <span className="ae-track">
                    {x.e ? <i className={next ? 'is-next' : undefined} style={{ left: pct(x.s), right: `calc(100% - ${pct(x.e)})`, '--done': (done * 100).toFixed(1) + '%', '--seen': (((t - from) / (x.e - from)) * 100).toFixed(1) + '%' } as CSSProperties} /> : null}
                  </span>
                  <span className="ae-left">{next ? <><small>Starts in</small><Cd as="b" end={x.s} /></> : x.e ? <Cd as="b" end={x.e} /> : <small>No end date yet</small>}</span>
                  <svg className="ae-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                </button>
                <div className="ae-more" id={x.id + '-more'} hidden={!on}>
                  {on ? <>
                    {x.art && x.lane === 'event' || x.id === 'on-stygian' ? <img className="ae-more-art" src={x.art} alt="" /> : null}
                    <div>
                      {x.desc ? <p>{x.desc}</p> : null}
                      {x.faces ? <div className="ae-more-faces">{x.faces.map(f => x.kind === 'Weapon wish'
                        ? <span key={f.name}><Tile icon={f.icon} rarity={5} />{f.name}</span>
                        : <a key={f.name} href={charHref(f.name)}><Tile icon={f.icon} rarity={5} />{f.name}</a>)}</div> : null}
                      <dl>
                        {x.four?.length ? <div><dt>Featured 4★</dt><dd>{x.four.join(', ')}</dd></div> : null}
                        {x.e ? <><div><dt>{next ? 'Starts' : 'Started'}</dt><dd>{when(x.s)}</dd></div><div><dt>Ends</dt><dd>{when(x.e)}, server time</dd></div></>
                          : <div><dt>Ends</dt><dd>HoYoverse hasn’t given a date. Check the in-game Events menu.</dd></div>}
                        {x.primos ? <div><dt>Reward</dt><dd className="ae-primo">Up to <Primo size={16} />{x.primos.toLocaleString()}</dd></div> : null}
                      </dl>
                      {x.href ? <a className="gi-key" href={x.href}>{x.go}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a> : null}
                    </div>
                  </> : null}
                </div>
              </li>
            );
          })}
        </ul>
        {shown.length ? null : <p className="gi-empty">Nothing here right now.</p>}
      </div>
    </>
  );
}

const Wait = ({ n }: { n: number }) => <div className="gi-sheet ae-sheet"><ul>{Array.from({ length: n }, (_, i) => <li key={i} data-gk="" className="ae-row"><span className="ae-pic" /></li>)}</ul></div>;
const Failed = () => <p className="gi-box gi-empty">Couldn't load this right now. Try again in a bit.</p>;

function Theater({ feed }: { feed: Feed }) {
  const roster = Object.fromEntries((feed.characters || []).map(c => [c.name, c]));
  const th = feed.endgame?.theater;
  const icons: Record<string, string> = feed.endgame?.icons || {};
  // The wiki can lag a season behind: never show an old cast as this month's.
  if (!th?.characters || Date.parse(th.end.replace(' ', 'T') + '+08:00') / 1000 < now()) return <p className="gi-box gi-empty">This month's season isn't listed yet. It shows up here once the wiki has it.</p>;
  const who = (list: string[]) => <div className="ae-who">{list.map(n => {
    const c = roster[n];
    return c ? <a key={n} href={charHref(n)}><Tile icon={c.icon} rarity={c.rarity} /><span>{n}</span></a> : <span key={n}><span className="gi-tile" /><span>{n}</span></span>;
  })}</div>;
  return (
    <div className="gi-sheet ae-th">
      <div><h3>Elements</h3><div className="ae-els">{th.elements.map((e: string) => <span key={e}><img src={elIcon(e.toLowerCase())} alt="" />{e}</span>)}</div></div>
      <div><h3>Opening characters</h3><div>{who(th.characters)}{th.blessing ? <p>{th.blessing}</p> : null}</div></div>
      {th.guests?.length ? <div><h3>Special guest stars</h3>{who(th.guests)}</div> : null}
      <div><h3>Featured enemies</h3><ul className="ae-foes">{th.enemies.map((e: any) => <li key={e.name}>{icons[e.name] ? <img src={icons[e.name]} alt="" loading="lazy" /> : <i />}<span><b>{e.name}</b><small>Lv. {e.level}</small></span></li>)}</ul></div>
    </div>
  );
}

export function AllEvents() {
  const [data, setData] = useState<{ feed: Feed; items: Item[] } | null | false>(null); // false = failed
  const srv = useSrv();
  useEffect(() => {
    Promise.all([getFeed(), fresh<{ banners?: Phase[] }>('/genshin-history.json').catch(() => ({}))]).then(
      ([feed, hist]) => setData({ feed, items: collect(feed, hist) }),
      err => { console.error('All events failed to load:', err); setData(false); });
  }, []);
  const t = now();
  const role = data ? (data.feed.challenges || []).find(c => c.type === 'ActTypeRoleCombat' && c.end > t) : undefined;
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee">
        <div className="gi-frame">
          <Head title="All events" art="/images/genshin/namecard/live.webp">Everything running now, and when it ends on your server.</Head>
          <section className="gi-sec ae-first" id="timeline" aria-labelledby="evTimeT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="evTimeT">
                  Ending{' '}
                  <em>soonest.</em>
                </h2>
                <p className="mch-sec-sub">Open a row for its details and rewards.</p>
              </div>
              <div className="gi-tray gi-tray--sm" role="tablist" aria-label="Server">
                <button {...srv('asia')} role="tab">Asia</button>
                {' '}
                <button {...srv('america')} role="tab">NA</button>
                {' '}
                <button {...srv('europe')} role="tab">EU</button>
              </div>
            </header>
            {data === null ? <><div className="gi-tray ae-lanes" data-gk=""><span className="gi-tab">All</span></div><Wait n={9} /></> : data && data.items.length ? <Board items={data.items} /> : <Failed />}
          </section>
          <section className="gi-sec" id="theater" aria-labelledby="egTheaterT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="egTheaterT">
                  Imaginarium{' '}
                  <em>Theater.</em>
                </h2>
                <p className="mch-sec-sub">
                  Who and what you need this month.{role ? <> Resets in <Cd as="b" className="ae-nowrap" srv end={role.end} />{role.primos ? <>, up to <b>{role.primos.toLocaleString()}</b> Primogems.</> : '.'}</> : null}
                </p>
              </div>
            </header>
            {data === null ? <Wait n={4} /> : data ? <Theater feed={data.feed} /> : <Failed />}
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
          <p className="gi-note">Times are your server's. Resets are at 04:00 server time, so they move with the server you pick.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Live data: ennead.cc and Project Amber (yatta.moe), refreshed every three hours. Banner history: paimon.moe (MIT License, © 2021 Made Baruna). Theater seasons, enemy pictures and the tips: the Genshin Impact Fandom wiki (CC BY-SA).</p>
        </div>
      </GiMain>
    </div>
  );
}
