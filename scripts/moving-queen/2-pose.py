# every layer as a picture and a net of points, and where each point is on each frame: tex/*.png, pose.npz
import numpy as np,cv2,os,sys
from PIL import Image
FPS,T=60,8.; N=int(FPS*T); t=np.arange(N)/FPS; os.makedirs('tex',exist_ok=True); L=dict(np.load('layers.npz')); H,W=L['head'].shape[:2]; TAU=2*np.pi
step=lambda a,b,x:(lambda u:u*u*(3-2*u))(np.clip((x-a)/(b-a),0,1))
poly=lambda p:cv2.GaussianBlur(cv2.fillPoly(np.zeros((H*2,W*2),np.uint8),[np.array(p,np.int32)*2],255,cv2.LINE_AA),(0,0),1.6)[::2,::2].astype(np.float32)/255
# --- eyes: holes in the head. Behind them, all from the art's own pixels: the white, the iris, the light on it, the lid's shadow, a lid
EYE=dict(l=dict(top=[(840,430),(847,416.4),(856,404.2),(867,394.2),(878,389.2),(882,389.8),(895,395),(915,401.3),(929,405.5),(938,408.3),(944,410.5),(946,420),(947,427.6),(947.7,434)],low=[(840,430),(845,432),(854,432.6),(870,432),(887,430.9),(904,430.9),(920,432),(937,434),(947.7,434)],
           rim=[(880.1,394.2),(880.4,405.3),(884.9,416.4),(892.7,425.3),(903.8,429.8),(914.9,429.2),(926,424.2),(933.8,417.6),(938.8,408.7)],skin=((58,36,34),(104,68,60))),
         r=dict(top=[(1077.5,429.8),(1078.5,427),(1085,416.4),(1094,405.3),(1105,395.3),(1115,390.9),(1120.4,390),(1126,387.5),(1135,385.2),(1144,384.9),(1153,386),(1161.6,389.8),(1169.3,395.9),(1177,406.4),(1181.6,416.4),(1185.4,428.7)],low=[(1077.5,429.8),(1080.4,431.6),(1088,432.6),(1110,432.8),(1133,432.9),(1155,434.2),(1177,435.3),(1184,433.7),(1185.4,428.7)],
           rim=[(1120.1,394.2),(1121.6,404.2),(1131.6,422),(1143.8,430.3),(1154.9,432),(1166,428.1),(1172.7,417.6),(1173.8,407.6),(1168.8,396.4),(1161.6,390.3),(1150.4,385.9),(1134.9,385.3),(1123.8,388.1)],spec=((1157.3,416),(13,17),-20),skin=((120,74,58),(206,142,112))))
head=L['head'].astype(np.float32); yy,xx=np.mgrid[:H,:W].astype(np.float32); hole=np.zeros((H,W),np.float32); rng=np.random.default_rng(2)
from scipy import sparse; from scipy.sparse.linalg import spsolve
def smooth_fill(c,known,dom):    # the unknown part of `dom`, as smooth as a stretched skin between what is known
    un=dom&~known; idx=-np.ones(dom.shape,int); idx[un]=np.arange(un.sum()); ys,xs=np.where(un); n=len(ys); R,C,V=[],[],[]; B=np.zeros((n,3)); D=np.zeros(n)
    for dy,dx in ((0,1),(0,-1),(1,0),(-1,0)):
        y,x=ys+dy,xs+dx; ok=(y>=0)&(x>=0)&(y<dom.shape[0])&(x<dom.shape[1]); ok[ok]&=dom[y[ok],x[ok]]; D+=ok; i=np.where(ok)[0]; j=idx[y[i],x[i]]; u=j>=0; R+=[i[u]]; C+=[j[u]]; V+=[-np.ones(u.sum())]; np.add.at(B,i[~u],c[y[i[~u]],x[i[~u]]])
    M=sparse.csr_matrix((np.r_[np.concatenate(V),D+1e-6],(np.r_[np.concatenate(R),np.arange(n)],np.r_[np.concatenate(C),np.arange(n)])),(n,n)); o=c.copy()
    for k in range(3): o[ys,xs,k]=spsolve(M.tocsc(),B[:,k])
    return o
