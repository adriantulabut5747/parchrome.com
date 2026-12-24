# Builds the war room in 3D and renders it in parts: its plain colours, the moonlight, and the light of each of the ten lamps on its
# own. The page adds them up live (app/sections/ml/room.ts), so every lamp can go out. Usage:
#   blender -b -P scene.py -- <work folder> <samples> [names of the parts to render, all when left out: flat moon 0 1 ... 9]
# Metres: x right, y away from the camera, z up. The lamps hang in the plane y = 0, 0.6 apart, and there 6 m is 1000 pixels of the
# full picture. layout.py has the same numbers for the other steps.
import math, sys
from pathlib import Path
import bpy, bmesh, numpy as np
from mathutils import Vector
sys.path.insert(0, str(Path(__file__).parent))
from kit import *
MAP = picture('map', 'map.png')

# ---------- the wall, its window and the pillars ----------
wall = box(-8, 11, WALL, WALL + .6, -.2, 9.5, STONE, 0)
X0, X1, Z0, ZS, ZT = WINDOW
cut, _ = arch(X0, X1, Z0, ZS, ZT, WALL - .3, WALL + 1, STONE); k = wall.modifiers.new('hole', 'BOOLEAN'); k.object = cut; k.operation = 'DIFFERENCE'; cut.hide_render = True
_, rim = arch(X0 - .0, X1 + .0, Z0, ZS, ZT, WALL + 5, WALL + 5.1, STONE); bpy.data.objects.remove(_, do_unlink=True)
for p, q in zip(rim[1:], rim[2:]): # dressed stones round the window
    c = Vector(((X0 + X1) / 2, 0, ZS)); P, Q = Vector((p[0], 0, p[1])), Vector((q[0], 0, q[1])); out = ((P + Q) / 2 - (c if p[1] > ZS else Vector((c.x, 0, (p[1] + q[1]) / 2)))).normalized() * .2
    if (P - Q).length > 1: rod((p[0] + (.1 if p[0] > c.x else -.1), WALL - .02, p[1]), (q[0] + (.1 if q[0] > c.x else -.1), WALL - .02, q[1]), .12, TRIM); continue
    bm = bmesh.new(); v = [bm.verts.new((w.x, y, w.z)) for y in (WALL - .09, WALL + .1) for w in (P, Q, Q + out, P + out)]
    for f in ((0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)): bm.faces.new([v[i] for i in f])
    add(bm, 'stone', TRIM, .01)
box(X0 - .3, X1 + .3, WALL - .22, WALL + .3, Z0 - .2, Z0, TRIM, .02)
for i in range(1, 4): x = X0 + (X1 - X0) * i / 4; rod((x, WALL + .2, Z0), (x, WALL + .2, ZT), .022 if i != 2 else .04, IRON)
for z in np.arange(Z0 + .5, ZT, .55): rod((X0, WALL + .2, z), (X1, WALL + .2, z), .018, IRON)
n0, n1 = X0 - .35, X1 + 1.75; sheet([(n0, WALL + 1.2, ZT + .75 - (n1 - n0) * 1.3), (n1, WALL + 1.2, ZT + .75 - (n1 - n0) * 1.3), (n1, WALL + 1.2, ZT + .75), (n0, WALL + 1.2, ZT + .75)], NIGHT)
for x in PILLARS:
    box(x - .3, x + .3, WALL - .28, WALL + .1, 0, 9.5, TRIM, .03); box(x - .4, x + .4, WALL - .38, WALL + .1, 0, .5, TRIM, .04)
    for z in (6.1, 6.28): box(x - .38, x + .38, WALL - .36, WALL + .1, z, z + .12, TRIM, .03)
box(-8, 11, WALL - .12, WALL + .1, 6.42, 6.62, TRIM, .03); box(-8, 11, WALL - .1, WALL + .1, .9, 1.02, TRIM, .02)
sheet([(-8, -9, 0), (11, -9, 0), (11, WALL, 0), (-8, WALL, 0)], FLOOR)
for x in (-3.86,): # a house banner past the left pillar; on the right it would hang over the window
    s = 1 if x > 0 else -1; c = x + s * .62; drape(c - .42, c + .42, WALL - .06, 2.2, 5.6, CLOTH, .05, 3); rod((c - .52, WALL - .09, 5.62), (c + .52, WALL - .09, 5.62), .03, GOLD)
    box(c - .42, c + .42, WALL - .125, WALL - .115, 2.2, 2.3, GOLD, 0); gem(c, WALL - .16, 4.3, .2, .62, GOLD, 4)

