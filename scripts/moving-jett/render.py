# draws one frame of the sharp Jett at loop time t (in GIF frames, 0..179.5)
import os
import numpy as np, cv2, sys, subprocess, time
from scipy.interpolate import PchipInterpolator
from PIL import Image
P=179.5;S=.9;X0,Y0,X1,Y1=640,180,1640,1260            # art px window
OW,OH=int((X1-X0)*S)//2*2,int((Y1-Y0)*S)//2*2
H=np.array(Image.open(os.environ['ART']).convert('RGBA')).astype(np.float32)
M=np.load('M.npy');iM=cv2.invertAffineTransform(M);g=.25491547           # art -> GIF px, and its scale
cut=lambda a:np.clip((a-134)/121,0,1)                                  # wind is painted at half alpha: drop it
AL=H[...,3]/255;hand=cut(H[...,3])
ss=lambda x,a,b:(lambda v:v*v*(3-2*v))(np.clip((x-a)/(b-a),0,1))
yy,xx=np.mgrid[0:H.shape[0],0:H.shape[1]].astype(np.float32)
# ---- layers
kn=np.zeros_like(AL);kn[395:640,1340:1432]=np.where(yy[395:640,1340:1432]>560,hand[395:640,1340:1432],AL[395:640,1340:1432])
lab=cv2.connectedComponentsWithStats((kn>.3).astype(np.uint8));kn*=cv2.dilate((lab[1]==1+lab[2][1:,4].argmax()).astype(np.uint8),np.ones((3,3)))
body=AL.copy();body[395:690,1300:1660]=0;body[560:900,1300:1660]=hand[560:900,1300:1660]*(yy[560:900,1300:1660]>672);w=(slice(395,900),slice(1240,1660));lab=cv2.connectedComponentsWithStats((hand[w]>.4).astype(np.uint8))
keepb=[i for i in range(1,lab[0]) if lab[2][i,0]==0];keepb=cv2.dilate(np.isin(lab[1],keepb).astype(np.uint8),np.ones((3,3)))   # only what joins on to her: arm and cape
body[w]=hand[w]*keepb
sm=np.load('sash.npy').astype(np.uint8);sm[:, 1034:]=0;sm[:938,985:]=0;sm=cv2.morphologyEx(sm,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
lab=cv2.connectedComponentsWithStats(sm);sm=(lab[1]==1+lab[2][1:,4].argmax()).astype(np.uint8)
sashA=np.minimum(cv2.GaussianBlur(cv2.dilate(sm,np.ones((3,3),np.uint8)).astype(np.float32),(0,0),.8),AL)
# what the sash hid: her hip and leg, filled from around it; left of the leg there is nothing
hole=(cv2.dilate(sm,np.ones((7,7),np.uint8))>0)&(xx<1012)
left=np.interp(yy[:,0],[930,1000,1070,1330],[876,866,862,866])[:,None]
inside=hole&(xx>left)
u8=H[...,:3].clip(0,255).astype(np.uint8)
y0,y1,x0,x1=860,1330,690,1090;fill=cv2.inpaint(u8[y0:y1,x0:x1],(hole[y0:y1,x0:x1]*255).astype(np.uint8),9,cv2.INPAINT_TELEA).astype(np.float32)
fill=cv2.GaussianBlur(fill,(0,0),3)*.92;C3=H[...,:3].copy();q=inside[y0:y1,x0:x1][...,None];C3[y0:y1,x0:x1]=np.where(q,fill,C3[y0:y1,x0:x1])
body=np.where(hole,np.where(inside,1,0),body).astype(np.float32);b2=cv2.GaussianBlur(body,(0,0),1.);body=np.where(cv2.dilate(hole.astype(np.uint8),np.ones((5,5)))>0,b2,body)
SRC=np.dstack([H[...,:3],np.zeros_like(AL)])
# deep red bounce light from below, so she sits in the scene
def grade(rgb):
    k=(.42*ss(yy,820,1330))[...,None];return rgb*(1-k)+rgb*np.array([1.05,.42,.48],np.float32)*k+np.array([26,3,7],np.float32)*k
BODY=cv2.merge([*cv2.split(grade(C3)*body[...,None]),body*255]);SASH=cv2.merge([*cv2.split(grade(H[...,:3])*sashA[...,None]),sashA*255]);KN=cv2.merge([*cv2.split(H[...,:3]*kn[...,None]),kn*255])
# ---- the knife's gem: its blue light on her hand, arm and cape, strongest on the edges that face it; two slow beats a loop, a third with the wind, all faint
GX0,GY0=1389.,554.;BLUE=np.array([64,176,255],np.float32)
pulse=lambda t:.34+.1*np.cos(4*np.pi*(t-36)/P)+.08*ss((t-10)%P,0,12)*(1-ss((t-10)%P,34,58))
soft=cv2.GaussianBlur(body,(0,0),9);ny,nx=np.gradient(soft);dx,dy=GX0-xx,GY0-yy;dist=np.hypot(dx,dy)+1e-3
LIT=((np.clip(-(nx*dx+ny*dy)/dist*26,0,1)*1.15+.2)*np.exp(-(dist/265)**2)*body)[...,None]*BLUE
near=lambda x,y,n:(slice(max(int(y)-n,0),min(int(y)+n,OH)),slice(max(int(x)-n,0),min(int(x)+n,OW)))
def halo(t):       # the glow round the gem itself, behind the knife
    x=(GX0-X0)*S;y=(GY0+bob(t)-Y0)*S;q=near(x,y,215);d=np.hypot(xx[q]-x,yy[q]-y);a=np.minimum((.5*np.exp(-(d/26)**2)+.2*np.exp(-(d/80)**2))*pulse(t),.8)[...,None]
    o=np.zeros((OH,OW,4),np.float32);o[q]=np.dstack([a*BLUE,a*255]);return o
# ---- body motion: Fourier field in GIF px, brought to a coarse art-space grid
Cb=np.load('body_c.npy')/2;bm=cv2.resize(np.load('bm.npy'),(640,360),interpolation=cv2.INTER_AREA)
GY,GX=np.mgrid[0:360,0:640].astype(np.float32);keep=bm*(GY<201);ramp=1-ss(GY,188,214)
def fillf(c):
    w=cv2.GaussianBlur(keep,(0,0),2)+1e-6;a=cv2.GaussianBlur(c*keep[...,None],(0,0),2)/w[...,None]
    w2=cv2.GaussianBlur(keep,(0,0),14)+1e-6;b=cv2.GaussianBlur(c*keep[...,None],(0,0),14)/w2[...,None];k=np.clip(w*4,0,1)[...,None];return (a*k+b*(1-k))*ramp[...,None]
Cb=np.stack([fillf(c) for c in Cb])
D=4;oy,ox=np.mgrid[0:OH:D,0:OW:D].astype(np.float32);ax,ay=ox/S+X0,oy/S+Y0
mx=(M[0,0]*ax+M[0,1]*ay+M[0,2]).astype(np.float32);my=(M[1,0]*ax+M[1,1]*ay+M[1,2]).astype(np.float32)
CG=np.stack([cv2.remap(c,mx,my,cv2.INTER_LINEAR)/g for c in Cb]).astype(np.float32)   # art px per harmonic on the output grid
AMP=1.2
pony=np.clip(np.hypot(ax-950,ay-300)/190,0,1)**1.6*(1-ss(ax,905,950))*(1-ss(ay,340,385))
lock=ss(ay,330,440)*ss(ax,1085,1120)*(1-ss(ax,1165,1185))*(1-ss(ay,455,475))
flap=ss(ax,1110,1265)*ss(ay,560,600)*(1-ss(ay,690,730))*(1-ss(ax,1275,1300))
def field(t):
    w=2*np.pi*t/P;b=[1]+[f(k*w) for k in range(1,6) for f in (np.cos,np.sin)]
    f=CG[0]+AMP*np.tensordot(np.array(b[1:],np.float32),CG[1:],1)
    f=f.copy();a=3*w
    f[...,0]+=pony*5*np.sin(a-(950-ax)/60)+lock*3.5*np.sin(a-ay/60);f[...,1]+=pony*8*np.sin(a-(950-ax)/70+.8)+flap*7*np.sin(a-(ax-1110)/55)
    return f
def warp_body(t):
    f=field(t);d=f
    for _ in range(2):   # invert: find where each output pixel came from
        px=((ax-d[...,0]-X0)*S/D).astype(np.float32);py=((ay-d[...,1]-Y0)*S/D).astype(np.float32);d=cv2.remap(f,px,py,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    up=cv2.resize(np.dstack([ax-d[...,0],ay-d[...,1]]),None,fx=D,fy=D,interpolation=cv2.INTER_LINEAR)
    off=(D-1)/2/S;up=cv2.warpAffine(up,np.float32([[1,0,-(D-1)/2],[0,1,-(D-1)/2]]),(OW,OH),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
    im=cv2.remap(BODY,up[...,0],up[...,1],cv2.INTER_CUBIC);im[...,:3]=np.minimum(im[...,:3]+cv2.remap(LIT,up[...,0],up[...,1],cv2.INTER_LINEAR)*pulse(t),im[...,3:]);return im
# ---- sash: a strip between two edges, from the knot to the tip
Cs=np.load('sash_c.npy');src=np.load('sash_src.npy');KO,KI=np.array([1014.,944.]),np.array([1026.,966.]);NS=64;NU=7
def resamp(p,n=NS):
    s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))];u=np.linspace(0,s[-1],n);return np.stack([np.interp(u,s,p[:,j]) for j in (0,1)],1)
