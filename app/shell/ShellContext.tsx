import { createContext, useContext } from 'react';
import type { LegacyPage, LegacyParts } from '~/legacy/types';
import type { SectionNav } from './nav';

export interface ShellState {
  page: LegacyPage;
  parts: LegacyParts;
  current: string; // normalized address, e.g. "/valorant/agents"
  nav: SectionNav | null;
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
