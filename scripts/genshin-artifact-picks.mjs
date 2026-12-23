#!/usr/bin/env node
// "Good on" for the artifact sets the hand-written picks file leaves out: the characters whose own page ranks
// that set first or second, or, when nobody does, the ones who rank it best further down. Reads .legacy/content, writes app/data/genshin/artifact-picks.json (committed).
// Runs at the end of import-old-site.mjs; alone: node scripts/genshin-artifact-picks.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, '.legacy/content');
const hand = JSON.parse(fs.readFileSync(path.join(root, 'public/genshin-artifact-picks.json'), 'utf8'));
const feed = JSON.parse(fs.readFileSync(path.join(root, 'public/genshin-feed.json'), 'utf8'));
const slug = n => n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const names = new Map(feed.characters.map(c => [slug(c.name), c.name]));

// Too new for the character pages; each from guides that agree.
const GUIDES = {
  epochal_advent: ['Anastasya'], // games.gg/genshin-impact/guides/all-new-artifacts-in-genshin-impact-7-3, insider-gaming.com/genshin-impact-7-3-artifacts
};

const found = {};
for (const file of fs.readdirSync(dir)) {
  const who = /^genshin-impact__characters__(.+)\.html$/.exec(file);
  const name = who && names.get(who[1]);
  if (!name) continue;
  const html = fs.readFileSync(path.join(dir, file), 'utf8');
  for (const [, set, rank] of html.matchAll(/<a class="cp-gl" href="\/genshin-impact\/artifacts\?s=([a-z0-9_]+)"[^>]*><span class="cp-n">(\d+)</g)) {
    if (Array.isArray(hand[set])) continue;
    (found[set] ||= []).push([+rank, name]);
  }
}
for (const [set, xs] of Object.entries(found)) {
  const best = Math.max(2, Math.min(...xs.map(x => x[0])));
  found[set] = xs.filter(x => x[0] <= best);
}
for (const [set, who] of Object.entries(GUIDES)) if (!hand[set]) found[set] ||= who.map(n => [1, n]);
const picks = Object.fromEntries(Object.entries(found).sort().map(([set, xs]) =>
  [set, [...new Set(xs.sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1])).map(x => x[1]))]]));
if (!Object.keys(picks).length) throw new Error('No ranked artifact sets found in .legacy/content');
fs.writeFileSync(path.join(root, 'app/data/genshin/artifact-picks.json'), JSON.stringify(picks, null, 1) + '\n');
console.log(`Artifact picks: ${Object.keys(picks).length} sets filled from the character pages`);
