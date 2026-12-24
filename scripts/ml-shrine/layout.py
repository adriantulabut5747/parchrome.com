# Where things are in the emblem shrine, in metres, and how that becomes a place on the picture. The same names as in ../ml-room/layout.py,
# since kit.py there reads them. emblems.css has the places of the emblem and the three talents: change them together.
LAMPS, STEP = 5, 1.0                       # the lights: the lamp with the candles, the emblem, and each of its three talents
WALL = 0.0                                 # the front of the wall
NICHE = (-1.3, 1.3, 3.05, 4.55, 6.08, .72) # left, right, sill, where the arch starts, its top, how deep
DISC = (4.42, .98)                         # the emblem's disc: its middle's height, and its radius
PLATE = (.78, 3.38)                       # the name's plate: half its width, and its top
BOARD = (-1.82, 1.82, .2, 2.72)            # left, right, bottom, top
SOCKET = (1.2, 2.2, .37)                   # the talents: how far apart, how high, their radius
MOON = (-1.75, 5.0, 2.7)                    # where the moonlight lands on the wall, and how wide its picture is
FAR, EYE = 13.0, 3.6                       # the camera: how far from the wall, how high
WIDE, TALL = 1600, 2560                    # the full picture, 4 m by 6.4 m; the page gets half of it
M_PX = .0025
WIDE_M = WIDE * M_PX
TOP = TALL * M_PX
CX = 0; CZ = TOP / 2
def px(x, y, z): # a place in the scene to a place on the picture, in percent
    k = FAR / (FAR + y); return (50 + x * k / WIDE_M * 100, (TOP - (EYE + (z - EYE) * k)) / TOP * 100)
if __name__ == '__main__': print('emblem', px(0, .5, DISC[0]), 'wide', 2 * DISC[1] * FAR / (FAR + .5) / WIDE_M * 100, 'talents', px(SOCKET[0], -.1, SOCKET[1]), 'wide', 2 * SOCKET[2] / WIDE_M * 100, 'board', px(BOARD[0], 0, BOARD[3]), px(BOARD[1], 0, BOARD[2]))
