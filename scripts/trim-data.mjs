// A page's .data file is what a click on its link downloads. The build puts the shared layout's data in every one (all the
// section's styles, 100 KB), though a click never needs it: the layout is already up. This takes one route's data out.
// The file is React Router's flat list: entry 0 maps route to data, and every number inside an object or list is the
// place of another entry, so the places stay and what nothing points to any more becomes 0.
export function dropRoute(text, id) {
  const lines = text.split('\n').filter(Boolean);
  if (lines.length !== 1) return text; // data still arriving in parts points across lines: leave it whole
  const list = JSON.parse(lines[0]);
  const key = Object.keys(list[0]).find(k => list[+k.slice(1)] === id);
  if (!key) return text;
  delete list[0][key];
  const used = new Set([0]);
  for (const i of used) { // a Set gives what is added while it is being walked, too
    const v = list[i];
    if (v === null || typeof v !== 'object') continue;
    for (const [k, to] of Object.entries(v)) {
      if (!Array.isArray(v)) used.add(+k.slice(1));
      if (typeof to === 'number' && to >= 0) used.add(to);
    }
  }
  return JSON.stringify(list.map((v, i) => (used.has(i) ? v : 0))) + '\n';
}
