# Builds the shrine of the emblems page in 3D: a stone alcove with a disc for the emblem, and under it a board with a socket for each talent.
# Every light is a picture of its own, so the page can colour the emblem's and the talents' light. Usage:
#   blender -b -P scene.py -- <work folder> <samples> [names of the parts to render, all when left out: flat moon 0 1 2 3 4]
# Metres: x right, y away from the camera, z up; the wall is y = 0. layout.py has the places.
import math, sys
from pathlib import Path
import bpy, bmesh
from mathutils import Vector
sys.path[:0] = [str(Path(__file__).parent), str(Path(__file__).parents[1] / 'ml-room')]
import kit
from kit import *
from layout import BOARD, DISC, MOON, NICHE, PLATE, SOCKET
cd.sensor_fit = 'HORIZONTAL' # an upright picture
BACK = mat('back', tex='large_floor_tiles_02', scale=.62, sat=.35, val=1.0, tint=(.92, .96, 1.06), bump=.9)
WAX, FLAME, PIT = mat('wax', (.74, .66, .5), .5), BULB[0], mat('pit', (.011, .012, .016), .5) # the pits are near black, so the game's icons stand out in them

def dish(profile, x, z, m, n=96): # (radius, y) pairs turned round a line that points at the camera
    bm = bmesh.new(); rings = []
    for r, y in profile: rings.append([bm.verts.new((x + r * math.cos(t), y, z + r * math.sin(t))) for t in (i / n * math.tau for i in range(n))])
    for p, q in zip(rings, rings[1:]):
        for i in range(n): bm.faces.new((p[i], p[(i + 1) % n], q[(i + 1) % n], q[i]))
    if profile[-1][0] < .3 and profile[-1][0] > 0: bm.faces.new(rings[-1])
    return add(bm, 'dish', m, smooth=True)
def ring(r, w, y, x, z, m): # a round bar bent into a circle
    return dish([(r + w * math.cos(t), y + w * math.sin(t)) for t in (i / 12 * math.tau for i in range(13))], x, z, m)

# ---------- the wall and its alcove ----------
X0, X1, Z0, ZS, ZT, DEEP = NICHE
wall = box(-4, 4, WALL, WALL + 1.4, -.5, 8, STONE, 0)
cut, rim = arch(X0, X1, Z0, ZS, ZT, WALL - .3, WALL + DEEP, BACK); k = wall.modifiers.new('hole', 'BOOLEAN'); k.object = cut; k.operation = 'DIFFERENCE'; k.material_mode = 'TRANSFER'; cut.hide_render = True
for grow, wide, out in ((0, .2, .1), (.2, .07, .16)): # two rows of cut stone round it
    for p, q in zip(rim[1:], rim[2:] + rim[:1]):
        P, Q = Vector((p[0], 0, p[1])), Vector((q[0], 0, q[1])); s = 1 if (P.x + Q.x) > 0 else -1
        if (P - Q).length > 1: x = P.x + s * grow; [box(min(x, x + s * wide), max(x, x + s * wide), WALL - out, WALL + .08, Z0 + (ZS - Z0) * i / 3, Z0 + (ZS - Z0) * (i + 1) / 3, TRIM, .014) for i in range(3)]; continue
        n0, n1 = ((v - Vector((0, 0, ZS - .35))).normalized() for v in (P, Q)); a, b = P + n0 * grow, Q + n1 * grow
        bm = bmesh.new(); v = [bm.verts.new((w.x, y, w.z)) for y in (WALL - out, WALL + .08) for w in (a, b, b + n1 * wide, a + n0 * wide)]
        for f in ((0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)): bm.faces.new([v[i] for i in f])
        add(bm, 'stone', TRIM, .006 if grow else .012)
box(X0 - .42, X1 + .42, WALL - .34, WALL + DEEP, Z0 - .14, Z0, TRIM, .02); box(X0 - .32, X1 + .32, WALL - .22, WALL + .2, Z0 - .25, Z0 - .13, TRIM, .02)

# ---------- the emblem's disc ----------
DZ, R = DISC; y = WALL + DEEP
dish([(R + .15, y + .02), (R + .15, y - .1), (R + .05, y - .14), (R, y - .1)], 0, DZ, TRIM)
dish([(R + .01, y - .1), (R - .1, y - .075), (R * .5, y - .045), (.02, y - .04)], 0, DZ, PIT)
ring(R, .04, y - .14, 0, DZ, GOLD); ring(R - .1, .012, y - .08, 0, DZ, GOLD)
for i in range(24): t = i / 24 * math.tau; dish([(.022, y - .13), (.016, y - .155), (.001, y - .16)], (R + .095) * math.cos(t), DZ + (R + .095) * math.sin(t), GOLD, 10)
for i in range(4): t = i / 4 * math.tau; gem((R + .02) * math.cos(t), y - .2, DZ + (R + .02) * math.sin(t), .085, .26 if i % 2 else .17, GOLD, 4)

