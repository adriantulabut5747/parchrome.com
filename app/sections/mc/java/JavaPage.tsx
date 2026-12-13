// The frame every /minecraft/java/ page shares: the Java banner with its section tabs over the page's own bands.
import type { ReactNode } from 'react';
import { Hero } from '../Hero';

const JAVA_BG: [string, number, number] = ['/minecrafticons/mc-java-banner.jpg', 736, 414];

export function JavaPage({ sub, sora, bg = JAVA_BG, children }: { sub: string; sora?: boolean; bg?: [string, number, number]; children: ReactNode }) {
  return (
    <div className="coc-content">
      <div className="mch">
        <Hero title="Minecraft" sub={sub} sora={sora} bg={bg} tabs="Java sections" />
        {children}
      </div>
    </div>
  );
}
