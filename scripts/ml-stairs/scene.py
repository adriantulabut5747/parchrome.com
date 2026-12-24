# Builds the rank stairs in 3D: ten steps, each as tall as the stars its rank takes, and an alcove in the wall over each. Every alcove
# has its own light, so the page can light them up to your rank. Usage:
#   blender -b -P scene.py -- <work folder> <samples> [names of the parts to render, all when left out: flat moon 0 1 ... 9]
# Metres: x right, y away from the camera, z up. layout.py has the places.
import math, sys
from pathlib import Path
import bpy, bmesh, numpy as np
from mathutils import Vector
sys.path[:0] = [str(Path(__file__).parent), str(Path(__file__).parents[1] / 'ml-room')]
import kit
from kit import *
NICHE = mat('niche', tex='large_floor_tiles_02', scale=.7, sat=.35, val=1.05, tint=(.95, .97, 1.05), bump=.7)
STEPS = mat('steps', tex='large_floor_tiles_02', scale=.4, sat=.35, val=1.2, tint=(.9, .96, 1.1), bump=1.0)

# ---------- the wall, with an alcove over each step ----------
wall = box(-9, 9, WALL, WALL + 1.4, -.3, 9.5, STONE, 0)
def hole(o, x0, x1, z0, zs, zt, back):
    cut, pts = arch(x0, x1, z0, zs, zt, WALL - .3, back, NICHE); k = o.modifiers.new('hole', 'BOOLEAN'); k.object = cut; k.operation = 'DIFFERENCE'; k.material_mode = 'TRANSFER'; cut.hide_render = True; return pts
def dressed(pts, zs, cx, wide=.13, out=.05, sill=True): # cut stones round an opening
    for p, q in zip(pts[1:], pts[2:] + (pts[:1] if sill else [])):
        P, Q = Vector((p[0], 0, p[1])), Vector((q[0], 0, q[1])); s = 1 if (P.x + Q.x) / 2 > cx else -1
        if (P - Q).length > .4: box(min(P.x, P.x + s * wide), max(P.x, P.x + s * wide), WALL - out, WALL + .06, min(P.z, Q.z), max(P.z, Q.z), TRIM, .012); continue
        m = ((P + Q) / 2 - Vector((cx, 0, zs - .1))).normalized() * wide; bm = bmesh.new(); v = [bm.verts.new((w.x, y, w.z)) for y in (WALL - out, WALL + .06) for w in (P, Q, Q + m, P + m)]
        for f in ((0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)): bm.faces.new([v[i] for i in f])
        add(bm, 'stone', TRIM, .008)
SPOTS = []
for i in range(LAMPS):
    x, h = lamp_x(i), top_of(i); pts = hole(wall, x - WIDE_IN, x + WIDE_IN, h + .1, h + SPRING, h + PEAK, WALL + DEEP)
    dressed(pts, h + SPRING, x, .11)
    # the step: a block, a rounded edge with a line of gold under it, and a sill under the alcove
    x0, x1 = x - STEP / 2, x + STEP / 2; last = i == LAMPS - 1; wide = 9 if last else x1
    box(x0, wide, FRONT + .05, WALL + .02, -.2, h - .1, STONE, 0); box(x0 - .03, wide, FRONT, WALL + .02, h - .1, h, STEPS, .02); box(x0 - .012, wide, FRONT + .034, WALL, h - .124, h - .1, GOLD, 0)
    box(x - WIDE_IN - .125, x + WIDE_IN + .125, WALL - .1, WALL + .05, h, h + .1, TRIM, .015)
    # a small stand for the badge
    spin([(.2, h + .1), (.2, h + .13), (.15, h + .15), (.13, h + .19), (.16, h + .21), (.16, h + .225), (.0, h + .225)], x, WALL + .22, GOLD, 40)
    # the lamp hangs in the point of the arch, over the badge; a stone on the front says it burns
    gem(x, WALL - .085, h + PEAK + .1, .05, .19, BULB[i], 4)
    sp = bpy.data.lights.new('lamp', 'SPOT'); sp.energy = 74; sp.color = (1, 1, 1); sp.spot_size = math.radians(128); sp.spot_blend = .8; sp.shadow_soft_size = .05; o = bpy.data.objects.new('lamp', sp)
    o.location = (x, WALL + .2, h + PEAK - .12); o.rotation_euler = Vector((0, -.62, -1)).to_track_quat('-Z', 'Y').to_euler(); COL.objects.link(o)
    pt = bpy.data.lights.new('in', 'POINT'); pt.energy = 6; pt.shadow_soft_size = .06; q = bpy.data.objects.new('in', pt); q.location = (x, WALL + .3, h + .8); COL.objects.link(q)
    out = bpy.data.lights.new('out', 'POINT'); out.energy = .9; out.shadow_soft_size = .05; r = bpy.data.objects.new('out', out); r.location = (x, WALL - .2, h + PEAK + .1); COL.objects.link(r); SPOTS.append((o, q, r))
