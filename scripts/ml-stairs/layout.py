# Where things are on the rank stairs, in metres, and how that becomes a place on the picture. The same names as in ../ml-room/layout.py,
# since kit.py, look.py and pictures.py there read them. The places are also written in app/sections/ml/RanksPage.tsx: change them together.
SET = 'stairs'                             # the folder in app/sections/ml/art
STARS = [0, 9, 21, 37, 62, 87, 112, 137, 162, 212]   # where each rank starts, Warrior to Mythical Immortal (calc.ts MARKS)
LAMPS, STEP = 10, 1.0
WALL = .4                                  # the wall the alcoves are cut into
BASE, RISE = .3, .0138                    # the first step's height, and what one star adds: a step is as tall as the stars it takes
WIDE_IN, SPRING, PEAK = .37, 1.0, 1.44      # an alcove: half its width, where its arch starts and ends above its floor
FRONT, DEEP = -1.25, .52                   # the steps' front edge, and how deep the alcoves go
WINDOW = (-.35, 1.05, 3.95, 5.1, 6.06)     # left, right, sill, where the arch starts, its top
MOON = (-2.35, 3.5, 2.5)                   # where the moonlight lands on the wall, and how wide its picture is
FAR, EYE = 11.0, 2.5                       # the camera: how far from the plane y = 0, how high
WIDE, TALL = 2200, 1640                    # the full picture; 1000 pixels are 6 m where y = 0. The top 400 are wall for the title on a phone
M_PX = 6 / 1000
WIDE_M = WIDE * M_PX
TOP = 8.9                                  # height at the top edge, where y = 0
CX = 0; CZ = TOP - TALL * M_PX / 2
top_of = lambda i: BASE + RISE * STARS[i]
lamp_x = lambda i: (i - (LAMPS - 1) / 2) * STEP
def px(x, y, z): # a place in the scene to a place on the full picture
    k = FAR / (FAR + y); return (x * k / M_PX + WIDE / 2, (TOP - (EYE + (z - EYE) * k)) / M_PX)
CROPS = {'pc': (0, 2200)}                  # one picture for all: a phone shows a part of it and moves along
TILE = {'pc': (880, 656)}
FLAT = .75                                 # the plain colours are saved this much smaller: the page never draws more than 1,718 pixels across
SPOTS = [px(lamp_x(i), WALL, top_of(i) + PEAK - .08) for i in range(LAMPS)]  # where the page draws each light, RanksPage.tsx
REACH = 60                                 # how far its beam falls, in pixels
