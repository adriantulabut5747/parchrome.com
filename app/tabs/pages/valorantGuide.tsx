// The frame every Valorant guide shares: banner, author, contents, summary and the links at the end (the classes are
// articles.css's). The guides are the articles__valorant__*.tsx files beside it. mlGuide.tsx uses it for Mobile Legends.
import type { ReactNode } from 'react';
import { u } from '~/sections/valorant/format';

export interface GuideProps {
  title: string; pic: string; alt: string; mins: number;
  toc: Array<[id: string, name: string]>;
  summary: string[];
  more: Array<{ href: string; icon: string; name: string; text: string }>;
  children: ReactNode;
  /** The last line, under the summary. */
  end?: string;
  game?: string; icons?: string;
}

export function Guide({ title, pic, alt, mins, toc, summary, more, children, end, game = 'Valorant', icons = '/icons/valorant-nav/' }: GuideProps) {
  return (
    <article className="ap">
      <div className="ap-banner">
        <img src={u(pic)} width="1600" height="900" alt={alt} decoding="async" fetchPriority="high" />{' '}
        <span className="ap-tag">Guide</span>
      </div>
      <header className="ap-header">
        <div className="ap-author">
          <img className="ap-avatar" src={u('/icons/parcore-avatar.webp')} alt="Parcore" width="96" height="96" decoding="async" />{' '}
          <dl><dt>Written by</dt><dd>Parcore</dd><dt>Published</dt><dd><time dateTime="2026-12">Dec 2026</time></dd></dl>
        </div>
        <div className="ap-heading"><h1>{title}</h1><p className="ap-read">{mins} min read{game !== 'Valorant' && ' · Updated for 2026'}</p></div>
      </header>
      <details className="ap-toc" id="apToc">
        <summary>Table of contents</summary>
        <div className="ap-toc-label">Table of contents</div>
        <ol>{[...toc, ['summary', 'Summary']].map(([id, name]) => <li key={id}><a href={'#' + id}>{name}</a></li>)}</ol>
      </details>
      <div className="ap-body">
        {children}
        <div className="ap-summary" id="summary"><b>Summary</b>{' '}<ul>{summary.map(s => <li key={s}>{s}</li>)}</ul></div>
        {end && <p>{end}</p>}
      </div>
      <aside className="ap-more">
        <h2>More for {game}</h2>
        <div className="ap-more-list">
          {more.map(m => <a key={m.href} href={u(m.href)}><img src={u(`${icons}${m.icon}.svg`)} alt="" loading="lazy" />{m.name}<span>{m.text}</span></a>)}
        </div>
      </aside>
    </article>
  );
}

/** A link in the text to one of our tools, with its icon. */
export const Tool = ({ href, icon, children }: { href: string; icon: string; children: ReactNode }) =>
  <a className="ap-tool" href={u(href)}><img src={u(`/icons/valorant-nav/${icon}.svg`)} alt="" loading="lazy" />{children}</a>;
