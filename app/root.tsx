import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useMatches } from 'react-router';
import type { LegacyPageData } from '~/legacy/types';
import { withBase } from '~/shell/paths';
import shellCss from '~/styles/shell.css?url';
import type { Route } from './+types/root';

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
// Only for a sub-path build (GitHub Pages test site): today's scripts still write root addresses
// ("/icons/x.png", fetch("/articles.json")), so put the base in front of them as they appear.
const FETCH_SHIM = `(function(){var b=${JSON.stringify(BASE)},f=window.fetch;
function fix(u){return typeof u==='string'&&u.charAt(0)==='/'&&u.charAt(1)!=='/'&&u!==b&&u.indexOf(b+'/')!==0?b+u:u}
window.fetch=function(u,o){return f.call(this,fix(u),o)};
var A=['src','href','srcset','poster'];
function el(n){if(n.nodeType!==1)return;for(var i=0;i<A.length;i++){var v=n.getAttribute(A[i]);if(v){var w=A[i]==='srcset'?v.split(',').map(function(p){p=p.trim();return fix(p)}).join(', '):fix(v);if(w!==v)n.setAttribute(A[i],w)}}
var s=n.getAttribute('style');if(s&&s.indexOf('url(')>-1){var t=s.replace(/(url\\(\\s*["']?)(\\/[^"')]*)/g,function(_,a,p){return a+fix(p)});if(t!==s)n.setAttribute('style',t)}}
function tree(n){if(n.nodeType!==1)return;el(n);var q=n.querySelectorAll('[src],[href],[srcset],[poster],[style*="url("]');for(var i=0;i<q.length;i++)el(q[i])}
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='attributes')el(m.target);else for(var j=0;j<m.addedNodes.length;j++)tree(m.addedNodes[j])}}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:A})})()`;

// Every tap on an on-page link (#part) gets the router's one shared key, "default", so on phones it opened at the spot left on the page before.
const scrollKey = (l: { key: string; hash: string }) => (l.hash && l.key === 'default' ? 'part' + Date.now() : l.key);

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
        {/* a sub-path build (the GitHub Pages test site): today's scripts fetch root addresses like
            /articles.json, so they get the base path put in front */}
        {BASE && <script dangerouslySetInnerHTML={{ __html: FETCH_SHIM }} />}
        <Meta />
        <link rel="stylesheet" href={shellCss} precedence="shell" />
        <Links />
      </head>
      <body className={d?.page.bodyClass || undefined} data-game-nav={d?.page.gameNav || undefined}>
        {children}
        <ScrollRestoration getKey={scrollKey} />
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
    <main style={{ position: 'fixed', inset: 0, padding: 32, background: 'inherit', color: '#eee', fontFamily: 'system-ui, sans-serif', visibility: 'visible' }}>
      <h1>{notFound ? 'Page not found' : 'Something went wrong'}</h1>
      <p><a href={withBase('/')} style={{ color: '#8ab4ff' }}>Back to Parchrome</a></p>
      {!notFound && import.meta.env.DEV && error instanceof Error && <pre>{error.stack}</pre>}
    </main>
  );
}
