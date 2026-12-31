# everything the page needs for the room view: rooms-hk.json / rooms-wp.json (where the rooms, pins, names and lines are) and the whole picture in two sizes
import json,sys,math,os,re,numpy as np; from PIL import Image,ImageFilter
Image.MAX_IMAGE_PIXELS=None; SITE='C:/Users/adrian/Downloads/parchrome.com/'; DATA=SITE+'app/sections/hk/'; MAP=SITE+'public/aaa/hollow-knight/map/'
which=sys.argv[1]; S={r['scene']:r for r in json.load(open('scan.json'))}; J=json.load(open('lay-wp.json' if which=='wp' else 'lay.json')); L=J['at']; miss=[r for r in L if not os.path.exists(f'web/{r}.json')]; print('rooms',len(L),'without a picture yet',len(miss),miss[:9])
def pics(L,k): # out of the soft web versions
    x0=min(p[0] for p in L.values())-8; x1=max(p[0]+S[r]['w'] for r,p in L.items())+8; y0=min(p[1] for p in L.values())-8; y1=max(p[1]+S[r]['h'] for r,p in L.items())+8; k=4096/(x1-x0) if not k else k; W=4096; H=round((y1-y0)*k); a=np.zeros((H,W,3),np.uint8)
    for r,(x,y) in L.items():
        if r in miss and not os.path.exists(f'out/{r}.png'): continue
        q=Image.open(f'out/{r}.png' if r in miss else f'web/{r}.avif').convert('RGB').resize((max(1,round(S[r]['w']*k)),max(1,round(S[r]['h']*k))),Image.LANCZOS); i,j=round((x-x0)*k),round((y1-y-S[r]['h'])*k); b=a[j:j+q.height,i:i+q.width]; np.maximum(b,np.asarray(q)[:b.shape[0],:b.shape[1]],out=b)
    if which=='hk': m=np.maximum(a.max(-1,keepdims=True),24)/255; a=(a*m**-.3+.5).clip(0,255).astype(np.uint8) # far out thin rooms mix with the black around them: lift them, colours kept
    return Image.fromarray(a),x0,y1,k
im,x0,y1,k=pics(L,0); W,H=im.size
rooms=[[r,round(x-x0,2),round(y1-y-S[r]['h'],2),S[r]['w'],S[r]['h'],json.load(open(f'web/{r}.json'))['tiles']] for r,(x,y) in L.items() if r not in miss]
pins=json.load(open(DATA+'map-hk.json',encoding='utf8')); spots=json.load(open('spots.json')); own=[p for p in pins if (p.get('sheet')=='wp')==(which=='wp')]; at={}; pts=[]
for p in own:
    s=spots.get(p['id']); 
    if not s or s[0] not in L: print('NO SPOT',p['id'],s); continue
    pts.append([p['id'],L[s[0]][0]+s[1]-x0,y1-L[s[0]][1]-s[2]-.6])
for _ in range(400): # those in one spot stand side by side
    go=False
    for i,a in enumerate(pts):
        for b in pts[:i]:
            dx,dy=a[1]-b[1],a[2]-b[2]; d=math.hypot(dx,dy)
            if d<1.7:
                if d<.01: dx,dy,d=math.cos(i*2.4),math.sin(i*2.4),1
                m=.15/d; a[1]+=dx*m; a[2]+=dy*m; b[1]-=dx*m; b[2]-=dy*m; go=True
    if not go: break
for i,x,y in pts: at[i]=[round(x*k/W,5),round(y*k/H,5)]
P0={p['id']:(p['x'],p['y']) for p in own}; A=np.array([[*P0[i],*at[i]] for i in at])
fit=[]
for a,b in ((0,2),(1,3)): M=np.c_[A[:,a],np.ones(len(A))]; c=np.linalg.lstsq(M,A[:,b],rcond=None)[0]; fit+=[round(float(q),4) for q in c]
if which=='hk': # the names go where the places around them went
    src=open(DATA+'mapData.ts',encoding='utf8').read(); src=src[src.index('const HK: Names'):]; src=src[:src.index('];')]
    for n,x,y in re.findall(r"\['([^']+)', ([\d.]+), ([\d.]+)",src):
        x,y=float(x),float(y); d=np.hypot((A[:,0]-x)*1.5,A[:,1]-y); w=1/(d+.01)**3; w/=w.sum(); at[n]=[round(float(fit[0]*x+fit[1]+(w*(A[:,2]-fit[0]*A[:,0]-fit[1])).sum()),5),round(float(fit[2]*y+fit[3]+(w*(A[:,3]-fit[2]*A[:,1]-fit[3])).sum()),5)]
lines=[[round(a-x0,1),round(y1-b,1),round(c-x0,1),round(y1-d,1)] for a,b,c,d in J['lines']]
json.dump(dict(ppu=round(k,5),rooms=rooms,at=at,lines=lines),open(DATA+f'rooms-{which}.json','w',encoding='utf8',newline='\n'),ensure_ascii=False,separators=(',',':'))
n='real-'+('palace' if which=='wp' else 'hallownest'); im.save(MAP+n+'.webp',quality=84,method=6); im.resize((1024,round(H/4)),Image.LANCZOS).save(MAP+n+'-s.webp',quality=84,method=6)
print(which,'w',W,'h',H,'from',fit,'KB',os.path.getsize(MAP+n+'.webp')//1024,os.path.getsize(MAP+n+'-s.webp')//1024,'json',os.path.getsize(DATA+f'rooms-{which}.json')//1024,'names off',{i:v for i,v in at.items() if not(0<v[0]<1 and 0<v[1]<1)}); e=np.hypot((A[:,0]*fit[0]+fit[1]-A[:,2])*W/k,(A[:,1]*fit[2]+fit[3]-A[:,3])*H/k); print('pins moved against a plain fit, units',np.percentile(e,[50,90,100]).round())
