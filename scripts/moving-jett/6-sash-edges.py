# sash: outer + inner edge as curves (GIF px), folded over its 6 swings and Fourier-smoothed
import numpy as np, cv2
from skimage.measure import find_contours
from skimage.graph import MCP_Geometric
from PIL import Image
MS=np.load('gmask.npy');x0,y0=205,200;P=179.5/3;NS=48;XC=88  # XC: where the strip is cut, just left of the knot
def edges(m,up,xc,scale):
    """m: binary mask (up-scaled), returns outer, inner NS x 2 arrays from the cut to the tip"""
    m=m.copy();m[:,int(xc*up):]=0
    n,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8));m=l==1+st[1:,4].argmax()
    ys=np.where(m[:,int(xc*up)-1])[0];top,bot=(int(xc*up)-1,ys.min()),(int(xc*up)-1,ys.max())
    cost=np.where(m,1.,-1);d,_=MCP_Geometric(cost).find_costs([[int(ys.mean()),int(xc*up)-1]]);d[~np.isfinite(d)]=-1
    tip=np.unravel_index(d.argmax(),d.shape)
    c=max(find_contours(np.pad(m.astype(float),1),.5),key=len)-1;c=c[:-1,::-1]
    i=[np.linalg.norm(c-np.array(p),axis=1).argmin() for p in (top,(tip[1],tip[0]),bot)]
    def walk(a,b,avoid):
        f=np.arange(a,b if b>a else b+len(c))%len(c);r=np.arange(a,b-len(c) if b>a else b,-1)%len(c)
        return c[f] if avoid not in f else c[r]
    def rs(q):
        q=q.astype(float);k=np.ones(5)/5;q=np.stack([np.convolve(np.pad(q[:,j],2,'edge'),k,'valid') for j in (0,1)],1)
        s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))];u=np.linspace(0,s[-1],NS);return np.stack([np.interp(u,s,q[:,j]) for j in (0,1)],1)
    return rs(walk(i[0],i[1],i[2]))/up*scale,rs(walk(i[2],i[1],i[0]))/up*scale
Z=4;rows=[];ts=[]
for t in range(359):
    # neighbours one swing apart vote, so a stray bright patch can't join in
    near=[int(round(t+k*P)) for k in range(-5,6)];near=[q for q in near if 0<=q<359]
    v=np.mean([cv2.GaussianBlur(MS[q].astype(np.float32),(0,0),.8) for q in near],0)
    m=cv2.resize(v,None,fx=Z,fy=Z,interpolation=cv2.INTER_CUBIC)>.5;m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17)))
    o,i=edges(m,Z,XC,1);rows.append(np.stack([o,i]));ts.append(t)
E=np.array(rows);ts=np.array(ts);nh=5
B=np.stack([np.ones(len(ts))]+[f(2*np.pi*k*ts/P) for k in range(1,nh+1) for f in (np.cos,np.sin)],1)
C=np.linalg.lstsq(B,E.reshape(len(ts),-1),rcond=None)[0];fit=(B@C).reshape(E.shape);print('residual gif px',np.abs(fit-E).mean(),np.abs(fit-E).max())
C=C.reshape(-1,2,NS,2);C[0]+=np.array([x0,y0]);np.save('sash_c.npy',C)
H=np.load('sash.npy');M=np.load('M.npy');iM=cv2.invertAffineTransform(M)
xc=(iM@np.array([XC+x0,212,1]))[0];yo,xo=850,690;h=H[yo:1330,xo:1080].copy()
h=cv2.morphologyEx(h,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));o,i=edges(h,1,xc-xo,1);src=np.stack([o,i])+np.array([xo,yo]);np.save('sash_src.npy',src);print('cut x hires',xc)
g=(M[:,:2]@src.reshape(-1,2).T).T+M[:,2]
vis=np.array(Image.open('sash.png'))
f=np.load('gif.npy',mmap_mode='r');S=[]
for t in (0,12,24,36,48):
    im=cv2.resize(np.array(f[t][200:340,200:320]),None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC)
    for e,col in ((0,(0,255,0)),(1,(255,255,0))):
        p=(fit[t][e]+np.array([x0,y0])-np.array([200,200]))*4;cv2.polylines(im,[p.astype(np.int32)],False,col,2)
        for q in p[::6]:cv2.circle(im,tuple(int(v) for v in q),4,col,-1)
    S.append(im)
im=cv2.cvtColor(H[850:1330,680:1100]*120,cv2.COLOR_GRAY2RGB)
for e,col in ((0,(0,255,0)),(1,(255,255,0))):
    p=src[e]-np.array([680,850]);cv2.polylines(im,[p.astype(np.int32)],False,col,2)
    for q in p[::6]:cv2.circle(im,tuple(int(v) for v in q),4,col,-1)
im=cv2.copyMakeBorder(im,0,80,0,60,cv2.BORDER_CONSTANT);S.append(im);Image.fromarray(np.concatenate(S,1)).save('se.png')
