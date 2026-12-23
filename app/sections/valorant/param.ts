// One thing opened by the address (?set=reaver, ?team=2059): a link can carry it and the browser's Back closes it.
import { useLocation } from 'react-router';
import { useHydrated } from '~/shell/useHydrated';

export function useParam(name: string): string {
  const { search } = useLocation();
  return (useHydrated() && new URLSearchParams(search).get(name)) || '';
}
