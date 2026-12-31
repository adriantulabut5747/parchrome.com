// The old game or the Definitive Edition: picked once, and every San Andreas page with a difference follows.
import { Seg, useStored } from '~/sections/aaa';
import type { Version } from './cheatList';

export const useVersion = () => useStored<Version>('pc-gta-sa-version', 'de');
export function VersionSeg() {
  const [v, set] = useVersion();
  return <Seg label="Which San Andreas" items={[['de', 'Definitive Edition'], ['og', 'Original']] as const} value={v} pick={set} />;
}
