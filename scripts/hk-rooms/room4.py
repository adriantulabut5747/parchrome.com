# Puts one room of Hollow Knight together from the game's own files. Reads only.
import UnityPy, collections, sys, os, math, numpy as np, time
from PIL import Image
t0=time.time(); LIFT=.82; FRONT=-1
G='G:/Hollow Knight/hollow_knight_Data/'; scenes_=[p.split('/')[-1][:-6] for p in __import__('json').load(open('scenes.json'))]; NAME=sys.argv[1]; n=scenes_.index(NAME); PX=64; info=next(q for q in __import__('json').load(open('scan.json')) if q['scene']==NAME); RW,RH=info['w'],info['h']; OUT=sys.argv[2]+'/'+NAME
ZMIN,ZMAX=-1e9,1e9
from UnityPy.helpers.TypeTreeGenerator import TypeTreeGenerator
gen=GEN
def load(x): e=UnityPy.load(G+x); e.typetree_generator=gen; return list(e.files.values())[0]
f=load(f'level{n}')
O=f.objects; tr={}; go={}
for pid,o in O.items():
    if o.type.name in ('Transform','RectTransform'): tr[pid]=o.read_typetree()
    elif o.type.name=='GameObject': go[pid]=o.read_typetree()
byGo={t['m_GameObject']['m_PathID']:p for p,t in tr.items() if O[p].type.name=='Transform'}
W={}
def world(p):
    if p in W: return W[p]
    t=tr[p]; q=t['m_LocalRotation']; x,y,z,w=q['x'],q['y'],q['z'],q['w']; s=t['m_LocalScale']; l=t['m_LocalPosition']
    m=np.eye(4); m[:3,:3]=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])@np.diag([s['x'],s['y'],s['z']]); m[:3,3]=[l['x'],l['y'],l['z']]
    fa=t['m_Father']['m_PathID']; act=bool(go[t['m_GameObject']['m_PathID']]['m_IsActive'])
    if fa: M,a=world(fa); m=M@m; act=act and a
    W[p]=(m,act); return W[p]
scene=None; blurZ=1e9; chars=[]
for o in O.values():
    if o.type.name!='MonoBehaviour': continue
    c=o.parse_monobehaviour_head(); k=c.m_Script.read().m_ClassName
    if k=='SceneManager': scene=o.read_typetree()
    elif k=='BlurPlane' and c.m_GameObject.m_PathID in byGo:
        M,a=world(byGo[c.m_GameObject.m_PathID]); blurZ=min(blurZ,M[2,3]) if a else blurZ
    elif k=='tk2dSprite' and c.m_Enabled: chars.append(o.read_typetree())
AMB=np.array([scene['defaultColor'][q] for q in 'rgb'],np.float32)*(1+scene['defaultIntensity'])/2
def curve(c,x):
    ask,x=x,np.linspace(0,1,8193,dtype=np.float32); K=c['m_Curve']; y=np.full_like(x,K[-1]['value'])
    for a,b in zip(K,K[1:]):
        w=b['time']-a['time']; m=(x>=a['time'])&(x<=b['time']); t=(x[m]-a['time'])/w; y[m]=(2*t**3-3*t**2+1)*a['value']+(t**3-2*t**2+t)*w*a['outSlope']+(-2*t**3+3*t**2)*b['value']+(t**3-t**2)*w*b['inSlope']
    y=(y-y[0])/(1-y[0]) if y[0]>.01 else y # black stays black (the Grey Mourner's house starts at red)
    return y[np.rint(ask*8192).astype(np.int32)] # read from a table: the same to a tenth of one step of colour
