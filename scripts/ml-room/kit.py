# What the 3D scenes of the Mobile Legends pages share: materials, shapes, the moon, the camera, and how a scene is rendered in parts.
# A scene puts its own folder first on sys.path, so `layout` below is that scene's, then does `from kit import *`.
import math, random, sys
from pathlib import Path
import bpy, bmesh, numpy as np
from mathutils import Vector
from layout import *
a = sys.argv[sys.argv.index('--') + 1:]; OUT, SPP, ONLY = Path(a[0]), int(a[1]), a[2:]
rnd = random.Random(3)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; COL = S.collection

# ---------- materials ----------
def mat(name, color=(.5, .5, .5), rough=.6, metal=0.0, tex=None, scale=.4, sat=1.0, val=1.0, tint=None, bump=1.0, glow=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree; b = n.nodes['Principled BSDF']; L = n.links.new
    b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if tex:
        c = n.nodes.new('ShaderNodeTexCoord'); p = n.nodes.new('ShaderNodeMapping'); p.inputs['Scale'].default_value = (scale,) * 3; L(c.outputs['Object'], p.inputs[0])
        def img(k, raw):
            t = n.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(str(OUT / 'tex' / f'{tex}_{k}.jpg'), check_existing=True); t.projection = 'BOX'; t.projection_blend = .2
            if raw: t.image.colorspace_settings.name = 'Non-Color'
            L(p.outputs[0], t.inputs[0]); return t.outputs[0]
        h = n.nodes.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value = sat; h.inputs['Value'].default_value = val; L(img('Diffuse', False), h.inputs['Color']); out = h.outputs[0]
        if tint: x = n.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; L(out, x.inputs[6]); x.inputs[7].default_value = (*tint, 1); out = x.outputs[2]
        L(out, b.inputs['Base Color'])
        nm = n.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = bump; L(img('nor_gl', True), nm.inputs['Color']); L(nm.outputs[0], b.inputs['Normal'])
    if glow: b.inputs['Emission Color'].default_value = (*color, 1); b.inputs['Emission Strength'].default_value = glow
    return m
def picture(name, f, glow=0.0, rough=.8):
    m = mat(name, rough=rough); n = m.node_tree; b = n.nodes['Principled BSDF']; t = n.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(str(OUT / f)); t.extension = 'EXTEND'
    n.links.new(t.outputs[0], b.inputs['Base Color'])
    if glow: n.links.new(t.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = glow
    return m
STONE = mat('stone', tex='medieval_blocks_03', scale=.34, sat=.42, val=1.0, tint=(.86, .94, 1.12), bump=1.5)
TRIM = mat('trim', tex='large_floor_tiles_02', scale=.5, sat=.4, val=1.15, tint=(.9, .96, 1.1), bump=.8)
FLOOR = mat('floor', tex='large_floor_tiles_02', scale=.45, sat=.5, val=.8, bump=1.0)
WOOD = mat('wood', tex='wood_table_worn', scale=.55, sat=.92, val=1.25, bump=.7); BEAM = mat('beam', tex='dark_wooden_planks', scale=.6, sat=.9, val=.9, tint=(1.0, .86, .72), bump=1.2)
SLATE = mat('slate', (.042, .044, .052), .58); IRON = mat('iron', (.045, .05, .062), .42, .85); STEEL = mat('steel', (.10, .17, .33), .34, .35); INNER = mat('inner', (.78, .72, .6), .5)
GOLD = mat('gold', (.62, .40, .13), .32, .9); CLOTH = mat('cloth', (.022, .055, .19), .85); PAPER = mat('paper', (.62, .52, .36), .85); IVORY = mat('ivory', (.55, .50, .42), .4); DARK = mat('dark', (.05, .035, .03), .4)
LEATHER = [mat(f'book{i}', c, .55) for i, c in enumerate([(.16, .03, .025), (.03, .06, .14), (.09, .055, .03)])]
NIGHT = picture('night', 'night.png', 1.0)
BLUE, RED = mat('blue', (.12, .46, 1.0), .2, glow=2.6), mat('red', (1.0, .13, .08), .2, glow=2.2)
BULB = [mat(f'bulb{i}', (1.0, .78, .46), .3) for i in range(LAMPS)]
MOONLIT = {NIGHT: 1.0, BLUE: 2.6, RED: 2.2} # what glows in the moonlight part

# ---------- shapes: built in world places, so the stone runs on from one to the next ----------
def add(bm, name, m, bevel=0.0, smooth=False):
    me = bpy.data.meshes.new(name); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); COL.objects.link(o); me.materials.append(m)
    if smooth: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 2; b.limit_method = 'ANGLE'
    return o
def box(x0, x1, y0, y1, z0, z1, m, bevel=.012, turn=0.0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); c = Vector(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2))
    for v in bm.verts: q = Vector((v.co.x * (x1 - x0), v.co.y * (y1 - y0), v.co.z * (z1 - z0))); q.rotate(__import__('mathutils').Euler((0, 0, turn))); v.co = q + c
    return add(bm, 'box', m, bevel)
