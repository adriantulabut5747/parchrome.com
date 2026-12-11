import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useMatches } from 'react-router';
import type { LegacyPageData } from '~/legacy/types';
import { withBase } from '~/shell/paths';
import shellCss from '~/styles/shell.css?url';
import type { Route } from './+types/root';

export function Layout({ children }: { children: React.ReactNode }) {
  const d = useMatches().map(m => m.loaderData as LegacyPageData | undefined).find(x => x && x.page);
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href={withBase('/icons/parchrome-favicon-32.png')} sizes="32x32" type="image/png" />
        <link rel="icon" href={withBase('/icons/parchrome-favicon.svg')} type="image/svg+xml" />
        <link rel="apple-touch-icon" href={withBase('/icons/parchrome-touch-180.png')} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <Meta />
        <link rel="stylesheet" href={shellCss} precedence="shell" />
        <Links />
      </head>
      <body className={d?.page.bodyClass || undefined} data-game-nav={d?.page.gameNav || undefined}>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function HydrateFallback() {
  return null;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main style={{ padding: 32, color: '#eee', fontFamily: 'system-ui, sans-serif', visibility: 'visible' }}>
      <h1>{notFound ? 'Page not found' : 'Something went wrong'}</h1>
      <p><a href={withBase('/')} style={{ color: '#8ab4ff' }}>Back to Parchrome</a></p>
      {!notFound && import.meta.env.DEV && error instanceof Error && <pre>{error.stack}</pre>}
    </main>
  );
}
