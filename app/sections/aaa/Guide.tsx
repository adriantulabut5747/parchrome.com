// A guide: short parts to read, the list of them beside it on a PC. Inside a part, plain <p>, <ul>, <ol>, <h3> and <table>
// get the page's type, and any shared part (PuzzleCard, Missable, VideoAt, Btn) fits between them.
import type { ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { Page, type PageProps } from './ui';

export interface GuidePart { id: string; title: string; body: ReactNode; /** A painted icon beside the title: its address. */ icon?: string; /** A wide official picture under the title. */ pic?: string }
const sign = (icon?: string) => icon && <img src={withBase(icon)} alt="" width="48" height="48" decoding="async" />;
export const Guide = ({ parts, lead, after, ...page }: Omit<PageProps, 'children' | 'hero'> & { parts: readonly GuidePart[]; /** The answer in short, before the parts. */ lead?: ReactNode; after?: ReactNode }) => (
  <Page {...page}>
    <div className="aa-guide">
      <nav className="aa-toc" aria-label="On this page"><b>On this page</b><ol>{parts.map(p => <li key={p.id}><a href={'#' + p.id}>{sign(p.icon)}{p.title}</a></li>)}</ol></nav>
      <article className="aa-read">
        {lead && <div className="aa-lead">{lead}</div>}
        {parts.map(p => <section key={p.id} id={p.id}><h2>{sign(p.icon)}{p.title}</h2>{p.pic && <img className="aa-part-p" src={withBase(p.pic)} alt="" loading="lazy" decoding="async" />}{p.body}</section>)}
      </article>
    </div>
    {after}
  </Page>
);
