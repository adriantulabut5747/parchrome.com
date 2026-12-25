"""Metal Gear Solid V and Delta: draws our own boards and places every pin of v.py and delta.py on them. Konami only ever
printed its maps, so the boards are ours: the shape, roads, outposts and guard posts of the in-game map, drawn as a
contour map (V), and one plate per area of the game in story order (Delta).

  python3 scripts/mgs-map/draw.py     writes public/aaa/metal-gear/map/<board>.webp (+ -s.webp) and
                                      app/sections/mgs/data/map-v.json, map-delta.json
"""
import json, math, random, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import v as V
from geometry import AFG_EDGE, AFG_ROADS, AFR_EDGE, AFR_ROADS, AFR_PIPE

ROOT = Path(__file__).resolve().parent.parent.parent
DATA = ROOT / 'app/sections/mgs/data'
OUT = ROOT / 'public/aaa/metal-gear/map'
FONT = '/usr/share/fonts/opentype/inter/Inter-SemiBold.otf'
FONT_B = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
SEA, SEA_LINE = (13, 14, 17), (19, 20, 25)
COAST, RING, LABEL, WHITE = (72, 75, 86), (22, 23, 28), (164, 169, 178), (242, 243, 245)
BANDS = [(27, 28, 33), (32, 33, 39), (37, 38, 45), (43, 44, 51), (49, 50, 58), (56, 57, 66)]
CONTOUR, ROAD, ROAD_EDGE, BLOCK = (64, 66, 76), (126, 130, 141), (17, 18, 22), (126, 130, 141)
F = lambda size, black=False: ImageFont.truetype(FONT_B if black else FONT, size)

def ragged(points, rnd, depth=4, amp=0.07):
  pts = points + points[:1]
  for _ in range(depth):
    out = []
    for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
      L = math.hypot(x2 - x1, y2 - y1) or 1; k = rnd.uniform(-1, 1) * amp * L
      out += [(x1, y1), ((x1 + x2) / 2 - (y2 - y1) / L * k, (y1 + y2) / 2 + (x2 - x1) / L * k)]
    pts = out + [pts[-1]]
  return pts[:-1]

def smooth(pts, times=2):
  """Chaikin: a road with its corners rounded off."""
  for _ in range(times):
    out = [pts[0]]
    for (x1, y1), (x2, y2) in zip(pts, pts[1:]): out += [(x1 * .75 + x2 * .25, y1 * .75 + y2 * .25), (x1 * .25 + x2 * .75, y1 * .25 + y2 * .75)]
    pts = out + [pts[-1]]
  return pts