for k,e in EYE.items():
    m=poly(e['top']+e['low'][::-1]); wide=poly([(x+(x-(e['top'][0][0]+e['top'][-1][0])/2)*.012,y-1.6) for x,y in e['top']]+e['low'][::-1]); hole=np.maximum(hole,wide);  # a little over the edge, or a line of the white stays round a closed lid
    X0,X1,Y0,Y1=int(e['top'][0][0])-14,int(e['top'][-1][0])+15,362,452; q=(slice(Y0,Y1),slice(X0,X1)); c=head[q][...,:3].copy(); M=m[q]; fy,fx=yy[q],xx[q]
    (cx,cy),(d1,d2),an=cv2.fitEllipse(np.array(e['rim'],np.float32)); e['c']=(cx,cy); an=np.radians(an); U=((fx-cx)*np.cos(an)+(fy-cy)*np.sin(an))/(d1/2); Vv=(-(fx-cx)*np.sin(an)+(fy-cy)*np.cos(an))/(d2/2); d=np.hypot(U,Vv)
    lidy=np.interp(fx,*zip(*e['top'])); sh=np.clip(.42*np.exp(-np.maximum(fy-lidy,0)/4.5),0,.42); un=np.clip(c/(1-sh)[...,None],0,255)       # the art without the shadow under the lid
    inside=cv2.erode((M>.98).astype(np.uint8),np.ones((3,3)))>0; big=cv2.dilate((M>.01).astype(np.uint8),np.ones((15,15)))>0; ball=smooth_fill(un,inside&(d>1.09),big); g=(big&~(inside&(d>1.09)))[...,None]; ball+=g*rng.normal(0,2.2 if k=='l' else 1.2,ball.shape[:2])[...,None]
    L['ball_'+k]=(np.dstack([ball,big*255.]),(X0,Y0))
    # the iris, unrolled round its centre: what the light or the fringe hides is bridged at the same distance from the centre
    nr,na=90,720; rr=np.linspace(0,1.12,nr)[:,None]; th=np.linspace(0,TAU,na,endpoint=False)[None]; u,v=rr*np.cos(th)*d1/2,rr*np.sin(th)*d2/2; px=(cx+u*np.cos(an)-v*np.sin(an)-X0).astype(np.float32); py=(cy+u*np.sin(an)+v*np.cos(an)-Y0).astype(np.float32)
    good=cv2.erode((M>.98).astype(np.uint8),np.ones((5,5) if k=='l' else (3,3))).astype(np.float32)
    if 'spec' in e: (sx,sy),(sa,sb),sr=e['spec']; sp=cv2.ellipse(np.zeros_like(good),((sx-X0,sy-Y0),(2*sa,2*sb),sr),1,-1); good*=1-sp
    P=cv2.remap(un,px,py,cv2.INTER_LINEAR); G=cv2.remap(good,px,py,cv2.INTER_LINEAR)>.99
    for i in range(nr):
        w=np.where(G[i])[0]
        if len(w)<8: G[i]=False; continue
        for ch in range(3): P[i,~G[i],ch]=np.interp(np.where(~G[i])[0],np.r_[w-na,w,w+na],np.tile(P[i,w,ch],3))
    rows=np.where(G.any(1))[0]; edge=int(.955/1.12*(nr-1))
    for i in range(nr):
        if not G[i].any(): P[i]=P[rows[np.abs(rows-i).argmin()]]
        if i>edge: P[i]=P[edge]*(1-.25*min(1,(i-edge)/6))
    P=np.concatenate([P[:,-1:],P,P[:,:1]],1); tex=cv2.remap(P,((np.arctan2(Vv,U)%TAU)/TAU*na+1).astype(np.float32),np.clip(d/1.12*(nr-1),0,nr-1).astype(np.float32),cv2.INTER_LINEAR)
    keep=cv2.GaussianBlur(good*(d<.93),(0,0),1.2)*good*(d<.95); tex=tex*(1-keep[...,None])+un*keep[...,None]; a=np.clip((1.015-d)*(d1/2)/2.2+.5,0,1)
    L['iris_'+k]=(np.dstack([tex,a*255]),(X0,Y0))
    if 'spec' in e: h=np.clip((un-tex).max(-1)/np.maximum(252-tex.max(-1),40),0,1)*cv2.GaussianBlur(sp,(0,0),1.5)*(d<1.02); L['spec_'+k]=(np.dstack([np.zeros_like(tex)+np.array([255.,252.,238.]),np.clip(h*1.02-.02,0,1)*255]),(X0,Y0))
    L['shade_'+k]=(np.dstack([np.zeros_like(tex),sh*big*255]),(X0,Y0))
    lw,lh=int(e['top'][-1][0]-e['top'][0][0])+8,70; q=np.linspace(0,1,lh)[:,None]; s0,s1=[np.array(z,np.float32) for z in e['skin']]; o=np.linspace(0,1,lw) if k=='r' else np.linspace(1,0,lw)   # o: 1 at the outer corner
    round_=np.sin(np.pi*np.clip((q*70-18)/52,0,1))**.8; tex=(s0*.62*(1-round_)+s1*round_)[:,None]*(1-.30*np.abs(np.linspace(-1,1,lw))[None,:,None]**2.4)+rng.normal(0,1.6,(lh,lw))[...,None]
    lash=np.clip((np.arange(lh)[:,None]-(lh-8-5*o[None]**1.5))/2.5,0,1)[...,None]; tex=tex*(1-lash)+np.array([14,10,16])*lash; L['lid_'+k]=(np.dstack([tex,np.full((lh,lw),255.)]),(e['top'][0][0]-4,0))
