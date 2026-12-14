// What every tab page's route module (pages/, written by scripts/tabs-to-react.mjs) shares: its title
// and description (its data comes from loader.server.ts).
import { pageMeta } from '~/legacy/meta';
import type { LegacyPage, LegacyParts } from '~/legacy/types';

export const tabMeta = (d: { page: LegacyPage; parts?: LegacyParts } | undefined) => pageMeta(d?.page);
