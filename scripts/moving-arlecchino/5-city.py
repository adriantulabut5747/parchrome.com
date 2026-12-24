# blender -b --factory-startup -P 5-city.py -- <out.png> <width> <height> <samples>   the Court of Fontaine in the mist behind her, on nothing: red = how lit, green = how far in the mist, blue = how low
import bpy,sys,math,random
from mathutils import Vector,noise
out,W,H,sam=sys.argv[sys.argv.index('--')+1:]; W,H,sam=int(W),int(H),int(sam); rnd=random.Random(5); TAU=math.tau
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; S.render.engine='BLENDER_EEVEE'; S.eevee.taa_render_samples=sam; S.render.film_transparent=True; S.view_settings.view_transform='Raw'
S.render.resolution_x,S.render.resolution_y=W,H; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.render.image_settings.color_depth='16'
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.30
def paint(name):
    mat=bpy.data.materials.new(name); mat.use_nodes=True; t=mat.node_tree; N=t.nodes; N.clear(); L=t.links; new=N.new
    D=new('ShaderNodeBsdfDiffuse'); D.inputs[0].default_value=(.8,.8,.8,1); R=new('ShaderNodeShaderToRGB'); L.new(D.outputs[0],R.inputs[0]); B=new('ShaderNodeRGBToBW'); L.new(R.outputs[0],B.inputs[0]); lit=B.outputs[0]
    C=new('ShaderNodeCameraData'); G=new('ShaderNodeNewGeometry'); X=new('ShaderNodeSeparateXYZ'); L.new(G.outputs['Position'],X.inputs[0])
    far=new('ShaderNodeMapRange'); far.inputs[1].default_value=24; far.inputs[2].default_value=112; L.new(C.outputs['View Z Depth'],far.inputs[0])
    low=new('ShaderNodeMapRange'); low.inputs[1].default_value=9; low.inputs[2].default_value=-3; L.new(X.outputs[2],low.inputs[0])
    K=new('ShaderNodeCombineColor'); L.new(lit,K.inputs[0]); L.new(far.outputs[0],K.inputs[1]); L.new(low.outputs[0],K.inputs[2]); E=new('ShaderNodeEmission'); L.new(K.outputs[0],E.inputs[0]); O=new('ShaderNodeOutputMaterial'); L.new(E.outputs[0],O.inputs[0]); return mat
stone=paint('stone')
class Mesh:
    def __init__(s): s.v,s.f=[],[]
    def ring(s,x,y,z,r,n,turn=0.,sq=1.): b=len(s.v); s.v+=[(x+r*math.cos(turn+j/n*TAU),y+sq*r*math.sin(turn+j/n*TAU),z) for j in range(n)]; return b
    def lathe(s,x,y,prof,n,turn=0.):         # a round or square thing from its outline
        bs=[s.ring(x,y,z,max(r,.004),n,turn) for r,z in prof]
        for a,b in zip(bs,bs[1:]): s.f+=[(a+j,a+(j+1)%n,b+(j+1)%n,b+j) for j in range(n)]
        s.f.append(tuple(bs[-1]+j for j in range(n)))
    def box(s,x,y,z,w,d,h,c=1.,tw=1.,td=None,a=0.): # tw, td: how much narrower the top is
        td=tw if td is None else td; b=len(s.v); q=[(-w/2,-d/2),(w/2,-d/2),(w/2,d/2),(-w/2,d/2)]; ca,sa=math.cos(a),math.sin(a)
        for zz,u,v in ((z,1,1),(z+h,tw,td)): s.v+=[(x+px*u*ca-py*v*sa,y+px*u*sa+py*v*ca,zz) for px,py in q]
        s.f+=[(b,b+1,b+5,b+4),(b+1,b+2,b+6,b+5),(b+2,b+3,b+7,b+6),(b+3,b,b+4,b+7),(b+4,b+5,b+6,b+7)]
    def done(s,mat=stone,smooth=False):
        if not s.f: return
        m=bpy.data.meshes.new('m'); m.from_pydata(s.v,[],s.f); m.materials.append(mat); m.update()
        if smooth:
            for p in m.polygons: p.use_smooth=True
        S.collection.objects.link(bpy.data.objects.new('o',m))
A=Mesh()
def house(x,y,w,h,a=0.,base=-4.):            # stone front, cornice, steep slate roof with dormers, chimneys
    d=w*rnd.uniform(.7,1.); A.box(x,y,base,w,d,h-base,a=a); A.box(x,y,h,w*1.07,d*1.07,.22,a=a); A.box(x,y,h*.55,w*1.03,d*1.03,.12,a=a); r=w*rnd.uniform(.34,.5); A.box(x,y,h+.22,w*1.0,d*1.0,r,tw=.72,a=a); A.box(x,y,h+.22+r,w*.72,d*.72,r*.32,tw=.25 if rnd.random()<.4 else .8,td=.1,a=a)
    n=max(2,int(w/1.25)); ca,sa=math.cos(a),math.sin(a); put=lambda u,v:(x+u*ca-v*sa,y+u*sa+v*ca)
    for i in range(n):
        u=(i+.5)/n*w*.84-w*.42; px,py=put(u,-d*.46); A.box(px,py,h+.25,.42,.5,.62,a=a); A.box(px,py,h+.87,.5,.6,.26,tw=.05,td=1.,a=a)
        for z in range(1,3):
            zz=h-z*1.35; px,py=put(u,-d/2-.02)
            if zz>1.: A.box(px,py-.03,zz-.08,.52,.14,.10,a=a); A.box(px,py-.03,zz+.72,.56,.16,.10,a=a)
    for _ in range(rnd.randint(1,3)): px,py=put(rnd.uniform(-.38,.38)*w,rnd.uniform(-.2,.25)*d); A.box(px,py,h+r*.4,.34,.42,r*1.05+rnd.uniform(.2,.6),a=a)