head[...,3]*=1-hole; L['head']=head
# --- the timing
def spring(x,w,z):               # x followed by a weight on a spring, run round the loop until it repeats
    y,v,o=x[0],0.,np.zeros(N)
    for lap in range(4):
        for i in range(N):
            for _ in range(4): v+=(w*w*(x[i]-y)-2*z*w*v)/(FPS*4); y+=v/(FPS*4)
            o[i]=y
    return o
on=lambda a,b:((t>=a)&(t<b)).astype(float)
wob=lambda *h:sum(a*np.sin(TAU*(n*t/T+p)) for n,a,p in h)
look=on(2.36,5.55); yaw=np.radians(spring(-4.4*look,6.2,.86)+wob((1,.45,.1),(3,.22,.4))); roll=np.radians(spring(1.5*look-.5*on(7.18,7.5),5,.8)+wob((1,.45,.55),(2,.2,.2))); pitch=np.radians(spring(1.3*look+.8*on(3.55,5.5),5,.9)+wob((2,.35,.8),(3,.15,.3)))
ph=(t%4)/4; br=np.where(ph<.42,step(0,.42,ph),1-step(.42,1,ph)); br=spring(br,14,1.)
eye=spring(on(2.2,5.5)+.10*on(.55,1.3)-.10*on(3.1,3.9)-.12*on(6.3,6.9),46,.9); smirk=spring(on(3.5,5.5),8,.95)
def shut(at): u=t-at; return step(0,.075,u)*(1-step(.105,.24,u))
lid=np.clip(.08+shut(2.15)+shut(5.44)+shut(7.22)+.12*spring(on(2.3,5.42),20,1.)+.05*smirk,0,1); lift=spring(on(3.9,5.5)*1.+on(7.16,7.42)*-1.3,9,.6)
at=lambda c,lag:np.interp((np.arange(N)[:,None]-np.atleast_1d(lag)[None]*FPS)%N,np.arange(N+1),np.append(c,c[0]))
# --- how the body moves
def body(p,lag=0.):
    x,y=p[:,0],p[:,1]; up=1-step(900,1950,y); b=at(br,np.full(len(p),lag)); s=at(wob((1,1.,.3)),np.full(len(p),lag))
    dy=-6.5*b*up; dx=4.5*s*up+(x-1000)*.0065*b*np.exp(-((y-1120)/330)**2)
    return np.dstack([dx,dy])