def spin(profile, x, y, m, n=40, lie=None): # (radius, height) pairs turned round a line
    bm = bmesh.new(); rings = []
    for r, z in profile: rings.append([bm.verts.new((x + r * math.cos(t), y + r * math.sin(t), z)) for t in (i / n * math.tau for i in range(n))])
    for p, q in zip(rings, rings[1:]):
        for i in range(n): bm.faces.new((p[i], p[(i + 1) % n], q[(i + 1) % n], q[i]))
    return add(bm, 'spin', m, smooth=True)
def gem(x, y, z, r, h, m, sides=6):
    bm = bmesh.new(); top, bot = bm.verts.new((x, y, z + h * .5)), bm.verts.new((x, y, z - h * .5)); ring = [bm.verts.new((x + r * math.cos(t), y + r * math.sin(t), z + h * .08)) for t in (i / sides * math.tau + .3 for i in range(sides))]
    for i in range(sides): bm.faces.new((ring[i], ring[(i + 1) % sides], top)); bm.faces.new((ring[(i + 1) % sides], ring[i], bot))
    return add(bm, 'gem', m)
def rod(p, q, r, m, n=12): # a round bar from one place to another
    p, q = Vector(p), Vector(q); z = (q - p).normalized(); x = z.orthogonal().normalized(); y = z.cross(x); bm = bmesh.new()
    rings = [[bm.verts.new(e + (x * math.cos(t) + y * math.sin(t)) * r) for t in (i / n * math.tau for i in range(n))] for e in (p, q)]
    for i in range(n): bm.faces.new((rings[0][i], rings[0][(i + 1) % n], rings[1][(i + 1) % n], rings[1][i]))
    bm.faces.new(rings[0]); bm.faces.new(rings[1][::-1]); return add(bm, 'rod', m, smooth=False)
