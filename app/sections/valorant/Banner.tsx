// The top of every Valorant page except the lobby: the site's banner (~/shell/PageBanner) with an agent or a picture in it.
import type { ReactNode } from 'react';
import { PageBanner } from '~/shell/PageBanner';
import { u, vars } from './format';

/** `agent` on their `color`, or a wide `photo` in their place; `extra` goes under the line. The icon is the menu's unless given. */
export function Banner({ title, icon, agent, color, photo, extra, children }: {
  title: ReactNode; icon?: string; agent?: string; color?: string; photo?: string; extra?: ReactNode; children: ReactNode;
}) {
  return (
    <PageBanner title={title} icon={icon} extra={extra}
      art={photo || <img className="pb-art vb-agent" src={u(`/images/valorant/agents/${agent}.webp`)} style={vars({ '--ac': color! })} alt="" decoding="async" fetchPriority="high" />}>
      {children}
    </PageBanner>
  );
}