def root(k,p,kt):   # smooth lead from the fixed knot into the moving edge
    a,b=p[2],p[5]-p[2];L=np.linalg.norm(a-k);b=b/np.linalg.norm(b)*L;v=np.linspace(0,1,12)[:-1,None];kt=kt/np.linalg.norm(kt)*L
    return np.concatenate([(2*v**3-3*v**2+1)*k+(v**3-2*v**2+v)*kt+(-2*v**3+3*v**2)*a+(v**3-v**2)*b,p[2:]])
def tip(o,i):       # the GIF's threshold blunts the tip: carry both edges on to a point
    n=int(len(o)*.86);c=(o+i)/2;d=c[n]-c[n-7];d2=c[n-7]-c[n-14];a=np.arctan2(d[0]*d2[1]-d[1]*d2[0],d@d2)*-.8;R=np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]]);d=R@(d/np.linalg.norm(d));T=c[n]+d*62
    v=np.linspace(0,1,14)[1:,None];out=[]
    for e in (o,i):
        q=e[n]-e[n-5];q=q/np.linalg.norm(q);K=e[n]+q*26;out.append(np.concatenate([e[:n+1],(1-v)**2*e[n]+2*v*(1-v)*K+v**2*T]))
    return out
so=resamp(np.concatenate([np.linspace(KO,src[0][0],8)[:-1],src[0]]));si=resamp(np.concatenate([np.linspace(KI,src[1][0],8)[:-1],src[1]]))
def strip(o,i):u=np.linspace(-.06,1.06,NU)[None,:,None];return o[:,None]*(1-u)+i[:,None]*u
SG=strip(so,si).astype(np.float32)
def sash(t):
    w=2*np.pi*t/(P/3);b=np.array([1]+[f(k*w) for k in range(1,6) for f in (np.cos,np.sin)]);E=np.tensordot(b,Cs,1)
    E=(E.reshape(-1,2)-M[:,2])@np.linalg.inv(M[:,:2]).T;o,i=E.reshape(2,-1,2);o,i=tip(o,i)
    T=(strip(resamp(root(KO,o,np.array([-1.,.18]))),resamp(root(KI,i,np.array([-1.,.42]))))-[X0,Y0])*S;T=T.astype(np.float32)
    mapx=np.full((OH,OW),-9,np.float32);mapy=mapx.copy()
    for a in range(NS-1):   # each quad, two triangles, art coords interpolated across it
        for c in range(NU-1):
            for tri in (((a,c),(a+1,c),(a,c+1)),((a+1,c),(a+1,c+1),(a,c+1))):
                d=np.float32([T[k] for k in tri]);s=np.float32([SG[k] for k in tri]);x,y,ww,hh=cv2.boundingRect(d)
                x,y=max(x-1,0),max(y-1,0);ww,hh=min(ww+3,OW-x),min(hh+3,OH-y)
                if ww<=0 or hh<=0 or abs(np.linalg.det(np.c_[d,np.ones(3)]))<1e-3:continue
                k=np.zeros((hh,ww),np.uint8);cv2.fillConvexPoly(k,np.round((d-[x,y])*16).astype(np.int32),1,cv2.LINE_8,4);A=cv2.getAffineTransform(d,s)
                Y,X=np.nonzero(k);mapx[Y+y,X+x]=A[0,0]*(X+x)+A[0,1]*(Y+y)+A[0,2];mapy[Y+y,X+x]=A[1,0]*(X+x)+A[1,1]*(Y+y)+A[1,2]
    r=cv2.remap(SASH,mapx,mapy,cv2.INTER_LINEAR);return r
