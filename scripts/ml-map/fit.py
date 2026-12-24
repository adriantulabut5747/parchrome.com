# Where the ground of the map lies in the close picture, found from its eighteen turrets: python fit.py
# The ground runs from 0 to 100 on both sides and mirrors itself round its middle, so each turret has a twin. It prints how many
# pixels each turret is off (one or two), the ground place of everything else, and the numbers for app/sections/ml/view.ts.
import cv2
import numpy as np
from scipy.optimize import least_squares
ours=dict(e1=(482,340),e2=(459,537),e3=(417,832),m1=(1023,655),m2=(838,775),m3=(679,912),g3=(787,1108),g2=(1157,1131),g1=(1716,1121),b=(483,1032))
theirs=dict(g1=(838,158),g2=(1248,152),g3=(1521,163),m1=(1383,482),m2=(1532,380),m3=(1639,285),e3=(1880,340),e2=(1971,598),e1=(2055,830),b=(1763,212))
N=list(ours); start=dict(e1=(5,71),e2=(6,52.5),e3=(7.6,27),m1=(39.5,42),m2=(29.6,32),m3=(22.3,21.6),g3=(28.8,7.5),g2=(47,6.5),g1=(75,7.4),b=(13,13))
def P(H,p): p=np.atleast_2d(p); w=H[6]*p[:,0]+H[7]*p[:,1]+1; return np.c_[(H[0]*p[:,0]+H[1]*p[:,1]+H[2])/w,(H[3]*p[:,0]+H[4]*p[:,1]+H[5])/w]
O=np.array([ours[n] for n in N],float); T=np.array([theirs[n] for n in N],float)
# the inner foot of the four walls is the edge of the ground: bottom left, top left, top right, bottom right
corner=np.array([(232,1190),(455,150),(1930,112),(2190,1165)],float)
H0=cv2.getPerspectiveTransform(np.float32([(0,0),(0,100),(100,100),(100,0)]),corner.astype(np.float32)); H0=(H0/H0[2,2]).ravel()[:8]
def res(v):
    H=v[:8]*sc; g=v[8:].reshape(-1,2); mir=[g[N.index(a)]-g[N.index(b)][::-1] for a,b in (('e1','g1'),('e2','g2'),('e3','g3'))]+[g[N.index(m)]-g[N.index(m)][::-1] for m in ('m1','m2','m3','b')]
    return np.r_[(P(H,g)-O).ravel(),(P(H,100-g)-T).ravel(),(P(H,np.array([(0,0),(0,100),(100,100),(100,0)]))-corner).ravel()*.12,np.ravel(mir)*.6]
sc=np.abs(H0)+1e-6
r=least_squares(res,np.r_[H0/sc,np.array([start[n] for n in N]).ravel()],loss='soft_l1',f_scale=4)
H=r.x[:8]*sc; g=r.x[8:].reshape(-1,2)
if __name__=='__main__':
    print('H',H.tolist()); 
    for n,q,a,b in zip(N,g,P(H,g)-O,P(H,100-g)-T): print(n,q.round(1),'off',a.round(1),b.round(1))
    M=np.r_[H,1].reshape(3,3); back=np.linalg.inv(M); back/=back[2,2]
    def G(x,y): v=back@np.array([x,y,1.]); return (v[:2]/v[2]).round(1).tolist()
    for n,p in dict(pit_top=(880,365),pit_bot=(1580,815),purple=(800,600),purple2=(1610,540),orange=(1165,905),orange2=(1255,285),golem=(1243,810),golem2=(1175,350),beetle=(1463,955),beetle2=(1005,252),lizard=(645,492),lizard2=(1795,632),crab=(697,325),crab2=(1810,850),litho=(1545,668),litho2=(860,480),eye1=(743,512),eye2=(1108,285),eye3=(1690,618),eye4=(1325,903),mid=(1205,563)).items(): print(n,G(*p), 'turned',[round(100-c,1) for c in G(*p)])
    # each view is a crop of the close picture (x, y, wide, high); view.ts wants shares of that crop
    for name,(x,y,w,h) in dict(PC=(100,50,2200,1190),PHONE=(190,60,2050,1175)).items():
        A=np.array([[1/w,0,-x/w],[0,1/h,-y/h],[0,0,1]])@M; A/=A[2,2]; B=np.linalg.inv(A); B/=B[2,2]
        print(name,'m',[float('%.6g'%v) for v in A.ravel()],'back',[float('%.6g'%v) for v in B.ravel()])
