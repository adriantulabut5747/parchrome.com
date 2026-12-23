// The frame every /minecraft/java/ page shares: the banner with its section tabs over the page's own bands.
import type { ReactNode } from 'react';
import { Hero } from '../Hero';

export function JavaPage({ title, art, children }: { title: string; art?: string; children: ReactNode }) {
  return (
    <div className="coc-content">
      <div className="mch">
        <Hero title={`Minecraft ${title}`} art={art} tabs="Java sections" />
        {children}
      </div>
    </div>
  );
}