def soften(a,sg): # three box blurs make a round one; at half size, which nobody can tell once it is blurred
    H0,W0=a.shape[:2]; a=a[:H0//2*2,:W0//2*2]; a=(a[::2,::2]+a[1::2,::2]+a[::2,1::2]+a[1::2,1::2])/4; w=max(1,round(sg/2)); 
    for ax in (0,1):
        for _ in range(3):
            q=np.pad(a,[(w+1,w) if i==ax else (0,0) for i in range(3)],'edge'); c=np.cumsum(q,ax,dtype=np.float64); L=a.shape[ax]; a=((np.take(c,range(2*w+1,2*w+1+L),ax)-np.take(c,range(0,L),ax))/(2*w+1)).astype(np.float32)
    return np.stack([np.asarray(Image.fromarray(a[...,c]).resize((W0,H0),Image.BILINEAR)) for c in range(3)],-1).copy()
print('scene',AMB.round(2),'blur behind',round(blurZ,1),'characters',len(chars))
later=set() # shown only after something happened in the story
for o in O.values():
    if o.type.name=='MonoBehaviour':
        try: d=o.parse_monobehaviour_head(); 
        except Exception: d=o.read(check_read=False)
        try:
            if d.m_Script.read().m_ClassName=='DeactivateIfPlayerdataFalse': later.add(byGo[d.m_GameObject.m_PathID])
        except Exception: pass
def isLater(p):
    while p:
        if p in later: return True
        p=tr[p]['m_Father']['m_PathID']
    return False
import re
def covered(p): # black covers over a room or a secret corner: the game takes them away when you walk in
    while p:
        if re.search(r'(re|un)mask|secret ?mask|^masker',go[tr[p]['m_GameObject']['m_PathID']]['m_Name'],re.I): return True
        p=tr[p]['m_Father']['m_PathID']
    return False
for p in tr: # the Grimm Troupe and Bretta's dream, both late in the story
    if go[tr[p]['m_GameObject']['m_PathID']]['m_Name'] in ('grimm_tents','divine_tent','Bretta Bench','Flower','Elderbug Grimm','Zote Town'): later.add(p)
print('later',[go[tr[p]['m_GameObject']['m_PathID']]['m_Name'] for p in later])
ext=[x.path for x in f.externals]; files={}
def deref(p):
    if not p['m_PathID']: return None
    if p['m_FileID']==0: return O.get(p['m_PathID'])
    nme=ext[p['m_FileID']-1]
    if nme not in files:
        try: files[nme]=load(nme)
        except Exception as e: files[nme]=None; print('no',nme,e)
    return files[nme].objects.get(p['m_PathID']) if files[nme] else None
mats={}
def shader(p):
    k=(p['m_FileID'],p['m_PathID'])
    if k not in mats:
        try: m=deref(p).read(); s=m.m_Shader.read(); mats[k]=(m.m_Name,getattr(s,'m_ParsedForm',None) and s.m_ParsedForm.m_Name or s.m_Name)
        except Exception as e: mats[k]=('?',repr(e)[:50])
    return mats[k]
from UnityPy.helpers.MeshHelper import MeshHandler
from PIL import ImageDraw, ImageChops
spr={}; tex={}
atl={}
def pic(tp,af):
    tk=(id(af),tp.m_FileID,tp.m_PathID)
    if tk not in tex: tex[tk]=tp.read().image.convert('RGBA')
    return tex[tk]
def sprite(p):
    """name, its picture, and the matrix from a pixel of that picture to the piece's own space"""
    k=(p['m_FileID'],p['m_PathID'])
    if k in spr: return spr[k]
    spr[k]=None; o=deref(p)
    if o is None: return None
    d=o.read(); rd=d.m_RD; h=MeshHandler(rd,o.version); h.process(); v=np.array([list(q)[:2] for q in h.m_Vertices],float); tris=[t for sub in h.get_triangles() for t in sub]
    at=d.m_SpriteAtlas; r=rd; af=o.assets_file
    if at and at.m_PathID:
        ak=(id(af),at.m_FileID,at.m_PathID)
        if ak not in atl: x=at.read(); atl[ak]=(x,{str(q[0]):q[1] for q in x.m_RenderDataMap})
        x,mp=atl[ak]; r=mp[str(d.m_RenderDataKey)]; af=x.object_reader.assets_file
    if not r.texture.m_PathID: stat['none']+=1; return None
    T=pic(r.texture,af); q=r.textureRect; X0,X1=round(q.x),round(q.x+q.width); Y0,Y1=T.height-round(q.y+q.height),T.height-round(q.y); im=T.crop((X0,Y0,X1,Y1))
    rot=(r.settingsRaw>>2)&15 if r.settingsRaw&1 else 0; stat['rot%d'%rot]+=1
    if rot: im=im.transpose({1:Image.FLIP_LEFT_RIGHT,2:Image.FLIP_TOP_BOTTOM,3:Image.ROTATE_180,4:Image.ROTATE_270}[rot])
    off=r.textureRectOffset; ppu=d.m_PixelsToUnits; R=d.m_Rect
    L=np.array([[1/ppu,0,(off.x-d.m_Pivot.x*R.width)/ppu],[0,-1/ppu,(off.y+im.height-d.m_Pivot.y*R.height)/ppu],[0,0,1]])
    if not im.width or not im.height: return None
    uv=(np.linalg.inv(L)@np.c_[v,np.ones(len(v))].T)[:2].T
    m=Image.new('L',im.size,0); dr=ImageDraw.Draw(m)
    for t in tris: dr.polygon([tuple(uv[j]) for j in t],fill=255,outline=255)
    im=im.copy(); im.putalpha(ImageChops.multiply(im.getchannel('A'),m)); spr[k]=(d.m_Name,im,L); return spr[k]
stat=collections.Counter()
items=[]
for pid,o in O.items():
    if o.type.name!='SpriteRenderer': continue
    d=o.read_typetree(); g=d['m_GameObject']['m_PathID']; M,a=world(byGo[g])
    if not a or not d['m_Enabled'] or not d['m_Sprite']['m_PathID'] or d['m_Color']['a']<.004: continue
    if isLater(byGo[g]) or covered(byGo[g]): continue
    if M[2,3]<FRONT or go[g]['m_Name'] in ('White Wave','cd_room_beam_glow'): continue # the dark bushes and stones right in front of the camera only cover a flat map
    items.append((d['m_SortingLayer'],d['m_SortingOrder'],-M[2,3],pid,d,M,go[g]['m_Name']))
seenBy={o.read_typetree()['m_GameObject']['m_PathID']:o.read_typetree() for o in O.values() if o.type.name=='MeshRenderer'}
cols={}
for t in chars: # characters and creatures: one picture out of a big sheet
    g=t['m_GameObject']['m_PathID']; d=seenBy.get(g)
    if g not in byGo or not d or not d['m_Enabled']: continue
    M,a=world(byGo[g]); nm=go[g]['m_Name']
    if not a or isLater(byGo[g]) or M[2,3]<FRONT or t['_color']['a']<.05: continue
    ck=(t['collection']['m_FileID'],t['collection']['m_PathID'])
    if ck not in cols: co=deref(t['collection']); cols[ck]=(co,co.read_typetree()) if co else None
    if not cols[ck]: continue
    co,cd=cols[ck]; D=cd['spriteDefinitions'][t['_spriteId']]
    if len(D['positions'])<3: continue
    mt=co.assets_file; mp=D['material'] if D['material']['m_PathID'] else cd['materials'][D['materialId']]
    try:
        import UnityPy.classes as UC; mo=UC.PPtr(m_FileID=mp['m_FileID'],m_PathID=mp['m_PathID'],assetsfile=mt).deref(mt); ma=mo.read(); tx=[v for k,v in ma.m_SavedProperties.m_TexEnvs if str(getattr(k,'name',k))=='_MainTex'][0].m_Texture; T=pic(tx,mo.assets_file)
    except Exception as e: stat['no sheet '+repr(e)[:60]]+=1; continue
    v=np.array([[q['x']*t['_scale']['x'],q['y']*t['_scale']['y']] for q in D['positions']]); u=np.array([[q['x']*T.width,(1-q['y'])*T.height] for q in D['uvs']])
    A,_,rk,_=np.linalg.lstsq(np.c_[u,np.ones(len(u))],v,rcond=None)
    if rk<3: continue
    lo,hi=np.floor(u.min(0)).astype(int),np.ceil(u.max(0)).astype(int); im=T.crop((lo[0],lo[1],hi[0],hi[1]))
    L=np.array([[A[0,0],A[1,0],A[2,0]],[A[0,1],A[1,1],A[2,1]],[0,0,1]])@np.array([[1,0,lo[0]],[0,1,lo[1]],[0,0,1.]]); k=('char',g); spr[k]=(D['name'],im,L); stat['characters']+=1; print('  char',nm,'|',D['name'],M[:3,3].round(1),im.size)
    items.append((d['m_SortingLayer'],d['m_SortingOrder'],-M[2,3],g,{'m_Sprite':k,'m_FlipX':0,'m_FlipY':0,'m_Color':t['_color'],'m_Materials':[]},M,nm))
items.sort(key=lambda i:i[:4])
print('pieces',len(items),'z',np.percentile([-i[2] for i in items],[0,5,25,50,75,95,100]).round(1)); sh=collections.Counter(shader(i[4]['m_Materials'][0])for i in items if i[4]['m_Materials']); print(sh)
ground=[]; filt={o.read_typetree()['m_GameObject']['m_PathID']:o.read_typetree()['m_Mesh'] for o in O.values() if o.type.name=='MeshFilter'}
for o in O.values():
    if o.type.name!='MeshRenderer': continue
    d=o.read_typetree(); g=d['m_GameObject']['m_PathID']
    if g not in byGo: continue # text on the screen, not in the room
    M,a=world(byGo[g]); q=filt.get(g); nm=[]; p=byGo[g]
    while p: nm.append(go[tr[p]['m_GameObject']['m_PathID']]['m_Name']); p=tr[p]['m_Father']['m_PathID']
    if not a or not d['m_Enabled'] or not q or not q['m_PathID'] or not any('Render Data' in x or 'Scenemap' in x for x in nm): stat['mesh skipped '+nm[-1]]+=1; continue
    m=deref(q).read(); h=MeshHandler(m,O[pid].version); h.process()
    if not h.m_Vertices: continue
    v=np.array([list(x)[:3] for x in h.m_Vertices],float); v=(M@np.c_[v,np.ones(len(v))].T)[:2].T
    ground.append((d['m_SortingLayer'],d['m_SortingOrder'],-M[2,3],v,[t for sub in h.get_triangles() for t in sub],shader(d['m_Materials'][0]) if d['m_Materials'] else None))
print('ground',len(ground),collections.Counter((g[0],g[1],round(-g[2],2),g[5]) for g in ground))
todo=[]
for i in items:
    z=-i[2]
    if not ZMIN<=z<=ZMAX: continue
    s=spr[i[4]['m_Sprite']] if isinstance(i[4]['m_Sprite'],tuple) else sprite(i[4]['m_Sprite'])
    if not s: continue
    nme,im,A=s; M=i[5]; iw,ih=im.size
    F=np.diag([-1. if i[4]['m_FlipX'] else 1.,-1. if i[4]['m_FlipY'] else 1.,1])
    B=np.array([[M[0,0],M[0,1],M[0,3]],[M[1,0],M[1,1],M[1,3]],[0,0,1]])@F@A
    c=(B@np.array([[0,iw,0,iw],[0,0,ih,ih],[1,1,1,1]]))[:2]; todo.append((i,s,B,c.min(1),c.max(1)))
BLUR=blurZ; tset=time.time()
# the drawing itself runs on the graphics card, one piece after another, as the game does it
import moderngl
VS="""#version 330
in vec2 p; uniform vec2 size; void main(){ gl_Position=vec4(p/size*2.-1.,0,1); }"""
CUB="""float w(float x){ x=abs(x); return x<1. ? (1.5*x-2.5)*x*x+1. : x<2. ? ((-.5*x+2.5)*x-4.)*x+2. : 0.; }
vec4 cubic(sampler2D t,vec2 q){ ivec2 n=textureSize(t,0); q-=.5; vec2 f=fract(q); ivec2 b=ivec2(floor(q)); vec4 s=vec4(0); for(int j=-1;j<3;j++) for(int i=-1;i<3;i++) s+=texelFetch(t,clamp(b+ivec2(i,j),ivec2(0),n-1),0)*w(float(i)-f.x)*w(float(j)-f.y); return clamp(s,0.,1.); }"""
PIECE=f"""#version 330
uniform sampler2D t; uniform sampler2D under; uniform mat3 m; uniform vec4 col; uniform int mode; out vec4 o; {CUB}
void main(){{ vec2 q=(m*vec3(gl_FragCoord.xy,1)).xy; ivec2 n=textureSize(t,0); if(q.x<0.||q.y<0.||q.x>=float(n.x)||q.y>=float(n.y)) discard; vec4 c=cubic(t,q); vec3 rgb=c.rgb*col.rgb*col.a; float a=c.a*col.a;
 if(mode<2){{ o=vec4(rgb,a); return; }}
 vec3 v=texelFetch(under,ivec2(gl_FragCoord.xy),0).rgb, k=rgb/max(a,1e-4); vec3 r=mode==2 ? mix(1.-2.*(1.-v)*(1.-k),2.*v*k,lessThan(v,vec3(.5))) : clamp(v+2.*k-1.,0.,1.); o=vec4(v+a*(r-v),1); }}"""
BLURFS="""#version 330
uniform sampler2D under; uniform ivec2 d; uniform float sg; out vec4 o; void main(){ ivec2 n=textureSize(under,0),p=ivec2(gl_FragCoord.xy); vec3 s=vec3(0); float W=0.; for(int i=-24;i<25;i++){ float k=exp(-float(i*i)/(2.*sg*sg)); W+=k; s+=k*texelFetch(under,clamp(p+d*i,ivec2(0),n-1),0).rgb; } o=vec4(s/W,1); }"""
LAST="""#version 330
uniform sampler2D under; uniform sampler2D lut; uniform float SAT,GAIN,LIFT; uniform vec2 at; out vec4 o; float R(vec2 p){ uvec2 q=uvec2(p); uint h=q.x*1597334677u^q.y*3812015801u; h=(h^(h>>15))*2246822519u; h=(h^(h>>13))*3266489917u; return float((h^(h>>16))>>8)/16777216.; }
void main(){ vec3 c=clamp(texelFetch(under,ivec2(gl_FragCoord.xy),0).rgb,0.,1.); ivec3 i=ivec3(round(c*8192.)); c=vec3(texelFetch(lut,ivec2(i.r,0),0).r,texelFetch(lut,ivec2(i.g,0),0).g,texelFetch(lut,ivec2(i.b,0),0).b); float g=dot(c,vec3(.3,.59,.11)); c=clamp(g+(c-g)*SAT,0.,1.); c=pow(clamp(c*GAIN,0.,1.),vec3(LIFT))*255.; c+=mix(vec3(0),vec3(R(gl_FragCoord.xy+at)),greaterThan(c,vec3(.5))); o=vec4((min(floor(c),255.)+.25)/255.,1); }"""
if 'KEEP' not in globals(): KEEP={}
if 'gl' not in KEEP:
    X=moderngl.create_standalone_context(); KEEP.update(gl=X,P={k:X.program(vertex_shader=VS,fragment_shader=f) for k,f in dict(piece=PIECE,blur=BLURFS,last=LAST,black="#version 330\nout vec4 o; void main(){ o=vec4(0,0,0,1); }").items()})
X,P=KEEP['gl'],KEEP['P']; quadB=X.buffer(reserve=32,dynamic=True); QV={k:X.vertex_array(P[k],[(quadB,'2f','p')]) for k in ('piece','blur','last')}
grid=np.linspace(0,1,8193,dtype=np.float32); lut=X.texture((8193,1),3,np.stack([curve(scene[k+'Channel'],grid) for k in ('red','green','blue')],-1).astype(np.float32).tobytes(),dtype='f4'); lut.filter=(moderngl.NEAREST,)*2
tcache={}
def texOf(key,im,nw,nh):
    k=(key,nw,nh)
    if k not in tcache:
        q=im.convert('RGBa'); q=q.resize((nw,nh),Image.LANCZOS) if (nw,nh)!=im.size else q; tcache[k]=X.texture((nw,nh),4,q.tobytes())
    return tcache[k]
def quad(a,b,c,d): quadB.write(np.array([a,b,c,b,a,d,c,d],np.float32).tobytes())
def draw(x0,y0,x1,y1):
    Wd,Hg=round((x1-x0)*PX),round((y1-y0)*PX); A,B2=[X.texture((Wd,Hg),4,dtype='f4') for _ in 'ab']; fa,fb=X.framebuffer([A]),X.framebuffer([B2]); fa.clear(0,0,0,1); fa.use(); X.enable(moderngl.BLEND)
    for p in P.values():
        if 'size' in p: p['size'].value=(Wd,Hg)
    S=np.array([[PX,0,-x0*PX],[0,-PX,y1*PX],[0,0,1]]); blurZ=BLUR; ground_=sorted(ground,key=lambda g:g[:3])
    def lay(g):
        q=np.c_[(g[3][:,0]-x0)*PX,(y1-g[3][:,1])*PX].astype(np.float32); ix=np.array(g[4],np.int64).ravel()
        if not len(ix): return
        b=X.buffer(q[ix].tobytes()); v=X.vertex_array(P['black'],[(b,'2f','p')]); X.blend_func=moderngl.ONE,moderngl.ZERO; v.render(moderngl.TRIANGLES); v.release(); b.release()
    for i,s,B,lo,hi in todo:
        if blurZ<1e8 and (i[:2]>(0,0) or i[:2]==(0,0) and -i[2]<=blurZ): # what lies behind this depth is out of focus
            X.blend_func=moderngl.ONE,moderngl.ZERO; quad(0,0,Wd,Hg); P['blur']['under'].value=0; P['blur']['sg'].value=.101*PX
            for src,dst,d in ((A,fb,(1,0)),(B2,fa,(0,1))): src.use(0); dst.use(); P['blur']['d'].value=d; QV['blur'].render(moderngl.TRIANGLE_STRIP)
            blurZ=1e9
        while ground_ and ground_[0][:3]<=i[:3]: lay(ground_.pop(0))
        a0,b0=max(0,math.floor((lo[0]-x0)*PX)),max(0,math.floor((y1-hi[1])*PX)); a1,b1=min(Wd,math.ceil((hi[0]-x0)*PX)+1),min(Hg,math.ceil((y1-lo[1])*PX)+1)
        if a1<=a0 or b1<=b0: continue
        Q=S@B; im=s[1]; sc=max(1e-6,math.sqrt(abs(np.linalg.det(Q[:2,:2]))))
        if sc<1e-4: continue
        nw,nh=(max(1,round(im.width*sc)),max(1,round(im.height*sc))) if sc<.85 else im.size; Q=Q@np.diag([im.width/nw,im.height/nh,1])
        try: I=np.linalg.inv(Q)
        except np.linalg.LinAlgError: continue
        c=i[4]['m_Color']; name=(' '.join(shader(i[4]['m_Materials'][0])) if i[4]['m_Materials'] else '').lower(); amb=AMB if 'sprites/lit' in name else (1,1,1); mode=1 if 'add' in name else 2 if 'overlay' in name else 3 if 'linearlight' in name else 0
        texOf(id(s),im,nw,nh).use(0); p=P['piece']; p['t'].value=0; p['under'].value=1; p['m'].write(I.T.astype(np.float32).tobytes()); p['col'].value=(c['r']*amb[0],c['g']*amb[1],c['b']*amb[2],c['a']); p['mode'].value=mode
        if mode>1: X.copy_framebuffer(fb,fa); B2.use(1); fa.use(); X.blend_func=moderngl.ONE,moderngl.ZERO
        else: X.blend_func=(moderngl.ONE,moderngl.ONE) if mode==1 else (moderngl.ONE_MINUS_DST_COLOR,moderngl.ONE) if 'screen' in name else (moderngl.ONE,moderngl.ONE_MINUS_SRC_ALPHA)
        quad(a0,b0,a1,b1); QV['piece'].render(moderngl.TRIANGLE_STRIP)
    for g in ground_: lay(g)
    out=X.texture((Wd,Hg),4); fo=X.framebuffer([out]); fo.use(); X.blend_func=moderngl.ONE,moderngl.ZERO; A.use(0); lut.use(1); p=P['last']; p['under'].value=0; p['lut'].value=1; p['SAT'].value=.82; p['GAIN'].value=float(os.environ.get('GAIN','1.5')); p['LIFT'].value=float(os.environ.get('LIFTS',LIFT)); p['at'].value=(x0*PX+9e3,9e3-y1*PX); quad(0,0,Wd,Hg); QV['last'].render(moderngl.TRIANGLE_STRIP)
    r=np.frombuffer(fo.read(components=4,alignment=1),np.uint8).reshape(Hg,Wd,4)[...,:3]
    for o in (A,B2,fa,fb,out,fo): o.release()
    return r
import json,shutil
if not todo: json.dump(dict(w=RW,h=RH,have=[]),open(OUT+'.json','w')); sys.exit()
SX=max(1,math.ceil(RW/66)); SY=max(1,math.ceil(RH/60)); full=np.zeros((RH*PX,RW*PX,3),np.uint8)
for i in range(SX):
    for j in range(SY):
        xa,xb=RW*i//SX,RW*(i+1)//SX; ya,yb=RH*j//SY,RH*(j+1)//SY
        q=draw(xa-1,ya-1,xb+1,yb+1)[PX:-PX,PX:-PX]; full[(RH-yb)*PX:(RH-ya)*PX,xa*PX:xb*PX]=q
tdraw=time.time(); m=Image.fromarray(full); del full
[t.release() for t in tcache.values()]; tcache.clear(); quadB.release(); lut.release(); shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT); have=[]; size=0; T=1024
m.resize((RW*8,RH*8),Image.BOX).save(OUT+'.png')
for y in range(0,m.height,T):
    for x in range(0,m.width,T):
        c=m.crop((x,y,min(x+T,m.width),min(y+T,m.height)))
        if max(q[1] for q in c.getextrema())<8: continue
        nn=f'{x//T}-{y//T}'; c.save(f'{OUT}/{nn}.webp',quality=96,method=2); size+=os.path.getsize(f'{OUT}/{nn}.webp'); have.append(nn)
json.dump(dict(w=RW,h=RH,have=have),open(OUT+'.json','w'))
print(NAME,RW,RH,len(have),'tiles',size//1024,'KB; setup',round(tset-t0,1),'draw',round(tdraw-tset,1),'save',round(time.time()-tdraw,1))
