# body motion: dense flow art -> every GIF frame, fitted to a periodic (Fourier) displacement per pixel
import os
import numpy as np, cv2, sys
from PIL import Image
K=2;W,HH=640*K,360*K
H=np.array(Image.open(os.environ['ART']).convert('RGBA')).astype(np.float32)
F=np.load('gif.npy',mmap_mode='r');M=np.load('M.npy')*K;N=len(F)
sash=np.load('sash.npy').astype(np.float32)
A=H[...,3].copy();A[:, :][A<200]=np.where(A[A<200]>150,0,0);wind=np.zeros_like(A);A[350:850,1330:1650]=0  # knife + wind go (hand ends at x 1420,y 700+)
hand=H[...,3].copy();hand[hand<200]=0;hand[:690]=0;A[690:850,1330:1650]=hand[690:850,1330:1650]
med=np.median(np.array(F[::6]),0).astype(np.float32);med=cv2.resize(med,(W,HH),interpolation=cv2.INTER_CUBIC)
warp=lambda im:cv2.warpAffine(cv2.GaussianBlur(im,(0,0),1.1),M,(W,HH),flags=cv2.INTER_LINEAR)
al=warp(A)/255;ref=warp(H[...,:3]*(A/255)[...,None])+med*(1-al[...,None])
sm=warp(sash*255)/255
def prep(im):
    g=cv2.GaussianBlur(cv2.cvtColor(im.astype(np.float32),cv2.COLOR_RGB2GRAY),(0,0),1.3)
    mu=cv2.GaussianBlur(g,(0,0),14);sd=np.sqrt(np.maximum(cv2.GaussianBlur((g-mu)**2,(0,0),14),0))+9
    return np.clip(128+(g-mu)/sd*48,0,255).astype(np.uint8)
R=prep(ref);dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);dis.setFinestScale(1);dis.setPatchSize(12);dis.setPatchStride(4)
P=179.5;nh=5
ts=np.arange(0,N,2)
B=np.stack([np.ones(len(ts))]+[f(2*np.pi*k*ts/P) for k in range(1,nh+1) for f in (np.cos,np.sin)],1);Pi=np.linalg.pinv(B)
ds=2;C=np.zeros((B.shape[1],HH//ds,W//ds,2),np.float64);flows=[]
bm=((al>.9)&(sm<.02)).astype(np.float32);bm=cv2.erode(bm,np.ones((3,3)))
for j,t in enumerate(ts):
    f=dis.calc(R,prep(cv2.resize(np.array(F[t]),(W,HH),interpolation=cv2.INTER_CUBIC)),None)
    f=cv2.medianBlur(f[...,0],5),cv2.medianBlur(f[...,1],5);f=np.stack(f,-1)
    s=5.;d=cv2.GaussianBlur(bm,(0,0),s);f=cv2.GaussianBlur(f*bm[...,None],(0,0),s)/(d[...,None]+1e-4)
    f=cv2.resize(f,(W//ds,HH//ds),interpolation=cv2.INTER_AREA);C+=Pi[:,j,None,None,None]*f
np.save('body_c.npy',C.astype(np.float32));np.save('bm.npy',bm);cv2.imwrite('ref.png',cv2.cvtColor(ref.clip(0,255).astype(np.uint8),cv2.COLOR_RGB2BGR))
amp=np.sqrt((C[1:]**2).sum((0,3)))*(cv2.resize(bm,(W//ds,HH//ds))>.5)/K
print('mean offset px',np.abs(C[0]).max()/K,'amp max gif px',amp.max())
for name,(x,y) in dict(hair=(270,45),head=(315,60),chest=(300,130),elbow=(330,165),hand=(400,165),hip=(300,215),belt=(340,225),knee=(290,300)).items():print(name,'amp',round(float(amp[y*K//ds-2:y*K//ds+3,x*K//ds-2:x*K//ds+3].max()),2),'off',(C[0][y*K//ds,x*K//ds]/K).round(2))
cv2.imwrite('amp.png',cv2.resize((amp/amp.max()*255).astype(np.uint8),(1280,720)))
