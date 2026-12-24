# 1-parts.py: the splash taken apart: her, the blue forest without her, and its three leaves -> parts.npz
# Usage: python 1-parts.py <Fanny_Skylark_Skin_V2.jpg>   (needs numpy, opencv-python, pillow, and rembg for her outline)
import sys, os
import numpy as np, cv2
from PIL import Image
P = 80                                                                     # the forest is carried on this far to the left, under the slanted edge
src = Image.open(sys.argv[1]).convert('RGB'); A = np.asarray(src).astype(np.float32) / 255; H, W = A.shape[:2]
if not os.path.exists('outline.png'):
    from rembg import remove, new_session
    remove(src, session=new_session('isnet-anime')).getchannel('A').save('outline.png')
m = np.asarray(Image.open('outline.png')).astype(np.float32) / 255
yy, xx = np.mgrid[:H, :W].astype(np.float32)
def poly(*ps, blur=2.): return cv2.GaussianBlur(cv2.fillPoly(np.zeros((H, W), np.float32), [np.array(p, np.int32) for p in ps], 1.), (0, 0), blur)
step = lambda a, b, x: (lambda u: u * u * (3 - 2 * u))(np.clip((x - a) / (b - a), 0, 1))

# --- the leaves leave the painting (they fly on their own later), and what they hid is filled in
leaves, gone = [], np.zeros((H, W), np.uint8)
for x0, y0, x1, y1 in ((322, 266, 394, 370), (616, 694, 762, 812), (386, 858, 530, 976)):
    c = A[y0:y1, x0:x1]; g = np.clip((c[..., 1] - np.maximum(c[..., 2] * 1.04, c[..., 0] * .98)) * 14, 0, 1)
    n, lab, st, _ = cv2.connectedComponentsWithStats((g > .3).astype(np.uint8)); big = lab == 1 + st[1:, 4].argmax()
    big = cv2.morphologyEx(big.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((7, 7))); a = cv2.GaussianBlur(big.astype(np.float32), (0, 0), .9)
    leaves.append(np.dstack([c, a])); gone[y0:y1, x0:x1] |= cv2.dilate(big, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)))
def fill_in(keep, p=None):                                                  # what a leaf hid, from its own side of an edge only (p: one side), so the edge stays sharp
    side = np.ones((H, W), bool) if p is None else poly(p, blur=.1) > .5; u = (A * 255).astype(np.uint8)
    for y0, y1, x0, x1 in ((230, 410, 290, 430), (660, 850, 580, 800), (820, 1000, 350, 570)):
        q = np.s_[y0:y1, x0:x1]; g = gone[q] > 0
        for of in ((side[q], ~side[q]) if p is not None else (side[q],)):
            if (g & of).any(): f = cv2.inpaint(u[q], (g | ~of).astype(np.uint8), 5, cv2.INPAINT_TELEA); z = keep[q]; z[g & of] = f[g & of] / 255.
    return keep
B = fill_in(A.copy()); low = yy > 600
B[low] = fill_in(A.copy(), [(622, 702), (680, 725), (735, 743), (800, 772), (800, 840), (715, 834), (700, 820), (664, 787), (652, 752), (640, 732)])[low]; low = yy > 845
B[low] = fill_in(A.copy(), [(300, 868), (390, 891), (445, 901), (560, 905), (560, 930), (490, 930), (400, 921), (300, 890)])[low]
g1 = gone > 0; B[g1] = cv2.GaussianBlur(B, (0, 0), .8)[g1]; A = B

# --- the forest in one blue: its light is kept, its colours are swapped
stops = [0, .22, .5, .8, 1]; blues = np.array([[8, 11, 24], [17, 28, 76], [32, 56, 146], [84, 116, 206], [186, 204, 246]]) / 255
def blue(c): L = np.clip(c @ np.array([.3, .59, .11], np.float32) * .86, 0, 1); return np.stack([np.interp(L, stops, blues[:, i]) for i in range(3)], -1).astype(np.float32)
mono = blue(A)

