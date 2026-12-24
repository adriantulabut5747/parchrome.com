# Where things are in the war room, in metres, and how that becomes a place on the picture. Shared by scene.py and pictures.py.
LAMPS, STEP = 10, .6
WALL = .4                                  # the back wall; the lamps hang at 0
RAIL, HOOD = 4.6, 3.94                     # the beam, and the lower edge of a lamp's hood
BOARD = (-3.02, 3.02, 1.52, 3.96)          # left, right, bottom, top
TABLE = (1.0, 2.35, -1.8, .3)              # height, half its width, front, back
WINDOW = (4.4, 6.4, 2.6, 4.7, 6.12)        # left, right, sill, where the arch starts, its top
PILLARS = (-3.5, 3.5, 7.4)
MOON = (-1.0, 6.35, 3.6)                    # where the moonlight lands on the wall, and how wide its picture is
FAR, EYE = 8.0, 3.2                        # the camera: how far from the lamps, how high
WIDE, TALL = 2200, 1380                    # the full picture; 1000 pixels are 6 m where the lamps hang
LEFT = 300                                 # the first lamp's side of the row starts here
M_PX = 6 / 1000
WIDE_M = WIDE * M_PX
TOP = 8.23                                 # height at the top edge, in the lamps' plane
CX = -3 - LEFT * M_PX + WIDE_M / 2; CZ = TOP - TALL * M_PX / 2
lamp_x = lambda i: (i - (LAMPS - 1) / 2) * STEP
def px(x, y, z): # a place in the room to a place on the full picture
    k = FAR / (FAR + y); return ((x * k + 3) / M_PX + LEFT, (TOP - (EYE + (z - EYE) * k)) / M_PX)
SET = 'room'                               # the folder in app/sections/ml/art
CROPS = {'pc': (0, 2200), 'phone': (243, 1114)}      # left edge and width; WarRoom.tsx
TILE = {'pc': (880, 552), 'phone': (512, 634)}
FLAT = 1                                   # the plain colours are saved at full size
SPOTS = [(350 + 100 * i, 712) for i in range(LAMPS)]  # where the page draws each light, WarRoom.tsx
REACH = 190                                # how far its beam falls, in pixels