box(-9, -LAMPS / 2 * STEP, FRONT + .5, WALL + .02, -.2, .17, STEPS, .02) # a low step to come in from
sheet([(-9, -12, 0), (9, -12, 0), (9, WALL, 0), (-9, WALL, 0)], FLOOR)

# ---------- the window, two pillars and the ledge ----------
X0, X1, Z0, ZS, ZT = WINDOW
rim = hole(wall, X0, X1, Z0, ZS, ZT, WALL + 2); dressed(rim, ZS, (X0 + X1) / 2, .2, .09, False); box(X0 - .3, X1 + .3, WALL - .2, WALL + .3, Z0 - .18, Z0, TRIM, .02)
for i in range(1, 4): x = X0 + (X1 - X0) * i / 4; rod((x, WALL + .25, Z0), (x, WALL + .25, ZT), .02 if i != 2 else .034, IRON)
for z in np.arange(Z0 + .45, ZT, .5): rod((X0, WALL + .25, z), (X1, WALL + .25, z), .016, IRON)
n0, n1 = X0 - .5, X1 + 1.0; sheet([(n0, WALL + 1.5, ZT + .5 - (n1 - n0) * 1.2), (n1, WALL + 1.5, ZT + .5 - (n1 - n0) * 1.2), (n1, WALL + 1.5, ZT + .5), (n0, WALL + 1.5, ZT + .5)], NIGHT)
for x in (-5.75, 5.75):
    box(x - .3, x + .3, WALL - .3, WALL + .1, 0, 9.5, TRIM, .03)
    for z in (5.3, 5.46): box(x - .37, x + .37, WALL - .37, WALL + .1, z, z + .1, TRIM, .03)
drape(-6.95, -6.2, WALL - .06, 1.5, 4.7, CLOTH, .05, 3); rod((-7.05, WALL - .09, 4.72), (-6.1, WALL - .09, 4.72), .03, GOLD); gem(-6.57, WALL - .15, 3.4, .16, .5, GOLD, 4)

# ---------- the moon ----------
gobo(*MOON); su.energy = 2.1; kit.FILL = .13
ar = bpy.data.lights.new('sky', 'AREA'); ar.energy = 45; ar.color = (.42, .60, 1.0); ar.shape = 'RECTANGLE'; ar.size, ar.size_y = X1 - X0, ZT - Z0; sky = bpy.data.objects.new('sky', ar); sky.location = ((X0 + X1) / 2, WALL + 1.0, (Z0 + ZT) / 2 + .4); sky.rotation_euler = Vector((-.2, -1, -.6)).to_track_quat('-Z', 'Y').to_euler(); sky.visible_camera = False; COL.objects.link(sky)
# a soft cold light from the front, high up on the left: it draws the edges of the steps out of the dark
fr = bpy.data.lights.new('front', 'AREA'); fr.energy = 460; fr.color = (.50, .66, 1.0); fr.size = 4; front = bpy.data.objects.new('front', fr); front.location = (-6.5, -5.5, 7.6); front.rotation_euler = (Vector((1, 0, 1.6)) - Vector(front.location)).to_track_quat('-Z', 'Y').to_euler(); front.visible_camera = False; COL.objects.link(front)

render([sun, sky, front], SPOTS, BULB, {NIGHT: .62})
