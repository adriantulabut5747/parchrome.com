"""The web pictures from map.py's two: python pictures.py <work folder>
map (no Turtle or Lord, the page draws those), bare (no creatures or turrets), the Turtle and Lord cut out, and a close-up of everything."""
import sys
import cv2, numpy as np
from PIL import Image
OUT, ART = sys.argv[1], 'app/sections/ml/art/map/'
full, bare = (cv2.imread(f'{OUT}/{n}.png') for n in ('full', 'empty')); OX, OY = 454, 390  # the close picture's corner on the canvas
H, W = full.shape[:2]

def lift(i):  # the page is dark, and the picture was made darker still: a little light and colour back, the sky left alone
    f = i.astype(np.float32) / 255; y = np.interp(np.arange(H), [OY - 60, OY + 180], [0, 1])[:, None, None].astype(np.float32)
    g = np.clip(f ** .9 * 1.1, 0, 1); grey = g.mean(2, keepdims=True); g = np.clip(grey + (g - grey) * 1.12, 0, 1)
    return ((f * (1 - y) + g * y) * 255).astype(np.uint8)
def save(i, name, q, size=None):
    p = Image.fromarray(cv2.cvtColor(i, cv2.COLOR_BGRA2RGBA if i.shape[2] == 4 else cv2.COLOR_BGR2RGB))
    if size: p = p.resize(size, Image.LANCZOS)
    p.save(ART + name + '.webp', quality=q, method=6)

# the Turtle and the Lord: middle and half size in the close picture, and their outline traced by hand inside that box
BEASTS = {
    'lord': (884, 336, 62, 78, [(60, 31), (62, 30), (67, 40), (80, 47), (90, 57), (91, 64), (95, 62), (101, 68), (102, 78), (105, 84), (104, 90), (97, 90), (95, 84), (89, 78), (88, 90), (96, 102), (101, 114), (100, 124), (92, 132), (80, 135), (66, 133), (61, 122), (60, 133), (57, 135), (55, 131), (58, 112), (59, 98), (50, 90), (47, 80), (50, 68), (45, 60), (42, 50), (52, 50), (57, 43), (59, 36)]),
    'turtle': (1570, 768, 62, 68, [(46, 30), (54, 28), (62, 23), (66, 24), (62, 30), (62, 38), (64, 50), (72, 53), (82, 56), (88, 61), (94, 60), (95, 63), (90, 66), (98, 68), (99, 71), (95, 74), (101, 80), (103, 88), (100, 94), (108, 98), (113, 104), (113, 111), (104, 108), (92, 104), (84, 103), (82, 112), (76, 118), (69, 121), (62, 118), (58, 113), (62, 110), (68, 110), (68, 100), (58, 97), (50, 99), (42, 98), (34, 101), (29, 96), (28, 90), (36, 87), (41, 88), (42, 84), (40, 74), (43, 66), (37, 62), (36, 52), (42, 46), (48, 43), (44, 36)]),
}
shown = full.copy()
for n, (x, y, a, b, line) in BEASTS.items():
    m = np.zeros((H, W), np.uint8); cv2.ellipse(m, (x + OX, y + OY), (a, b), 0, 0, 360, 255, -1); m = cv2.GaussianBlur(m, (0, 0), 2)[..., None] / 255.
    shown = (shown * (1 - m) + bare * m).astype(np.uint8)
    x0, y0, x1, y1 = x + OX - a - 6, y + OY - b - 6, x + OX + a + 6, y + OY + b + 6
    big = cv2.resize(lift(full)[y0:y1, x0:x1], None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC); al = np.zeros(big.shape[:2], np.uint8)
    cv2.fillPoly(al, [np.int32(line) * 2 + 1], 255); al = cv2.GaussianBlur(al, (0, 0), 1.6)
    soft = cv2.addWeighted(big, 1.5, cv2.GaussianBlur(big, (0, 0), 2.4), -.5, 0)  # a little sharper, it is shown larger than it was painted
    r, c = np.where(al > 8); save(np.dstack([soft, al])[r.min():r.max() + 1, c.min():c.max() + 1], n, 90); print(n, c.max() - c.min() + 1, r.max() - r.min() + 1)
for i, n in ((shown, 'map'), (bare, 'bare')):
    i = lift(i); save(i, n, 80); save(i, n + '-s', 80, (1600, round(1600 * H / W)))

# a close-up of each, in the order of things.ts
SPOTS = [(1570, 768, 92), (884, 336, 96), (1545, 655, 52), (1812, 836, 52), (1325, 903, 60), (806, 575, 84), (1165, 888, 84), (1244, 796, 52), (650, 486, 62), (1465, 934, 58), (1716, 1078, 74), (1157, 1088, 74), (787, 1066, 74), (483, 1014, 84)]
sheet = np.zeros((192, 192 * len(SPOTS), 3), np.uint8); light = lift(full)
for k, (x, y, r) in enumerate(SPOTS): x += OX; y += OY; sheet[:, k * 192:k * 192 + 192] = cv2.resize(light[y - r:y + r, x - r:x + r], (192, 192), interpolation=cv2.INTER_CUBIC)
save(sheet, 'things', 82)
