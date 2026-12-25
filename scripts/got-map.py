"""Ghost of Tsushima: draws our own area boards of Tsushima's three regions and Iki Island, and places every pin of
app/sections/got/data/places.json inside its area. Sony published no map picture, so the boards are ours: one plate per
named area of the in-game map (north at the top), laid out from written guides. A pin marks its area; its card says the
exact way there.

  python3 scripts/got-map.py      writes public/aaa/ghost-of-tsushima/map/<region>.webp (+ -s.webp) and data/pins.json
"""
import json, math, random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'app/sections/got/data'
OUT = ROOT / 'public/aaa/ghost-of-tsushima/map'
FONT = '/usr/share/fonts/opentype/inter/Inter-SemiBold.otf'
FONT_B = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'

SEA, SEA_LINE, LAND = (13, 14, 17), (19, 20, 25), [(27, 28, 33), (31, 32, 38)]
COAST, RING, BORDER, LABEL = (58, 60, 70), (24, 25, 30), (49, 51, 60), (139, 144, 153)

# Each region: its plates on a grid (col, row, colspan, rowspan), north at the top, and the coast drawn round them.
REGIONS = {
  'izuhara': dict(title='Izuhara', sub='Act 1 · the south of Tsushima', size=(2400, 3000), grid=(3, 4), cells={
      'Komoda': (0, 0, 1, 1), 'Hiyoshi': (1, 0, 2, 1), 'Kashine': (0, 1, 1, 1), 'Komatsu': (1, 1, 1, 2), 'Ariake': (2, 1, 1, 2), 'Tsutsu': (0, 2, 1, 2), 'Azamo': (1, 3, 2, 1)},
    coast=[(.08, .06), (.30, .01), (.55, .04), (.78, .02), (.96, .12), (.90, .26), (.98, .42), (.92, .58), (.97, .72), (.86, .86), (.74, .97), (.55, .93), (.40, .99), (.22, .95), (.12, .86), (.02, .74), (.14, .64), (.04, .52), (.16, .44), (.02, .34), (.10, .22), (.01, .14)]),
  'toyotama': dict(title='Toyotama', sub='Act 2 · the middle of Tsushima', size=(2400, 3000), grid=(3, 4), cells={
      'Kubara': (0, 0, 3, 1), 'Otsuna': (0, 1, 1, 1), 'Kushi': (1, 1, 2, 1), 'Umugi': (0, 2, 1, 1), 'Yarikawa': (1, 2, 2, 1), 'Akashima': (0, 3, 3, 1)},
    coast=[(.12, .02), (.38, .05), (.60, .00), (.88, .05), (.97, .20), (.91, .34), (.98, .50), (.93, .66), (.99, .80), (.88, .97), (.62, .94), (.42, .99), (.16, .96), (.04, .86), (.14, .76), (.03, .68), (.22, .60), (.06, .54), (.20, .46), (.02, .38), (.10, .26), (.02, .14)]),
  'kamiagata': dict(title='Kamiagata', sub='Act 3 · the north of Tsushima', size=(2400, 3000), grid=(2, 3), cells={
      'Jogaku': (0, 0, 2, 1), 'Sago': (0, 1, 1, 2), 'Kin': (1, 1, 1, 2)},
    coast=[(.40, .01), (.58, .05), (.74, .03), (.88, .16), (.84, .30), (.96, .44), (.90, .60), (.98, .76), (.92, .92), (.70, .99), (.48, .95), (.24, .99), (.06, .90), (.12, .76), (.02, .62), (.14, .50), (.04, .38), (.16, .24), (.24, .10)]),
  'iki': dict(title='Iki Island', sub='The Director’s Cut · south of Tsushima', size=(2400, 2400), grid=(3, 3), cells={
      'North-west': (0, 0, 1, 1), 'North': (1, 0, 1, 1), 'North-east': (2, 0, 1, 1), 'West': (0, 1, 1, 1), 'Centre': (1, 1, 1, 1), 'East': (2, 1, 1, 1),
      'South-west': (0, 2, 1, 1), 'South': (1, 2, 1, 1), 'South-east': (2, 2, 1, 1)},
    coast=[(.40, .03), (.62, .06), (.78, .03), (.94, .20), (.88, .34), (.97, .50), (.93, .68), (.80, .82), (.84, .94), (.60, .92), (.46, .99), (.28, .92), (.10, .84), (.14, .70), (.02, .56), (.08, .40), (.03, .26), (.20, .12)]),
}
IKI_PART = {'northwest': 'North-west', 'north': 'North', 'northeast': 'North-east', 'west': 'West', 'centre': 'Centre', 'east': 'East',
            'southwest': 'South-west', 'south': 'South', 'southeast': 'South-east'}

