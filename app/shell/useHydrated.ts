// False while React is taking over the built HTML, true from then on (and
// straight away on pages opened later by a tab switch). Anything that depends
// on the address's query string waits for it, because the built HTML was made
// without one and React keeps the built markup where the two disagree.
import { useSyncExternalStore } from 'react';

const noop = () => () => {};
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);