# ---- knife: one turn a loop, two bobs
spin=PchipInterpolator(np.array([6-P,48-P,92-P,134-P,6,48,92,134,6+P,48+P]),np.array([-4,-3,-2,-1,0,1,2,3,4,5])*np.pi/2)
G=np.load('gif.npy',mmap_mode='r');K=np.array(G[:,60:140,398:408]).astype(int);mm=((K.mean(-1)>95)&(np.ptp(K,-1)<70)).any(2);ty=mm.argmax(1)+60.;tt=np.arange(359);ok=((tt%P)<14)|((tt%P)>60)
Bt=lambda t:np.stack([np.ones_like(t,float)]+[f(2*np.pi*k*t/P) for k in (1,2) for f in (np.cos,np.sin)],-1)
ck=np.linalg.lstsq(Bt(tt[ok]),ty[ok],rcond=None)[0];bob=lambda t:float((Bt(np.array(t,float))@ck-ck[0])/g)
KX,KY=1387.,404.
def knife(t):
    c=np.cos(spin(t));wd=np.sign(c+1e-9)*np.hypot(c*.975,.22);dy=bob(t);lit=1.02+.03*abs(c)+.17*np.exp(-((abs(c)-.5)/.14)**2)
    A=np.float32([[S*wd,0,(KX-X0-KX*wd)*S],[0,S,(dy-Y0)*S]]);r=cv2.warpAffine(KN,A,(OW,OH),flags=cv2.INTER_AREA if abs(wd)>.4 else cv2.INTER_LINEAR);r[...,:3]*=lit
    x,y=(KX-X0)*S,(GY0+dy-Y0)*S;q=near(x,y,60);r[q][...,:3]+=r[q][...,3:]/255*(np.exp(-(((xx[q]-x)/16)**2+((yy[q]-y)/20)**2))*.55*pulse(t))[...,None]*BLUE;r[...,:3]=np.minimum(r[...,:3],r[...,3:]);return r
