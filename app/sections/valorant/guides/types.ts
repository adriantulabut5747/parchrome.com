// The "how do I play this agent right now" guides on the agent pages, one file per agent. Drawn by AgentGuide.tsx,
// checked by tests/valorant.test.mjs. An agent's page loads only its own (routes/valorant/agent.tsx).
// Numbers are from patch 13.11 (Dec 2026); the 50 second signature abilities came with 13.00.

export type Side = 'A' | 'D';
/** A callout key of that map, or [left%, top%, its name] where the map data has no spot for it. */
export type Place = string | [left: number, top: number, name?: string];
/** `at` is the clip's start second in lineups.json, `from` is where to stand (read off the clip), left out when it can't be seen.
    `text` stands under its site's name on the page, so it doesn't say the site again. */
export interface Clip { at: number; key: string; to: Place; from?: Place; text: string }
/** A set of smokes to drop together, and why. */
export interface Smokes { text: string; at: string[]; why: string }
export interface Guide {
  quick: Array<[lead: string, rest: string]>;
  /** Best ability first. */
  kit: Array<{ key: string; stats: string; yes: string[]; no: string[] }>;
  plan: Record<Side, Array<[when: string, lines: string[]]>>;
  /** Controllers: where to smoke, by map. */
  smokes?: { maps: Record<string, Record<Side, Smokes[]>> };
  clips: Record<string, Record<Side, Clip[]>>;
  /** What the lineups section is called. */
  learn: string;
  team: Array<[who: string, agents: string[], why: string]>;
  /** Jett's line at the top of the guide. */
  jett: string;
}

/** The site a lineup belongs to: where it lands says it, or else its text ("Is anyone coming A?"). */
export const siteOf = (text: string, to?: Place): 'A' | 'B' | 'C' | 'Mid' =>
  ((typeof to === 'string' && /^[abc](?=-)/.exec(to)?.[0].toUpperCase()) || /\b[ABC]\b/.exec(text)?.[0] || 'Mid') as 'A';