# --- her: the outline without the ground under the sword and the water at the left, and forest seen through her ribbons turned blue too
a = m * (1 - poly([(1046, 752), (1130, 704), (1300, 712), (1540, 764), (1800, 752), (1800, 1020), (700, 1020), (800, 940), (930, 850)], blur=9))
a *= 1 - poly([(-20, 640), (70, 640), (100, 770), (190, 830), (330, 862), (420, 1020), (-20, 1020)], blur=16)
g1 = cv2.GaussianBlur(gone.astype(np.float32), (0, 0), 1.5); a *= 1 - g1 * (xx < 400) * (yy < 400) * (1 - step(352, 366, xx))      # the leaf by her hair was cut out with her
a = np.where(a < .05, 0, a)
light = A @ np.array([.3, .59, .11], np.float32)
holes = poly([(728, 92), (734, 88), (738, 96), (737, 106), (731, 104)], [(686, 277), (695, 280), (702, 290), (697, 302), (688, 303), (682, 293)], [(718, 297), (722, 310), (712, 318), (708, 317), (717, 308)], [(738, 316), (752, 322), (757, 338), (750, 343), (742, 332)],
             [(787, 337), (840, 355), (873, 368), (885, 383), (873, 387), (840, 382), (807, 368), (792, 352)], [(728, 337), (757, 353), (772, 370), (780, 383), (783, 398), (767, 387), (750, 387), (732, 390), (723, 367)], blur=1.2) * step(.56, .7, light)
holes = np.maximum(holes, poly([(483, 62), (489, 72), (492, 103), (497, 133), (507, 155), (510, 165), (490, 180), (477, 170), (469, 143), (469, 110), (473, 83)], [(503, 97), (533, 128), (522, 147), (515, 140), (510, 123)], [(520, 162), (548, 155), (553, 167), (537, 171)], blur=1.2))
holes = np.maximum(holes, poly([(368, 318), (380, 306), (400, 322), (400, 350), (404, 385), (404, 400), (385, 385), (372, 360), (362, 335)], blur=3) * step(.26, .4, light))
her = A * (1 - holes[..., None]) + mono * holes[..., None]
# the bright mist of the painting clings to her outline: there her own colour from just inside takes over, and the rim gets thinner
rim = (cv2.dilate((a < .06).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11))) > 0) & (a < .985) & (yy < 700); solid = (~rim & (a > .9)).astype(np.float32)
near = cv2.GaussianBlur(solid, (0, 0), 2.6)[..., None]; own = cv2.GaussianBlur(her * solid[..., None], (0, 0), 2.6) / (near + 1e-5); k = np.clip(near * 6, 0, 1) * rim[..., None] * .8; her = her * (1 - k) + own * k
a = np.where(rim, np.clip((a - .22) / .66, 0, 1), a)
n, lab, st, _ = cv2.connectedComponentsWithStats((a > .02).astype(np.uint8)); a = np.where(np.isin(lab, np.where(st[:, 4] < 400)[0]), 0, a)      # crumbs the thinning left behind

# --- the forest behind her: only a rim of it can ever show, so soft mist in the colours next to it will do
known = (cv2.dilate((a > .04).astype(np.uint8), np.ones((5, 5))) == 0).astype(np.float32); fill = np.zeros_like(mono); done = np.zeros((H, W, 1), np.float32)
for s in (4, 8, 16, 32, 64, 128):
    w = cv2.GaussianBlur(known, (0, 0), s)[..., None]; t = np.clip(w * 8, 0, 1) * (1 - done); fill += t * cv2.GaussianBlur(mono * known[..., None], (0, 0), s) / (w + 1e-5); done += t
k = cv2.GaussianBlur(known, (0, 0), 2)[..., None]; k = k * known[..., None]; plate = mono * k + fill / np.maximum(done, 1e-3) * (1 - k)

# --- carried on to the left
def widen(c):
    s = c[:, :P][:, ::-1]; o = np.concatenate([s, c], 1); soft = cv2.GaussianBlur(o, (0, 0), 24); x = step(P - 6, P + 60, np.arange(W + P, dtype=np.float32))
    return soft * (1 - x)[None, :, None] + o * x[None, :, None]
u8 = lambda c: (np.clip(c, 0, 1) * 255 + .5).astype(np.uint8)
np.savez('parts.npz', her=u8(np.dstack([np.pad(her, ((0, 0), (P, 0), (0, 0)), 'edge'), np.pad(a, ((0, 0), (P, 0)))])), plate=u8(widen(plate)), **{f'leaf{i}': u8(l) for i, l in enumerate(leaves)})
if __name__ == '__main__':
    h = np.pad(a, ((0, 0), (P, 0)))[..., None]; Image.fromarray(u8(np.pad(her, ((0, 0), (P, 0), (0, 0)), 'edge') * h + widen(plate) * (1 - h))).save('rest.png'); Image.fromarray(u8(widen(plate))).save('plate.png')
