# The CODM banner's mask (app/sections/codm/art/hero-mask.webp): white = a soldier, black = the wall behind them,
# so app/sections/codm/scene.ts can let smoke drift behind the four men. Run after changing codm-hero-mw.webp:
#   python scripts/codm-banner-mask.py        (needs opencv-python, numpy and pillow; about 10 s)
# The outlines below are rough, in a 1600 x 900 picture; GrabCut finds the real edge around them.
import cv2, numpy as np
from PIL import Image

MEN = [
    [(85,0),(165,0),(165,40),(135,130),(120,190),(100,235),(135,220),(175,220),(215,215),(240,180),(235,110),(238,60),(270,0),(395,0),(430,60),(415,130),(400,200),(385,245),(430,260),(490,290),(530,400),(560,520),(600,700),(605,830),(590,900),(60,900),(105,650),(100,470),(60,440),(0,500),(0,300),(50,200)],
    [(450,275),(500,235),(560,215),(600,190),(560,170),(560,120),(600,75),(660,58),(730,85),(768,150),(765,190),(745,200),(725,260),(690,280),(740,310),(760,360),(770,500),(800,700),(780,900),(600,900),(560,520),(530,400)],
    [(905,60),(960,45),(1010,60),(1050,100),(1080,125),(1110,180),(1180,210),(1200,900),(800,900),(850,700),(850,420),(870,350),(880,300),(920,240),(905,200),(900,120)],
    [(1185,95),(1225,50),(1230,0),(1445,0),(1440,60),(1420,110),(1440,180),(1520,205),(1590,250),(1600,300),(1600,900),(1040,900),(1040,600),(1080,450),(1100,320),(1170,240),(1235,200),(1225,110)],
]
art = Image.open('public/images/codm/codm-hero-mw.webp').convert('RGB').resize((800, 450), Image.LANCZOS)
lift = (((np.asarray(art) / 255) ** 0.55) * 255).astype(np.uint8)[:, :, ::-1].copy()
poly = np.zeros((450, 800), np.uint8)
for m in MEN: cv2.fillPoly(poly, [np.array(m) // 2], 1)
k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
sure, near = cv2.erode(poly, k(17), borderValue=1), cv2.dilate(poly, k(13))
g = np.full(poly.shape, cv2.GC_BGD, np.uint8)
g[near > 0] = cv2.GC_PR_BGD; g[poly > 0] = cv2.GC_PR_FGD; g[sure > 0] = cv2.GC_FGD
cv2.grabCut(lift, g, None, np.zeros((1, 65)), np.zeros((1, 65)), 5, cv2.GC_INIT_WITH_MASK)
m = np.isin(g, (cv2.GC_FGD, cv2.GC_PR_FGD)).astype(np.uint8)
m = cv2.morphologyEx(cv2.morphologyEx(m, cv2.MORPH_CLOSE, k(5)), cv2.MORPH_OPEN, k(3))
m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.6)
Image.fromarray((m * 255).astype(np.uint8)).convert('RGB').save('app/sections/codm/art/hero-mask.webp', quality=80, method=6)
