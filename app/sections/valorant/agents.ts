// The agents, as scripts/import-valorant.mjs wrote them from today's site.
import data from '~/data/valorant/agents.json';

export interface Ability { key: string; kind: string; name: string; html: string }
export interface Agent {
  i: number; name: string; slug: string; role: string; c1: string; c2: string;
  released: string; patch: string; act: string; number: string;
  realName: string; origin: string; voice: string; codename: string; bio: string;
  portraitHeight: number; abilities: Ability[];
}

export const ROLES = ['Duelist', 'Initiator', 'Controller', 'Sentinel'] as const;
export const agents = data.agents as Agent[]; // release order
export const roleText = data.roles as Record<string, string>;
export const starters = data.starters as string[];
export const cardVersion = data.cardVersion;
export const agentBySlug = new Map(agents.map(a => [a.slug, a]));

export const pic = (file: string) => `/images/valorant/agents/${file}`;