# ---------- the board the answer hangs on ----------
B0, B1, BZ0, BZ1 = BOARD
box(B0, B1, WALL - .06, WALL, BZ0, BZ1, SLATE, 0)
for x0, x1, z0, z1 in ((B0 - .09, B1 + .09, BZ1, BZ1 + .1), (B0 - .09, B1 + .09, BZ0 - .1, BZ0), (B0 - .09, B0, BZ0, BZ1), (B1, B1 + .09, BZ0, BZ1)): box(x0, x1, WALL - .13, WALL, z0, z1, WOOD, .018)
for x0, x1, z0, z1 in ((B0, B1, BZ1 - .022, BZ1), (B0, B1, BZ0, BZ0 + .022), (B0, B0 + .022, BZ0, BZ1), (B1 - .022, B1, BZ0, BZ1)): box(x0, x1, WALL - .085, WALL, z0, z1, GOLD, 0)
for x in (B0 - .045, B1 + .045):
    for z in (BZ0 - .05, BZ1 + .05): box(x - .1, x + .1, WALL - .15, WALL - .02, z - .1, z + .1, GOLD, .02); gem(x, WALL - .16, z, .045, .11, GOLD, 4)

# ---------- the rail and its ten lamps ----------
R = LAMPS * STEP / 2
box(-R - .12, R + .12, -.09, .09, RAIL - .1, RAIL + .1, BEAM, .015)
for x in (-R - .06, R + .06, 0): box(x - .07, x + .07, -.105, .105, RAIL - .115, RAIL + .115, IRON, .01)
for x in (-R + .3, R - .3): # two chains hold it
    for i in range(34): z = RAIL + .1 + i * .1; rod((x, 0, z), (x, 0, z + .085), .017 if i % 2 else .011, IRON, 6)
SPOTS = []
for i in range(LAMPS):
    x = lamp_x(i); rod((x, 0, RAIL - .1), (x, 0, HOOD + .3), .012, IRON, 8)
    spin([(.03, HOOD + .42), (.055, HOOD + .38), (.06, HOOD + .31), (.12, HOOD + .27), (.2, HOOD + .15), (.243, HOOD + .02), (.248, HOOD)], x, 0, STEEL); spin([(.234, HOOD + .012), (.19, HOOD + .14), (.108, HOOD + .255), (.0, HOOD + .26)], x, 0, INNER)
    spin([(.25, HOOD + .016), (.262, HOOD), (.25, HOOD - .016), (.236, HOOD)], x, 0, GOLD); gem(x, 0, HOOD + .05, .055, .2, BULB[i])
    sp = bpy.data.lights.new('lamp', 'SPOT'); sp.energy = 95; sp.color = (1, 1, 1); sp.spot_size = math.radians(92); sp.spot_blend = .6; sp.shadow_soft_size = .03; o = bpy.data.objects.new('lamp', sp); o.location = (x, -.0, HOOD - .06); COL.objects.link(o)
    pt = bpy.data.lights.new('in', 'POINT'); pt.energy = 2.2; pt.shadow_soft_size = .03; q = bpy.data.objects.new('in', pt); q.location = (x, 0, HOOD + .16); COL.objects.link(q); SPOTS.append((o, q))

# ---------- the table ----------
T, X, F, K = TABLE # height, half width, front, back
box(-X, X, F, K, T - .1, T, WOOD, .02); box(-X - .02, X + .02, F - .02, K + .02, T - .15, T - .1, WOOD, .012); box(-X + .12, X - .12, F + .1, K - .1, T - .36, T - .15, WOOD, .01)
box(-X - .004, X + .004, F - .004, K, T - .068, T - .045, GOLD, 0)
for x in (-X + .22, X - .22, -.95, .95):
    for y in (F + .2, K - .2): spin([(.09, T - .3), (.09, T - .42), (.055, T - .46), (.1, T - .6), (.07, T - .8), (.045, T - .86), (.085, T - .92), (.09, 0)], x, y, WOOD, 24)
box(-.62, .62, F + .02, K - .02, T, T + .006, CLOTH, 0); drape(-.62, .62, F - .03, T - .44, T + .004, CLOTH, .018, 4)
for x in (-.6, .57): box(x, x + .03, F + .0, K - .02, T + .006, T + .009, GOLD, 0); box(x, x + .03, F - .062, F - .056, T - .44, T, GOLD, 0)
box(-.62, .62, F - .064, F - .056, T - .44, T - .4, GOLD, 0); gem(0, F - .066, T - .2, .085, .24, GOLD, 4)
M = (-1.28, 1.28, F + .28, K - .34); z = T + .014
sheet([(M[0], M[2], z), (M[1], M[2], z), (M[1], M[3], z), (M[0], M[3], z)], MAP)
on = lambda u, v: (M[0] + (M[1] - M[0]) * u / 100, M[3] - (M[3] - M[2]) * v / 100) # a place on the map, as it is drawn
def tower(u, v, c, s=1.0): x, y = on(u, v); spin([(.05 * s, z), (.05 * s, z + .025 * s), (.03 * s, z + .04 * s), (.026 * s, z + .13 * s), (.04 * s, z + .15 * s), (.0, z + .15 * s)], x, y, IVORY if c is BLUE else DARK, 16); gem(x, y, z + .21 * s, .03 * s, .11 * s, c)
for u, v in ((9, 32), (9, 60), (40, 91), (68, 91), (30, 70), (44, 56)): tower(u, v, BLUE, 1.25); tower(100 - u, 100 - v, RED, 1.25)
tower(9, 91, BLUE, 2.3); tower(91, 9, RED, 2.3)
for u, v, m in ((22, 80, IVORY), (52, 47, IVORY), (60, 88, IVORY), (16, 48, IVORY), (48, 76, IVORY), (63, 30, DARK), (80, 60, DARK), (52, 14, DARK), (76, 24, DARK), (36, 22, DARK)): # the ten heroes
    x, y = on(u, v); spin([(.045, z), (.045, z + .018), (.02, z + .05), (.017, z + .1), (.032, z + .115), (.0, z + .12)], x, y, m, 16); spin([(.0, z + .112), (.02, z + .118), (.029, z + .142), (.02, z + .166), (.0, z + .172)], x, y, m, 16)
