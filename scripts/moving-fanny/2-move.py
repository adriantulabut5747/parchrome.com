# 2-move.py: moves her for 16 seconds and writes fanny.webm (see-through, for PCs), fanny.mp4 (a phone's part of it) and fanny.webp (the still, the first frame)
# Usage: python 2-move.py              everything
#        python 2-move.py 0,120,400    only these frames, as pictures in try/
# The idle follows the skin's own display in the game: slow breath, ribbons in the wind, fireflies, leaves; then the light runs down the blade,
# the painted trail lights up behind it and the leaves fly (CUT, once a loop).
import os, subprocess, sys
import numpy as np, cv2
from multiprocessing import Pool
FPS, T, SC = 60, 16., .9
N, TAU, CUT, X0 = int(FPS * T), 2 * np.pi, 9.6, 80                         # X0: how far the scene goes left of the painting
cv2.setNumThreads(1)
F = np.float32; Z = np.load('parts.npz'); H, W = Z['plate'].shape[:2]
step = lambda a, b, x: (lambda u: u * u * (3 - 2 * u))(np.clip((x - a) / (b - a), 0, 1))
wob = lambda t, *h: sum(a * np.sin(TAU * (n * t / T + p)) for n, a, p in h)  # whole turns a loop only, so it meets itself

