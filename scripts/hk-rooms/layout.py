# lays the rooms out at one true scale, door to door; pushes apart what overlaps, by what is really drawn; puts insides beside their doors
import json,re,math,os,sys,time,numpy as np
from PIL import Image
from cuts import cut
t0=time.time(); S={r['scene']:r for r in json.load(open('scan.json'))}; P=json.load(open('places2.json')); low={k.lower():k for k in S}
WP=sys.argv[1:2]==['wp']; rooms=[l.strip() for l in open('rooms.txt')]; NO=re.compile(r'White_Palace|GG_(?!Lurker|Waterways|Pipeway)|Grimm_|Room_Tram|Room_Colosseum_(Silver|Gold|Spectate)|Room_GG')
rooms=[r for r in rooms if 'w' in S.get(r,{}) and (r.startswith('White_Palace') if WP else not NO.match(r))]; Rs=set(rooms)
G={(r,g[0]):g for r in rooms for g in S[r]['gates']}; E=[]; seen=set()
for (r,n),g in G.items():
    to=low.get(g[3].lower(),''); k=tuple(sorted([(r,n),(to,g[4])]))
    if to not in Rs or (to,g[4]) not in G or k in seen or to==r: continue
    seen.add(k); a,b=k; E.append((a[0],G[a][1],G[a][2],b[0],G[b][1],G[b][2],a[1],b[1]))
SKIP={('Mines_13','Mines_34'),('Cliffs_02','Town'),('Mines_25','Mines_34')} # falls that end somewhere else on the map
E=[e for e in E if (e[0],e[3]) not in SKIP and (e[3],e[0]) not in SKIP]
BIG=set(os.environ.get('BIG','Fungus3_archive').split()) # large insides that the others make room for
isdoor=lambda e: not ({e[0],e[3]}&BIG) and bool(re.match('door|room',e[6])or re.match('door|room',e[7]))
near={}; 
for e in E:
    if not isdoor(e): near.setdefault(e[0],set()).add(e[3]); near.setdefault(e[3],set()).add(e[0])
main={'White_Palace_03_hub'} if WP else {r for r in rooms if r in P}; q=list(main)
while q:
    for b in near.get(q.pop(),()): 
        if b not in main: main.add(b); q.append(b)
M=sorted(main); I={r:i for i,r in enumerate(M)}; Em=[e for e in E if not isdoor(e) and e[0] in I and e[3] in I]; n=len(M)
print('main',n,'inside',sorted(Rs-main))
K=42; base=np.zeros((n,2)); A=np.zeros(n)
for r,i in I.items():
    if r in P: base[i]=(P[r]['x']+P[r]['w']/2)*K-S[r]['w']/2,(P[r]['y']+P[r]['h']/2)*K-S[r]['h']/2; A[i]=.02
def mask(r): # what is really drawn, one cell a unit, row 0 at the foot
    w,h=S[r]['w'],S[r]['h']
    if not os.path.exists(f'out/{r}.png'): return np.ones((h,w),bool) if not os.path.exists(f'out/{r}.json') else np.zeros((h,w),bool)
    a=np.asarray(Image.open(f'out/{r}.png').convert('RGB')).max(-1)*cut(r,w,h,8); return (a.reshape(h,8,w,8).max((1,3))>26)[::-1]
B={r:mask(r) for r in rooms}
def over(a,b,dx,dy): # cells both fill; b lies dx,dy from a
    ha,wa=B[a].shape; hb,wb=B[b].shape; x0,x1=max(0,dx),min(wa,dx+wb); y0,y1=max(0,dy),min(ha,dy+hb)
    return int((B[a][y0:y1,x0:x1]&B[b][y0-dy:y1-dy,x0-dx:x1-dx]).sum()) if x1>x0 and y1>y0 else 0
PW=1.5; push={} # pair -> (axis, wanted distance)
def solve(pos,its=14):
    for it in range(its):
        if it==0: W=np.ones(len(Em)) if pos is None else 1/np.maximum(gaps(pos)/4,1)
        new=np.zeros((n,2))
        for ax in (0,1):
            m=np.diag(A+1e-5); b=A*base[:,ax]
            for e,w in zip(Em,W): i,j=I[e[0]],I[e[3]]; d=e[4+ax]-e[1+ax]; m[i,i]+=w; m[j,j]+=w; m[i,j]-=w; m[j,i]-=w; b[i]+=w*d; b[j]-=w*d
            for (r,s),(a,d) in push.items():
                if a==ax: i,j=I[r],I[s]; w=PW; m[i,i]+=w; m[j,j]+=w; m[i,j]-=w; m[j,i]-=w; b[i]-=w*d; b[j]+=w*d # pj-pi=d
            new[:,ax]=np.linalg.solve(m,b)
        pos=new; W=1/np.maximum(gaps(pos)/4,1)
    return pos
def gaps(pos): return np.array([math.hypot(pos[I[e[0]],0]+e[1]-pos[I[e[3]],0]-e[4],pos[I[e[0]],1]+e[2]-pos[I[e[3]],1]-e[5]) for e in Em])
pos=solve(None,40); linked={frozenset((e[0],e[3])) for e in Em}
def clashes(pos,lim=30):
    out=[]
    for i in range(n):
        for j in range(i):
            a,b=M[i],M[j]; dx,dy=round(pos[j,0]-pos[i,0]),round(pos[j,1]-pos[i,1])
            if dx<S[a]['w'] and dx+S[b]['w']>0 and dy<S[a]['h'] and dy+S[b]['h']>0:
                o=over(a,b,dx,dy); 
                if o>(lim*2 if frozenset((a,b)) in linked else lim): out.append((o,a,b,dx,dy))
    return sorted(out,reverse=True)
