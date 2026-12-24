"""The game's own map, made ready for the planner and the map page (README.md beside this file).
python map.py <folder with the two pictures> <lama_fp32.onnx> <work folder>
Makes full.png (with more sky) and empty.png (no creatures, no turrets, so each can come and go on the page)."""
import sys
import cv2, numpy as np, onnxruntime as ort
SRC, MODEL, OUT = sys.argv[1:4]
close, wide = (cv2.imread(f'{SRC}/{n}-2400.png') for n in ('strategy-map-2026', 'map-overview'))

# ---------- one canvas: the close picture, with the wide one's sky and cliffs round it ----------
K, DX, DY, SKY = 1.2843, 454, 160, 230  # the wide picture is the same art, 1.2843 times smaller; SKY is what we add above it
W, H = int(2400 * K), int(1282 * K) + SKY
big = cv2.resize(wide, None, fx=K, fy=K, interpolation=cv2.INTER_CUBIC)
full = np.zeros((H, W, 3), np.float32); full[SKY:SKY + big.shape[0], :big.shape[1]] = big[:H - SKY, :W]
soft = np.zeros(close.shape[:2], np.float32); soft[40:-40, 40:-40] = 1; soft = cv2.GaussianBlur(soft, (0, 0), 16)[..., None]
part = full[SKY + DY:SKY + DY + 1281, DX:DX + 2400]; part[:] = part * (1 - soft) + close * soft
# above it only cloud: the top rows turned over, blurred and darker the higher they are
top = cv2.GaussianBlur(big[:SKY + 60][::-1][60:], (0, 0), 26).astype(np.float32); full[:SKY] = top
y = np.arange(H, dtype=np.float32); full *= np.interp(y, [0, SKY + 40, SKY + 210], [.42, .72, 1])[:, None, None]
seam = full[SKY - 60:SKY + 60].copy(); full[SKY - 60:SKY + 60] = seam * .4 + cv2.GaussianBlur(seam, (0, 0), 14) * .6
full = np.clip(full, 0, 255).astype(np.uint8)
cv2.imwrite(f'{OUT}/full.png', full)

# ---------- what comes and goes, in the close picture's pixels: ellipses of (x, y, half width, half height, turn) ----------
THINGS = {
    'lord': [(884, 336, 50, 66, 0), (900, 372, 40, 26, 0)], 'turtle': [(1570, 768, 54, 60, 0), (1572, 806, 52, 18, 0)],
    'purple': [(806, 578, 64, 46, 20), (800, 530, 20, 34, -20), (822, 545, 34, 46, 30), (786, 606, 36, 20, 10)], 'xpurple': [(1610, 522, 66, 42, 0), (1606, 490, 40, 28, -30), (1628, 478, 22, 14, 0), (1590, 542, 42, 18, 0)],
    'orange': [(1160, 892, 66, 44, -15), (1182, 914, 42, 18, 0)], 'xorange': [(1250, 264, 52, 42, 20), (1262, 288, 40, 16, 10), (1218, 276, 20, 16, 0)],
    'golem': [(1244, 798, 32, 26, 0)], 'xgolem': [(1172, 336, 36, 26, 0)], 'beetle': [(1465, 942, 24, 24, 0)], 'xbeetle': [(1006, 248, 17, 12, 0)],
    'lizard': [(648, 486, 36, 24, -30)], 'xlizard': [(1793, 624, 34, 24, 25)], 'crab': [(698, 320, 26, 22, 0)], 'xcrab': [(1812, 840, 32, 24, 0)], 'litho': [(1545, 657, 18, 22, 0)],
}
TURRETS = [(482, 340), (459, 537), (417, 832), (1023, 655), (838, 775), (679, 912), (787, 1108), (1157, 1131), (1716, 1121),
           (838, 158), (1248, 152), (1521, 163), (1383, 482), (1532, 380), (1639, 285), (1880, 340), (1971, 598), (2055, 830)]
for x, y in TURRETS:
    s = .72 + .4 * y / 1131
    THINGS[f't{x}-{y}'] = [(x + 2, y - 70 * s, 57 * s, 40 * s, 0), (x, y - 34 * s, 24 * s, 44 * s, 0), (x, y - 2 * s, 32 * s, 15 * s, 0), (x - 38 * s, y + 2 * s, 46 * s, 14 * s, 8)]

net = ort.InferenceSession(MODEL, providers=['CPUExecutionProvider']); names = [i.name for i in net.get_inputs()]
redo = sys.argv[4:]; empty = cv2.imread(f'{OUT}/empty.png') if redo else full.copy(); N = 512  # names after the folder do only those again
for name, parts in THINGS.items():
    if redo and not name.startswith(tuple(redo)): continue
    m = np.zeros((H, W), np.uint8)
    for x, y, a, b, r in parts: cv2.ellipse(m, (int(x + DX), int(y + DY + SKY)), (int(a), int(b)), r, 0, 360, 255, -1)
    x0, y0 = (int(np.clip(v + d - N / 2, 0, e - N)) for v, d, e in ((parts[0][0], DX, W), (parts[0][1], DY + SKY, H)))
    img, hole = empty[y0:y0 + N, x0:x0 + N], m[y0:y0 + N, x0:x0 + N]
    out = net.run(None, {names[0]: img[..., ::-1].transpose(2, 0, 1)[None].astype(np.float32) / 255, names[1]: (hole > 0)[None, None].astype(np.float32)})[0][0].transpose(1, 2, 0)[..., ::-1]
    a = cv2.GaussianBlur(cv2.dilate(hole, np.ones((5, 5))), (0, 0), 2.5)[..., None] / 255.
    empty[y0:y0 + N, x0:x0 + N] = np.clip(img * (1 - a) + out * a, 0, 255).astype(np.uint8)
cv2.imwrite(f'{OUT}/empty.png', empty)
print(W, H)
