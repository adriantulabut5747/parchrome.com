// The line icons the Clash Royale pages share. Lucide (ISC).
const PATHS = {
  glass: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.500 4.500" /></>,
  filter: <path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4" />,
  down: <path d="m6 9 6 6 6-6" />,
  prev: <path d="m15 6-6 6 6 6" />,
  next: <path d="m9 6 6 6-6 6" />,
  copy: <><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M4 16a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1" /></>,
  pen: <><path d="M12 20h9" /><path d="M16.500 3.500a2.120 2.120 0 0 1 3 3L7 19l-4 1 1-4Z" /></>,
  share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.590 13.510l6.830 3.980M15.410 6.510l-6.820 3.980" /></>,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  check: <path d="m5 12.500 4.500 4.500L19 7.500" />,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  dot: <circle cx="12" cy="12" r="2" />,
  bin: <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />,
};
export const Icon = ({ d }: { d: keyof typeof PATHS }) => <svg viewBox="0 0 24 24" className="rd-i" aria-hidden="true">{PATHS[d]}</svg>;
