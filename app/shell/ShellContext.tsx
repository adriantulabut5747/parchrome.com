import { createContext, useContext } from 'react';
import type { LegacyPage, LegacyParts } from '~/legacy/types';
import type { SectionNav } from './nav';
import type { SubNav } from './subnav';

export interface ShellState {
  page: LegacyPage;
  parts: LegacyParts;
  current: string; // normalized address, e.g. "/valorant/agents"
  section: string; // the address the list of games marks: current, or the game's home for an article in its menu
  nav: SectionNav | null;
  sub: SubNav | null; // the PC second bar (trail + the section's pages)
  panelHidden: boolean; // PCs: the section's panel is folded away
  togglePanel: () => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  moreOpen: boolean;
  setMoreOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

export const ShellContext = createContext<ShellState | null>(null);

export function useShell(): ShellState {
  const s = useContext(ShellContext);
  if (!s) throw new Error('useShell outside AppShell');
  return s;
}

export const PHONE = '(max-width: 970px)';
export const DESKTOP = '(min-width: 971px)';
export const isPhone = () => typeof window !== 'undefined' && window.matchMedia(PHONE).matches;
