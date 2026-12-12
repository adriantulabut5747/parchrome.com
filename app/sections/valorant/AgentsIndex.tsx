// /valorant/agents/: the roster, the release timeline, the table, the roles
// and how to unlock. Same markup as index_page() in scripts/valorant-agents.py;
// the role tray, search, order and table sorting were valorant-agents.js.

import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useHydrated } from '~/shell/useHydrated';
import { AGENT_ICON, AgentCard, AgentIcon, RoleImg } from './AgentBits';
import { agents, ROLES, roleText, starters, type Agent } from './agents';
import { Banner } from './Banner';
import { day, patchText, u, vars } from './format';
import { Section } from './Section';

const newest = agents[agents.length - 1];
const byRole = Object.fromEntries(ROLES.map(r => [r, agents.filter(a => a.role === r)])) as Record<string, Agent[]>;
const years = agents.reduce<Record<string, Agent[]>>((m, a) => ((m[a.released.slice(0, 4)] ||= []).push(a), m), {});
const byName = new Map(agents.map(a => [a.name, a]));

type Order = 'new' | 'old' | 'az';
const ORDERS: Record<Order, (a: Agent, b: Agent) => number> = {
  new: (a, b) => b.i - a.i,
  old: (a, b) => a.i - b.i,
  az: (a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()),
};

// The table: each column's sort value, as the page's data-v attributes had them.
const NA = '~'; // "not revealed": always last, whichever way the column runs
const COLUMNS: Array<{ label: string; value: (a: Agent) => string | number }> = [
  { label: '#', value: a => a.i },
  { label: 'Agent', value: a => a.name.toLowerCase() },
  { label: 'Role', value: a => a.role },
  { label: 'Real name', value: a => a.realName || NA },
  { label: 'Origin', value: a => a.origin || NA },
  { label: 'Released', value: a => a.i },
  { label: 'Patch', value: a => a.i },
];

/** A cell's sort value, as the page's data-v had it. */
const v = (col: number, a: Agent) => String(COLUMNS[col].value(a));

