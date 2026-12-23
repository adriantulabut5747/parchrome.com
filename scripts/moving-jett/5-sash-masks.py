import numpy as np, cv2
from PIL import Image
F=np.load('gif.npy',mmap_mode='r');x0,x1,y0,y1=205,325,200,350
G=np.array(F[:,y0:y1,x0:x1]).astype(np.float32);G=np.stack([cv2.GaussianBlur(g,(0,0),.9) for g in G])
lum=G.mean(-1);sat=G.max(-1)-G.min(-1)
def sashmask(t):
    m=((lum[t]>84)&(sat[t]<52)).astype(np.uint8);m[:, 105:]=0
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((2,2),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
    n,l,st,_=cv2.connectedComponentsWithStats(m);return (l==1+st[1:,4].argmax()).astype(np.uint8)
MS=np.stack([sashmask(t) for t in range(359)]);np.save('gmask.npy',MS)
H=np.load('sash.npy').astype(np.float32);M=np.load('M.npy');M2=M.copy();M2[:,2]-=(x0,y0)
a=cv2.warpAffine(cv2.GaussianBlur(H,(0,0),1.5),M2,(x1-x0,y1-y0))>.5
iou=[(MS[t]&a).sum()/(MS[t]|a).sum() for t in range(359)];print('best',np.argsort(iou)[-5:],max(iou));print('areas',MS.sum((1,2))[::12].tolist(),a.sum())
S=Image.new('RGB',(9*200,3*250))
for i in range(27):
    t=int(i*6.65);f=np.array(F[t][y0:y1,x0:x1]);e=cv2.morphologyEx(MS[t],cv2.MORPH_GRADIENT,np.ones((2,2),np.uint8))>0;f=f.copy();f[e]=(0,255,0)
    S.paste(Image.fromarray(f).resize((200,250),0),((i%9)*200,(i//9)*250))
S.save('sm.png')
