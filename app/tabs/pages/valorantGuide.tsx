// The frame every Valorant guide shares: banner, author, contents, summary and the links at the end (the classes are
// articles.css's). The guides are the articles__valorant__*.tsx files beside it. mlGuide.tsx uses it for Mobile Legends,
// articles__call-of-duty-mobile__*.tsx use it as it is.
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
  /** ext: the icons' file type, .svg unless the game's are pictures. */
  game?: string; icons?: string; ext?: string;
}

export function Guide({ title, pic, alt, mins, toc, summary, more, children, end, game = 'Valorant', icons = '/icons/valorant-nav/', ext = '.svg' }: GuideProps) {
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
          {more.map(m => <a key={m.href} href={u(m.href)}><img src={u(`${icons}${m.icon}${ext}`)} alt="" loading="lazy" />{m.name}<span>{m.text}</span></a>)}
        </div>
      </aside>
    </article>
  );
}

/** A link in the text to one of our tools, with its icon. */
export const Tool = ({ href, icon, children }: { href: string; icon: string; children: ReactNode }) =>
  <a className="ap-tool" href={u(href)}><img src={u(`/icons/valorant-nav/${icon}.svg`)} alt="" loading="lazy" />{children}</a>;

export const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="ap-table"><table>
    <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{j ? c : <strong>{c}</strong>}</td>)}</tr>)}</tbody>
  </table></div>
);
export const Start = ({ steps }: { steps: string[] }) => <div className="ap-note"><b>Quick Start</b>{' '}<ol>{steps.map(s => <li key={s}>{s}</li>)}</ol></div>;
/** A picture with one plain line under it. A phone screenshot is 20:9, so the frame is too. */
export const Fig = ({ src, alt, children }: { src: string; alt: string; children: string }) =>
  <figure className="ap-fig"><img src={u(src)} width="1600" height="720" alt={alt} loading="lazy" decoding="async" /><figcaption>{children}</figcaption></figure>;
/** A link in the text to one of our pages: plain words, no icon or box (Adrian, Dec 23 2026). */
export const To = ({ href, children }: { href: string; children: ReactNode }) => <a href={u(href)}>{children}</a>;
