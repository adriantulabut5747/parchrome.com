// The rest of a Triple A route: export { meta, shouldRevalidate } from '../aaa/page';
import { pageMeta } from '~/legacy/meta';
import type { LegacyPage } from '~/legacy/types';

export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: { loaderData?: unknown }) => pageMeta((loaderData as { page?: LegacyPage } | undefined)?.page);

/** True for every page under a game's address. For GameLayout's isRebuilt. */
export const under = (home: string) => (path: string) => { const p = path.toLowerCase(); return p === home || p.startsWith(home + '/'); };