# ---------- the plate with the emblem's name, standing on the sill ----------
PW, PT = PLATE
box(-PW, PW, WALL - .1, WALL - .02, Z0, PT, PIT, .01)
for x0, x1, z0, z1 in ((-PW - .03, PW + .03, PT, PT + .03), (-PW - .03, PW + .03, Z0 + .0, Z0 + .03), (-PW - .03, -PW, Z0, PT), (PW, PW + .03, Z0, PT)): box(x0, x1, WALL - .125, WALL - .02, z0, z1, GOLD, .006)
for x in (-PW - .015, PW + .015): gem(x, WALL - .13, (Z0 + PT) / 2, .05, .16, GOLD, 4)

# ---------- the board and its three sockets ----------
B0, B1, BZ0, BZ1 = BOARD; SX, SZ, SR = SOCKET
box(B0, B1, WALL - .07, WALL, BZ0, BZ1, SLATE, 0)
for x0, x1, z0, z1 in ((B0 - .08, B1 + .08, BZ1, BZ1 + .09), (B0 - .08, B1 + .08, BZ0 - .09, BZ0), (B0 - .08, B0, BZ0, BZ1), (B1, B1 + .08, BZ0, BZ1)): box(x0, x1, WALL - .15, WALL, z0, z1, WOOD, .016)
for x0, x1, z0, z1 in ((B0, B1, BZ1 - .018, BZ1), (B0, B1, BZ0, BZ0 + .018), (B0, B0 + .018, BZ0, BZ1), (B1 - .018, B1, BZ0, BZ1)): box(x0, x1, WALL - .095, WALL, z0, z1, GOLD, 0)
for x in (B0 - .04, B1 + .04):
    for z in (BZ0 - .045, BZ1 + .045): box(x - .085, x + .085, WALL - .17, WALL - .02, z - .085, z + .085, GOLD, .018); gem(x, WALL - .18, z, .04, .1, GOLD, 4)
for a, b in ((-SX + SR, -SR), (SR, SX - SR)): rod((a, WALL - .075, SZ), (b, WALL - .075, SZ), .013, GOLD) # the talents follow each other
for x in (-SX, 0, SX):
    dish([(SR + .01, WALL - .06), (SR + .01, WALL - .13), (SR - .04, WALL - .13), (SR - .09, WALL - .085), (.02, WALL - .08)], x, SZ, PIT); ring(SR, .024, WALL - .13, x, SZ, GOLD)
    for i in range(4): t = (i + .5) / 4 * math.tau; dish([(.02, WALL - .15), (.014, WALL - .172), (.001, WALL - .176)], x + SR * math.cos(t), SZ + SR * math.sin(t), GOLD, 10)

# ---------- candles on the sill ----------
rnd.seed(5); warm = []
for x, y, h, r in ((-1.13, .16, .5, .075), (-.95, .02, .27, .065), (1.13, .16, .36, .075), (.98, .0, .2, .06), (1.2, -.06, .13, .06)):
    spin([(.001, Z0 + h - .02), (r * .8, Z0 + h - .03), (r, Z0 + h), (r * 1.02, Z0 + h * .5), (r * 1.12, Z0 + .03), (r * 1.5, Z0 + .012), (r * 1.6, Z0)], x, y, WAX)
    rod((x, y, Z0 + h - .02), (x, y, Z0 + h + .04), .006, DARK, 6); spin([(.001, Z0 + h + .02), (.022, Z0 + h + .06), (.026, Z0 + h + .09), (.014, Z0 + h + .15), (.001, Z0 + h + .2)], x, y, FLAME, 16)
    p = bpy.data.lights.new('flame', 'POINT'); p.energy = 5.5; p.shadow_soft_size = .04; o = bpy.data.objects.new('flame', p); o.location = (x, y - .06, Z0 + h + .14); COL.objects.link(o); warm.append(o)

# ---------- the lamp above, the emblem's light and the talents' ----------
def lamp(at, to, watts, size, blend=.7, soft=.05):
    l = bpy.data.lights.new('lamp', 'SPOT'); l.energy = watts; l.spot_size = math.radians(size); l.spot_blend = blend; l.shadow_soft_size = soft
    o = bpy.data.objects.new('lamp', l); o.location = at; o.rotation_euler = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y').to_euler(); COL.objects.link(o); return o
def point(at, watts, soft):
    l = bpy.data.lights.new('glow', 'POINT'); l.energy = watts; l.shadow_soft_size = soft; o = bpy.data.objects.new('glow', l); o.location = at; COL.objects.link(o); return o
spots = [(lamp((0, -2.6, 7.4), (0, .1, 3.2), 420, 62, .9, .12), lamp((0, -3.4, 4.2), (0, 0, 1.35), 95, 58, 1, .3), *warm), (point((0, WALL + DEEP - .62, DZ), 34, .3),), *((point((x, WALL - .34, SZ), 5, .12),) for x in (-SX, 0, SX))]
fr = bpy.data.lights.new('front', 'AREA'); fr.energy = 90; fr.color = (.50, .66, 1.0); fr.size = 3; front = bpy.data.objects.new('front', fr); front.location = (-3.4, -3.6, 6.4); front.rotation_euler = (Vector((.4, 0, 3)) - Vector(front.location)).to_track_quat('-Z', 'Y').to_euler(); COL.objects.link(front) # a soft cold light that draws the stones out of the dark
moonlight = [sun, gobo(*MOON), front]
kit.render(moonlight, spots, BULB, {})
