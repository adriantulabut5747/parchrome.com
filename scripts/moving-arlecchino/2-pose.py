# 2-pose.py: every part as a picture and a net of points, and where each point is on each frame of the 16 seconds: tex/*.png, pose.npz; the flame of the special move: flame/*.png
import numpy as np,cv2,os,sys
from PIL import Image
FPS,T=60,16.; N=int(FPS*T); t=np.arange(N)/FPS; TAU=2*np.pi; os.makedirs('tex',exist_ok=True); L=dict(np.load('layers.npz')); H,W=L['head'].shape[:2]; F=np.float32
step=lambda a,b,x:(lambda u:u*u*(3-2*u))(np.clip((x-a)/(b-a),0,1)); on=lambda a,b:((t>=a)&(t<b)).astype(float)
wob=lambda *h:sum(a*np.sin(TAU*(n*t/T+p)) for n,a,p in h)               # whole turns a loop only, so it meets itself
def spring(x,w,z):               # x followed by a weight on a spring, run round the loop until it repeats
    y,v,o=x[0],0.,np.zeros(N)
    for lap in range(3):
        for i in range(N):
            for _ in range(3): v+=(w*w*(x[i]-y)-2*z*w*v)/(FPS*3); y+=v/(FPS*3)
            o[i]=y
    return o
at=lambda c,lag:np.interp((np.arange(N)[:,None]-np.atleast_1d(lag)[None]*FPS)%N,np.arange(N+1),np.append(c,c[0]))
# --- the timing, in seconds. 2 to 4.6: a glance at the title. 8.6 to 13.4: her fingers close, the flame wakes over them, burns and goes out
GLANCE=(2.05,4.55); FIRE=(9.35,12.35); GRIP=(8.7,12.7)
ph=(t%4)/4; br=np.where(ph<.42,step(0,.42,ph),1-step(.42,1,ph)); br=spring(br,13,1.)
grip=spring(on(*GRIP),2.6,.95); look=on(*GLANCE); down=on(8.95,12.55)
roll=np.radians(spring(-1.0*look-1.35*down,3.4,.9)+wob((1,.38,.55),(3,.16,.2))); yaw=np.radians(spring(-1.5*look-1.2*down,4.2,.9)+wob((1,.35,.1),(2,.25,.4)))
sway=wob((1,1.,.3),(2,.35,.7)); lift=spring(on(8.9,12.6),2.3,.95)
arm=np.radians(wob((1,.22,.62),(2,.14,.2),(4,.05,.4))+1.25*lift); wrist=np.radians(wob((2,.7,.1),(3,.4,.55))+2.6*lift)     # turning clockwise lifts the hand
def shut(at_): u=t-at_; return step(0,.085,u)*(1-step(.12,.29,u))
lid=np.clip(shut(1.93)+shut(4.46)+shut(6.9)+shut(8.86)+shut(12.44)+shut(14.7)+.10*spring(down,14,1.)+.06*spring(look,14,1.),0,1)
eye=np.stack([spring(look,40,.95)*-3.0+spring(down,40,.95)*-2.6,spring(look,40,.95)*1.2+spring(down,40,.95)*3.0],1); eye+=np.stack([wob((3,.22,.1)),wob((2,.15,.6))],1)
# --- lines along hair, cloth and fingers, bent by an angle that travels along them; nothing gets longer or shorter
class Line:
    def __init__(s,c,soft=22,K=160):
        c=np.array(c,float); d=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]; g=np.linspace(0,d[-1],K); P=np.stack([np.interp(g,d,c[:,i]) for i in (0,1)],1); k=np.hanning(27); k/=k.sum()
        s.P=np.stack([np.convolve(np.pad(P[:,i],13,'reflect',reflect_type='odd'),k,'valid') for i in (0,1)],1); s.K=K; s.soft=soft; s.len=d[-1]
        x0,y0=s.P.min(0)-260; x1,y1=s.P.max(0)+260; s.o=(x0,y0); gx,gy=np.meshgrid(np.arange(x0,x1,8),np.arange(y0,y1,8)); near=((gx[...,None]-s.P[:,0])**2+(gy[...,None]-s.P[:,1])**2).argmin(-1).astype(F); s.map=cv2.GaussianBlur(near,(0,0),soft/8)   # softened, or the net tears where two bends of the line are as near
    def at(s,p): return cv2.remap(s.map,((p[:,0]-s.o[0])/8).astype(F),((p[:,1]-s.o[1])/8).astype(F),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)[:,0].astype(float)
    def bend(s,p,ang):           # ang: frames x K, in radians
        q=s.at(p); T_=np.diff(s.P,axis=0,append=s.P[-1:]*2-s.P[-2:-1]); c,n=np.cos(ang),np.sin(ang); D=np.stack([T_[:,0]*c-T_[:,1]*n,T_[:,0]*n+T_[:,1]*c],-1)-T_; S=np.concatenate([np.zeros((N,1,2)),np.cumsum(D,1)[:,:-1]],1)
        i=np.clip(q.astype(int),0,s.K-2); f=(q-i)[None,:]; mix=lambda a:a[:,i]*(1-f)+a[:,i+1]*f; d=np.stack([mix(S[...,0]),mix(S[...,1])],-1); th=mix(ang); o=p-np.stack([np.interp(q,np.arange(s.K),s.P[:,j]) for j in (0,1)],1)
        c,n=np.cos(th),np.sin(th); return d+np.stack([o[:,0]*c-o[:,1]*n-o[:,0],o[:,0]*n+o[:,1]*c-o[:,1]],-1)
