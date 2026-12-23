# the painted wall behind the moving Jett: dry brush strokes over the GIF's own colours, darkened to the page
# python backdrop.py <the GIF> <out.webp>    (about 20 s; another character: give it that character's GIF)
import sys
import numpy as np, cv2
from PIL import Image
R=np.random.default_rng(7);W,H=2000,800
g=Image.open(sys.argv[1]);st=[]
for i in range(0,180,6):g.seek(i);st.append(np.array(g.convert('RGB')))
m=np.median(np.stack(st),0).astype(np.float32)[:322]                      # her still wall: whatever moves is gone
hole=np.zeros(m.shape[:2],np.uint8);hole[10:,188:446]=1;hole[30:55,555:578]=1
hole|=cv2.dilate(((m[...,0]>120)&(m[...,1]<70)).astype(np.uint8),np.ones((5,5)))   # her, the V and the red marks: filled in from around them
k=(1-hole).astype(np.float32);f=np.zeros_like(m);w=np.zeros_like(k)
for s in (3,12,40,90):
    a=cv2.GaussianBlur(k,(0,0),s);b=cv2.GaussianBlur(m*k[...,None],(0,0),s)/(a[...,None]+1e-6);q=np.clip(a*3,0,1)*(1-w);f+=b*q[...,None];w+=q
f=cv2.GaussianBlur(np.where(hole[...,None]>0,f,m),(0,0),1.5)
# tone: how light and how red each spot is, on the page's own near-black and deep red
lum=f.mean(-1);red=np.clip((f[...,0]-f[...,1]-3)/30,0,1);lum=np.clip((lum-36)/34,.12,1)
x=np.linspace(0,1,m.shape[1])[None];right=np.clip((x-.3)/.45,0,1);right=right*right*(3-2*right)
base=np.array([12,13,16.])+lum[...,None]*np.array([16,17,21.]);wine=np.array([26,10,15.])+lum[...,None]*np.array([46,9,17.])
mix=np.clip(red*.95+.34*right,0,1)[...,None];guide=(base*(1-mix)+wine*mix)*(.95+.3*right[...,None])
guide=cv2.resize(guide.astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
def brush(L,B):       # one dry stroke: bristles along it, ragged ends, thinner where the paint runs out
    br=cv2.blur(R.random((B,1)).astype(np.float32),(1,3))
    br=(br-br.min())/(np.ptp(br)+1e-6);ends=R.random((B,2))*.22;ends=cv2.blur(ends.astype(np.float32),(1,3));u=np.linspace(0,1,L)[None]
    a=np.clip((u-ends[:,:1])*14,0,1)*np.clip((1-ends[:,1:]-u)*7,0,1);grain=cv2.GaussianBlur(R.random((B,L)).astype(np.float32),(0,0),sigmaX=9,sigmaY=.7);grain=(grain-grain.mean())/(grain.std()+1e-6)
    v=np.linspace(-1,1,B)[:,None];a=a*np.clip((1-v**4)*3,0,1)*np.clip(.72+.3*br+.22*grain-.35*u,0,1);return a.astype(np.float32),((br-.5)*.7+grain*.09).astype(np.float32)
im=guide.copy()
for B,n,op in ((130,150,.9),(70,330,.88),(34,520,.85),(14,420,.8)):
    for _ in range(n):
        L=int(B*R.uniform(2.6,6));a,sh=brush(L,B);th=R.normal(-4,9) if R.random()<.8 else R.normal(-72,8);cx,cy=R.uniform(0,W),R.uniform(0,H)
        c=guide[int(cy),int(cx)]*R.uniform(.68,1.36);A=cv2.getRotationMatrix2D((L/2,B/2),th,1);e=int(np.hypot(L,B)/2)+2;A[:,2]+=[e-L/2,e-B/2]
        a=cv2.warpAffine(a,A,(2*e,2*e))*op;sh=cv2.warpAffine(sh,A,(2*e,2*e));X,Y=int(cx)-e,int(cy)-e
        x0,y0,x1,y1=max(X,0),max(Y,0),min(X+2*e,W),min(Y+2*e,H)
        if x1<=x0 or y1<=y0:continue
        q=(slice(y0-Y,y1-Y),slice(x0-X,x1-X));p=im[y0:y1,x0:x1];p+=(c*(1+sh[q][...,None])-p)*a[q][...,None]
im+=R.normal(0,.9,(H,W,1))                                               # a breath of grain, or the dark tones band
Image.fromarray(im.clip(0,255).round().astype(np.uint8)).save(sys.argv[2],quality=92,method=6)
