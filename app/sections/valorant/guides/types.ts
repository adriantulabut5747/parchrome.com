// The "how do I play this agent right now" guides on the agent pages, one file per agent. Drawn by AgentGuide.tsx,
// checked by tests/valorant.test.mjs. An agent's page loads only its own (routes/valorant/agent.tsx).
// Numbers are from patch 13.11 (Dec 2026); the 50 second signature abilities came with 13.00.

export type Side = 'A' | 'D';
/** A callout key of that map, or [left%, top%] where the map data has no spot for it. */
export type Place = string | [number, number];
/** `at` is the clip's start second in lineups.json, `from` is where to stand (read off the clip), left out when it can't be seen. */
export interface Clip { at: number; key: string; to: Place; from?: Place; text: string }
/** A set of smokes to drop together, and why. */
export interface Smokes { text: string; at: string[]; why: string }
export interface Guide {
  quick: Array<[lead: string, rest: string]>;
  kit: Array<{ key: string; stats: string; yes: string[]; no: string[] }>;
  plan: Record<Side, Array<[when: string, lines: string[]]>>;
  /** Controllers: where to smoke, by map. */
  smokes?: { maps: Record<string, Record<Side, Smokes[]>>; rules: string[] };
  clips: Record<string, Record<Side, Clip[]>>;
  /** What the clips section is called, and in the jump row. */
  learn: [title: string, short: string];
  mind: Array<[lead: string, rest: string]>;
  mistakes: Array<[wrong: string, right: string]>;
  team: Array<[lead: string, rest: string]>;
  say: string[];
  jett: Record<'quick' | 'keys' | 'round' | 'clips' | 'mind', string> & { smokes?: string };
}
