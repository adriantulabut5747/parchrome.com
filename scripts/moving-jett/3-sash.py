# split the art into layers: body, sash, knife (wind is dropped, redrawn later)
import os
import numpy as np, cv2
from PIL import Image
H=np.array(Image.open(os.environ['ART']).convert('RGBA'))
h,w=H.shape[:2];A=H[...,3];lum=H[...,:3].mean(-1);sat=H[...,:3].max(-1).astype(int)-H[...,:3].min(-1)
S=np.zeros((h,w),np.uint8);cv2.fillPoly(S,[np.int32([[700,1090],[760,1000],[860,935],[960,905],[1040,880],[1085,905],[1080,955],[1000,985],[935,1045],[860,1130],[825,1220],[835,1310],[780,1300],[715,1240]])],255)
m=((lum>88)&(sat<62)&(A>120)&(S>0)).astype(np.uint8)
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(m);m=(l==1+st[1:,4].argmax()).astype(np.uint8)
ff=np.zeros((h+2,w+2),np.uint8);inv=m.copy();cv2.floodFill(inv,ff,(0,0),1);m=m|(1-inv)
print('sash px',m.sum());np.save('sash.npy',m)
v=H[860:1330,680:1130,:3].copy();e=cv2.morphologyEx(m,cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8))[860:1330,680:1130];v[H[860:1330,680:1130,3]<10]=(40,44,52);r=v.copy();v[e>0]=(255,0,255)
Image.fromarray(np.concatenate([r,v],1)).resize((1350,705)).save('sash.png')
