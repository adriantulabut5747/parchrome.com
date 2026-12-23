// The Clash of Clans page headers: the shared banner (~/shell/PageBanner) with the section's one picture.
import type { ReactNode } from 'react';
import { PageBanner } from '~/shell/PageBanner';

const ART = '/clashofclans/tools-header.webp';

/** A tool: `about` is the second half of the small line over the title. */
export const ToolBanner = ({ title, icon, about, children }: { title: string; icon: string; about: string; children: string }) => (
  <PageBanner art={ART} icon={icon} title={title} kicker={['Clash tools', about]} back="/coc/tools/">{children}</PageBanner>
);

/** A Town Hall's layouts or armies: "Page 1 of 2" (#t18Page) and "Did you know?" (coc-dyk.json) are filled by th-layouts.wire.ts. */
export const TownHallBanner = ({ th, kind, icon }: { th: number; kind: 'layouts' | 'armies'; icon: string }) => (
  <PageBanner art={ART} icon={icon} title={`TH${th}\u00a0${kind}`} beside={<span className="pb-page" id="t18Page" hidden />}
    extra={<div className="t18-dyk" id="t18-dyk" role="button" tabIndex={0} hidden>
      <span className="t18-dyk-label">Did you know?</span>
      <div className="t18-dyk-stage" />
    </div>} />
);