def waves(K,seed,lam=1.,pow_=.8,parts=((2,.62),(3,.34),(5,.13))):          # slow waves that run from the root to the tip
    s=np.linspace(0,1,K); return sum(a*np.sin(TAU*(n*t[:,None]/T*1.-lam*s*(.55+.12*n)+seed*(1+.37*n))) for n,a in parts)*s**pow_*(1+.25*np.sin(TAU*(t[:,None]/T+seed)))
drag=lambda c,w,z:spring(c,w,z)-c                                          # how far something hanging lags behind what carries it
# --- how she moves
def body(p,lag=0.):
    x,y=p[:,0],p[:,1]; up=1-step(720,1300,y); g=np.full(len(p),float(lag)); b=at(br,g); s=at(sway,g)
    d=np.dstack([3.6*s*up+(x-1190)*.0062*b*np.exp(-((y-740)/190)**2),-5.4*b*up]); return d
S0=np.array([985.,690.]); ARM=Line([(985,680),(850,920),(700,985),(570,1030),(400,1090)],14)
def turn(p,o,a): c,n=np.cos(a)[:,None],np.sin(a)[:,None]; x,y=p[:,0]-o[0],p[:,1]-o[1]; return np.dstack([x*c-y*n-x,x*n+y*c-y])
def armw(p): q=ARM.at(p)/(ARM.K-1); c=np.stack([np.interp(q*(ARM.K-1),np.arange(ARM.K),ARM.P[:,j]) for j in (0,1)],1); return step(.04,.5,q)*(1-step(112,200,np.hypot(*(p-c).T)))
def torso(p):
    x,y=p[:,0],p[:,1]; d=body(p)+turn(p,S0,arm)*armw(p)[None,:,None]
    r=step(-35,35,x-(1300+np.maximum(y-900,0)*.4))*step(760,980,y); a=np.radians(wob((1,.35,.75),(3,.12,.3))); d+=turn(p,(1385,730),a)*r[None,:,None]      # the other arm hangs and swings a hair
    c=step(1475,1530,x)*(1-step(1040,1240,y))*(y>1000); q=TAU*3*t[:,None]/T; d[...,0]+=4.5*c*np.sin(q-y/70)
    e=step(1080,1300,y)*step(960,1040,x)*(1-step(1260,1340,x)); d[...,0]+=3.*e*np.sin(TAU*2*t[:,None]/T-y/90); return d
NECK=np.array([[1165.,470.]]); relief=lambda x:190*np.sqrt(np.clip(1-((x-1085)/225)**2,0,1))
def skull(p,z=0.,lag=0.):
    x,y=p[:,0],p[:,1]; g=np.broadcast_to(np.asarray(lag,float),len(p)); th,ro=at(yaw,g),at(roll,g); X=(x-1085)*np.cos(th)+z*np.sin(th)+1085-1165; Y=y-470
    return np.dstack([X*np.cos(ro)-Y*np.sin(ro)+1165-x,X*np.sin(ro)+Y*np.cos(ro)+470-y])+body(NECK,.05)*[1.05,1.12]
def head(p):
    x,y=p[:,0],p[:,1]; w=(step(432,492,y)*step(1035,1105,x))[None,:,None]; d=skull(p,relief(x))*(1-w)+body(p)*w
    f=step(1190,1310,x)*(1-step(225,262,y))*(y>130); d[...,1]+=f*3.2*np.sin(TAU*(3*t[:,None]/T-.2)); d[...,0]+=f*2.*np.sin(TAU*(2*t[:,None]/T+.1))   # the flick at the back of her hair
    for (mx,my),(vx,vy),g in (((1003,462),(1.6,-2.6),12),((990,320),(.4,1.6),26)): d+=lift[:,None,None]*np.exp(-((x-mx)**2+(y-my)**2)/(2*g*g))[None,:,None]*np.array([vx,vy])      # the corner of her mouth, her brow
    return d
