// Every address of today's site, for now: the page shows inside the new
// shared layout while its body is still the old markup, and its old scripts
// run once it has shown. Each section moves to its own routes when it's
// rebuilt.

import { useEffect } from 'react';
import { data } from 'react-router';
import { LegacyStyles } from '~/legacy/LegacyStyles';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { runLegacyScripts } from '~/legacy/runScripts';
import { AppShell } from '~/shell/AppShell';
import { Raw } from '~/shell/Raw';
import type { LegacyPageData } from '~/legacy/types';
import type { Route } from './+types/page';

export async function loader({ request }: Route.LoaderArgs) {
  const { findPage, loadPage } = await import('~/legacy/load.server');
  const pathname = requestPath(request);
  const page = findPage(pathname);
  if (!page) { console.warn('[page] not found:', request.url); throw data('Not found', { status: 404 }); }
  return loadPage(page);
}

// The page data never changes after the build; Back closing an overlay shouldn't refetch it.
export const shouldRevalidate = () => false;

export function meta({ loaderData }: Route.MetaArgs) {
  return pageMeta(loaderData?.page);
}

export default function Page({ loaderData: d }: Route.ComponentProps) {
  useEffect(() => { runLegacyScripts(d.page.scripts, d.inlineJs); }, [d]);
  return (
    <>
      <LegacyStyles styles={d.page.styles} inlineCss={d.inlineCss} />
      {d.page.jsonLd.map((j, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: j }} />)}
      <AppShell page={d.page} parts={d.parts}>
        <Raw style={{ display: 'contents' }} html={d.content} />
      </AppShell>
      {d.extras && <Raw style={{ display: 'contents' }} html={d.extras} />}
    </>
  );
}
