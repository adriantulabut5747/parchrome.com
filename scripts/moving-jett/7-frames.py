# every frame of the loop into frames.rgba; frame 163 (the stillest, where the loop restarts) into jett.webp
# python 7-frames.py <worker> <workers>, side by side; make.sh lays out the file first
import sys
N=324;k,n=map(int,sys.argv[1:])
import cv2;cv2.setNumThreads(1)
from render import *
F=np.memmap('frames.rgba',np.uint8,'r+',shape=(N,OH,OW,4));edge=ss(np.arange(OW,dtype=np.float32),0,30)   # her shadow would end in a straight cut
for i in range(k,N,n):
    f=straight(frame(i*P/N));f[...,3]=np.round(f[...,3]*edge);F[i]=f
    if i==163:Image.fromarray(f[:,:856]).save('jett.webp',quality=88,method=6)
F.flush()