def ragged(points, rnd, depth=5, amp=0.06):
  """A coastline: each edge split again and again, every new point pushed sideways a little."""
  pts = points + points[:1]
  for d in range(depth):
    out = []
    for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
      mx, my, L = (x1 + x2) / 2, (y1 + y2) / 2, math.hypot(x2 - x1, y2 - y1)
      nx, ny = -(y2 - y1) / (L or 1), (x2 - x1) / (L or 1)
      k = rnd.uniform(-1, 1) * amp * L
      out += [(x1, y1), (mx + nx * k, my + ny * k)]
    pts = out + [pts[-1]]
  return pts[:-1]

def wiggle(a, b, rnd, n=14, amp=14):
  (x1, y1), (x2, y2) = a, b
  L = math.hypot(x2 - x1, y2 - y1); nx, ny = -(y2 - y1) / L, (x2 - x1) / L
  return [(x1 + (x2 - x1) * t + nx * (0 if t in (0, 1) else rnd.uniform(-amp, amp)), y1 + (y2 - y1) * t + ny * (0 if t in (0, 1) else rnd.uniform(-amp, amp))) for t in [i / n for i in range(n + 1)]]

def draw(key, R, places):
  W, H = R['size']; rnd = random.Random(key)
  img = Image.new('RGB', (W, H), SEA); g = ImageDraw.Draw(img)
  for y in range(40, H, 46):  # still water
    x = rnd.randint(-200, 0)
    while x < W:
      L = rnd.randint(40, 160); g.line([(x, y + rnd.randint(-6, 6)), (x + L, y + rnd.randint(-6, 6))], fill=SEA_LINE, width=3); x += L + rnd.randint(60, 220)
  M = 190 if key != 'iki' else 230; top = 260
  box = (M, top, W - M, H - M + 40)
  bx, by, bw, bh = box[0], box[1], box[2] - box[0], box[3] - box[1]
  coast = [(bx + x * bw, by + y * bh) for x, y in ragged(R['coast'], rnd, 6, 0.11)]
  islets = []
  if key == 'iki':  # Saru Island off the south-west, Nakajima off the south-east, the promontory islet in the north
    for cx, cy, r in [(.03, .93, .05), (.96, .95, .055), (.64, -.05, .04)]:
      ring = [(cx + r * math.cos(a) * 1.2, cy + r * math.sin(a)) for a in [i * math.tau / 9 for i in range(9)]]
      islets.append([(bx + x * bw, by + y * bh) for x, y in ragged(ring, rnd, 4, 0.1)])
  land = Image.new('L', (W, H), 0); lg = ImageDraw.Draw(land)
  for poly in [coast] + islets: lg.polygon(poly, fill=255)
  # an old-map ring round the coast
  small = land.resize((W // 4, H // 4), Image.BILINEAR)  # filters are slow at full size
  inner = small.filter(ImageFilter.MinFilter(15)).resize((W, H), Image.NEAREST)
  halo = small.filter(ImageFilter.MaxFilter(11)).resize((W, H), Image.BILINEAR); img.paste(Image.new('RGB', (W, H), RING), mask=halo)
  # plates
  cols, rows = R['grid']; cw, ch = bw / cols, bh / rows
  owner = {}
  for i, (name, (c, r, cs, rs)) in enumerate(R['cells'].items()):
    for x in range(c, c + cs):
      for y in range(r, r + rs): owner[(x, y)] = name
  tone = {n: LAND[i % 2] for i, n in enumerate(R['cells'])}
  plates = Image.new('RGB', (W, H), LAND[0]); pg = ImageDraw.Draw(plates)
  for (x, y), n in owner.items(): pg.rectangle([bx + x * cw - 2, by + y * ch - 2, bx + (x + 1) * cw + 2, by + (y + 1) * ch + 2], fill=tone[n])
  img.paste(plates, mask=land)
  lines = Image.new('RGB', (W, H), BORDER); lm = Image.new('L', (W, H), 0); ld = ImageDraw.Draw(lm)
  for (x, y), n in owner.items():
    for dx, dy in [(1, 0), (0, 1)]:
      o = owner.get((x + dx, y + dy))
      if o and o != n:
        a = (bx + (x + 1) * cw, by + y * ch) if dx else (bx + x * cw, by + (y + 1) * ch)
        b = (bx + (x + 1) * cw, by + (y + 1) * ch) if dx else (bx + (x + 1) * cw, by + (y + 1) * ch)
        pts = wiggle(a, b, rnd)
        for p, q in zip(pts, pts[1:]):  # dashed
          ld.line([p, ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)], fill=255, width=5)
  img.paste(lines, mask=Image.composite(lm, Image.new('L', (W, H), 0), land))
  for poly in [coast] + islets: g.line(poly + poly[:1], fill=COAST, width=6, joint='curve')
  f_lab, f_t, f_s = ImageFont.truetype(FONT, 46), ImageFont.truetype(FONT_B, 92), ImageFont.truetype(FONT, 40)
  labels = {}
  for name, (c, r, cs, rs) in R['cells'].items():
    cx, cy = bx + (c + cs / 2) * cw, by + (r + rs / 2) * ch
    tw = g.textlength(' '.join(name.upper()), font=f_lab); labels[name] = (cx - tw / 2 - 30, cy - 46, cx + tw / 2 + 30, cy + 46)
  near = lambda x, y: any(L[0] - 30 < x < L[2] + 30 and L[1] - 30 < y < L[3] + 30 for L in labels.values())
  # relief: small ridges and tree dots, our own marks, never on a name
  RIDGE, TREE = (44, 46, 54), (36, 38, 45)
  marks = []
  for _ in range(9000):
    x, y = rnd.uniform(bx, bx + bw), rnd.uniform(by, by + bh)
    if inner.getpixel((int(x), int(y))) and not near(x, y) and all(math.hypot(x - a, y - b) >= 70 for a, b in marks[-400:]): marks.append((x, y))
  for x, y in marks:
    if rnd.random() < 0.55:
      w = rnd.uniform(16, 30); g.line([(x - w, y + w * 0.55), (x, y - w * 0.45), (x + w, y + w * 0.55)], fill=RIDGE, width=4, joint='curve')
    else:
      for _ in range(3): dx, dy = rnd.uniform(-14, 14), rnd.uniform(-10, 10); g.ellipse([x + dx - 5, y + dy - 5, x + dx + 5, y + dy + 5], fill=TREE)
  # names
  for name, (c, r, cs, rs) in R['cells'].items():
    g.text((bx + (c + cs / 2) * cw, by + (r + rs / 2) * ch), ' '.join(name.upper()), font=f_lab, fill=LABEL, anchor='mm')
  # the name top right and north bottom right: the map's zoom keys sit top left on the page
  g.text((W - M + 40, 70), R['title'].upper(), font=f_t, fill=(242, 243, 245), anchor='ra')
  g.text((W - M + 36, 178), R['sub'], font=f_s, fill=LABEL, anchor='ra')
  nx, ny = W - M + 40, H - 150  # north
  g.polygon([(nx, ny - 70), (nx + 26, ny + 10), (nx, ny - 6), (nx - 26, ny + 10)], fill=(200, 202, 208))
  g.text((nx, ny + 54), 'N', font=f_s, fill=(200, 202, 208), anchor='mm')
  # pins: inside their plate, clear of the name, near its middle first
  pins = []
  groups = {}
  for p in places:
    area = p['sub'] if key != 'iki' else IKI_PART.get(next((w for w in p['part'].replace('/', ' ').replace('(', ' ').split() if w in IKI_PART), 'centre'))
    groups.setdefault(area, []).append(p)
  for area, ps in groups.items():
    c, r, cs, rs = R['cells'][area]; cx, cy = bx + (c + cs / 2) * cw, by + (r + rs / 2) * ch
    L = labels[area]; x0, x1, y0, y1 = bx + c * cw + 40, bx + (c + cs) * cw - 40, by + r * ch + 40, by + (r + rs) * ch - 40
    ok = lambda x, y: not (L[0] - 24 < x < L[2] + 24 and L[1] - 34 < y < L[3] + 34) and inner.getpixel((int(x), int(y)))
    spots = []
    for gap in (120, 100, 84, 70):  # spread over the whole plate, as far apart as the count allows
      spots = []
      for _ in range(6000):
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        if ok(x, y) and all(math.hypot(x - a, y - b) >= gap for a, b in spots): spots.append((x, y))
        if len(spots) == len(ps): break
      if len(spots) == len(ps): break
    if len(spots) < len(ps): raise SystemExit(f'{key}/{area}: {len(ps)} pins, room for {len(spots)}')
    spots.sort(key=lambda s: (s[1] // 160, s[0]))
    ps.sort(key=lambda p: p['kind'])
    for p, (x, y) in zip(ps, spots): pins.append({**p, 'x': round(x / W, 4), 'y': round(y / H, 4), 'area': area})
  OUT.mkdir(parents=True, exist_ok=True)
  img.save(OUT / f'{key}.webp', quality=88, method=6)
  img.resize((1024, round(H * 1024 / W)), Image.LANCZOS).save(OUT / f'{key}-s.webp', quality=86, method=6)
  return pins

def main():
  places = json.loads((DATA / 'places.json').read_text())
  out = []
  for p in places:  # a place on the border that guides file under a plate of the next region goes on that region's board
    if p['sheet'] != 'iki' and p['sub'] not in REGIONS[p['sheet']]['cells']:
      p['sheet'] = next(k for k, R in REGIONS.items() if p['sub'] in R['cells'])
  for key, R in REGIONS.items(): out += draw(key, R, [p for p in places if p['sheet'] == key])
  keep = ['id', 'kind', 'sheet', 'x', 'y', 'name', 'region', 'how', 'gets', 'one']
  (DATA / 'pins.json').write_text(json.dumps([{k: p[k] for k in keep} for p in out], ensure_ascii=False, indent=0) + '\n')
  print(len(out), 'pins on', len(REGIONS), 'boards')

if __name__ == '__main__': main()
