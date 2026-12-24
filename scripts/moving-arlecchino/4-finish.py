# 4-finish.py <frames> <out> [frame,frame]   the flame's light on her glove, sleeve and Vision, clean edges; then arlecchino.webm and arlecchino.webp (its first frame)
import numpy as np,cv2,sys,subprocess
from multiprocessing import Pool
from PIL import Image
F,O=sys.argv[1:3]; FPS,N,S,X0,Y0,W,H=60,960,.8,225,85,1648,972; P=np.load('pose.npz'); light,gem,fire=[P[k] for k in ('light','gem','fire')]; eye=P['iris'].mean(1); eye=eye-eye[0]+[1003,352]
step=lambda a,b,x:(lambda u:u*u*(3-2*u))(np.clip((x-a)/(b-a),0,1)); yy,xx=np.mgrid[:H,:W].astype(np.float32); on=lambda p:((p[0]-X0)*S,(p[1]-Y0)*S)
def frame(i):
    im=cv2.imread(f'{F}/{i:04d}.png',cv2.IMREAD_UNCHANGED).astype(np.float32); c=im[...,2::-1].copy(); a=im[...,3]/255; s=i/FPS-fire[0]; end=fire[1]-fire[0]; env=step(0,1.5,s)*(1-step(end-.2,end+1.1,s))
    if env>.002:
        (x,y),(gx,gy)=on(light[i]),on(gem[i]); d=np.hypot(xx-x,(yy-y)*1.05)/S; lit=env*(1+.05*np.sin(s*5.1)+.04*np.sin(s*8.3+1))*np.clip(1-d/430,0,1)**1.7*step(18,75,d)        # it falls off along the arm; the flame itself stays as drawn
        c+=lit[...,None]*(c*np.array([.62,.13,.03])+np.array([26,5,3])); g=env*np.exp(-(np.hypot(xx-gx,yy-gy)/S/26)**2); c+=g[...,None]*c*np.array([.35,.16,.1])
    x,y=on(eye[i]); w=np.s_[int(y)-32:int(y)+33,int(x)-32:int(x)+33]; r=np.clip((c[w][...,0]-1.7*c[w][...,1])/50,0,1)*np.exp(-(np.hypot(xx[w]-x,yy[w]-y)/16)**4); c[w]+=r[...,None]*np.array([36,-4,-5],np.float32)      # the video keeps colour at half size, which dulls the thin red cross in her eye
    b=cv2.GaussianBlur(a,(0,0),3); q=np.clip(a*12,0,1)[...,None]; w=np.clip(b*40,0,1)[...,None]; near=cv2.GaussianBlur(c*a[...,None],(0,0),3)/(b[...,None]+1e-4)
    c=c*q+(1-q)*(near*w+np.array([52,30,36])*(1-w)); a[a<.012]=0                                    # her own colours run on under the clear part, so the video's blocks leave no fringe
    return np.dstack([c,a*255]).clip(0,255).round().astype(np.uint8).tobytes()
if __name__=='__main__':
    bt='colorspace=bt709:color_primaries=bt709:color_trc=bt709:range=tv'
    with Pool(4) as p:
        if len(sys.argv)>3:
            some=[int(x) for x in sys.argv[3].split(',')]
            for i,b in zip(some,p.imap(frame,some)): Image.frombytes('RGBA',(W,H),b).save(f'{O}/{i:04d}.png')
            sys.exit()
        cmd=f'ffmpeg -y -v error -f rawvideo -pix_fmt rgba -s {W}x{H} -r {FPS} -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuva420p,setparams={bt} -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 34 -deadline good -cpu-used 3 -row-mt 1 -tile-columns 2 -threads 4 -g 9999 -auto-alt-ref 0 {O}/arlecchino.webm'.split()
        ff=subprocess.Popen(cmd,stdin=subprocess.PIPE)
        for i,b in enumerate(p.imap(frame,range(N),4)):
            ff.stdin.write(b)
            if not i: Image.frombytes('RGBA',(W,H),b).save(f'{O}/arlecchino.webp',quality=86,method=6)
        ff.stdin.close(); sys.exit(ff.wait())
