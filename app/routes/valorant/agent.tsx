// /valorant/agents/<agent>: one agent's page. The loader hands over this agent's guide only.
import { data, type ShouldRevalidateFunctionArgs } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { AgentPage } from '~/sections/valorant/AgentPage';
import { agentBySlug } from '~/sections/valorant/agents';
import type { Route } from './+types/agent';

export async function loader({ params }: Route.LoaderArgs) {
  const { loadShell } = await import('~/legacy/load.server');
  const shell = agentBySlug.has(params.slug) && loadShell(`/valorant/agents/${params.slug}`);
  if (!shell) throw data('Not found', { status: 404 });
  const { guides } = await import('~/sections/valorant/guides/index');
  return { ...shell, guide: guides[params.slug] };
}

export const shouldRevalidate = ({ currentParams, nextParams }: ShouldRevalidateFunctionArgs) => currentParams.slug !== nextParams.slug;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function Agent({ params, loaderData }: Route.ComponentProps) {
  return <AgentPage a={agentBySlug.get(params.slug)!} guide={loaderData.guide} />;
}
