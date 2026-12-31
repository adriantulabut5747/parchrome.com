import json,numpy as np
P=json.load(open('places2.json')); R={r['scene']:r for r in json.load(open('scan.json'))}; I=json.load(open('items.json'))
M={p['id']:p for p in json.load(open('C:/Users/adrian/Downloads/parchrome.com/app/sections/hk/map-hk.json',encoding='utf8'))}
stag=dict(zip('crossroads greenpath queens-station queens-gardens city-storerooms kings-station resting-grounds distant-village hidden-station'.split(),'Crossroads_47 Fungus1_16_alt Fungus2_02 Fungus3_40 Ruins1_29 Ruins2_08 RestingGrounds_09 Deepnest_09 Abyss_22'.split()))
bench=dict(zip('dirtmouth mato crossroads-hot-springs salubra queens-station leg-eater mantis-village city-storerooms kings-station failed-tramway'.split(),'Town Cliffs_02 Crossroads_30 Crossroads_04 Fungus2_02 Fungus2_26 Fungus2_31 Ruins1_29 Ruins2_08 Deepnest_14'.split()))
def spot(s,x,y): p,r=P[s],R[s]; return p['x']+p['w']*x/r['w'],p['y']+p['h']*y/r['h']
rows=[]
for k,s in stag.items():
    q=next((i for i in I[s] if i[3].split('/')[-1]=='Stag'),None)
    if q and s in P: rows.append(('stag-'+k,*spot(s,q[0],q[1])))
for n,s in {'relic':1}.items(): pass
for s,v in I.items(): # the seven warrior graves and the shops are single, benches too
    pass
for k,s in bench.items():
    q=[i for i in I.get(s,[]) if 'bench' in i[3].split('/')[-1].lower() and i[4]=='Bench Control']
    if len(q)==1 and s in P: rows.append(('bench-'+k,*spot(s,q[0][0],q[0][1])))
A=np.array([[r[1],1] for r in rows]); B=np.array([[r[2],1] for r in rows]); X=np.array([M[r[0]]['x'] for r in rows]); Y=np.array([M[r[0]]['y'] for r in rows])
def fit(A,X):
    k=np.ones(len(X),bool)
    for _ in range(4): c=np.linalg.lstsq(A[k],X[k],rcond=None)[0]; e=abs(A@c-X); k=e<max(.004,np.median(e)*3)
    return c,e
cx,ex=fit(A,X); cy,ey=fit(B,Y); print('x',cx,'y',cy,'ratio of scales',-cx[0]*4096/(cy[0]*2715))
for r,a,b in zip(rows,ex,ey): print(r[0],round(a*4096),round(b*2715))
json.dump(dict(x=list(cx),y=list(cy)),open('fit.json','w'))
