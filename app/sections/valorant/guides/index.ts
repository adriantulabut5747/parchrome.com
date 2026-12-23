import { breach } from './breach';
import { brimstone } from './brimstone';
import { fade } from './fade';
import { gekko } from './gekko';
import { kayo } from './kay-o';
import { skye } from './skye';
import { sova } from './sova';
import { tejo } from './tejo';
import type { Guide } from './types';

/** By agent slug. */
export const guides: Record<string, Guide> = { breach, brimstone, fade, gekko, 'kay-o': kayo, skye, sova, tejo };
