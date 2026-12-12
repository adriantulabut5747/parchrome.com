// /valorant/agents/: every agent.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { AgentsIndex } from '~/sections/valorant/AgentsIndex';
import type { Route } from './+types/agents';

export async function loader() {
  const { loadShell } = await import('~/legacy/load.server');
  const shell = loadShell('/valorant/agents/');
  if (!shell) throw data('Not found', { status: 404 });
  return shell;
}

export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function Agents() {
  return <AgentsIndex />;
}
