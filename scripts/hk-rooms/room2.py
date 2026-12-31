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
    if isLater(byGo[g]): continue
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
def draw(x0,y0,x1,y1):
    Wd,Hg=round((x1-x0)*PX),round((y1-y0)*PX)
    can=np.zeros((Hg,Wd,3),np.float32)
    S=np.array([[PX,0,-x0*PX],[0,-PX,y1*PX],[0,0,1]])
    def lay(g):
        im=Image.new('L',(Wd,Hg),0); dr=ImageDraw.Draw(im); q=np.c_[(g[3][:,0]-x0)*PX,(y1-g[3][:,1])*PX]
        for t in g[4]: dr.polygon([tuple(q[j]) for j in t],fill=255,outline=255)
        can[np.asarray(im)>0]=0
    ground_=sorted(ground,key=lambda g:g[:3]); blurZ=BLUR
    for i,s,B,lo,hi in todo:
        if blurZ<1e8 and (i[:2]>(0,0) or i[:2]==(0,0) and -i[2]<=blurZ): can=soften(can,.09*PX); blurZ=1e9 # what lies behind this depth is out of focus
        while ground_ and ground_[0][:3]<=i[:3]: lay(ground_.pop(0))
        a0,b0=max(0,math.floor((lo[0]-x0)*PX)),max(0,math.floor((y1-hi[1])*PX)); a1,b1=min(Wd,math.ceil((hi[0]-x0)*PX)+1),min(Hg,math.ceil((y1-lo[1])*PX)+1)
        if a1<=a0 or b1<=b0: continue
        Q=S@B; im=s[1]; k=1
        sc=max(1e-6,math.sqrt(abs(np.linalg.det(Q[:2,:2])))); 
        if sc<1e-4: continue
        if sc<.85: # shrink first, so it stays smooth
            nw,nh=max(1,round(im.width*sc)),max(1,round(im.height*sc)); im2=im.convert('RGBa').resize((nw,nh),Image.LANCZOS); Q=Q@np.diag([im.width/nw,im.height/nh,1])
        else: im2=im.convert('RGBa')
        try: I=np.linalg.inv(np.array([[1,0,-a0],[0,1,-b0],[0,0,1]])@Q)
        except np.linalg.LinAlgError: continue
        p=np.asarray(im2.transform((a1-a0,b1-b0),Image.AFFINE,tuple(I[:2].ravel()),Image.BICUBIC),np.float32)/255
        c=i[4]['m_Color']; rgb=p[...,:3]*np.array([c['r'],c['g'],c['b']],np.float32)*c['a']; al=p[...,3:]*c['a']
        name=(' '.join(shader(i[4]['m_Materials'][0])) if i[4]['m_Materials'] else '').lower(); v=can[b0:b1,a0:a1]
        if 'sprites/lit' in name: rgb*=AMB
        if 'add' in name: v+=rgb
        elif 'overlay' in name or 'linearlight' in name:
            t=rgb/np.maximum(al,1e-4); v[:]=v+al*((np.where(v<.5,2*v*t,1-2*(1-v)*(1-t)) if 'overlay' in name else np.clip(v+2*t-1,0,1))-v)
        elif 'screen' in name: v[:]=v+rgb*(1-v)
        else: v[:]=v*(1-al)+rgb
    for g in ground_: lay(g)
    can=np.clip(can,0,1); can=np.stack([curve(scene[k+'Channel'],can[...,j]) for j,k in enumerate(('red','green','blue'))],-1); gr=can@np.array([.3,.59,.11],np.float32)
    SAT=float(os.environ.get('SAT','.82')); can=np.clip(gr[...,None]+(can-gr[...,None])*SAT,0,1); can=np.clip(can*float(os.environ.get('GAIN','1.5')),0,1)**LIFT*255; can+=np.where(can>.5,np.random.default_rng(1).random((Hg,Wd,1),np.float32),0); return np.clip(can,0,255).astype(np.uint8)

import json,shutil
if not todo: json.dump(dict(w=RW,h=RH,have=[]),open(OUT+'.json','w')); sys.exit()
SX=max(1,math.ceil(RW/66)); SY=max(1,math.ceil(RH/60)); full=np.zeros((RH*PX,RW*PX,3),np.uint8)
for i in range(SX):
    for j in range(SY):
        xa,xb=RW*i//SX,RW*(i+1)//SX; ya,yb=RH*j//SY,RH*(j+1)//SY
        q=draw(xa-1,ya-1,xb+1,yb+1)[PX:-PX,PX:-PX]; full[(RH-yb)*PX:(RH-ya)*PX,xa*PX:xb*PX]=q
tdraw=time.time(); m=Image.fromarray(full); del full
shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT); have=[]; size=0; T=1024
m.resize((RW*8,RH*8),Image.BOX).save(OUT+'.png')
for y in range(0,m.height,T):
    for x in range(0,m.width,T):
        c=m.crop((x,y,min(x+T,m.width),min(y+T,m.height)))
        if max(q[1] for q in c.getextrema())<8: continue
        nn=f'{x//T}-{y//T}'; c.save(f'{OUT}/{nn}.webp',quality=96,method=2); size+=os.path.getsize(f'{OUT}/{nn}.webp'); have.append(nn)
json.dump(dict(w=RW,h=RH,have=have),open(OUT+'.json','w'))
print(NAME,RW,RH,len(have),'tiles',size//1024,'KB; setup',round(tset-t0,1),'draw',round(tdraw-tset,1),'save',round(time.time()-tdraw,1))
