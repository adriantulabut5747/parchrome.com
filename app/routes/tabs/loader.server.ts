// The data of a tab page, read at build time (see page.ts).
import { data } from 'react-router';
import { findPage, loadPage } from '~/legacy/load.server';
import { requestPath } from '~/legacy/requestPath';

export function tabLoader(request: Request) {
  const page = findPage(requestPath(request));
  if (!page) throw data('Not found', { status: 404 });
  const { parts } = loadPage(page);
  return { page, parts };
}