def cloth(p):
    x,y=p[:,0],p[:,1]; w=step(1385,1480,x)*step(880,1250,y)*(1-step(1400,1500,y)); w2=(1-step(640,800,x))*step(1790,2050,y); q=TAU*2*t[:,None]/T
    d=body(p); d[...,0]+=6*w*np.sin(q-y/150)+6*w2*np.sin(q-y/120+1); return d
relief=lambda x:260*np.sqrt(np.clip(1-((x-1010)/330)**2,0,1))
def skull(p,z,lag=0.,neck=False):
    x,y=p[:,0],p[:,1]; lag=np.broadcast_to(lag,len(p)); th,ro,pi=at(yaw,lag),at(roll,lag),at(pitch,lag)
    X=(x-1010)*np.cos(th)+z*np.sin(th)+50; Y=(y-760)*np.cos(pi)+z*np.sin(pi)*-1; d=np.dstack([X*np.cos(ro)-Y*np.sin(ro)+960-x,X*np.sin(ro)+Y*np.cos(ro)+760-y])
    n=body(np.array([[1000,790.]])); d=d+n*[1,1.15]
    if neck: w=(1-step(716,806,y))[None,:,None]; d=d*w+body(p)*(1-w)
    return d
def line(c):
    c=np.array(c,float); s=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]; q=np.linspace(0,s[-1],200); P=np.stack([np.interp(q,s,c[:,i]) for i in (0,1)],1); k=np.hanning(41); k/=k.sum(); P=np.stack([np.convolve(np.pad(P[:,i],20,'reflect',reflect_type='odd'),k,'valid') for i in (0,1)],1)
    n=np.gradient(P,axis=0); n=np.stack([-n[:,1],n[:,0]],1); return P,n/np.hypot(*n.T)[:,None]
def strand(p,c,amp,z,lag=.22,seed=0.,follow=1.):
    P,n=line(c); i=((p[:,None]-P[None])**2).sum(-1).argmin(1); s=i/199.; w=s**1.55; q=t[:,None]/T
    wave=.60*np.sin(TAU*(2*q-.55*s+seed))+.30*np.sin(TAU*(3*q-.9*s+seed*2+.2))+.16*np.sin(TAU*(5*q-1.3*s+seed*3+.5)); wave*=1+.35*np.sin(TAU*(q+seed+.2))
    hx=np.degrees(yaw)*4.5; f=spring(hx,5.2,.34)-hx; out=amp*w*wave+follow*2.0*at(f,.1*s)*s**1.4*np.sign(n[i][:,0]+1e-6)
    d=skull(p,z(p)*(1-.75*s),lag*s); return d+out[...,None]*n[i][None]
S1=[(772,420),(772,560),(762,650),(735,720),(690,780),(620,840),(540,890),(460,960),(390,1060)]; SR=[(1265,330),(1272,450),(1262,560),(1205,650),(1120,730),(1030,795),(940,860),(862,938)]
S2=[(810,640),(795,720),(765,800),(705,870),(640,930),(585,985)]; RB=[(1285,640),(1285,760),(1285,860)]
R=lambda e=0:(lambda p:relief(p[:,0])+e)
def bow(p):
    g=body(np.array([[850,1400.]]),.13); a=np.radians(wob((1,.32,.6),(2,.22,.15))+.9*lift)[:,None]; x,y=p[:,0]-720,p[:,1]-1440
    return np.dstack([x*np.cos(a)+y*np.sin(a)-x,-x*np.sin(a)+y*np.cos(a)-y])+g