# --- where things are, on a net of every 4th pixel of the painting
Q = 4; gy, gx = np.mgrid[:H // Q, :W // Q].astype(F) * Q; gx -= X0
def area(p, soft): return cv2.GaussianBlur(cv2.fillPoly(np.zeros(gx.shape, F), [((np.array(p, F) + [X0, 0]) / Q).astype(np.int32)], 1.), (0, 0), soft / Q)
HEAD = area([(440, 40), (490, -10), (800, 40), (860, 220), (1060, 330), (1060, 390), (960, 370), (960, 480), (860, 460), (790, 400), (745, 350), (690, 300), (600, 312), (560, 290), (520, 250), (500, 205), (440, 200)], 12)
LEFT = area([(60, -40), (400, -40), (440, 130), (500, 200), (480, 262), (400, 250), (250, 262), (60, 180)], 14)
RIGHT = area([(655, 392), (790, 412), (860, 470), (950, 470), (1090, 370), (1250, 370), (1600, 460), (1900, 600), (1900, 800), (1540, 790), (1090, 722), (900, 716), (800, 640), (740, 600), (880, 590), (900, 566), (780, 520), (660, 456)], 16)
UP = (1 - step(470, 640, gy)) * step(120, 330, gx + 200)                    # what the breath lifts; her knee and foot stay on the ground
class Strand:                                                              # a wave that runs from root to tip and swings it sideways
    def __init__(s, pts, wide, amp, turns, seed, lam=1., root=.9):
        p = np.array(pts, float); d = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; g = np.linspace(0, d[-1], 90); q = np.stack([np.interp(g, d, p[:, i]) for i in (0, 1)], 1)
        k = np.hanning(21); k /= k.sum(); q = np.stack([np.convolve(np.pad(q[:, i], 10, 'reflect', reflect_type='odd'), k, 'valid') for i in (0, 1)], 1)
        x0, y0, x1, y1 = [int(v) for v in (*np.maximum((q.min(0) + [X0, 0] - 3 * wide) // Q, 0), *((q.max(0) + [X0, 0] + 3 * wide) // Q + 1))]; s.box = np.s_[y0:min(y1, gx.shape[0]), x0:min(x1, gx.shape[1])]
        r = (gx[s.box][..., None] - q[:, 0]) ** 2 + (gy[s.box][..., None] - q[:, 1]) ** 2; i = r.argmin(-1); u = cv2.GaussianBlur((i / 89).astype(F), (0, 0), 1.5); n = np.gradient(q, axis=0); n /= np.hypot(*n.T)[:, None] + 1e-6
        w = np.exp(-(r.min(-1) / wide ** 2)) * u ** root; s.w = w.astype(F); s.u = u * lam; s.n = cv2.GaussianBlur(np.stack([-n[i][..., 1], n[i][..., 0]], -1).astype(F), (0, 0), 2); s.a, s.k, s.p = amp, turns, seed
    def add(s, D, t, wind):
        a, b = s.k; v = .68 * np.sin(TAU * (a * t / T - s.u * .7 + s.p)) + .32 * np.sin(TAU * (b * t / T - s.u * 1.15 + s.p * 2.3)); v = v * (1 + .5 * wind) + wind * (.55 + .35 * np.sin(TAU * (t * 1.1 - s.u)))
        D[s.box] += (s.w * v * s.a)[..., None] * s.n
STRANDS = [Strand(*a) for a in (
    ([(505, 246), (430, 256), (388, 268), (364, 302), (358, 350), (374, 388)], 20, 7.5, (4, 7), .10), ([(480, 290), (415, 296), (378, 316)], 12, 4, (5, 7), .35),        # her hair at the left
    ([(600, 330), (575, 395), (590, 440), (632, 482), (682, 502), (714, 534), (722, 552)], 17, 8.5, (4, 6), .55), ([(562, 350), (556, 430), (590, 484), (640, 512), (668, 520)], 15, 6, (3, 7), .20),
    ([(505, 236), (504, 290), (538, 324), (566, 350)], 12, 2.4, (3, 5), .7), ([(498, 55), (462, 120), (478, 186), (520, 182), (548, 140)], 16, 4, (4, 5), .45),            # scarf, ribbon at the left
    ([(745, 318), (762, 350), (800, 400), (856, 436), (938, 442)], 30, 10, (4, 6), .30, 1., 1.2), ([(845, 330), (882, 362), (886, 388), (830, 386)], 12, 4, (4, 6), .62), # ribbon and tassel at the right
    ([(424, 536), (360, 520), (290, 514), (246, 530), (232, 572)], 26, 9, (5, 8), .15), ([(372, 510), (366, 480), (368, 458)], 12, 2.5, (4, 7), .5),                       # blue tassel on her belt
    ([(600, 560), (740, 570), (880, 625), (1010, 650)], 60, 6, (3, 5), .8), ([(650, 660), (790, 720), (900, 746)], 34, 5, (3, 4), .25), ([(520, 610), (545, 690), (590, 752)], 34, 4, (3, 5), .9),   # cape and skirt
    ([(1010, 612), (900, 600), (820, 584), (756, 588)], 18, 6, (6, 9), .05), ([(1000, 650), (900, 646), (812, 628)], 15, 6, (7, 10), .4), ([(1056, 676), (980, 692), (918, 704)], 13, 5, (6, 11), .75),    # the blue feathers of her swords
    ([(300, 132), (246, 84), (190, 8)], 24, 5, (6, 9), .3), ([(336, 130), (292, 82), (262, 14)], 16, 4.5, (7, 10), .65), ([(390, 150), (352, 112), (334, 74)], 14, 4, (6, 11), .9),
    ([(980, 500), (1080, 414), (1210, 402)], 28, 5, (3, 5), .6), ([(1205, 410), (1290, 432), (1362, 466)], 24, 6, (4, 5), .1), ([(1030, 520), (1250, 502), (1410, 552), (1564, 660)], 36, 6, (3, 5), .35))]
def spin(D, w, c, a): D[..., 0] -= w * (gy - c[1]) * a; D[..., 1] += w * (gx - c[0]) * a

def moves(t):                                                              # where each point of the net has gone, in pixels of the painting
    D = np.zeros((*gx.shape, 2), F); s = (t - CUT) % T; wind = step(0, .7, s) * (1 - step(1.1, 4.4, s))
    ph = (t % 4) / 4; b = step(0, .44, ph) if ph < .44 else 1 - step(.44, 1, ph)
    side = wob(t, (1, 1., .1), (2, .4, .55)); D[..., 0] += 3.2 * side * UP; D[..., 1] -= 4.6 * b * UP * (1 - .35 * RIGHT)
    g = .012 * b * np.exp(-(((gx - 480) / 95) ** 2 + ((gy - 385) / 80) ** 2)); D[..., 0] += (gx - 480) * g; D[..., 1] += (gy - 385) * g
    late = lambda n: wob(t - n, (1, 1., .1), (2, .5, .4)); lead = step(-.5, .25, s if s < T - 1 else s - T) * (1 - step(.7, 3.2, s))      # her head leans into the cut
    spin(D, HEAD, (596, 318), np.radians(.95 * late(.5) - 1.1 * lead)); spin(D, LEFT, (474, 236), np.radians(-.8 * late(.25) + .9 * lead)); spin(D, RIGHT, (668, 402), np.radians(.42 * late(.8) - .55 * lead))
    for k in STRANDS: k.add(D, t, wind)
    return D

# --- light: paint that is bright already gets brighter, nothing is laid over it
S = lambda a: cv2.resize(a, (round(W * SC), round(H * SC)), interpolation=cv2.INTER_AREA)
HER = Z['her'].astype(F) / 255; HER[..., :3] *= HER[..., 3:]; HER = S(HER); PLATE = S(Z['plate'].astype(F) / 255); h, w = PLATE.shape[:2]; Y, X = np.mgrid[:h, :w].astype(F) / SC; X -= X0
def big(p, soft): return cv2.GaussianBlur(cv2.fillPoly(np.zeros((h, w), F), [((np.array(p, F) + [X0, 0]) * SC).astype(np.int32)], 1.), (0, 0), soft)
r_, g_, b_ = np.moveaxis(HER[..., :3], -1, 0); vivid = step(.25, .6, HER[..., :3].max(-1) - HER[..., :3].min(-1)); ice = vivid * step(.0, .12, np.minimum(g_, b_) - r_)
BLADE = big([(1030, 520), (1210, 540), (1400, 650), (1790, 630), (1790, 750), (1560, 770), (1150, 715), (1000, 690)], 6) * vivid; TRAIL = big([(420, 950), (700, 860), (900, 760), (1050, 715), (1060, 760), (900, 880), (700, 950), (500, 965)], 8) * vivid
ICE = ice * (big([(170, -20), (420, 60), (430, 170), (280, 150)], 6) + big([(740, 560), (1010, 580), (1070, 670), (1000, 720), (880, 720), (740, 610)], 6)); GEM = np.exp(-(((X - 1140) / 52) ** 2 + ((Y - 592) / 46) ** 2)); HALO = np.exp(-(((X - 1130) / 150) ** 2 + ((Y - 592) / 120) ** 2))
TU = np.clip((X[0] - 420) / 640, 0, 1); XR = X[0]; DIAG = (X + Y) / 240; LIT = np.s_[int(300 * SC):int(980 * SC)]      # plain floats and rows below: a stray double makes every frame five times slower
up = lambda a, b, x: float(step(a, b, x)); SUN = np.array([1., .74, .42], F); ICEBOX = [np.s_[:int(190 * SC), int((X0 + 160) * SC):int((X0 + 440) * SC)], np.s_[int(550 * SC):int(730 * SC), int((X0 + 730) * SC):int((X0 + 1080) * SC)]]
def light(t, c):
    s = (t - CUT) % T; calm_ = (t - 3.4) % T
    go = np.exp(-((XR - (1090 + 860 * up(.35, 1.35, s))) / 95) ** 2) * (up(.15, .5, s) * (1 - up(1.15, 1.5, s))); soft = np.exp(-((XR - (1090 + 860 * min(calm_ / 2.6, 1))) / 80) ** 2) * (up(0, .5, calm_) * (1 - up(2.1, 2.6, calm_)))
    trail = np.exp(-((TU - 1.25 * up(0, 1.25, s)) / .20) ** 2) * (1 - up(1.1, 2.4, s)) + .35 * up(.5, 1.2, s) * (1 - up(1.4, 3.6, s)); gem = float(.16 + .16 * np.sin(TAU * 4 * t / T)) + .75 * up(-.1, .5, s) * (1 - up(.7, 2.6, s))
    k = BLADE[LIT] * (1.25 * go + .45 * soft) + TRAIL[LIT] * (1.05 * trail + .07 * np.sin(float(TAU * 3 * t / T) - TAU * TU)) + GEM[LIT] * (gem * .7)
    c[LIT] = c[LIT] * (1 + k[..., None]) + (HALO[LIT] * (gem * .05))[..., None] * SUN; burst = .3 * up(0, .5, s) * (1 - up(.8, 3, s))
    for q in ICEBOX: c[q] *= (1 + ICE[q] * (.10 + burst + .16 * np.sin(float(TAU * 5 * t / T) + TAU * DIAG[q])))[..., None]
    return c

# --- the air: slow mist in the forest, fireflies, leaves
rng = np.random.default_rng(11); tile = np.tile(rng.random((60, 116)).astype(F), (1, 2)); tile = cv2.GaussianBlur(np.pad(tile, ((8, 8), (8, 8)), 'wrap'), (0, 0), 3.2)[8:-8, 8:-8][:, :116]; tile = (tile - tile.mean()) / (tile.std() * 2.5)
MIST = (.30 + .7 * step(250, 900, Y)) * (1 - .5 * step(1300, 1800, X))
def drift(im, by): return cv2.remap(im, ((np.arange(w // 4, dtype=F) * 116 / (w // 4) - by) % 116)[None].repeat(h // 4, 0), (np.arange(h // 4, dtype=F) * 60 / (h // 4))[:, None].repeat(w // 4, 1), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)
def forest(t):                                                              # the mist goes once round in a loop
    n = cv2.resize(cv2.GaussianBlur(drift(tile, 116 * t / T) + drift(tile[::-1], -116 * t / T) * .7, (0, 0), 2), (w, h), interpolation=cv2.INTER_LINEAR) * MIST
    return PLATE * (1 + .085 * n + float(.03 * np.sin(TAU * 2 * t / T)))[..., None] + np.maximum(n, 0)[..., None] * np.array([.012, .02, .045], F)
FLIES = [dict(x=rng.uniform(140, 1760), y=rng.uniform(420, 980), up=rng.uniform(90, 260), sway=rng.uniform(10, 42), r=rng.uniform(1.1, 2.5), p=rng.random(), n=int(rng.integers(1, 3)), gold=rng.random() < .6) for _ in range(34)]
def dot(c, a, x, y, r, col, k):
    x, y = (x + X0) * SC, y * SC; R = int(r * 7) + 2; x0, x1, y0, y1 = max(int(x) - R, 0), min(int(x) + R + 1, w), max(int(y) - R, 0), min(int(y) + R + 1, h)
    if x1 <= x0 or y1 <= y0: return
    d2 = (np.arange(x0, x1) - x)[None] ** 2 + (np.arange(y0, y1) - y)[:, None] ** 2; g = (np.exp(-d2 / (r * r)) + .22 * np.exp(-d2 / (r * r * 9))) * k; q = np.s_[y0:y1, x0:x1]
    c[q] += g[..., None] * col; a[q] = np.maximum(a[q], np.clip(g, 0, 1))
def flies(c, a, t):
    for f in FLIES:
        u = (f['n'] * t / T + f['p']) % 1; k = np.sin(np.pi * u) ** 1.2 * (.62 + .38 * np.sin(TAU * (9 * t / T + f['p'] * 7))); dot(c, a, f['x'] + f['sway'] * np.sin(TAU * (2 * t / T + f['p'])), f['y'] - f['up'] * u, f['r'], np.array([1., .66, .28] if f['gold'] else [.55, .78, 1.], F), k * .85)
LEAF = [Z[f'leaf{i}'].astype(F) / 255 for i in range(3)]; LEAF = [np.dstack([l[..., :3] * l[..., 3:], l[..., 3]]) for l in LEAF]
#            which, x and y it starts at, how far it goes, size, blur, when, how long, turns, behind her
DRIFT = [(1, 1500, -60, (-900, 1130), .62, .6, 0., 11., 1.2, 0), (0, 760, -70, (-330, 1150), .80, 0., 5.2, 10., -.8, 0), (2, 1250, -60, (-620, 1120), .50, .8, 9., 11., 1., 1), (1, 1780, 60, (-760, 980), .85, 0., 7.4, 9.6, -1.1, 0),
         (0, 1050, -60, (-520, 1140), .42, 1.1, 2.6, 12., 1.4, 1), (2, 1640, -60, (-520, 1130), .46, 1., 12.6, 11., -1.3, 1), (1, 560, -60, (-260, 1130), .5, .7, 12.2, 10.5, .9, 1)]
GUST = [(i % 3, 470 + 62 * i, 930 - 20 * i + 26 * (i % 3), (620 + 95 * ((i * 7) % 5), -250 - 95 * ((i * 5) % 4)), .34 + .13 * ((i * 3) % 4), .5 * (i % 2), CUT + .28 + .07 * i, 2.5 + .28 * ((i * 2) % 4), 2.1 + .3 * (i % 4), 0) for i in range(9)]
def leaf(c, a, t, l, fast):
    i, x, y, (gx_, gy_), size, blur, at, dur, turns, back = l; u = ((t - at) % T) / dur
    if u >= 1: return
    e = 1 - (1 - u) ** 2.4 if fast else u; px = x + gx_ * e + (0 if fast else 46 * np.sin(TAU * (u * 2.2 + i * .3))); py = y + gy_ * e + (150 * u * u if fast else 16 * np.sin(TAU * (u * 2.2 + i * .3 + .25)))
    k = step(0, .08, u) * (1 - step(.6 if fast else .9, 1, u)); im = LEAF[i]; lh, lw = im.shape[:2]; an = TAU * turns * (e if fast else u) * .5 + i; flat = .30 + .70 * abs(np.cos(TAU * (turns * .8 * u + .13 * i)))     # it tumbles: now its face, now its edge
    R = int(max(lh, lw) * size * SC * .75) + 6; ca, sa = np.cos(an) * size * SC, np.sin(an) * size * SC; ax = np.arctan2(lh, lw) * (1 if i != 1 else -1); u1, v1 = np.cos(ax), np.sin(ax); sq = np.array([[u1, v1], [-v1 * flat, u1 * flat]])
    A = np.array([[ca, -sa], [sa, ca]]) @ sq; cx, cy = (px + X0) * SC, py * SC; ix, iy = int(np.floor(cx)), int(np.floor(cy)); M = np.c_[A, np.array([R + cx - ix, R + cy - iy]) - A @ [lw / 2, lh / 2]]
    p = cv2.warpAffine(im, M.astype(F), (2 * R + 1, 2 * R + 1), flags=cv2.INTER_AREA if size < .5 else cv2.INTER_LINEAR)
    if blur + (1.1 * (1 - u) if fast else 0) > .3: p = cv2.GaussianBlur(p, (0, 0), blur + (1.1 * (1 - u) if fast else 0))
    x0, x1, y0, y1 = max(ix - R, 0), min(ix + R + 1, w), max(iy - R, 0), min(iy + R + 1, h)
    if x1 <= x0 or y1 <= y0: return
    p = p[y0 - iy + R:y1 - iy + R, x0 - ix + R:x1 - ix + R] * k; q = np.s_[y0:y1, x0:x1]; col = p[..., :3] * ([.38, .62, .95] if back else [.82, 1., .92]); c[q] = c[q] * (1 - p[..., 3:]) + col; a[q] = np.maximum(a[q], p[..., 3])

# --- the slanted edge: the forest ends there with a darker band beside it, as on the home page; her arm and knee step over it
EDGE = X - (282 - .34 * Y); INSIDE = np.clip(EDGE * SC + .5, 0, 1); BAND = 1 - .52 * (1 - np.clip((EDGE - 31) * SC + .5, 0, 1)); FOOT = np.clip((835 - (Y - (X - 100) * .10)) / 40, 0, 1)
OVER = np.maximum(INSIDE, FOOT); MAPX, MAPY = np.meshgrid(np.arange(w, dtype=F), np.arange(h, dtype=F))
HER8 = (HER.clip(0, 1) * 255 + .5).astype(np.uint8); BI = (BAND * INSIDE)[..., None].astype(F); INSIDE = INSIDE.astype(F); OVER = OVER.astype(F); PART = int((282 + X0 + 40) * SC)       # right of PART nothing is see-through
def frame(i):
    t = i / FPS; D = cv2.resize(moves(t), (w, h), interpolation=cv2.INTER_LINEAR) * SC; o = cv2.remap(HER8, MAPX - D[..., 0], MAPY - D[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype(F) / 255
    back = forest(t); none = np.zeros((h, w), F)
    for l in DRIFT:
        if l[-1]: leaf(back, none, t, l, 0)
    al = o[..., 3]; c = light(t, o[..., :3]); back *= 1 - al[..., None]; back[:, :PART] *= BI[:, :PART]; c[:, :PART] *= OVER[:, :PART, None]; c = c + back; a = np.maximum(INSIDE, al * OVER); fa = np.zeros((h, w), F)
    for l in DRIFT:
        if not l[-1]: leaf(c, fa, t, l, 0)
    for l in GUST: leaf(c, fa, t, l, 1)
    flies(c, fa, t); a = np.maximum(a, fa); p = np.s_[:, :PART]; c[p] = np.where(a[p][..., None] > .004, c[p] / np.maximum(a[p], .004)[..., None], 0)                       # see-through video holds plain colours, not dimmed ones
    return (np.dstack([c, a]).clip(0, 1) * 255 + .5).astype(np.uint8).tobytes()
def on_black(b): f = np.frombuffer(b, np.uint8).reshape(h, w, 4).astype(F); return (f[..., :3] * f[..., 3:] / 255 + np.array([13, 13, 16], F) * (1 - f[..., 3:] / 255)).astype(np.uint8)

if __name__ == '__main__':
    from PIL import Image
    with Pool(3) as pool:
        if len(sys.argv) > 1:
            os.makedirs('try', exist_ok=True); some = [int(x) % N for x in sys.argv[1].split(',')]
            import time; t0 = time.time()
            for i, b in zip(some, pool.imap(frame, some)): Image.fromarray(on_black(b)).save(f'try/{i:04d}.png', compress_level=1)
            print(f'{(time.time() - t0) / len(some):.2f} s a frame'); sys.exit()
        bt = 'colorspace=bt709:color_primaries=bt709:color_trc=bt709:range=tv'; tags = '-colorspace bt709 -color_primaries bt709 -color_trc bt709'; x0, cw = round((340 + X0) * SC), 810      # a phone shows 340 to 1240 of the painting
        ff = subprocess.Popen(f'ffmpeg -y -v error -f rawvideo -pix_fmt rgba -s {w}x{h} -r {FPS} -i - -filter_complex [0]split[a][b];[a]scale=out_color_matrix=bt709:out_range=tv,format=yuva420p,setparams={bt}[pc];[b]crop={cw}:{h}:{x0}:0,fps=30,scale=720:800:out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams={bt}[ph] '
            f'-map [pc] {tags} -c:v libvpx-vp9 -b:v 0 -crf 36 -deadline good -cpu-used 4 -row-mt 1 -tile-columns 2 -threads 4 -g 9999 -auto-alt-ref 0 fanny.webm -map [ph] {tags} -c:v libx264 -preset medium -crf 27 -movflags +faststart fanny.mp4'.split(), stdin=subprocess.PIPE)
        for i, b in enumerate(pool.imap(frame, range(N), 4)):
            ff.stdin.write(b)
            if not i: Image.frombytes('RGBA', (w, h), b).save('fanny.webp', quality=88, method=6)
        ff.stdin.close(); sys.exit(ff.wait())