# ---- wind: flared ribbons that whip round the knife, front to left to back; a faint see-through wisp (WISP, 1 is the GIF's solid white)
WISP=.18
# height, drift, radius, band, flare, first frame, length in frames, start angle, frames a turn, arc
RIB=((612,14,104,34,17,14,25,40,17.,3.9),(548,42,100,31,16,23,33,235,16.,3.5),(462,-10,46,15,9,19,25,150,17.,3.4))
SQ=.3
def wind(t):
    back=np.zeros((OH,OW,4),np.float32);front=back.copy();t=(t+3)%P-3
    if not 13<t<58:return back,front
    Z=3;bx,by,bw,bh=1220,380,340,350;sc=S*Z;w,h=int(bw*S),int(bh*S);L=[np.zeros((h*Z,w*Z,4),np.float32) for _ in range(2)]
    for y0,dy,rad,band,flare,t0,n,a0,turn,arc in RIB:
        k=(t-t0)/n
        if not 0<k<1:continue
        env=np.sin(np.pi*k)**.55;head=np.radians(a0)+2*np.pi*(t-t0)/turn;phi=np.linspace(head-arc*env,head,110);v=np.linspace(0,1,110)
        wd=(ss(v,0,.75)*.8+.2*ss(v,.6,.9))*np.sqrt(np.clip(1-(np.clip(v-.88,0,1)/.12)**2,0,1))*min(1,env*1.3)
        r=rad*(1+.06*np.sin(phi*.5+t0));yc=y0+dy*k+bob(t)*.6
        pt=lambda e,f:np.stack([KX+(r+f*flare*wd)*np.cos(phi),yc+SQ*(r+f*flare*wd)*np.sin(phi)-e*band*wd*.95],1)
        top,bot,m1,m2=pt(.5,1),pt(-.5,-.3),pt(.3,.7),pt(-.18,.1)
        for a in np.argsort(np.sin(phi[:-1])):
            lay=L[1 if np.sin(phi[a])>0 else 0];q=lambda A,B:np.round((np.array([A[a],A[a+1],B[a+1],B[a]])-[bx,by])*sc*16).astype(np.int32)
            d=top[a+1]-top[a];e=bot[a]-top[a];inner=d[0]*e[1]-d[1]*e[0]<0
            lit=.5+.5*np.cos(phi[a]-3.9)
            if inner:cs=((214,217,228),(243,245,250),(226,229,238))
            else:cs=((196,200,214),(150+16*lit,154+16*lit,172+14*lit),(116,118,138))
            for (A,B),c in zip(((top,m1),(m1,m2),(m2,bot)),cs):cv2.fillConvexPoly(lay,q(A,B),(*[float(x) for x in c],255.),cv2.LINE_8,4)
    X,Y=int((bx-X0)*S),int((by-Y0)*S)
    for o,l,g_ in ((back,L[0],.86),(front,L[1],1.)):
        l=cv2.resize(l,(w,h),interpolation=cv2.INTER_AREA);l[...,:3]*=g_;o[Y:Y+h,X:X+w]=l*WISP
    return back,front