def book(x, y, z, w, d, h, m, t): box(x - w / 2, x + w / 2, y - d / 2, y + d / 2, z, z + h, m, .008, t); box(x - w / 2 + .012, x + w / 2 + .004, y - d / 2 + .01, y + d / 2 - .01, z + .012, z + h - .012, PAPER, 0, t)
book(-1.92, .02, T, .46, .34, .075, LEATHER[0], .12); book(-1.9, .02, T + .075, .42, .31, .06, LEATHER[1], -.16); book(-1.94, .03, T + .135, .36, .27, .055, LEATHER[2], .3)
for x, y, t in ((1.72, .16, .2), (1.86, .02, .14), (1.79, .09, .17)): c, s = math.cos(t) * .3, math.sin(t) * .3; k = .05 + (.085 if x == 1.79 else 0); rod((x - c, y - s, T + k), (x + c, y + s, T + k), .046, PAPER, 20); rod((x - .03, y - .006, T + k), (x + .03, y + .006, T + k), .049, LEATHER[0], 20)
for x, y, t in ((-1.72, -.85, .3), (-1.6, -1.12, -.2), (1.7, -.95, -.35), (1.86, -.7, .15)): box(x - .14, x + .14, y - .19, y + .19, T + .002 + abs(t) * .01, T + .005 + abs(t) * .01, PAPER, 0, t)
for x, c in ((-2.06, BLUE), (2.08, RED)): # each side's stone, on a stand
    y = -.42; spin([(.11, T), (.11, T + .03), (.045, T + .06), (.035, T + .13), (.075, T + .17), (.0, T + .17)], x, y, GOLD, 32); gem(x, y, T + .33, .07, .34, c)
spin([(.05, T), (.055, T + .01), (.012, T + .03), (.012, T + .1), (.05, T + .14), (.062, T + .2), (.056, T + .24)], 1.48, -.3, GOLD, 28)

# ---------- the moon ----------
gobo(*MOON)
ar = bpy.data.lights.new('sky', 'AREA'); ar.energy = 190; ar.color = (.42, .60, 1.0); ar.shape = 'RECTANGLE'; ar.size, ar.size_y = X1 - X0, ZT - Z0; sky = bpy.data.objects.new('sky', ar); sky.location = ((X0 + X1) / 2, WALL + .9, (Z0 + ZT) / 2 + .5); sky.rotation_euler = Vector((-.45, -1, -.35)).to_track_quat('-Z', 'Y').to_euler(); sky.visible_camera = False; COL.objects.link(sky)
# a soft cold light from the front, high up: it draws the hoods, the beam and the frame out of the dark
fr = bpy.data.lights.new('front', 'AREA'); fr.energy = 150; fr.color = (.50, .66, 1.0); fr.size = 5; front = bpy.data.objects.new('front', fr); front.location = (3.2, -6.5, 8.6); front.rotation_euler = (Vector((0, 0, 3.6)) - Vector(front.location)).to_track_quat('-Z', 'Y').to_euler(); front.visible_camera = False; COL.objects.link(front)
# the two stones and the bases light what is near them, since a small glowing thing alone is mostly noise
near = []
for (x, y, zz), c, e in (((-2.06, -.42, T + .36), (.12, .45, 1), 5), ((2.08, -.42, T + .36), (1, .14, .08), 5), ((*on(9, 91), T + .5), (.12, .45, 1), 1.6), ((*on(91, 9), T + .5), (1, .14, .08), 1.6)):
    p = bpy.data.lights.new('near', 'POINT'); p.energy = e; p.color = c; p.shadow_soft_size = .09; o = bpy.data.objects.new('near', p); o.location = (x, y, zz); COL.objects.link(o); near.append(o)

render([sun, sky, front, *near], SPOTS, BULB, MOONLIT)
