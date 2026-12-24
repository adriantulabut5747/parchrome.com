// The frame of a Minecraft tool page: the site's banner over the tool. The pages themselves are in the side menu.
import type { ReactNode } from 'react';
import { PageBanner, useNavRow } from '~/shell/PageBanner';

export const TOOL_ART = '/minecrafticons/mc-tools-banner.webp';
/** Each tool's own place, built from the game's blocks and lit like a shader would: scenes/<its address>.webp */
const SCENES = import.meta.glob<string>('./scenes/*.webp', { eager: true, query: '?no-inline', import: 'default' });

/** A tool page: the banner over the tool. `intro` = the banner's line, saying what to do here. */
export function ToolPage({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  const row = useNavRow(), scene = SCENES[`./scenes/${row?.href?.split('/').at(-1)}.webp`];
  return (
    <div className="coc-content">
      <div className="mch">
        <PageBanner title={title} art={scene ? <img className="pb-art" src={scene} alt="" decoding="async" fetchPriority="high" /> : TOOL_ART}>{intro ?? (row?.sub && row.sub + '.')}</PageBanner>
        {children}
      </div>
    </div>
  );
}
