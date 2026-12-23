# python 6-reds.py <5-wood.py's picture> <folder>   the greys turned into the banner's reds: wood.webp, then moon.webp and mist.webp, which need no picture
import cv2,numpy as np,sys
from scipy.ndimage import gaussian_filter
from PIL import Image
im=cv2.imread(sys.argv[1],-1).astype(np.float32)/65535; a=im[...,3]; lit,far,low=[np.clip(im[...,i]/np.maximum(a,1e-4),0,1) for i in (2,1,0)]; rnd=np.random.default_rng(3)
C=lambda h:np.array([int(h[i:i+2],16) for i in (1,3,5)],np.float32); mix=lambda p,q,t:p*(1-t[...,None])+q*t[...,None]; soft=lambda t:(t:=np.clip(t,0,1))*t*(3-2*t)
def save(c,a,f): Image.fromarray(np.dstack([c+rnd.normal(0,1.1,a.shape)[...,None],a*255]).clip(0,255).astype(np.uint8)).save(f,quality=82,alpha_quality=90,method=6)   # a little grain, or the mist shows bands
c=mix(np.broadcast_to(C('#470a13'),im.shape[:2]+(3,)),C('#a32432'),np.clip((lit-.06)*1.25*(1-low)**.7,0,1)); c=mix(c,C('#981a28'),np.clip(far**.75*.80+low**1.5*.75*(.15+far),0,.93))
save(c,a,sys.argv[2]+'/wood.webp')
n=640; y,x=(np.mgrid[:n,:n]+.5)/n*2-1; seas=sum(gaussian_filter(rnd.normal(0,1,(n,n)),q)*q*w for q,w in ((60,1),(28,.6),(12,.34),(5,.18)))   # the moon: a flat disc with soft darker seas
save(mix(np.broadcast_to(C('#c23342'),(n,n,3)),C('#b22b3a'),soft((seas-seas.mean())/seas.std()*.55+.35))[::-1],np.clip((1-np.hypot(x,y))*n/2,0,1),sys.argv[2]+'/moon.webp')
h,w=220,1400; fog=sum(gaussian_filter(rnd.normal(0,1,(h,w)),(q,q*3.2),mode=('nearest','wrap'))*q for q in (10,20,40)); fog=soft((fog-fog.mean())/fog.std()*.42+.42)   # mist that repeats sideways without a seam
save(np.broadcast_to(C('#b52f3e'),(h,w,3)),fog*np.sin(np.linspace(0,np.pi,h))[:,None]**1.3*.6,sys.argv[2]+'/mist.webp')
