# python 6-reds.py <5-city.py's picture> <folder>   the greys turned into the banner's reds: city.webp
import cv2,numpy as np,sys
from PIL import Image
im=cv2.imread(sys.argv[1],-1).astype(np.float32)/65535; a=im[...,3]; lit,far,low=[np.clip(im[...,i]/np.maximum(a,1e-4),0,1) for i in (2,1,0)]; rnd=np.random.default_rng(3)
C=lambda h:np.array([int(h[i:i+2],16) for i in (1,3,5)],np.float32); mix=lambda p,q,t:p*(1-t[...,None])+q*t[...,None]
c=mix(np.broadcast_to(C('#470a13'),im.shape[:2]+(3,)),C('#a32432'),np.clip((lit-.16)*1.1*(1-low)**.5,0,1)); c=mix(c,C('#981a28'),np.clip(far**.8*.84+low**1.4*.8*(.2+far),0,.94))
Image.fromarray(np.dstack([c+rnd.normal(0,1.1,a.shape)[...,None],a*255]).clip(0,255).astype(np.uint8)).save(sys.argv[2]+'/city.webp',quality=82,alpha_quality=90,method=6)   # a little grain, or the mist shows bands
