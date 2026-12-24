const line = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
export const Arrow = () => <svg width="16" height="16" viewBox="0 0 24 24" strokeWidth="2.2" {...line}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const Search = () => <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2" {...line}><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>;
export const Next = () => <svg width="14" height="14" viewBox="0 0 24 24" strokeWidth="2.4" {...line}><path d="M9 5l7 7-7 7" /></svg>;
export const Check = () => <svg width="16" height="16" viewBox="0 0 24 24" strokeWidth="2.6" {...line}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
