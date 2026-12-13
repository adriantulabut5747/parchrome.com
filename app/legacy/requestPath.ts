// The site address a loader was asked for: without the base path, and for a
// client navigation's "<address>.data" request, the address itself.
export function requestPath(request: Request): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  let pathname = decodeURIComponent(new URL(request.url).pathname);
  if (base && pathname.startsWith(base)) pathname = pathname.slice(base.length) || '/';
  if (pathname.endsWith('.data')) pathname = pathname.slice(0, -5).replace(/\/(_root|_)$/, '/');
  return pathname;
}
