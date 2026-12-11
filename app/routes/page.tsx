// Every address of today's site, for now: the page shows inside the new
// shared layout while its body is still the old markup, and its old scripts
// run once it has shown. Each section moves to its own routes when it's
// rebuilt.

import { useEffect } from 'react';
import { data } from 'react-router';
import { runLegacyScripts } from '~/legacy/runScripts';
import { AppShell } from '~/shell/AppShell';
import { withBase } from '~/shell/paths';
import { Raw } from '~/shell/Raw';
import type { LegacyPageData } from '~/legacy/types';
import type { Route } from './+types/page';

export async function loader({ request }: Route.LoaderArgs) {
  const { findPage, loadPage } = await import('~/legacy/load.server');
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  let pathname = decodeURIComponent(new URL(request.url).pathname);
  if (base && pathname.startsWith(base)) pathname = pathname.slice(base.length) || '/';
  // Client navigations ask for "<address>.data" ("/_root.data" for the home page).
  if (pathname.endsWith('.data')) pathname = pathname.slice(0, -5).replace(/\/(_root|_)$/, '/');
  const page = findPage(pathname);
  if (!page) { console.warn('[page] not found:', request.url); throw data('Not found', { status: 404 }); }
  return loadPage(page);
}

// The page data never changes after the build; Back closing an overlay shouldn't refetch it.
export const shouldRevalidate = () => false;

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: 'Page not found | Parchrome' }];
  const p = loaderData.page;
  return [
    { title: p.title },
    { name: 'description', content: p.description },
    ...(p.themeColor ? [{ name: 'theme-color', content: p.themeColor }] : []),
    ...p.meta,
    ...(p.canonical ? [{ tagName: 'link', rel: 'canonical', href: p.canonical }] : []),
  ];
}

/** The old page's stylesheets and inline styles, in its own order, after the shared one. */
function LegacyStyles({ d }: { d: LegacyPageData }) {
  return <>
    {d.page.styles.map((s, i) => 'href' in s
      ? (s.href.endsWith('/11layout.css') ? null
        : <link key={i} rel="stylesheet" href={s.href.startsWith('/') ? withBase(s.href) : s.href} precedence="page" />)
      : <style key={i} href={'inline-' + s.inline} precedence="page">{d.inlineCss[s.inline]}</style>)}
  </>;
}

export default function Page({ loaderData: d }: Route.ComponentProps) {
  useEffect(() => { runLegacyScripts(d.page.scripts, d.inlineJs); }, [d]);
  return (
    <>
      <LegacyStyles d={d} />
      {d.page.jsonLd.map((j, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: j }} />)}
      <AppShell page={d.page} parts={d.parts}>
        <Raw style={{ display: 'contents' }} html={d.content} />
      </AppShell>
      {d.extras && <Raw style={{ display: 'contents' }} html={d.extras} />}
    </>
  );
}
