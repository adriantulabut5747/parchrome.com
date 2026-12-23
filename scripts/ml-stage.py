# Draws the stage behind Dori: velvet drapes and a swagged valance with gold fringe, both seamless from side to side.
# Usage: python scripts/ml-stage.py   (needs numpy and Pillow; writes app/sections/ml/art/drape.webp and valance.webp)
from pathlib import Path
import numpy as np
from PIL import Image
OUT=Path(__file__).resolve().parent.parent/'app/sections/ml/art'
T=2*np.pi; rng=np.random.default_rng(8)
def save(a,name,q): 
    Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).save(OUT/(name+'.webp'),quality=q,method=6)
def velvet(n, shade):            # n: slope across the fold, -1..1
    lit=np.clip(0.5+0.62*n,0,1)
    rim=np.abs(n)**3*0.20        # velvet catches light where it turns away
    v=(0.10+0.90*lit**1.7)*shade+rim*shade
    base=np.array([0.60,0.085,0.115]); hot=np.array([0.95,0.42,0.33])
    return base*v[...,None]+hot*(np.clip(v-0.62,0,1)**1.6)[...,None]*0.55
# --- drapes
W,H=1400,900; y,x=np.mgrid[0:H,0:W].astype(float); u=x/W; v=y/H
warp=0.006*np.sin(T*(u*2+0.35*v))+0.0035*np.sin(T*(u*5-0.6*v)+1.3)+0.002*np.sin(T*(3*u+1.7*v))
p=u+warp*(0.35+v); s=np.zeros_like(u)
for f,a in [(13,1.0),(19,0.55),(31,0.34),(7,0.5),(47,0.12)]: s+=a*np.cos(T*(f*p)+rng.uniform(0,T)+0.5*np.sin(T*(v*0.7+f*.13)))
n=np.tanh(s*0.6); col=velvet(n,0.80-0.34*v)
col*=1+rng.normal(0,0.035,(H,W))[...,None]
save(col,'drape',74)
# --- valance: three swags to a tile, fringe on the hem
W,H=1260,250; S=3; ss=2; y,x=np.mgrid[0:H*ss,0:W*ss].astype(float)/ss
c=(x/(W/S))%1; d=2*c-1; hem=74+82*(1-np.abs(d)**2.3); k=np.clip(y/hem,0,1.2)
q=k*(1+0.10*np.abs(d)); f=np.cos(T*(4.1*q**0.86+0.10*np.sin(T*c)))+0.45*np.cos(T*(7.3*q+0.9*d*d))
n=np.tanh(f*0.9)*(1-0.35*np.abs(d)**4)
col=velvet(n,(0.60+0.42*np.clip(k,0,1))*(1-0.5*np.abs(d)**9))
a=np.zeros_like(x); body=y<hem; a[body]=1
gold=np.array([0.93,0.70,0.30]); band=(y>hem-7)&(y<hem+1.5)
b=0.55+0.45*np.cos((y-hem+3.5)/5*1.6)+0.12*np.cos(T*x/5.25); col=np.where(band[...,None],gold*b[...,None],col); a[band]=1
L=24+2.5*np.sin(T*x/W*37); fr=(y>=hem+1.5)&(y<hem+L); strand=0.5+0.5*np.cos(T*x/(W/300)); t=(y-hem)/L
g=gold*((0.30+0.75*strand)*(1.02-0.45*t))[...,None]; col=np.where(fr[...,None],g,col); a[fr]=(0.30+0.70*(strand>0.22))[fr]
# tassels where the swags meet
for i in range(S+1):
    tx=x-i*W/S; 
    knob=tx**2+((y-82))**2<11**2; sk=(np.abs(tx)<8+(y-90)*0.10)&(y>90)&(y<142); lit=np.clip(0.85-tx/18,0.25,1.15)
    st=0.72+0.28*np.cos(T*tx/3.6); col=np.where(sk[...,None],gold*(lit*st*(1-0.25*(y-90)/52))[...,None],col); a[sk]=1
    col=np.where(knob[...,None],gold*(lit*(1.05-0.018*(y-74)))[...,None],col); a[knob]=1
im=np.dstack([np.clip(col,0,1)*1.0,a]); h,w=im.shape[:2]; im[...,:3]*=im[...,3:]; im=im.reshape(h//2,2,w//2,2,4).mean((1,3)); im[...,:3]/=np.maximum(im[...,3:],1e-3)
save(im[:192],'valance',84)