def tower(x,y,r,h,kind=0,base=-4.):          # round, with a gallery and a cone, a dome or a lantern
    p=[(r*1.06,base),(r,base+1),(r*.94,h*.6),(r*1.05,h*.61),(r*.94,h*.63),(r*.92,h),(r*1.22,h+.15),(r*1.22,h+.42),(r*.96,h+.44)]
    if kind==0: p+=[(r*.96,h+.9),(r*1.05,h+.92),(r*.52,h+r*1.9),(r*.10,h+r*3.3),(.03,h+r*4.6)]
    elif kind==1: p+=[(r*.92,h+.8)]+[(r*.94*math.cos(k/7*1.45),h+.8+r*1.05*math.sin(k/7*1.45)) for k in range(8)]+[(r*.2,h+.8+r*1.5),(r*.24,h+.8+r*1.55),(.03,h+.8+r*2.9)]
    else: p+=[(r*.70,h+.5),(r*.66,h+r*1.3),(r*.86,h+r*1.36),(r*.82,h+r*1.5),(r*.40,h+r*2.3),(.03,h+r*3.9)]
    A.lathe(x,y,p,18)
    for k in range(9): q=k/9*TAU; A.box(x+math.cos(q)*r*1.02,y+math.sin(q)*r*1.02,h*.63,.12*r+.05,.12*r+.05,h*.36,a=q)
def palace(x,y,k=1.):                        # the Palais Mermonia: drum on drum, fins, a clock and a long spire
    p=[(4.6,-4),(4.5,4),(4.9,4.2),(4.9,4.7),(3.7,4.8),(3.5,8.6),(3.9,8.8),(3.9,9.3),(2.7,9.4),(2.5,13.2),(2.9,13.4),(2.9,13.9),(1.8,14),(1.6,17),(1.95,17.2),(1.95,17.5),(1.2,17.6),(.8,19.2),(.34,20.6),(.28,23.),(.5,23.15),(.12,23.5),(.02,25.8)]
    A.lathe(x,y,[(r*k,z*k) for r,z in p],28)
    for r,z0,z1,n in ((4.75,-4,6.0,18),(3.75,4.7,10.4,16),(2.75,9.3,15,12),(1.75,14,18.4,8)):      # buttresses, each with its pinnacle, and tall windows between them
        for j in range(n):
            q=(j+.5)/n*TAU; u,v=math.cos(q),math.sin(q); A.box(x+u*r*k,y+v*r*k,z0*k,.60*k,.24*k,(z1-z0)*k,tw=.6,td=1.,a=q); A.lathe(x+u*r*k,y+v*r*k,[(.24*k,z1*k),(.26*k,(z1+.12)*k),(.02,(z1+1.5)*k)],6)
            q=j/n*TAU; u,v=math.cos(q)*(r-.12)*k,math.sin(q)*(r-.12)*k
            for e in (-1,1): A.box(x+u-math.sin(q)*e*.2*k,y+v+math.cos(q)*e*.2*k,z0*k+.5,.26*k,.07*k,(z1-z0)*.62*k,a=q)
            A.box(x+u,y+v,z0*k+.5+(z1-z0)*.62*k,.34*k,.52*k,.10*k,a=q)
    for s_ in (-1,1): tower(x+s_*5.9*k,y-1.,.95*k,8.2*k,0); house(x+s_*8.6*k,y+.5,3.8*k,5.4*k)
def ring(x,y,z,R,th,a0,a1,n=70):             # the great arch over the city, two hoops and the ties between
    for dy,rr in ((-.5,R),(.5,R)):
        b=len(A.v)
        for j in range(n+1):
            q=a0+(a1-a0)*j/n; A.v+=[(x+math.cos(q)*(rr+o),y+dy+e,z+math.sin(q)*(rr+o)) for o,e in ((-th,-th),(th,-th),(th,th),(-th,th))]
        for j in range(n):
            for m in range(4): A.f.append((b+4*j+m,b+4*j+(m+1)%4,b+4*j+4+(m+1)%4,b+4*j+4+m))
    for j in range(0,n+1,5): q=a0+(a1-a0)*j/n; A.box(x+math.cos(q)*R,y,z+math.sin(q)*R-.12,.24,1.1,.24)
