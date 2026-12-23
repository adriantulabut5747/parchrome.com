// Any address that isn't one of the site's pages: a player's or clan's own address opens their page, the rest
// get the not-found page (root.tsx ErrorBoundary). Thrown from the loader: thrown while drawing, a 404 reads as a crash.
import { data, replace } from 'react-router';
import { requestPath } from '~/legacy/requestPath';
import { profileAddress } from '~/sections/profileAddress';
import type { Route } from './+types/notfound';

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  const url = new URL(request.url);
  const to = profileAddress(requestPath(request), url.search);
  if (to) throw replace(to + location.hash);
  throw data('Not found', { status: 404 });
}

export default function NotFound() {
  return null;
}