HX=np.degrees(roll)*9+np.degrees(yaw)*2.5+sway*.9                            # how far her head has gone, for the hair to lag behind
LOCK=Line([(975,205),(1000,275),(1035,345),(1062,400),(1100,448),(1150,474),(1183,478)],14); FRONT=Line([(925,215),(925,290),(938,345),(965,390),(1008,415)],16); DARK=Line([(945,385),(950,450),(945,520),(910,570),(860,603)],18); TUFT=Line([(1243,450),(1250,385),(1285,320),(1335,265),(1400,248),(1465,287)],14)
TAIL=Line([(1246,488),(1290,560),(1380,640),(1500,705),(1620,765),(1705,850),(1737,980),(1748,1100),(1800,1210),(1900,1290),(2050,1330),(2180,1290),(2236,1210),(2190,1135)],26,320); HOOK=Line([(1567,880),(1610,960),(1700,1025),(1780,1035),(1838,985),(1850,890)],16)
rad=np.radians; k01=lambda l,p=1.:np.linspace(0,1,l.K)[None]**p
def strand(l,amp,lagk,seed,**kw): return lambda p:l.bend(p,rad(waves(l.K,seed,**kw)*amp)+rad(drag(HX,5.,.42)*lagk)[:,None]*k01(l,.8))
move={}
_lock=strand(LOCK,.95,-.24,.13); move['lock']=lambda p:skull(p,relief(p[:,0])+14)+_lock(p)
_front=strand(FRONT,1.15,-.22,.52); move['front']=lambda p:skull(p,relief(np.maximum(p[:,0],905))*1.02)+_front(p)
_dark=strand(DARK,1.7,-.4,.31); move['dark']=lambda p:skull(p,-50.,.06)+_dark(p)
_tuft=strand(TUFT,1.5,.5,.72); tz=60.; move['tie']=lambda p:skull(p,tz)+_tuft(p)
tail_ang=rad(waves(TAIL.K,.2,lam=1.35,pow_=.75)*1.55)+rad(drag(HX,3.1,.36)*.34)[:,None]*k01(TAIL,.6)+rad(drag(sway*4,2.4,.4)*.22)[:,None]*k01(TAIL)
soft=lambda poly,s:(lambda m:(lambda p:cv2.remap(m,(p[:,0]/4).astype(F),(p[:,1]/4).astype(F),cv2.INTER_LINEAR)[:,0]))(cv2.GaussianBlur(cv2.fillPoly(np.zeros((H//4+40,W//4+40),F),[np.array(poly)//4],1.),(0,0),s/4))
EXTRA=[(soft([(1320,540),(1440,530),(1430,590),(1330,582)],14),(1325,565),1.9,.15,3),(soft([(1650,1150),(1722,1165),(1712,1225),(1800,1319),(1690,1319),(1640,1220)],14),(1705,1090),1.5,.6,3),(soft([(1790,1090),(1870,1090),(1860,1150),(1795,1145)],12),(1765,1090),2.2,.85,4),(soft([(1880,1180),(2080,1170),(2070,1290),(1960,1292)],30),(1830,1200),1.7,.4,3)]
def tail(p):
    r=skull(np.array([[1240.,480.]]),tz)*np.array([1.,1.])                   # it hangs from the tie
    d=TAIL.bend(p,tail_ang)+r
    root=(1-step(480,560,p[:,1])*1.)[None,:,None]; d=d*(1-root)+(skull(p,tz)+TAIL.bend(p,tail_ang))*root
    for m,o,a,seed,n in EXTRA: d+=turn(p,o,rad(a*(np.sin(TAU*(n*t/T+seed))+.4*np.sin(TAU*((n+2)*t/T+seed*2)))))*m(p)[None,:,None]
    return d
move['tail']=tail; hook_ang=rad(waves(HOOK.K,.45,pow_=1.)*2.1)+rad(drag(HX,3.8,.34)*.3)[:,None]*k01(HOOK); move['hook']=lambda p:HOOK.bend(p,hook_ang)+tail(p)
# --- the hand: the arm carries it, the wrist turns it, the fingers close
WR=np.array([565.,1062.])
def hand(p,w=1.): return body(np.array([[985.,690.]]),.04)*(1-step(720,1300,690.))+turn(p,S0,arm)+turn(p,WR,wrist)*w
FE=Line([(570,1085),(650,1062),(730,1068),(800,1090),(880,1055)],20); RI=Line([(560,1160),(565,1215),(580,1270),(600,1325)],24); move['fe']=lambda p:FE.bend(p,rad(waves(FE.K,.33,pow_=1.)*2.6)-(arm+wrist*.3)[:,None]*k01(FE)*.8)+hand(p,.35)
move['ri']=lambda p:RI.bend(p,rad(waves(RI.K,.8,pow_=.7)*4.2)-(arm+wrist)[:,None]*k01(RI)*1.1)+hand(p,.7)
def ruffle(p):
    x,y=p[:,0]-505,p[:,1]-1080; r=np.hypot(x,y)/150; a=np.arctan2(y,x); q=t[:,None]/T; puff=.011*np.sin(TAU*(4*q)+.8)*1.+.0; k=1.9*np.sin(TAU*(3*q)+3*a)+1.2*np.sin(TAU*(2*q)-2*a+1.)
    return hand(p)+np.dstack([x*puff+k*r*np.cos(a),y*puff+k*r*np.sin(a)])*(1-step(520,575,p[:,0]))[None,:,None]
move['ru']=ruffle
FG=dict(fA=([(405,1142),(362,1146),(334,1128),(329,1100),(342,1068),(353,1041)],3.0,13.,.1,.30),fB=([(398,1152),(350,1168),(305,1158),(280,1135),(256,1108)],3.0,17.,.35,.12),fD=([(448,1168),(410,1192),(362,1232),(332,1280),(322,1308)],2.4,15.,.6,.08),fC=([(462,1112),(430,1140),(385,1166),(337,1190)],1.4,7.,.85,.25))
for k,(c,idle,close,seed,r0) in FG.items():
    l=Line(c,6,80); s=np.linspace(0,1,l.K)[None]; g=step(r0,1.,s); q=t[:,None]/T; a=rad((np.sin(TAU*(2*q-.12*s+seed))*.6+np.sin(TAU*(3*q-.2*s+seed*2.3))*.4)*idle*g+at(grip,seed*.22)*close*g)
    move[k]=lambda p,l=l,a=a:l.bend(p,a)+hand(p)
# --- the eye
def blink(p):
    u=((p[:,0]-1026)*-.577+(p[:,1]-322)*.816)/71; b=np.interp(u,[-.15,0,.12,.25,.5,.75,1,1.25],[0,0,4.5,10.,17.5,15.,7.,3.]); return lid[:,None,None]*b[None,:,None]*np.array([.816,.577])
face=lambda p:head(p); move['ball']=face; move['iris']=lambda p:face(p)+eye[:,None]*(1-.0*lid[:,None,None]); move['lid']=lambda p:face(p)+blink(p); move['lash']=move['lid']; move['head']=head; move['body']=torso
# --- nets
order=[str(k) for k in L['order']]; order.insert(order.index('fB'),'flame'); out={'order':np.array(order)}; G=dict(body=18,tail=14,head=11,lash=3,lid=4,ball=8,iris=5)
def net(k,tex,x0,y0,g):
    h,w=tex.shape[:2]; nx,ny=max(2,round(w/g)+1),max(2,round(h/g)+1); X,Y=np.meshgrid(np.linspace(0,w,nx),np.linspace(0,h,ny)); uv=np.stack([X.ravel()/w,1-Y.ravel()/h],1); p=np.stack([X.ravel()+x0,Y.ravel()+y0],1)
    a=cv2.dilate((tex[...,3]>1).astype(np.uint8),np.ones((3,3))); f=[(j*nx+i,(j+1)*nx+i,(j+1)*nx+i+1,j*nx+i+1) for j in range(ny-1) for i in range(nx-1) if a[int(Y[j,0]):int(np.ceil(Y[j+1,0]))+1,int(X[0,i]):int(np.ceil(X[0,i+1]))+1].any()]
    if k!='flame': Image.fromarray(tex.clip(0,255).astype(np.uint8)).save(f'tex/{k}.png',compress_level=1)
    out[k+'_f']=np.array(f); out[k+'_uv']=uv.astype(F); return p
FW,FH=220,400; FC=(306,1150)                                                  # the flame's picture, and the spot in the still where its foot is
for k in order:
    if k=='flame':
        p=net(k,np.full((FH,FW,4),255,np.uint8),FC[0]-FW/2,FC[1]-FH+20,24); out[k]=(p+hand(np.array([[330.,1140.]]))).astype(F); continue
    a=L[k]; ys,xs=np.where(a[...,3]>1); x0,x1,y0,y1=max(xs.min()-2,0),min(xs.max()+3,W),max(ys.min()-2,0),min(ys.max()+3,H); p=net(k,a[y0:y1,x0:x1],x0,y0,G.get(k,9)); out[k]=(p+move[k](p)).astype(F)
light=hand(np.array([[330.,1110.]]))[:,0]+np.array([318,1075]); gem=torso(np.array([[1253.,617.]]))[:,0]+np.array([1253,617])
np.savez('pose.npz',light=light,gem=gem,fire=np.array(FIRE),**out); print({k:out[k].shape[1] for k in order}); print('largest move, px:',{k:round(float(np.hypot(*(out[k]-out[k][:1]).reshape(-1,2).T).max()),1) for k in order if k!='flame'})
print('jump at the restart, px:',{k:round(float(np.abs(out[k][0]-out[k][-1]).max()/max(np.abs(np.diff(out[k],axis=0)).max(),1e-6)),2) for k in order})
# --- the flame: a drawn one, in flat steps like the art, small and dark; a few embers when it goes out
if __name__=='__main__':
    os.makedirs('flame',exist_ok=True); rng=np.random.default_rng(7); tile=cv2.GaussianBlur(np.tile(rng.random((64,64)).astype(F),(3,3)),(0,0),1.6)[64:128,64:128]; tile=(tile-tile.min())/(tile.max()-tile.min())
    def noise(x,y): return cv2.remap(tile,(x%64).astype(F),(y%64).astype(F),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
    yy,xx=np.mgrid[:FH,:FW].astype(F); X=xx-FW/2; V=FH-20-yy; tips=rng.random((7,5))
    for i in range(int(FIRE[0]*FPS),int((FIRE[1]+2.4)*FPS)):
        s=i/FPS-FIRE[0]; end=FIRE[1]-FIRE[0]; env=step(0,1.3,s)*(1-step(end-.1,end+.95,s)); c=np.zeros((FH,FW,3),F); a=np.zeros((FH,FW),F)
        if env>.004:
            tall=30+128*env**.8; wide=25*env**.55; v=np.clip(V/tall,0,1.3); lean=(10*np.sin(V/44-s*2.9)+6*np.sin(V/19-s*4.4+1))*v**1.1
            prof=wide*np.sqrt(np.clip(v+.02,0,1))*np.clip(1-v,0,1)**.95*2.35+1e-3; n=noise(X/9+20,V/15-s*8.5)*.65+noise(X/5+7,V/9-s*13)*.35
            side=(1-np.abs(X-lean-16*np.sin(s*1.7+.6)*(1-.5*v))/(prof*.62))-np.clip(v/.62,0,2)**3; f=np.maximum(1-np.abs(X-lean)/prof,side)+(n-.55)*1.9*(.2+v); f=np.where((V<-6)|(v>=1),-1,f)-np.clip(-V/9,0,1)*1.5; f=cv2.GaussianBlur(f.astype(F),(0,0),1.3)
            o,m,k=[step(e,e+w,f) for e,w in ((.02,.26),(.44,.22),(.86,.30))]; k=k*(1-step(.22,.62,v))*.85; m=m*(1-.5*step(.5,.95,v)); c=np.array([126,16,26])*np.ones_like(c); c=c*(1-m[...,None])+np.array([184,32,32])*m[...,None]; c=c*(1-k[...,None])+np.array([236,112,70])*k[...,None]; a=o*(.55+.3*m)*step(0,.35,env)*(1-.35*step(.55,1,v))
        for j,(q0,q1,q2,q3,q4) in enumerate(tips):      # embers
            b=(end*.55+q0*(end*.62)) if j else end+.1; life=1.1+q1*.9; z=(s-b)/life
            if 0<z<1:
                ex=FW/2+(q2-.5)*34+12*np.sin(z*4+q3*6)+(q4-.5)*40*z; ey=FH-20-70-(230*(1-(1-z)**1.6)); g=np.exp(-(((xx-ex)/2.1)**2+((yy-ey)/2.1)**2)); g*=np.sin(np.pi*min(1,z*1.15+.08))**.7*.62; c=c*(1-g[...,None])+np.array([236,104,66])*g[...,None]; a=np.maximum(a,g)
        edge=np.clip(np.minimum(np.minimum(xx,FW-1-xx),yy)/8,0,1); Image.fromarray(np.dstack([c,a*edge*255]).clip(0,255).astype(np.uint8)).save(f'flame/{i:04d}.png',compress_level=1)