export function AgentsIndex() {
  const location = useLocation();
  const navigate = useNavigate();
  const hydrated = useHydrated();
  const roleParam = (hydrated && new URLSearchParams(location.search).get('role')) || '';
  const role = ROLES.some(r => r.toLowerCase() === roleParam) ? roleParam : '';
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState<Order>('new');
  const [tableSort, setTableSort] = useState<{ col: number; dir: 1 | -1 }>({ col: 0, dir: 1 });

  const words = query.trim().toLowerCase();
  const shows = (a: Agent) => (!role || a.role.toLowerCase() === role) && (!words || a.name.toLowerCase().includes(words));
  const cards = useMemo(() => agents.slice().sort(ORDERS[order]), [order]);
  const rows = useMemo(() => {
    const { col, dir } = tableSort;
    const val = COLUMNS[col].value;
    const num = agents.every(a => !isNaN(Number(val(a))));
    return agents.slice().sort((a, b) => {
      const x = val(a), y = val(b);
      if ((x === NA) !== (y === NA)) return x === NA ? 1 : -1;
      return dir * (num ? Number(x) - Number(y) : String(x).localeCompare(String(y)));
    });
  }, [tableSort]);
  const shown = agents.filter(shows).length;

  const pickRole = (r: string) => {
    const p = new URLSearchParams(location.search);
    if (r) p.set('role', r); else p.delete('role');
    const qs = p.toString();
    navigate({ search: qs ? '?' + qs : '', hash: location.hash }, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <Banner kicker="Valorant" title="Agents"
        text={`All ${agents.length} agents: every ability, role and release date, from the closed beta to ${newest.name}.`}
        color={newest.c1} art={`/images/valorant/agents/${newest.slug}.webp`} icon="/icons/valorant-nav/agents.webp" iconClass="va-ico-pic"
        facts={[
          { label: 'Agents', value: String(agents.length), sub: `${ROLES.length} roles` },
          { label: 'Newest', value: newest.name, sub: `${day(newest.released)} · ${patchText(newest.patch)}` },
          { label: 'Free from the start', value: String(starters.length), sub: 'Starter agents' },
        ]} />

      <Section id="vaRosterTitle" title="The roster"
        jett="Every agent, newest first, with the day they dropped. Click a card for their abilities and file. Pick me, obviously.">
        <div className="va-bar">
          <label className="lb-search va-find" htmlFor="vaQ">
            <input className="lb-search-input" id="vaQ" type="search" placeholder="Find an agent" autoComplete="off" spellCheck={false} maxLength={20}
              value={query} onChange={e => setQuery(e.target.value)} />
            <span className="lb-search-btn" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" /><line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </span>
          </label>
          <div className="gs-seg" id="vaSort" role="group" aria-label="Order">
            {(['new', 'old', 'az'] as Order[]).map(o => (
              <button key={o} type="button" data-sort={o} aria-pressed={order === o} onClick={() => setOrder(o)}>
                {{ new: 'Newest', old: 'Oldest', az: 'A-Z' }[o]}
              </button>
            ))}
          </div>
        </div>
        {/* The role tray sits under the search and order row (Adrian, Nov 1 2026); it filters the table too. */}
        <div className="cb-tabs va-roster-tabs" id="vaTabs" role="tablist" aria-label="Roles">
          <button type="button" role="tab" data-role="" aria-selected={role === ''} onClick={() => pickRole('')}>
            {AGENT_ICON}All<span className="cb-n">{agents.length}</span>
          </button>
          {ROLES.map(r => (
            <button key={r} type="button" role="tab" data-role={r.toLowerCase()} aria-selected={role === r.toLowerCase()} onClick={() => pickRole(r.toLowerCase())}>
              <RoleImg role={r} size={18} />{r}s<span className="cb-n">{byRole[r].length}</span>
            </button>
          ))}
        </div>
        <div className="va-grid" id="vaGrid">
          {cards.map(a => <AgentCard key={a.slug} a={a} newest={a === newest} hidden={!shows(a)} />)}
        </div>
        <p className="va-none" id="vaNone" hidden={shown > 0}>No agent by that name. Yet.</p>
      </Section>

      <Section id="vaYearsTitle" title="Release timeline"
        jett={`How the roster grew, year by year: ${years['2020'].length} agents in 2020, then a few each year. Taller column, busier year. Still none faster than me.`}>
        <div className="va-years" style={vars({ '--years': Object.keys(years).length })}>
          {Object.entries(years).map(([y, list]) => (
            <div key={y} className="va-yr" style={vars({ '--n': list.length })}>
              <div className="va-yr-list">
                {list.slice().reverse().map(a => (
                  <a key={a.slug} className="va-yr-a" href={u(`/valorant/agents/${a.slug}`)} data-role={a.role.toLowerCase()} style={vars({ '--ac': a.c1 })}>
                    <AgentIcon a={a} size={32} /><span><b>{a.name}</b><small>{day(a.released)}</small></span>
                  </a>
                ))}
              </div>
              <div className="va-yr-foot"><b>{y}</b><small>{list.length} agent{list.length > 1 ? 's' : ''}</small></div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="vaTableTitle" title="Every agent in one table"
        jett="Real names, home towns, release days and patches, side by side. Click a column to sort it. Homework, but fast.">
        <div className="gs-table-wrap">
          <table className="gs-table va-table" id="vaTable">
            <caption className="gs-sr">All Valorant agents</caption>
            <thead>
              <tr>
                {COLUMNS.map((c, n) => (
                  <th key={c.label} scope="col" aria-sort={tableSort.col === n ? (tableSort.dir > 0 ? 'ascending' : 'descending') : undefined}>
                    <button type="button" data-col={n}
                      onClick={() => setTableSort(s => ({ col: n, dir: s.col === n && s.dir > 0 ? -1 : 1 }))}>{c.label}</button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(a => (
                <tr key={a.slug} data-role={a.role.toLowerCase()} data-name={a.name.toLowerCase()} hidden={!shows(a)}>
                  <td data-v={v(0, a)}>{a.i}</td>
                  <td data-v={v(1, a)}><a className="va-t-agent" href={u(`/valorant/agents/${a.slug}`)}><AgentIcon a={a} size={32} /><b>{a.name}</b></a></td>
                  <td data-v={v(2, a)}><span className="va-t-role"><RoleImg role={a.role} size={16} />{a.role}</span></td>
                  <td data-v={v(3, a)}>{a.realName || <small>Not revealed</small>}</td>
                  <td data-v={v(4, a)}>{a.origin || <small>Not revealed</small>}</td>
                  <td data-v={v(5, a)}>{day(a.released)}</td>
                  <td data-v={v(6, a)}>{a.patch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="vaRolesTitle" title="The four roles"
        jett="Duelists take fights, Initiators open them, Controllers block sight lines and Sentinels hold the ground. Riot's own words below. Duelist is the fun one.">
        <div className="va-roles">
          {ROLES.map(r => (
            <article key={r} className="va-rolebox">
              <header>
                <span className="va-rolebox-ico"><RoleImg role={r} size={30} /></span>
                <h3>{r}s<small>{byRole[r].length} agents</small></h3>
              </header>
              <p>{roleText[r]}</p>
              <div className="va-faces">
                {byRole[r].map(a => (
                  <a key={a.slug} href={u(`/valorant/agents/${a.slug}`)} title={a.name} style={vars({ '--ac': a.c1 })}>
                    <AgentIcon a={a} size={44} /><span>{a.name}</span>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="vaUnlockTitle" title="How to unlock agents" last
        jett="Five agents are free from day one, the rest cost VP, Kingdom Credits or a token. I'm one of the free five. You're welcome.">
        <div className="va-unlock">
          <div className="va-starters">
            <h3>Free from your first match</h3>
            <div className="va-faces va-faces--big">
              {starters.map(n => byName.get(n)).filter((a): a is Agent => !!a).map(a => (
                <a key={a.slug} href={u(`/valorant/agents/${a.slug}`)} style={vars({ '--ac': a.c1 })}>
                  <AgentIcon a={a} size={56} /><b>{a.name}</b><small>{a.role}</small>
                </a>
              ))}
            </div>
          </div>
          <ol className="ct-steps">
            <li>Every other agent costs 1,000 VP, 8,000 Kingdom Credits or 1 Free Agent Token in the Agent Store, and stays yours for good.</li>
            <li>The Basic Training event gives up to 2 Free Agent Tokens to new players.</li>
            <li>A new agent has a 28-day recruitment event from launch: earn 200,000 XP in that time and they unlock for free. Kingdom Credits and tokens can't buy them during it.</li>
            <li>Xbox Game Pass unlocks every agent while your subscription lasts.</li>
            <li>The Range and All Random One Site let you play any agent, locked or not.</li>
          </ol>
        </div>
      </Section>
    </>
  );
}
