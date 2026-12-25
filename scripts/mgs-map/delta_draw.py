"""Snake Eater Delta: draws the area plates of plates.py on seven boards, in story order, and puts the places of delta.py on them."""
import json, math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from draw import DATA, F, LABEL, WHITE, BANDS, grid, noise, save, smooth, spread, title, wrap
from plates import P, SHEETS
import delta as D

W, M, GAP, HEAD, TOP, CAP = 2400, 60, 44, 74, 270, 1100
HARD = {'warehouse', 'lab', 'walls', 'grad', 'under', 'torture', 'wlab', 'wlab-e', 'wlab-w', 'mtop', 'rassvet', 'ktunnel', 'wh-ext', 'chase'}
FLOOR, FLOOR_EDGE, HOLE = (78, 81, 92), (142, 146, 157), (42, 44, 51)
WATER, WATER_EDGE, DROP, WALL, HOUSE = (35, 50, 63), (66, 90, 108), (10, 11, 13), (31, 32, 38), (118, 122, 133)

def round_off(pts, times=2):
  for _ in range(times):
    out = []
    for (x1, y1), (x2, y2) in zip(pts, pts[1:] + pts[:1]): out += [(x1 * .78 + x2 * .22, y1 * .78 + y2 * .22), (x1 * .22 + x2 * .78, y1 * .22 + y2 * .78)]
    pts = out
  return pts

def dashed(g, a, b, fill, width, on, off):
  L = math.hypot(b[0] - a[0], b[1] - a[1]) or 1; ux, uy = (b[0] - a[0]) / L, (b[1] - a[1]) / L; t = 0
  while t < L: u = min(t + on, L); g.line([(a[0] + ux * t, a[1] + uy * t), (a[0] + ux * u, a[1] + uy * u)], fill=fill, width=width); t += on + off

