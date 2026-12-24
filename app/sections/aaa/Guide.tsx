// A guide: short parts to read, the list of them beside it on a PC. Inside a part, plain <p>, <ul>, <ol>, <h3> and <table>
// get the page's type, and any shared part (PuzzleCard, Missable, VideoAt, Btn) fits between them.
import type { ReactNode } from 'react';
import { Page, type PageProps } from './ui';

export interface GuidePart { id: string; title: string; body: ReactNode }
export const Guide = ({ parts, lead, after, ...page }: Omit<PageProps, 'children' | 'hero'> & { parts: readonly GuidePart[]; /** The answer in short, before the parts. */ lead?: ReactNode; after?: ReactNode }) => (
  <Page {...page}>
    <div className="aa-guide">
      <nav className="aa-toc" aria-label="On this page"><b>On this page</b><ol>{parts.map(p => <li key={p.id}><a href={'#' + p.id}>{p.title}</a></li>)}</ol></nav>
      <article className="aa-read">
        {lead && <div className="aa-lead">{lead}</div>}
        {parts.map(p => <section key={p.id} id={p.id}><h2>{p.title}</h2>{p.body}</section>)}
      </article>
    </div>
    {after}
  </Page>
);