over=lambda d,s:s+d*(1-s[...,3:]/255)
FADE=np.clip((OH-np.arange(OH))/60,0,1)[:,None,None].astype(np.float32)
def frame(t,shadow=True):
    bk,fr=wind(t);im=over(over(over(halo(t),bk),knife(t)),fr);im=over(over(im,warp_body(t)),sash(t));im=np.clip(im,0,255)
    if shadow:
        a=cv2.warpAffine(im[...,3],np.float32([[1,0,-30*S],[0,1,18*S]]),(OW,OH));a=cv2.resize(cv2.GaussianBlur(cv2.resize(a,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),(0,0),2.2),(OW,OH))*.5
        z=np.zeros_like(im);z[...,3]=a;im=over(z,im)
    return np.clip(im*FADE,0,255)
def straight(im):
    a=im[...,3:];return np.dstack([np.clip(im[...,:3]*255/np.maximum(a,1),0,255),a]).round().astype(np.uint8)
if __name__=='__main__':
    print(OW,OH);T=time.time();V=[]
    for t in [float(x) for x in sys.argv[1:]]:
        im=frame(t);bg=np.full((OH,OW,3),(58,16,24),np.float32);V.append((im[...,:3]+bg*(1-im[...,3:]/255)).clip(0,255).astype(np.uint8))
    print('s/frame',(time.time()-T)/len(V));Image.fromarray(np.concatenate(V,1)).save('pv.png')