def noise(w, h, cell, rng):
  a = Image.fromarray((rng.random((h // cell + 3, w // cell + 3)) * 255).astype('uint8'))
  return np.asarray(a.resize((w, h), Image.BICUBIC), dtype='float32') / 255

def sea(W, H, rnd):
  img = Image.new('RGB', (W, H), SEA); g = ImageDraw.Draw(img)
  for y in range(40, H, 46):
    x = rnd.randint(-200, 0)
    while x < W:
      L = rnd.randint(40, 160); g.line([(x, y + rnd.randint(-6, 6)), (x + L, y + rnd.randint(-6, 6))], fill=SEA_LINE, width=3); x += L + rnd.randint(60, 220)
  return img

def grid(W, H):
  """Off the map: a dark sheet with a faint survey grid."""
  img = Image.new('RGB', (W, H), SEA); g = ImageDraw.Draw(img)
  for x in range(200, W, 200): g.line([(x, 0), (x, H)], fill=SEA_LINE, width=3)
  for y in range(200, H, 200): g.line([(0, y), (W, y)], fill=SEA_LINE, width=3)
  return img

def title(g, W, name, sub, x, y, right=False):
  nx, ny = W - 130, 150
  if right: x = nx - 90  # the zoom buttons lie over the left top corner of a sheet that fills the map
  g.text((x, y), name.upper(), font=F(92, True), fill=WHITE, anchor='ra' if right else 'la')
  g.text((x + (0 if right else 4), y + 110), sub, font=F(40), fill=LABEL, anchor='ra' if right else 'la')
  g.polygon([(nx, ny - 70), (nx + 26, ny + 10), (nx, ny - 6), (nx - 26, ny + 10)], fill=(200, 202, 208))
  g.text((nx, ny + 54), 'N', font=F(40), fill=(200, 202, 208), anchor='mm')

def spread(pins, W, H, blocks, gap=36, far=64):
  """Pins that would lie on each other step aside, never further than `far` from their real place."""
  P = [list(p['at']) for p in pins]; home = [tuple(p) for p in P]
  for n in range(500):
    moved = False
    for i in range(len(P)):
      for j in range(i + 1, len(P)):
        dx, dy = P[j][0] - P[i][0], P[j][1] - P[i][1]; d = math.hypot(dx, dy)
        if d < gap:
          if d < .01: a = (i * 2.4 + j) % math.tau; dx, dy, d = math.cos(a), math.sin(a), 1
          k = (gap - d) / 2 + .2; dx, dy = dx / d * k, dy / d * k
          P[i][0] -= dx; P[i][1] -= dy; P[j][0] += dx; P[j][1] += dy; moved = True
    for p in P:
      for (x0, y0, x1, y1) in blocks:  # a pin never covers a name
        if x0 - 16 < p[0] < x1 + 16 and y0 - 16 < p[1] < y1 + 16:
          up, down = p[1] - (y0 - 16), (y1 + 16) - p[1]; p[1] += -up if up < down else down; moved = True
    if n < 420:
      for p, h in zip(P, home):
        d = math.hypot(p[0] - h[0], p[1] - h[1])
        if d > far: p[0], p[1] = h[0] + (p[0] - h[0]) * far / d, h[1] + (p[1] - h[1]) * far / d
    if not moved: break
  worst = max(math.hypot(p[0] - h[0], p[1] - h[1]) for p, h in zip(P, home))
  close = min((math.hypot(a[0] - b[0], a[1] - b[1]) for i, a in enumerate(P) for b in P[i + 1:]), default=0)
  print(f'  {len(P)} pins, furthest step {worst:.0f}px, closest pair {close:.0f}px')
  return [(min(max(x, 40), W - 40), min(max(y, 40), H - 40)) for x, y in P]

def save(img, id):
  OUT.mkdir(parents=True, exist_ok=True)
  img.save(OUT / f'{id}.webp', quality=88, method=6)
  img.resize((1024, round(img.height * 1024 / img.width)), Image.LANCZOS).save(OUT / f'{id}-s.webp', quality=86, method=6)

def done(pins, W, H, blocks, **k):
  keep = ['id', 'kind', 'sheet', 'name', 'how', 'gets', 'needs', 'also', 'video', 'more', 'lose']
  return [{**{a: p[a] for a in keep if p.get(a)}, 'x': round(x / W, 4), 'y': round(y / H, 4)} for p, (x, y) in zip(pins, spread(pins, W, H, blocks, **k))]

def place_names(names, taken, g, font, land, dist=58):
  """Each name goes on the side with the fewest pins under it, never on another name."""
  put = {}
  for name, (x, y) in names.items():
    lines = name if isinstance(name, tuple) else (name,)
    w = max(g.textlength(t, font=font) for t in lines); h = 46 * len(lines); best = None
    for dx, dy, a in [(0, -dist, 'm'), (0, dist, 'm'), (dist, 0, 'l'), (-dist, 0, 'r'), (0, -dist * 2, 'm'), (0, dist * 2, 'm'), (dist * 1.6, -dist, 'l'), (-dist * 1.6, dist, 'r'), (dist * 1.6, dist, 'l'), (-dist * 1.6, -dist, 'r')]:
      if a == 'm': dy += (23 if dy > 0 else -23) * (len(lines) - 1)
      cx = x + dx + (w / 2 if a == 'l' else -w / 2 if a == 'r' else 0); cy = y + dy; box = (cx - w / 2 - 8, cy - h / 2, cx + w / 2 + 8, cy + h / 2)
      if box[0] < 30 or box[2] > land.width - 30: continue
      if any(box[0] < b[2] and b[0] < box[2] and box[1] < b[3] and b[1] < box[3] for b in put.values()): continue
      cost = sum(box[0] - 20 < px < box[2] + 20 and box[1] - 20 < py < box[3] + 20 for px, py in taken) * 3 + (abs(dx) + abs(dy)) / 60
      cost += sum(not (0 <= X < land.width and 0 <= Y < land.height and land.getpixel((int(X), int(Y)))) for X in (box[0], cx, box[2]) for Y in (box[1], box[3])) * .4
      if best is None or cost < best[0]: best = (cost, box, lines)
    put[name] = best[1]
  return put

def country(id, name, sub, W, H, to, edge, roads, outposts, posts, relief, pipe=None):
  """A contour map: roads run in the valleys, the land rises away from them."""
  rnd = random.Random(id); rng = np.random.default_rng(sum(map(ord, id)))
  img = grid(W, H); pins = [{**p, 'at': to(p['at'])} for p in V.P if p['sheet'] == id]
  land = Image.new('L', (W, H), 0); coast = ragged(ragged([to(p) for p in edge], rnd, 2, .16), rnd, 3, .1); ImageDraw.Draw(land).polygon(coast, fill=255)
  halo = land.resize((W // 8, H // 8), Image.BILINEAR).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(1.5)).resize((W, H), Image.BICUBIC).point(lambda v: 255 if v > 110 else 0)
  img.paste(Image.new('RGB', (W, H), RING), mask=halo)
  # height: far from a road and far from an outpost is high
  w, h = W // 2, H // 2
  low = Image.new('L', (w, h), 0); lg = ImageDraw.Draw(low); lines = [smooth([to(p) for p in r]) for r in roads]
  for r in lines: lg.line([(x / 2, y / 2) for x, y in r], fill=255, width=16, joint='curve')
  for x, y in [to(p) for p in outposts.values()]: lg.ellipse([x / 2 - 44, y / 2 - 44, x / 2 + 44, y / 2 + 44], fill=255)
  near = np.asarray(low.filter(ImageFilter.GaussianBlur(24)), dtype='float32') / 255
  hgt = (1 - np.clip(near * 1.7, 0, 1)) * relief + noise(w, h, 90, rng) * .5 + noise(w, h, 34, rng) * .24 + noise(w, h, 14, rng) * .05
  hgt = (hgt - hgt.min()) / (hgt.max() - hgt.min()); fine = np.floor(hgt * 13).astype(int); band = np.clip(fine // 2, 0, 5)
  rgb = np.array(BANDS, dtype='uint8')[band]
  line = np.zeros_like(fine, dtype=bool); line[:-1] |= fine[:-1] != fine[1:]; line[:, :-1] |= fine[:, :-1] != fine[:, 1:]
  heavy = np.zeros_like(line); heavy[:-1] |= band[:-1] != band[1:]; heavy[:, :-1] |= band[:, :-1] != band[:, 1:]
  rgb[line] = (47, 49, 57); rgb[heavy] = (64, 66, 76)
  img.paste(Image.fromarray(rgb).resize((W, H), Image.BICUBIC), mask=land)
  g = ImageDraw.Draw(img); g.line(coast + coast[:1], fill=COAST, width=6, joint='curve')
  for r in lines: g.line(r, fill=ROAD_EDGE, width=17, joint='curve')
  for r in lines: g.line(r, fill=ROAD, width=8, joint='curve')
  if pipe:
    q = [to(p) for p in pipe]
    for a, b in zip(q, q[1:]):
      n = max(1, int(math.hypot(b[0] - a[0], b[1] - a[1]) / 34))
      for i in range(n): t, u = i / n, (i + .55) / n; g.line([(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t), (a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u)], fill=(140, 104, 62), width=7)
  for n, (x, y) in posts.items():  # guard posts: a small sign with the number the guides use
    x, y = to((x, y)); g.rounded_rectangle([x - 24, y - 19, x + 24, y + 19], 6, fill=(19, 20, 24), outline=BLOCK, width=3); g.text((x, y), str(n), font=F(26), fill=(200, 203, 210), anchor='mm')
  for x, y in [to(p) for p in outposts.values()]:  # outposts: a walled compound
    r = random.Random(int(x)); g.rounded_rectangle([x - 40, y - 34, x + 40, y + 34], 8, fill=(56, 58, 67), outline=(20, 21, 25), width=5)
    for bx, by, bw, bh in [(-29, -23, 24, 16), (2, -23, 26, 12), (-29, 1, 14, 22), (-8, -2, 20, 14), (17, 0, 12, 22), (-8, 16, 18, 8)]: g.rectangle([x + bx, y + by, x + bx + bw, y + by + bh], fill=(140, 144, 154) if r.random() < .5 else (112, 116, 127))
  names = {tuple(wrap(n)): to(p) for n, p in outposts.items()}
  put = place_names(names, [p['at'] for p in pins] + [to(p) for p in posts.values()], g, F(42), land)
  for lines_, b in put.items():
    for i, t in enumerate(lines_): g.text(((b[0] + b[2]) / 2, b[1] + 23 + 46 * i), t, font=F(42), fill=WHITE, anchor='mm', stroke_width=7, stroke_fill=(17, 18, 22))
  title(g, W, name, sub, 64, 60, right=True); save(img, id)
  return done(pins, W, H, list(put.values()))

def wrap(n, at=16):
  if len(n) <= at: return [n]
  w = n.split(' '); k = min(range(1, len(w)), key=lambda i: abs(len(' '.join(w[:i])) - len(' '.join(w[i:]))))
  return [' '.join(w[:k]), ' '.join(w[k:])]

def base():
  """Mother Base: decks on the sea, the seven platforms round the Command Platform and the two smaller bases."""
  W, H = 2400, 2060; s = 1.72; to = lambda p: (p[0] * 1.88 - 120, p[1] * s + 190)
  rnd = random.Random('base'); img = sea(W, H, rnd); g = ImageDraw.Draw(img)
  pins = [{**p, 'at': to(p['at'])} for p in V.P if p['sheet'] == 'mother-base']
  hexa = lambda x, y, r, a=0: [(x + r * math.cos(a + i * math.tau / 6), y + r * math.sin(a + i * math.tau / 6)) for i in range(6)]
  cx, cy = to(V.MB['Command Platform']); own = {}
  def bridge(a, b, w=26):
    g.line([a, b], fill=(20, 21, 25), width=w + 12); g.line([a, b], fill=(62, 64, 74), width=w); g.line([a, b], fill=(98, 101, 112), width=3)
  for n, p in V.MB.items():
    if n in ('Command Platform', 'Animal Conservation', 'Quarantine Platform'): continue
    bridge((cx, cy), to(p))
  for n, p in V.MB.items():
    x, y = to(p); small = n in ('Animal Conservation', 'Quarantine Platform'); out = math.atan2(y - cy, x - cx) if n != 'Command Platform' else -math.pi / 2
    decks = [(x, y, 104 if not small else 92)]
    if not small and n != 'Command Platform':
      for a in (-1.05, 0, 1.05): decks.append((x + math.cos(out + a) * 176, y + math.sin(out + a) * 176, 60))
    for X, Y, r in decks[1:]: bridge((x, y), (X, Y), 18)
    for X, Y, r in decks:
      g.polygon(hexa(X, Y + 9, r + 5, math.pi / 6), fill=(9, 10, 12)); g.polygon(hexa(X, Y, r + 5, math.pi / 6), fill=(20, 21, 25)); g.polygon(hexa(X, Y, r, math.pi / 6), fill=(52, 54, 63)); g.polygon(hexa(X, Y, r - 14, math.pi / 6), fill=(60, 62, 72))
      if r < 80: g.ellipse([X - 26, Y - 26, X + 26, Y + 26], outline=(120, 124, 135), width=4); g.text((X, Y), 'H', font=F(28, True), fill=(120, 124, 135), anchor='mm')
      else:
        for bx, by, bw, bh in [(-52, -40, 44, 26), (6, -46, 40, 34), (-46, 2, 30, 40), (-4, 6, 54, 20), (6, 34, 32, 16)]: g.rectangle([X + bx, Y + by, X + bx + bw, Y + by + bh], fill=(82, 85, 96))
  put, f = {}, F(42)  # each name stands on the free side of its platform
  for n, (dx, dy, side) in {'Command Platform': (140, 0, 'l'), 'R&D Platform': (140, 40, 'l'), 'Combat Platform': (140, -40, 'l'), 'Intel Platform': (0, 152, 'm'), 'Medical Platform': (0, -152, 'm'),
                            'Support Platform': (0, 152, 'm'), 'Base Development Platform': (0, -178, 'm'), 'Animal Conservation': (0, 140, 'm'), 'Quarantine Platform': (0, 140, 'm')}.items():
    x, y = to(V.MB[n]); ln = tuple(wrap(n, 18)); w = max(g.textlength(t, font=f) for t in ln) + 16; h = 46 * len(ln); x0 = x + dx - (0 if side == 'l' else w if side == 'r' else w / 2)
    put[ln] = (x0, y + dy - h / 2, x0 + w, y + dy + h / 2)
  for ln, b in put.items():
    for i, t in enumerate(ln): g.text(((b[0] + b[2]) / 2, b[1] + 23 + 46 * i), t, font=F(42), fill=WHITE, anchor='mm', stroke_width=7, stroke_fill=(17, 18, 22))
  title(g, W, 'Mother Base', 'Your home on the sea, with every platform built', 64, 60, right=True); save(img, 'mother-base')
  return done(pins, W, H, list(put.values()))

SIZES = {}
def v():
  a = country('afghanistan', 'Afghanistan', 'Northern Kabul · where the game starts', 2400, 3300, lambda p: (125 + p[0] * 1.55, 230 + p[1] * 1.55), AFG_EDGE, AFG_ROADS, V.AFG, V.AFG_GP, .95)
  b = country('africa', 'Central Africa', 'The Angola-Zaire border · opens in Chapter 1', 3000, 2540, lambda p: (160 + (p[0] - 301) * 2.2, 330 + (p[1] + 86) * 2.2), AFR_EDGE, AFR_ROADS, V.AFR, V.AFR_GP, .6, AFR_PIPE)
  c = base(); out = a + b + c
  DATA.mkdir(parents=True, exist_ok=True)
  (DATA / 'map-v.json').write_text('[\n' + ',\n'.join(json.dumps(p, ensure_ascii=False) for p in out) + '\n]\n')
  print(len(out), 'pins in map-v.json')

if __name__ == '__main__':
  if 'delta' not in sys.argv: v()
  if 'v' not in sys.argv:
    try: import delta_draw
    except ImportError: pass
    else: delta_draw.main()
