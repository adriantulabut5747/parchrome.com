// Any address that isn't one of the site's pages: the not-found page (root.tsx ErrorBoundary).
import { data } from 'react-router';

export default function NotFound(): never {
  throw data('Not found', { status: 404 });
}
