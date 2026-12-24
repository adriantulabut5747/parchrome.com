// The loader of every Triple A page: the shared layout's settings for its address (from app/legacy/added.json). A route file
// writes: export { loader } from '../aaa/page.server';
import { data } from 'react-router';
import { loadShell } from '~/legacy/load.server';
import { requestPath } from '~/legacy/requestPath';

export async function loader({ request }: { request: Request }) {
  const shell = loadShell(requestPath(request));
  if (!shell) throw data('Not found', { status: 404 });
  return shell;
}
