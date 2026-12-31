import UnityPy, json, statistics as st
from UnityPy.helpers.TypeTreeGenerator import TypeTreeGenerator
G='G:/Hollow Knight/hollow_knight_Data/'; gen=TypeTreeGenerator('2020.2.2f1'); gen.load_local_dll_folder(G+'Managed')
scenes=[s.split('/')[-1][:-6] for s in json.load(open('scenes.json'))]; S=set(scenes)
e=UnityPy.load(G+'resources.assets'); e.typetree_generator=gen; f=list(e.files.values())[0]; O=f.objects; go={}; tr={}; sr={}; rough=[]
for p,o in O.items():
    t=o.type.name
    if t=='GameObject': go[p]=o.peek_name()
    elif t=='SpriteRenderer': d=o.read_typetree(); sr[d['m_GameObject']['m_PathID']]=d['m_Sprite']
    elif t=='Transform': tr[p]=o.read_typetree()
    elif t=='MonoBehaviour': rough.append(o)
by={t['m_GameObject']['m_PathID']:p for p,t in tr.items()}; full={}
for o in rough:
    try:
        h=o.parse_monobehaviour_head(); g=h.m_GameObject.m_PathID
        if go.get(g) in S and h.m_Script.read().m_ClassName=='RoughMapRoom': full[g]=o.read_typetree()['fullSprite']
    except Exception: pass
def world(p):
    ch=[]
    while p in tr: ch.append(p); p=tr[p]['m_Father']['m_PathID']
    x=y=0; sx=sy=1
    for q in ch[::-1]: t=tr[q]; l=t['m_LocalPosition']; s=t['m_LocalScale']; x+=l['x']*sx; y+=l['y']*sy; sx*=s['x']; sy*=s['y']
    return x,y,sx,sy,[go[tr[q]['m_GameObject']['m_PathID']] for q in ch[::-1]]
out={}
for g,nm in go.items():
    if nm not in S or g not in by: continue
    x,y,sx,sy,path=world(by[g])
    if not path[0].startswith('Game_Map') or 'Flame' in ' '.join(path): continue
    s=full.get(g) or sr.get(g)
    if not s or not s['m_PathID'] or s['m_FileID']: print('no picture',nm,path[1:]); continue
    q=O[s['m_PathID']].read()
    if q.m_Name.lower().startswith(('pin_','grimm')) : continue
    u=q.m_PixelsToUnits; w,h=q.m_Rect.width/u*sx,q.m_Rect.height/u*sy
    if w<0: print('mirrored',nm)
    out[nm]=dict(x=x-q.m_Pivot.x*w,y=y-q.m_Pivot.y*h,w=w,h=h,area=path[1],sprite=q.m_Name,full=g in full)
json.dump(out,open('places2.json','w')); R={r['scene']:r for r in json.load(open('scan.json'))}
a=[(R[k]['w']/v['w'],R[k]['h']/v['h'],k) for k,v in out.items() if 'w' in R.get(k,{})]; mx,my=st.median(q[0] for q in a),st.median(q[1] for q in a)
print(len(out),'full',len(full),'scale',mx,my); odd=[(k,round(p/mx,2),round(q/my,2),out[k]['sprite']) for p,q,k in a if abs(p/mx-1)>.12 or abs(q/my-1)>.12]; print(len(odd),'odd'); print(odd[:60])
