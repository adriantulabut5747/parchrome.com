# sky and walls of the White Palace that lie outside its rooms, where the game's camera never goes: taken off softly. Parts of the room, x0 y0 x1 y1 from the top left
import numpy as np
CUT={'White_Palace_05':[(-1,-1,.3,2),(.6,.915,.9,2)],'White_Palace_09':[(-1,-1,.05,2),(-1,-1,.21,.235),(.735,-1,2,.72)],'White_Palace_12':[(-1,.44,2,2)],'White_Palace_16':[(-1,-1,.655,2),(.84,.53,2,2)],
 'White_Palace_18':[(-1,-1,.3,.5)],'White_Palace_19':[(-1,.7,.46,2)],'White_Palace_20':[(-1,.4,2,2)],
 # open sky that runs to the edge of the room: a long fade (the fifth number, in units), so it never looks like a box
 'White_Palace_02':[(1,-1,2,2,24),(.12,1,2,2,16)],'White_Palace_07':[(1,-1,2,2,30),(.5,-1,2,0,24),(.4,1,2,2,24)],'White_Palace_11':[(1,-1,2,.6,24),(.3,-1,2,0,18)],'White_Palace_13':[(1,.46,2,2,26),(-1,1,2,2,60),(-1,.64,0,.95,30),(-1,.585,.23,.6,18)]}
def cut(r,w,h,k): # 0 in the cuts, 1 elsewhere, 3 units of fade; k cells a unit, row 0 on top
    m=np.ones((h*k,w*k),np.float32); X=((np.arange(w*k)+.5)/k)[None,:]; Y=((np.arange(h*k)+.5)/k)[:,None]
    for a,b,c,d,*f in CUT.get(r,()):
        o=np.hypot(np.maximum(np.maximum(a*w-X,X-c*w),0),np.maximum(np.maximum(b*h-Y,Y-d*h),0)); t=np.clip(o/(f[0] if f else 3),0,1); m*=t*t*t*(t*(6*t-15)+10)
    return m