def picture(p, w, h):
  """One area at w by h px. Drawn twice as big and scaled down, so every edge is clean."""
  id = p['id']; x0, y0, x1, y1 = p['box']; S = 2; w2, h2 = w * S, h * S; k = w2 / (x1 - x0); rng = np.random.default_rng(sum(map(ord, id)) * 7)
  to = lambda q: ((q[0] - x0) * k, (q[1] - y0) * k); cave = p.get('cave')
  shape = lambda pts: [to(q) for q in (pts if id in HARD or len(pts) < 5 else round_off(pts))]
  land = Image.new('L', (w2, h2), 0); lg = ImageDraw.Draw(land)
  if p.get('road'):
    a, b, y = p['road']; pts = [to((x, y + 26 * math.sin(x / 150) + 12 * math.sin(x / 61))) for x in range(a - 20, b + 21, 12)]
    lg.line(pts, fill=255, width=int(74 * k), joint='curve')
  for poly in p.get('land', []): lg.polygon(shape(poly), fill=255)
  for pts, wide in p.get('paths', []):
    q = [to(a) for a in (smooth(pts, 3) if len(pts) > 2 else pts)]; r = wide * k / 2; lg.line(q, fill=255, width=int(wide * k), joint='curve')
    for x, y in q: lg.ellipse([x - r, y - r, x + r, y + r], fill=255)
  if cave:
    img = Image.new('RGB', (w2, h2), (19, 20, 24)); g = ImageDraw.Draw(img)
    for i in range(-h2, w2, 34): g.line([(i, h2), (i + h2, 0)], fill=(24, 25, 30), width=3)
  else:  # the ground you cannot walk on rises away from the path
    a, b = w // 2, h // 2; near = np.asarray(land.resize((a, b), Image.BILINEAR).filter(ImageFilter.GaussianBlur(max(8, a * .055))), dtype='float32') / 255
    hgt = (1 - np.clip(near * 1.8, 0, 1)) * .8 + noise(a, b, 80, rng) * .55 + noise(a, b, 30, rng) * .24 + noise(a, b, 12, rng) * .05
    hgt = (hgt - hgt.min()) / (hgt.max() - hgt.min()); fine = np.floor(hgt * 12).astype(int); rgb = np.array(BANDS, dtype='uint8')[np.clip(fine // 3, 0, 4)]
    line = np.zeros_like(fine, dtype=bool); line[:-1] |= fine[:-1] != fine[1:]; line[:, :-1] |= fine[:, :-1] != fine[:, 1:]; rgb[line] = (51, 53, 61)
    img = Image.fromarray(rgb).resize((w2, h2), Image.BICUBIC); g = ImageDraw.Draw(img)
  for poly in p.get('drop', []):
    q = shape(poly); g.polygon(q, fill=DROP); g.line(q + q[:1], fill=(60, 62, 71), width=7, joint='curve')
  wet = [shape(q) for q in p.get('water', [])]
  if p.get('id') in ('pon-south', 'wh-ext', 'pon-west'):
    for q in wet: g.polygon(q, fill=WATER); g.line(q + q[:1], fill=WATER_EDGE, width=6, joint='curve')
    wet = []
  edge = land.filter(ImageFilter.MaxFilter(9)); img.paste((21, 22, 27), mask=edge.filter(ImageFilter.MaxFilter(9)))
  img.paste(FLOOR_EDGE, mask=edge); img.paste(FLOOR if not cave else (70, 73, 84), mask=land)
  if p.get('flowers'):
    r = random.Random(5)
    for _ in range(900):
      x, y = r.uniform(0, w2), r.uniform(0, h2)
      if land.getpixel((int(min(x, w2 - 1)), int(min(y, h2 - 1)))): c = r.choice([(196, 199, 207), (164, 168, 178), (120, 124, 135)]); g.ellipse([x - 5, y - 5, x + 5, y + 5], fill=c)
  for q in wet: g.polygon(q, fill=WATER); g.line(q + q[:1], fill=WATER_EDGE, width=5, joint='curve')
  for poly in p.get('hole', []): q = shape(poly); g.polygon(q, fill=HOLE); g.line(q + q[:1], fill=FLOOR_EDGE, width=5, joint='curve')
  for x, y, r in p.get('isle', []): X, Y = to((x, y)); r *= k; g.ellipse([X - r, Y - r, X + r, Y + r], fill=(54, 56, 65), outline=FLOOR_EDGE, width=5)
  for pts in p.get('trench', []): g.line([to(q) for q in pts], fill=(44, 46, 54), width=int(11 * k), joint='curve')
  for a, b in p.get('bridge', []): g.line([to(a), to(b)], fill=(21, 22, 27), width=int(15 * k)); g.line([to(a), to(b)], fill=FLOOR_EDGE, width=int(8 * k))
  for b in p.get('block', []): X0, Y0 = to(b[:2]); X1, Y1 = to(b[2:]); g.rectangle([X0, Y0, X1, Y1], fill=(98, 101, 113), outline=(27, 28, 33), width=8); g.rectangle([X0 + 11, Y0 + 11, X1 - 11, Y1 - 11], outline=(120, 124, 135), width=3)
  for pts in p.get('rooms', []): g.line([to(q) for q in pts], fill=(24, 25, 30), width=9, joint='curve')
  for a, b in p.get('windows', []): g.line([to(a), to(b)], fill=(120, 168, 196), width=14)
  for a, b in p.get('fence', []): dashed(g, to(a), to(b), (206, 156, 66), 9, 26, 15)
  if p.get('road'):
    for a, b in zip(pts[::2], pts[1::2]): g.line([a, b], fill=(150, 154, 165), width=6)
    for c in p['cuts']: dashed(g, to((c, 0)), to((c, y1)), (96, 99, 110), 6, 24, 18)
  blocks = []; f = F(56)
  for x, y, t in p.get('names', []):
    X, Y = to((x, y)); g.text((X, Y), t, font=f, fill=(226, 228, 233), anchor='mm', stroke_width=10, stroke_fill=(19, 20, 24)); tw = g.textlength(t, font=f); blocks.append(((X - tw / 2) / S, Y / S - 20, (X + tw / 2) / S, Y / S + 20))
  return img.resize((w, h), Image.LANCZOS), blocks, lambda q: (to(q)[0] / S, to(q)[1] / S)

def board(id, name, sub, rows, number):
  sizes = []; H = TOP
  for row in rows:
    boxes = [list(P[i]['box']) for i in row]; asp = [(b[2] - b[0]) / (b[3] - b[1]) for b in boxes]; room = W - 2 * M - GAP * (len(row) - 1); h = room / sum(asp)
    if h > CAP:  # a short row: every plate shows a little more to its left and right
      more = (room - CAP * sum(asp)) / len(row); h = CAP
      for b in boxes: e = more / CAP * (b[3] - b[1]) / 2; b[0] -= e; b[2] += e
    widths = [round((b[2] - b[0]) / (b[3] - b[1]) * h) for b in boxes]; sizes.append((row, boxes, widths, round(h))); H += HEAD + round(h) + GAP
  H += M - GAP + 10
  img = grid(W, H); g = ImageDraw.Draw(img); title(g, W, name, sub, 64, 60, right=True); y = TOP; out = []
  for row, boxes, widths, h in sizes:
    x = M
    for i, b, w in zip(row, boxes, widths):
      if i == row[-1]: w = W - M - x
      p = {**P[i], 'box': (b[0], b[1], b[0] + (b[3] - b[1]) * w / h, b[3])}; pic, blocks, to = picture(p, w, h); number += 1
      g.rounded_rectangle([x - 5, y - 5, x + w + 4, y + HEAD + h + 4], 20, fill=(9, 10, 12)); g.rounded_rectangle([x - 1, y - 1, x + w, y + HEAD + h], 16, fill=(29, 30, 36))
      mask = Image.new('L', (w, h), 0); mg = ImageDraw.Draw(mask); mg.rounded_rectangle([0, -30, w - 1, h - 1], 15, fill=255); img.paste(pic, (x, y + HEAD), mask)
      g.line([(x, y + HEAD), (x + w - 1, y + HEAD)], fill=(12, 13, 16), width=4)
      g.rounded_rectangle([x + 14, y + 14, x + 70, y + 58], 8, fill=(16, 17, 21), outline=(70, 73, 84), width=3); g.text((x + 42, y + 36), str(number), font=F(28), fill=(206, 209, 216), anchor='mm')
      size = 38
      while g.textlength(p['short'], font=F(size)) > w - 104: size -= 1
      g.text((x + 86, y + 37), p['short'], font=F(size), fill=WHITE, anchor='lm'); tw = g.textlength(p['short'], font=F(size)); s = p['sub']
      if s and g.textlength(s, font=F(26)) < w - 130 - tw: g.text((x + w - 20, y + 39), s, font=F(26), fill=LABEL, anchor='rm')
      mine = [{**q, 'at': to(q['at'])} for q in D.P if q['plate'] == i]
      if mine:
        print(f'  {i}', end='')
        for q, (px, py) in zip(mine, spread(mine, w, h, blocks, gap=40, far=110)): out.append(({**q, 'sheet': id, 'area': p['name']}, (x + px) / W, (y + HEAD + py) / H))
      x += w + GAP
    y += HEAD + h + GAP
  save(img, id); print(id, img.size)
  return out, number

def main():
  out, n, sizes = [], 0, {}
  for id, name, sub, rows in SHEETS:
    a, n = board(id, name, sub, rows, n); out += a
  lost = {q['plate'] for q in D.P} - set(P); assert not lost, lost
  order = {q['id']: i for i, q in enumerate(D.P)}; out.sort(key=lambda t: order[t[0]['id']])
  keep = ['id', 'kind', 'sheet', 'area', 'name', 'how', 'gets', 'needs', 'also', 'video', 'more', 'lose']
  rows = [{**{a: q[a] for a in keep if q.get(a)}, 'x': round(x, 4), 'y': round(y, 4)} for q, x, y in out]
  (DATA / 'map-delta.json').write_text('[\n' + ',\n'.join(json.dumps(p, ensure_ascii=False) for p in rows) + '\n]\n')
  from collections import Counter; print(len(rows), 'pins in map-delta.json', dict(Counter(q['kind'] for q in rows)))
