from PIL import Image; import os, shutil, json
P=64; A=round(61.5*P); m=Image.new('RGB',(264*P,A+round(42.5*P)))
for i in range(4): m.paste(Image.open(f's{i}.png').crop((P,0,67*P,60*P)),(66*i*P,0))
b=Image.new('RGB',(100*P,round(42.5*P)))
for i in range(2): b.paste(Image.open(f'c{i}.png').crop((P,0,51*P,round(42.5*P))),(50*i*P,0))
ox=round(132.5*P); m.paste(b,(ox,A)); h=round(8.05*P); x0,x1=round(47.3*P),round(57.7*P); m.paste(b.crop((x0,0,x1,h)).transpose(Image.FLIP_TOP_BOTTOM),(ox+x0,A-h))
shutil.rmtree('tiles',ignore_errors=True); os.makedirs('tiles'); have=[]; size=0; S=512
for l in range(5):
    t=m if not l else m.resize((m.width>>l,m.height>>l),Image.LANCZOS)
    for y in range(0,t.height,S):
        for x in range(0,t.width,S):
            c=t.crop((x,y,min(x+S,t.width),min(y+S,t.height)))
            if max(q[1] for q in c.getextrema())<6: continue
            n=f'{l}-{x//S}-{y//S}'; c.save(f'tiles/{n}.webp',quality=90,method=4); size+=os.path.getsize(f'tiles/{n}.webp'); have.append(n)
    if l==2: t.save('whole.png')
json.dump(have,open('have.json','w')); print(m.size,len(have),'tiles',size//1024,'KB'); m.crop((7400,2350,8840,3250)).save('q1.png'); m.crop((10700,3000,13000,6656)).resize((1150,1828),Image.LANCZOS).save('q2.png')
