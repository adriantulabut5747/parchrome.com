// The frame every /minecraft/java/ page shares: the banner, with one line saying what's here, over the page's own column.
import type { ReactNode } from 'react';
import { PageBanner } from '~/shell/PageBanner';
import './java.css';

export function JavaPage({ title, line, art, icon, children }: { title: string; line: string; art: string; icon?: string; children: ReactNode }) {
  return (
    <div className="coc-content">
      <div className="mch">
        <PageBanner title={title} icon={icon} art={art}>{line}</PageBanner>
        <div className="mr">{children}</div>
      </div>
    </div>
  );
}
