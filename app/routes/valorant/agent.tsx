// /valorant/agents/<agent>: one agent's page.
import { data, type ShouldRevalidateFunctionArgs } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { AgentPage } from '~/sections/valorant/AgentPage';
import { agentBySlug } from '~/sections/valorant/agents';
import type { Route } from './+types/agent';

export async function loader({ params }: Route.LoaderArgs) {
  const { loadShell } = await import('~/legacy/load.server');
  const shell = agentBySlug.has(params.slug) && loadShell(`/valorant/agents/${params.slug}`);
  if (!shell) throw data('Not found', { status: 404 });
  return shell;
}

export const shouldRevalidate = ({ currentParams, nextParams }: ShouldRevalidateFunctionArgs) => currentParams.slug !== nextParams.slug;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function Agent({ params }: Route.ComponentProps) {
  return <AgentPage a={agentBySlug.get(params.slug)!} />;
}