def bridge(x0,y0,x1,y1,z,span=3.1,wd=1.15):  # the water bridge the aquabus runs on: tall piers, round arches, a parapet
    L=math.hypot(x1-x0,y1-y0); a=math.atan2(y1-y0,x1-x0); n=max(1,round(L/span)); ca,sa=math.cos(a),math.sin(a); at=lambda s,v=0:(x0+s*ca-v*sa,y0+s*sa+v*ca); st=L/n
    A.box(*at(L/2),z,L,wd*1.12,.34,a=a); A.box(*at(L/2,-wd*.5),z+.34,L,.14,.30,a=a); A.box(*at(L/2,wd*.5),z+.34,L,.14,.30,a=a)
    for i in range(n+1): A.box(*at(i*st),-5,.62,wd,z+5,tw=.86,a=a); A.box(*at(i*st),z-st*.52,.80,wd*1.1,.16,a=a); A.box(*at(i*st,-wd*.55),z+.3,.26,.26,.62,a=a)
    for i in range(n):
        R=(st-.55)/2; m=12; b=len(A.v)
        for j in range(m+1):
            q=math.pi*j/m; s=(i+.5)*st-math.cos(q)*R; zz=z-st*.5+math.sin(q)*R; s2=(i+.5)*st-math.cos(q)*(st/2)
            for v in (-wd*.44,wd*.44): px,py=at(s,v); A.v.append((px,py,zz)); A.v.append((px,py,z+.02))
        for j in range(m): k=b+4*j; A.f+=[(k,k+4,k+5,k+1),(k+2,k+3,k+7,k+6),(k,k+2,k+6,k+4)]
def ridge(y0,y1,peaks,seed,step_=1.1):        # craggy mountains far behind: each peak a steep cone, broken up by ridged noise
    M=Mesh(); xs=[-150+i*step_ for i in range(int(300/step_)+1)]; ys=[y0+j*step_*1.6 for j in range(int((y1-y0)/step_/1.6)+1)]
    for y in ys:
        for x in xs:
            n=noise.ridged_multi_fractal((x*.045+seed,y*.05,seed*.7),.9,2.1,6,1.,2.); w=noise.noise((x*.11,y*.11,seed))*4; h=max(top-abs((((x+w-px)/(1. if x>px else .72))**2+((y-py)*1.2)**2)**.5)**.86*sl for px,py,top,sl in peaks); M.v.append((x,y,-5+max(h,-3)*(.74+.20*n)+.8*n if y>y0 else -9))
    k=len(xs); M.f=[(j*k+i,j*k+i+1,j*k+k+i+1,j*k+k+i) for j in range(len(ys)-1) for i in range(k-1)]; M.done()
PX,PY=-7.,64.                                # the palace: in the open red right of her head
palace(PX,PY,1.0); ring(PX,PY+3,.5,15.,.24,.06,math.pi-.06)
for y,z,gap in ((76,6.6,3.9),(66,6.6,3.8),(56,5.8,3.6),(47,4.8,3.3),(38,3.7,3.0),(30,2.4,2.8)):   # rows, far to near; higher towards the palace
    x=-y*1.0
    while x<y*1.0:
        px=PX*y/PY; up=math.exp(-((x-px)/(y*.30))**2); h=z*(.66+.55*up+.16*math.sin(x*.21+y))*rnd.uniform(.8,1.2)
        if abs(x-PX)<(10 if y>60 else 6) and 52<y<72: x+=gap; continue
        if rnd.random()<.17 and abs(x-px)>.13*y: tower(x,y+rnd.uniform(-2,2),rnd.uniform(.75,1.15),h*rnd.uniform(1.3,1.75),rnd.choice((0,1,2)))
        else: house(x,y+rnd.uniform(-2,2),gap*rnd.uniform(.84,1.2),h,rnd.uniform(-.22,.22))
        x+=gap*rnd.uniform(.95,1.2)
bridge(PX+14,50,62,34,8.2,3.3); bridge(-60,44,PX-13,61,7.6,3.5)
ridge(104,136,[(-66,120,46,1.7),(-48,116,30,1.8),(-30,122,24,1.6),(-92,118,34,1.6),(30,120,27,1.8),(46,116,40,1.75),(66,122,28,1.7),(92,118,44,1.6),(8,124,16,1.5)],3.1)
A.done()
g=Mesh(); g.v=[(-160,8,-1.2),(170,8,-1.2),(170,140,-1.2),(-160,140,-1.2)]; g.f=[(0,1,2,3)]; g.done()
s=bpy.data.lights.new('s','SUN'); s.energy=3.2; s.angle=.05; so=bpy.data.objects.new('s',s); so.rotation_euler=Vector((.80,.34,-.50)).to_track_quat('-Z','Y').to_euler(); S.collection.objects.link(so)     # from the left, a little from the front
c=bpy.data.cameras.new('c'); c.lens=36*2*H/W*1.10; c.clip_end=300; co=bpy.data.objects.new('c',c); co.location=(0,0,9.); co.rotation_euler=(math.radians(92.),0,0); S.collection.objects.link(co); S.camera=co
S.render.filepath=out; bpy.ops.render.render(write_still=True)
