# blender -b --factory-startup -P 5-wood.py -- <out.png> <width> <height> <samples>   the misty pine wood behind her, on nothing: red = how lit, green = how far in the mist, blue = how low
import bpy,sys,math,random
out,W,H,sam=sys.argv[sys.argv.index('--')+1:]; W,H,sam=int(W),int(H),int(sam); rnd=random.Random(11)
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; S.render.engine='BLENDER_EEVEE'; S.eevee.taa_render_samples=sam; S.render.film_transparent=True; S.view_settings.view_transform='Raw'
S.render.resolution_x,S.render.resolution_y=W,H; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.render.image_settings.color_depth='16'
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.32
def pine(n,seed):                # chunky tiers whose edge hangs in clumps, a little crooked
    r=random.Random(seed); V,F=[],[]; h=0; lean=r.uniform(-.05,.05)
    for i in range(n):
        k=i/(n-1); R=1.12*(1-k)**.85+.20; th=1.15-.55*k; seg=2*r.randint(8,10); a0=r.random()*6; b=len(V); x0=lean*h
        V.append((x0,0,h+th))
        for ring,(f,z) in enumerate(((.45,.50),(.82,.16),(1.,-.06))):
            for j in range(seg):
                clump=(1 if j%2 else .80) if ring==2 else (1 if j%2 else .93); q=a0+j/seg*math.tau; rr=R*f*clump*r.uniform(.93,1.07); V.append((x0+rr*math.cos(q),rr*math.sin(q),h+z*th-(.10*R*(j%2) if ring==2 else 0)+r.uniform(-.02,.02)))
        for j in range(seg):
            jj=(j+1)%seg; F.append((b,b+1+j,b+1+jj))
            for g in (0,1): F.append((b+1+g*seg+j,b+1+(g+1)*seg+j,b+1+(g+1)*seg+jj,b+1+g*seg+jj))
        c=len(V); V.append((x0,0,h+.05)); F+= [(c,b+1+2*seg+(j+1)%seg,b+1+2*seg+j) for j in range(seg)]
        h+=th*.56
    b=len(V); V+=[(.12*math.cos(j/8*math.tau),.12*math.sin(j/8*math.tau),z) for z in (-2.2,.3) for j in range(8)]; F+=[(b+j,b+(j+1)%8,b+8+(j+1)%8,b+8+j) for j in range(8)]
    m=bpy.data.meshes.new('p'); m.from_pydata(V,[],F); m.update()
    for p in m.polygons: p.use_smooth=True
    return m
mat=bpy.data.materials.new('m'); mat.use_nodes=True; t=mat.node_tree; N=t.nodes; N.clear(); L=t.links
D=N.new('ShaderNodeBsdfDiffuse'); D.inputs[0].default_value=(.8,.8,.8,1); R=N.new('ShaderNodeShaderToRGB'); L.new(D.outputs[0],R.inputs[0]); B=N.new('ShaderNodeRGBToBW'); L.new(R.outputs[0],B.inputs[0])
C=N.new('ShaderNodeCameraData'); G=N.new('ShaderNodeNewGeometry'); X=N.new('ShaderNodeSeparateXYZ'); L.new(G.outputs['Position'],X.inputs[0])
far=N.new('ShaderNodeMapRange'); far.inputs[1].default_value=15; far.inputs[2].default_value=62; L.new(C.outputs['View Z Depth'],far.inputs[0])
low=N.new('ShaderNodeMapRange'); low.inputs[1].default_value=3.2; low.inputs[2].default_value=-1.; L.new(X.outputs[2],low.inputs[0])
K=N.new('ShaderNodeCombineColor'); L.new(B.outputs[0],K.inputs[0]); L.new(far.outputs[0],K.inputs[1]); L.new(low.outputs[0],K.inputs[2]); E=N.new('ShaderNodeEmission'); L.new(K.outputs[0],E.inputs[0]); O=N.new('ShaderNodeOutputMaterial'); L.new(E.outputs[0],O.inputs[0])
P=[pine(rnd.randint(6,8),s) for s in range(9)]
for m in P: m.materials.append(mat)
def put(x,y,s,squash=1.):
    o=bpy.data.objects.new('t',rnd.choice(P)); o.location=(x,y,rnd.uniform(-.5,0)); o.rotation_euler=(0,rnd.uniform(-.03,.03),rnd.random()*6.3); o.scale=(s*squash,s*squash,s*rnd.uniform(1.0,1.25)); S.collection.objects.link(o)
for y,gap,s,j in ((19,3.3,1.15,.8),(24,2.7,1.3,.8),(30,2.4,1.5,.8),(37,2.3,1.75,.8),(45,2.3,2.0,.8),(54,2.4,2.3,.9)):   # rows, near to far
    x=-y*1.1
    while x<y*1.0:
        d=min(1,max(0,abs(x)/y-.08)/.42); d=d*d*(3-2*d)          # a clearing in the middle, for the moon and for her
        put(x+rnd.uniform(-j,j),y+rnd.uniform(-2,2),s*rnd.uniform(.74,1.18)*(.60+d*.72),1.08); x+=gap*rnd.uniform(.7,1.3)
gm=bpy.data.meshes.new('g'); gm.from_pydata([(-90,4,-.6),(90,4,-.6),(90,90,-.6),(-90,90,-.6)],[],[(0,1,2,3)]); gm.materials.append(mat); S.collection.objects.link(bpy.data.objects.new('g',gm))
moon=bpy.data.lights.new('s','POINT'); moon.energy=9e5; moon.shadow_soft_size=3; so=bpy.data.objects.new('s',moon); so.location=(0,150,42); S.collection.objects.link(so)   # the light, behind the trees
c=bpy.data.cameras.new('c'); c.lens=36*2*H/W; c.shift_x=-.073; c.clip_end=200; co=bpy.data.objects.new('c',c); co.location=(0,0,3.0); co.rotation_euler=(math.radians(94.5),0,0); S.collection.objects.link(co); S.camera=co
S.render.filepath=out; bpy.ops.render.render(write_still=True)