def sheet(pts, m, uv=((0, 0), (1, 0), (1, 1), (0, 1))):
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new(p) for p in pts]); u = bm.loops.layers.uv.new()
    for l, c in zip(f.loops, uv): l[u].uv = c
    me = bpy.data.meshes.new('sheet'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('sheet', me); COL.objects.link(o); me.materials.append(m); return o
def drape(x0, x1, y, z0, z1, m, fold=.03, waves=5): # cloth hanging down, in soft folds
    bm = bmesh.new(); nx, nz = 60, 12; g = [[bm.verts.new((x0 + (x1 - x0) * i / nx, y - fold * (1 - j / nz * .5) * (.5 + .5 * math.sin(i / nx * waves * math.tau + .7)), z0 + (z1 - z0) * j / nz)) for i in range(nx + 1)] for j in range(nz + 1)]
    for j in range(nz):
        for i in range(nx): bm.faces.new((g[j][i], g[j][i + 1], g[j + 1][i + 1], g[j + 1][i]))
    return add(bm, 'drape', m, smooth=True)

def arch(x0, x1, z0, zs, zt, y0, y1, m, name='arch'):
    w = (x1 - x0) / 2; c = (x0 + x1) / 2; pts = [(x0, z0), (x1, z0)] + [(x0 + 2 * w * math.cos(t), zs + (zt - zs) * math.sin(t) / math.sin(math.pi / 3)) for t in (i / 20 * math.pi / 3 for i in range(21))] # two arcs that meet in a point
    pts += [(2 * c - x, z) for x, z in pts[-2:1:-1]]; bm = bmesh.new(); f = [bm.verts.new((x, y0, z)) for x, z in pts]; b = [bm.verts.new((x, y1, z)) for x, z in pts]; n = len(pts)
    bm.faces.new(f); bm.faces.new(b[::-1])
    for i in range(n): bm.faces.new((f[i], b[i], b[(i + 1) % n], f[(i + 1) % n]))
    return add(bm, name, m), pts

# ---------- the moon ----------
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; BG = W.node_tree.nodes['Background']; BG.inputs[0].default_value = (.20, .30, .62, 1); FILL = .085
su = bpy.data.lights.new('moon', 'SUN'); su.energy = 1.55; su.color = (.52, .70, 1.0); su.angle = math.radians(.55); sun = bpy.data.objects.new('moon', su); way = Vector((-.40, 1, -.52)).normalized(); sun.rotation_euler = way.to_track_quat('-Z', 'Y').to_euler(); COL.objects.link(sun)
def gobo(x, z, w): # the moon comes in through a window behind us and lands on the wall round this place
    m = bpy.data.materials.new('gobo'); m.use_nodes = True; n = m.node_tree; n.nodes.clear(); t = n.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(str(OUT / 'gobo.png'), check_existing=True); t.image.colorspace_settings.name = 'Non-Color'; t.extension = 'CLIP'
    tr, df, mx, o = (n.nodes.new('ShaderNode' + s) for s in ('BsdfTransparent', 'BsdfDiffuse', 'MixShader', 'OutputMaterial')); df.inputs[0].default_value = (0, 0, 0, 1); n.links.new(t.outputs[0], mx.inputs[0]); n.links.new(df.outputs[0], mx.inputs[1]); n.links.new(tr.outputs[0], mx.inputs[2]); n.links.new(mx.outputs[0], o.inputs[0])
    y = -4.0; c = Vector((x, WALL, z)) - way * ((WALL - y) / way.y); s = w / 2; far = 30
    q = sheet([(c.x - far, y, c.z - far), (c.x + far, y, c.z - far), (c.x + far, y, c.z + far), (c.x - far, y, c.z + far)], m, [(.5 - far / w, .5 - far / w), (.5 + far / w, .5 - far / w), (.5 + far / w, .5 + far / w), (.5 - far / w, .5 + far / w)])
    q.visible_camera = q.visible_diffuse = q.visible_glossy = False; return q

# ---------- the camera ----------
cd = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', cd); COL.objects.link(cam); S.camera = cam; cam.location = (0, -FAR, EYE); cam.rotation_euler = (math.pi / 2, 0, 0)
cd.sensor_width = 36; cd.lens = 36 * FAR / WIDE_M; cd.shift_x = CX / WIDE_M; cd.shift_y = (CZ - EYE) / WIDE_M

# ---------- render ----------
S.render.engine = 'CYCLES'; c = S.cycles; P = bpy.context.preferences.addons['cycles'].preferences
for kind in ('OPTIX', 'CUDA'):
    try: P.compute_device_type = kind; P.get_devices(); break
    except TypeError: pass
for d in P.devices: d.use = d.type != 'CPU'
c.device = 'GPU'; c.max_bounces = 5; c.diffuse_bounces = 3; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 4; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
S.render.use_persistent_data = True; S.view_settings.view_transform = 'Raw'; S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '16'; S.render.film_transparent = False
def shot(name, w):
    S.render.resolution_x, S.render.resolution_y = w, round(w * TALL / WIDE); S.render.filepath = str(OUT / name); bpy.ops.render.render(write_still=True)
    i = bpy.data.images.load(str(OUT / (name + '.exr'))); v = np.empty(len(i.pixels), np.float32); i.pixels.foreach_get(v); np.save(OUT / (name + '.npy'), v.reshape(i.size[1], i.size[0], 4)[::-1, :, :3].astype(np.float16)); bpy.data.images.remove(i)
def glows(m, v): m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = v
def render(moonlight, spots, bulbs, moonlit): # one picture for the moon, one for each lamp (spots: its lights, bulbs: what glows), and the plain colours
    want = lambda n: not ONLY or n in ONLY
    for m in bulbs: m.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (1, 1, 1, 1)
    for part in ['moon', *range(len(spots))]:
        if not want(str(part)): continue
        moon = part == 'moon'; BG.inputs[1].default_value = FILL if moon else 0
        for o in moonlight: o.hide_render = not moon
        for i, pair in enumerate(spots):
            for o in pair: o.hide_render = i != part
            glows(bulbs[i], 6 if i == part else 0)
        for m, v in moonlit.items(): glows(m, v if moon else 0)
        c.samples = SPP; shot(f'light-{part}', WIDE // 2)
    if want('flat'): # every material shows its own colour and nothing else
        for m in bpy.data.materials:
            n = m.node_tree; b = n.nodes.get('Principled BSDF')
            if not b: continue
            e = n.nodes.new('ShaderNodeEmission'); s = b.inputs['Base Color']
            if s.links: n.links.new(s.links[0].from_socket, e.inputs[0])
            else: e.inputs[0].default_value = s.default_value
            n.links.new(e.outputs[0], next(x for x in n.nodes if x.type == 'OUTPUT_MATERIAL').inputs[0])
        for o in [*moonlight, *(o for p in spots for o in p)]: o.hide_render = True
        BG.inputs[1].default_value = 0; c.use_denoising = False; c.samples = 24; shot('flat', WIDE)
