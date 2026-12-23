# align the sharp cut-out to the GIF's frame space
import os
import numpy as np, cv2
from PIL import Image
H=np.array(Image.open(os.environ['ART']).convert('RGBA')).astype(np.float32)
F=np.load('gif.npy',mmap_mode='r')
per=[float(np.abs(cv2.GaussianBlur(F[i],(0,0),1).astype(float)-cv2.GaussianBlur(F[i+p],(0,0),1).astype(float)).mean()) for p in range(174,186) for i in [40]];print('period',dict(zip(range(174,186),[round(x,2) for x in per])))
a=H[...,3:]/255; rgb=H[...,:3]*a+np.array([40,44,52])*(1-a)
# rough scale from landmarks: knife tip and hair tip. big: hair (809,201) knife (1386,405); gif: see sheet
s0=0.262
best=None
sift=cv2.SIFT_create(4000)
hg=cv2.cvtColor(cv2.resize(rgb,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA).astype(np.uint8),cv2.COLOR_RGB2GRAY)
k1,d1=sift.detectAndCompute(cv2.GaussianBlur(hg,(0,0),1.2),None)
res=[]
for t in range(0,180,12):
    fg=cv2.cvtColor(cv2.GaussianBlur(cv2.resize(np.array(F[t]),None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC),(0,0),1.6),cv2.COLOR_RGB2GRAY)
    k2,d2=sift.detectAndCompute(fg,None)
    m=[x for x,y in cv2.BFMatcher().knnMatch(d1,d2,k=2) if x.distance<.75*y.distance]
    if len(m)<8: print(t,'few',len(m));continue
    A=np.float32([k1[x.queryIdx].pt for x in m])*2;B=np.float32([k2[x.trainIdx].pt for x in m])/2
    M,inl=cv2.estimateAffinePartial2D(A,B,ransacReprojThreshold=2.5)
    s=np.hypot(M[0,0],M[1,0]);r=np.degrees(np.arctan2(M[1,0],M[0,0]))
    e=np.linalg.norm((A@M[:,:2].T+M[:,2])-B,axis=1);e=e[inl[:,0]>0].mean()
    print(t,'matches',len(m),'inl',int(inl.sum()),'s %.4f r %.2f t %.1f %.1f err %.2f'%(s,r,M[0,2],M[1,2],e));res.append((inl.sum(),t,M))
res.sort(key=lambda x:-x[0]);n,t,M=res[0];np.save('M.npy',M);print('ref',t,M)
low=cv2.warpAffine(rgb,M,(640,360),flags=cv2.INTER_AREA,borderValue=(40,44,52))
o=np.concatenate([low,np.array(F[t]).astype(float),low*.5+F[t]*.5],1)[:, :];o=np.concatenate([o[:,170:480],o[:,810:1120],o[:,1450:1760]],1)
Image.fromarray(o.clip(0,255).astype(np.uint8)).resize((1860,720)).save('al.png')
Image.fromarray(H[...,3].astype(np.uint8)[350:850,1200:1650]).save('alpha.png')