for rnd in range(20):
    PW=1.5 if rnd<6 else 8
    c=clashes(pos); print(rnd,'clashes',len(c),'cells',sum(q[0] for q in c),'gaps',np.percentile(gaps(pos),[50,90,100]).round(1),[(q[0],q[1],q[2]) for q in c[:6]])
    if not c: break
    for o,a,b,dx,dy in c:
        best=None # the shortest move that frees them
        for ax in (0,1):
            for sg in (-1,1):
                for k in range(1,260):
                    q=over(a,b,dx+(k*sg if ax==0 else 0),dy+(k*sg if ax==1 else 0))
                    if q<=8:
                        if best is None or k<best[0]: best=(k,ax,sg)
                        break
        if best: k,ax,sg=best; push[(a,b)]=(ax,(dx if ax==0 else dy)+sg*(k+1))
    pos=solve(pos)
L={r:[float(pos[i,0]),float(pos[i,1])] for r,i in I.items()}
# insides: rooms behind a door, put as close to it as there is room, with a line from the door
lines=[]; left=Rs-main; x0=int(pos[:,0].min())-500; y0=int(pos[:,1].min())-500; occ=np.zeros((int(np.ptp(pos[:,1]))+1300,int(np.ptp(pos[:,0]))+1500),bool)
def grow(m,k):
    m=np.pad(m,k); o=m.copy()
    for ax in (0,1):
        q=o.copy()
        for d in range(1,k+1): q|=np.roll(o,d,ax)|np.roll(o,-d,ax)
        o=q
    return o
def put(r,x,y): a,b=round(y)-y0,round(x)-x0; h,w=B[r].shape; occ[a:a+h,b:b+w]|=B[r]
for r,(x,y) in L.items(): put(r,x,y)
Ei=[e for e in E if isdoor(e)]; Es=[e for e in E if not isdoor(e)]; other=lambda e: (e[3],e[4],e[5],e[0],e[1],e[2],e[7],e[6])
while True:
    go=[q for e in Ei for q in (e,other(e)) if q[0] in L and q[3] in left]
    if not go: break
    e=min(go,key=lambda q:S[q[3]]['w']*S[q[3]]['h']); grp={e[3]:(0.,0.)}; q=[e[3]] # with it all that is joined to it without a door
    while q:
        a=q.pop()
        for f in Es:
            for g in (f,other(f)):
                if g[0]==a and g[3] in left and g[3] not in grp: grp[g[3]]=(grp[a][0]+g[1]-g[4],grp[a][1]+g[2]-g[5]); q.append(g[3])
    bx=round(min(p[0] for p in grp.values())); by=round(min(p[1] for p in grp.values())); wx=max(round(p[0])+S[k]['w'] for k,p in grp.items())-bx; wy=max(round(p[1])+S[k]['h'] for k,p in grp.items())-by; m=np.zeros((wy,wx),bool)
    for k,p in grp.items(): a,b=round(p[1])-by,round(p[0])-bx; m[a:a+S[k]['h'],b:b+S[k]['w']]|=B[k]
    G0=grow(m,4); ys,xs=np.nonzero(m); cx,cy=xs.mean(),ys.mean(); X,Y=L[e[0]][0]+e[1],L[e[0]][1]+e[2]; best=None; ii=np.nonzero(G0); step=3; take=np.arange(0,len(ii[0]),max(1,len(ii[0])//4000)); a,b=ii[0][take],ii[1][take]
    R=[(math.hypot(dx,dy*1.15),dx,dy) for dx in range(-420,421,step) for dy in range(-420,421,step)]+[(math.hypot(dx,dy*1.15),dx,dy) for dx in range(-1400,1401,12) for dy in range(-1000,1001,12)]; R.sort()
    for d,dx,dy in R: # its middle at this distance from the door
        ox,oy=round(X+dx-cx),round(Y+dy-cy); u,v=a+oy-y0-4,b+ox-x0-4
        if u.min()<0 or v.min()<0 or u.max()>=occ.shape[0] or v.max()>=occ.shape[1] or occ[u,v].any(): continue
        best=(d,ox,oy); break
    d,ox,oy=best; 
    for k,p in grp.items(): L[k]=[ox-bx+p[0],oy-by+p[1]]; put(k,*L[k]); left.discard(k)
    lines.append([X,Y+1.5,L[e[3]][0]+e[4],L[e[3]][1]+e[5]+1.5]); print('inside',list(grp),'of',e[0],round(d))
print('left out',sorted(left)); json.dump(dict(at={r:[round(p[0],1),round(p[1],1)] for r,p in L.items()},lines=[[round(q,1) for q in l] for l in lines]),open('lay-wp.json' if WP else os.environ.get('LAY','lay.json'),'w'))
g=gaps(pos); print('worst doors',[(round(a),e[0],e[6],e[3],e[7]) for a,e in sorted(zip(g,Em),key=lambda q:-q[0])[:14]]); print('size',(pos.max(0)-pos.min(0)).round(),round(time.time()-t0),'s')
