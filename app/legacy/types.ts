// One page of today's site, as scripts/import-old-site.mjs read it.
// Used while a section still shows its old page body inside the new layout.

export type LegacyStyle = { href: string } | { inline: string };
/** One of the page's old scripts, in run order. `inline` names a file in .legacy/js. */
export type LegacyScript = ({ src: string } | { inline: string }) & { module?: boolean };

export interface LegacyPage {
  key: string; // file path without .html, e.g. "valorant/agents"
  path: string; // address, e.g. "/valorant/agents" or "/valorant/"
  title: string;
  description: string;
  themeColor: string | null;
  canonical: string | null;
  meta: Array<{ name: string; content: string } | { property: string; content: string }>;
  bodyClass: string;
  gameNav: string | null; // section key in game-nav.json
  /** An article: what it wears in its game's menu instead (allPages.ts; AppShell picks the side). */
  inGame?: Pick<LegacyPage, 'gameNav' | 'secondary' | 'bottom' | 'more'>;
  styles: LegacyStyle[];
  scripts: LegacyScript[];
  jsonLd: string[]; // structured data from the old <head>
  loader: boolean;
  topBar: boolean;
  secondary: null | {
    className: string;
    leftClass: string;
    leftHtml: string;
    hasCrumbs: boolean;
    hasDivider: boolean;
    hub: null | { off: boolean; label: string };
  };
  sidebar: null | { tripleHeaderHtml: string };
  bottom: null | { off: boolean };
  more: null | { headerClass: string; headerHtml: string; listClass: string; selfBuilt: boolean };
  footer: boolean;
  mainClass: string | null;
  contentFile: string | null;
  extrasFile: string | null;
  partsFile: string;
}

// Page-specific markup that isn't committed (kept in .legacy/).
export interface LegacyParts {
  hubHtml?: string;
  barExtrasHtml?: string;
  bottomHtml?: string;
  moreListHtml?: string;
}

export interface LegacyPageData {
  page: LegacyPage;
  parts: LegacyParts;
  content: string;
  extras: string;
  inlineCss: Record<string, string>;
  inlineJs: Record<string, string>;
}
