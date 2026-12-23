#!/usr/bin/env node
import { fileURLToPath } from 'node:url';
// Valorant data for the rebuilt Valorant pages (app/routes/valorant/).
//
// Today the Valorant pages are written by Python scripts in parcore.com
// (scripts/valorant-agents.py, scripts/valorant-maps.py) from valorant-api.com
// plus hand-written JSON. The new app draws the same pages from data, so this
// reads that hand-written JSON and the facts the scripts put in each page,
// and writes app/data/valorant/*.json (committed).
//
// Usage: node scripts/import-valorant.mjs ../parcore.com
// (the parcore.com repo root: it reads scripts/ and site/ there)

import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const repo = path.resolve(process.argv[2] || '../adriantulabut5747/parcore.com');
const site = path.join(repo, 'site');
const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(appRoot, 'app/data/valorant');
fs.mkdirSync(outDir, { recursive: true });

const read = p => fs.readFileSync(p, 'utf8');
const doc = file => new JSDOM(read(file)).window.document;
const text = n => (n ? n.textContent.trim() : '');

// ---------- Agents ----------
{
  const hand = JSON.parse(read(path.join(repo, 'scripts/valorant-agents.json')));
  const roster = JSON.parse(read(path.join(site, 'valorant-roster.json')));
  const bySlug = new Map(roster.map(r => [r.slug, r]));
  const roles = {};
  const agents = [];
  for (const row of hand.agents) {
    const r = roster.find(x => x.name === row.name);
    if (!r) { console.warn('agents: not on the site yet, skipped:', row.name); continue; }
    const file = path.join(site, 'valorant/agents', r.slug + '.html');
    const d = doc(file);
    const fact = label => {
      const dt = [...d.querySelectorAll('.va-facts dt')].find(x => text(x) === label);
      return dt ? text(dt.nextElementSibling) : '';
    };
    const roleLine = d.querySelector('.va-roleline p');
    if (roleLine) {
      const b = roleLine.querySelector('b');
      roles[r.role] = text(roleLine).slice(text(b).length).trim();
    }
    const abilities = [...d.querySelectorAll('.va-ab')].map(ab => {
      const kbd = ab.querySelector('.va-ab-slot kbd');
      const key = kbd && !kbd.classList.contains('va-kbd-p') ? text(kbd) : '';
      const kind = [...ab.classList].find(c => c.startsWith('va-ab--')).slice(7);
      return {
        key,
        kind: kind[0].toUpperCase() + kind.slice(1),
        name: text(ab.querySelector('h3')),
        html: ab.querySelector('.va-ab-desc').innerHTML,
      };
    });
    agents.push({
      i: agents.length + 1,
      name: row.name,
      slug: r.slug,
      role: r.role,
      c1: r.ac,
      c2: r.ac2,
      released: row.released,
      patch: row.patch,
      act: row.act,
      number: row.number || '',
      realName: row.real_name || '',
      origin: row.origin || '',
      voice: row.voice || '',
      codename: fact('Codename'),
      bio: r.bio,
      portraitHeight: Number(d.querySelector('.va-stage-por')?.getAttribute('height')) || 0,
      abilities,
    });
    bySlug.delete(r.slug);
  }
  const cssV = /-card\.webp\?v=(\w+)/.exec(read(path.join(site, 'valorant/agents/index.html')))?.[1] || '';
  fs.writeFileSync(path.join(outDir, 'agents.json'), JSON.stringify({
    _about: 'Written by scripts/import-valorant.mjs from parcore.com (scripts/valorant-agents.json, site/valorant-roster.json and the agent pages). Do not edit by hand.',
    cardVersion: cssV,
    starters: hand.starters,
    roles,
    agents,
  }, null, 1) + '\n');
  console.log(`agents: ${agents.length} agents, ${Object.keys(roles).length} roles`);
}

// ---------- Maps ----------
// The hand-written facts come from scripts/valorant-maps.json; what the Python
// script worked out from valorant-api and the minimap pictures (the site list,
// coordinates, codename and where each callout sits) comes from its pages.
{
  const hand = JSON.parse(read(path.join(repo, 'scripts/valorant-maps.json')));
  const index = doc(path.join(site, 'valorant/maps/index.html'));
  // The page order: newest first inside each mode, as the index shows them.
  const order = [...index.querySelectorAll('.vm-card')].map(a => a.getAttribute('href').split('/').pop());
  const keep = (o, keys) => Object.fromEntries(keys.filter(k => o[k] !== undefined).map(k => [k, o[k]]));
  const maps = order.map(slug => {
    const row = hand.maps.find(m => m.slug === slug);
    if (!row) throw new Error('maps: ' + slug + ' is on the site but not in valorant-maps.json');
    const d = doc(path.join(site, 'valorant/maps', slug + '.html'));
    const fact = label => {
      const dt = [...d.querySelectorAll('.vm-facts dt')].find(x => text(x) === label);
      return dt ? text(dt.nextElementSibling) : '';
    };
    const pins = [...d.querySelectorAll('.vm-map .vm-pin')].map(p => {
      const st = p.getAttribute('style');
      const g = re => (re.exec(st) || [])[1];
      return { key: p.dataset.c, spot: [g(/left:([\d.]+)%/), g(/top:([\d.]+)%/), g(/--u:([\d.]+)/), g(/--v:([\d.]+)/)].filter(Boolean) };
    });
    let at = 0;
    const groups = [...d.querySelectorAll('.vm-cg')].map(cg => ({
      title: text(cg.querySelector('h3')),
      items: [...cg.querySelectorAll('li')].map(li => {
        const b = li.querySelector('button');
        const item = { label: text(li), key: b ? b.dataset.c : '', spots: [] };
        while (b && pins[at] && pins[at].key === item.key) item.spots.push(pins[at++].spot);
        return item;
      }),
    }));
    if (at !== pins.length) throw new Error(`maps: ${slug}: ${pins.length - at} callout spots not matched to the list`);
    return {
      ...keep(row, ['slug', 'name', 'mode', 'kind', 'place', 'real', 'released', 'year', 'patch', 'blurb', 'feature', 'guide']),
      sites: fact('Sites'),
      coordinates: fact('In-game coordinates'),
      codename: fact('Codename'),
      minimap: !!d.querySelector('.vm-map img'),
      callouts: groups,
    };
  });
  fs.writeFileSync(path.join(outDir, 'maps.json'), JSON.stringify({
    _about: 'Written by scripts/import-valorant.mjs from parcore.com (scripts/valorant-maps.json and the map pages). Do not edit by hand. A callout spot is [left %, top %] as the page placed it, plus [u, v] for sites and spawns.',
    modes: hand.modes,
    modeInfo: hand.mode_info,
    maps,
  }, null, 1) + '\n');
  console.log(`maps: ${maps.length} maps, ${maps.reduce((n, m) => n + m.callouts.reduce((k, g) => k + g.items.length, 0), 0)} callouts`);
}