def face(p):
    d=skull(p,relief(p[:,0])+25*np.exp(-((p[:,0]-1010)/45)**2-((p[:,1]-500)/60)**2),neck=True)
    for (mx,my),(vx,vy),sg in (((1070,577),(8,-14),28),((950,580),(-3,-3),24),((1105,540),(4,-8),42)): d+=smirk[:,None,None]*np.exp(-((p[:,0]-mx)**2+(p[:,1]-my)**2)/(2*sg*sg))[None,:,None]*np.array([vx,vy])
    return d
move=dict(back=lambda p:skull(p,relief(p[:,0])*-.35,.05)*.75+body(p)*.25,rb=lambda p:strand(p,RB,7,R(-60),.2,.35,.6),s2=lambda p:strand(p,S2,13,R(-40),.24,.6,.9),head=face,body=cloth,s1=lambda p:strand(p,S1,17,R(),.24,.1),sr=lambda p:strand(p,SR,9,R(40),.2,.8,.7),bow=bow)
# --- nets
out={'order':np.array(['back','rb','s2','ball_l','ball_r','iris_l','iris_r','spec_r','lid_l','lid_r','shade_l','shade_r','head','body','s1','sr','bow'])}
def net(k,tex,x0,y0,g):
    h,w=tex.shape[:2]; nx,ny=max(2,round(w/g)+1),max(2,round(h/g)+1); X,Y=np.meshgrid(np.linspace(0,w,nx),np.linspace(0,h,ny)); uv=np.stack([X.ravel()/w,1-Y.ravel()/h],1); p=np.stack([X.ravel()+x0,Y.ravel()+y0],1)
    a=cv2.dilate((tex[...,3]>1).astype(np.uint8),np.ones((3,3))); f=[]
    for j in range(ny-1):
        for i in range(nx-1):
            q=a[int(Y[j,0]):int(np.ceil(Y[j+1,0]))+1,int(X[0,i]):int(np.ceil(X[0,i+1]))+1]
            if q.any(): f.append((j*nx+i,(j+1)*nx+i,(j+1)*nx+i+1,j*nx+i+1))
    Image.fromarray(tex.clip(0,255).astype(np.uint8)).save(f'tex/{k}.png'); out[k+'_f']=np.array(f); out[k+'_uv']=uv.astype(np.float32); return p,(nx,ny)
for k in out['order']:
    if k[:4] in('ball','iris','spec','shad'):
        tex,(x0,y0)=L[k]; p,_=net(k,tex,x0,y0,8); far={'iris':-13.5,'spec':-11}.get(k[:4],0); out[k]=(p+face(p)+eye[:,None,None]*np.array([far,far*-.09])).astype(np.float32)
    elif k[:3]=='lid':
        e=EYE[k[-1]]; tex,(x0,_)=L[k]; p,(nx,ny)=net(k,tex,x0,0,8); X=p[:,0]; v=p[:,1]-tex.shape[0]; up=np.interp(X,*zip(*e['top']))-3; lo=np.interp(X,*zip(*e['low']))+3.5
        m=face(np.stack([X,(up+lo)/2],1)); y=up+(lo-up)*lid[:,None]+v; out[k]=(np.dstack([np.broadcast_to(X,y.shape),y])+m).astype(np.float32)
    else:
        a=L[k].astype(np.float32); ys,xs=np.where(a[...,3]>1); x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1; p,_=net(k,a[y0:y1,x0:x1],x0,y0,12 if k in('head','s1','sr','s2') else 16); out[k]=(p+move[k](p)).astype(np.float32)
np.savez('pose.npz',**out); print({k:out[k].shape for k in out['order']},'yaw %.1f..%.1f'%(np.degrees(yaw).min(),np.degrees(yaw).max()))
