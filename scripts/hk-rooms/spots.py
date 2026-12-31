# every pin on the drawn map -> its room and the real spot in it: the closest object of its own kind, or else the same place in the room
import json,math,re,collections
P=json.load(open('places2.json')); R={r['scene']:r for r in json.load(open('scan.json'))}; I=json.load(open('items.json')); F=json.load(open('fit.json')); W,H=4096,2715
pins=json.load(open('C:/Users/adrian/Downloads/parchrome.com/app/sections/hk/map-hk.json',encoding='utf8')); new=json.load(open('new-at.json')); on={s for s in P if s in R}
G=collections.defaultdict(list)
for s,r in R.items():
    for n,x,y,to,ent,act in r.get('gates',[]):
        if to in R: G[s].append((n,x,y,to))
def host(s):
    if s in on: return s,None
    seen={s}; q=[s]
    while q:
        a=q.pop(0)
        for n,x,y,to in G[a]:
            if to in on: return to,next(((gx,gy) for gn,gx,gy,gt in G[to] if gt==a),None)
            if to not in seen: seen.add(to); q.append(to)
    return None,None
def px(s,x,y): # a spot in a room -> pixels on the drawn map
    h,d=host(s)
    if not h: return None
    if h!=s: x,y=d or (R[h]['w']/2,R[h]['h']/2)
    p,r=P[h],R[h]; return (F['x'][0]*(p['x']+p['w']*x/r['w'])+F['x'][1])*W,(F['y'][0]*(p['y']+p['h']*y/r['h'])+F['y'][1])*H
def back(X,Y): # pixels -> the room that is closest there, and the spot in it
    mx,my=(X/W-F['x'][1])/F['x'][0],(Y/H-F['y'][1])/F['y'][0]; best=None
    for s in on:
        p,r=P[s],R[s]; dx=max(p['x']-mx,0,mx-p['x']-p['w']); dy=max(p['y']-my,0,my-p['y']-p['h']); k=(math.hypot(dx,dy),p['w']*p['h'])
        if best is None or k<best[0]: best=(k,s,min(max((mx-p['x'])/p['w'],.02),.98)*r['w'],min(max((my-p['y'])/p['h'],.03),.97)*r['h'])
    return best[1:]
things=[(s,x,y,path,fsm,var) for s,v in I.items() if not re.match('GG_(?!Lurker|Water)|Dream|White|Room_Tram|Grimm_N',s) for x,y,act,path,fsm,var in v]
shiny=lambda f: [t for t in things if t[4]=='Shiny Control' and f(t[5],t[3])]
C={'bench':[t for t in things if t[4]=='Bench Control'or 'RestBench Spider'==t[3].split('/')[-1]],'stag':[t for t in things if t[4]=='Stag Control'],'grub':[t for t in things if t[4]=='Bottle Control'],
 'mask':[t for t in things if t[4]=='Heart Container Control'],'vessel':[t for t in things if t[4]=='Vessel Fragment Control'],'root':[t for t in things if re.search('Dream Plant$|Dreamplant$|dream_plant',t[3],re.I)],
 'cornifer':[t for t in things if re.search('^Cornifer$',t[3].split('/')[-1])],'ore':shiny(lambda v,p:v.get('Trinket Num')==7 or 'ore' in str(v).lower()),'notch':shiny(lambda v,p:'Notch' in str(v)+p),'key':shiny(lambda v,p:'Charm ID' not in v and v.get('Trinket Num') not in(1,2,3,4)),
 'shop':[t for t in things if t[4] in('Shop Region','npc_control')],'dreamer':[t for t in things if 'inspect' in t[4] and 'DREAMERS' in str(t[5])]}
print({k:len(v) for k,v in C.items()})
out={}; rep=[]
def at(s,name): x,y=next((q[0],q[1]) for q in I[s] if re.search(name,q[3].split('/')[-1])); return s,x,y
FIX={'bench-beasts-den':('Deepnest_Spider_Town',47,57.7),'grub-beasts-den':('Deepnest_Spider_Town',100,119.4),'dreamer-herrah':('Deepnest_Spider_Town',68.7,154)}
for ids,to in (('shop-sly charm-1 charm-4 charm-15 charm-26 charm-37 mask-sly mask-sly-2 mask-sly-key mask-sly-key-2 vessel-sly vessel-sly-key key-sly lantern elegant',at('Room_shop','Sly Shop')),
 ('shop-iselda charm-2',at('Room_mapper','Iselda')),('shop-salubra charm-7 charm-8 charm-14 charm-18 charm-19 notch-salubra-5 notch-salubra-10 notch-salubra-18 notch-salubra-25',('Room_Charm_Shop',20,7.4)),
 ('shop-leg-eater charm-23 charm-24 charm-25',('Fungus2_26',45,5)),('shop-seer mask-seer vessel-seer ore-seer charm-30',('RestingGrounds_07',26,9)),('shop-grubfather mask-grubfather ore-grubfather charm-3 charm-35',('Crossroads_38',38,6)),
 ('boss-grimm boss-nightmare-king charm-40',('Town',82.8,13)),('shop-divine',('Town',72.1,12)),('shop-nailsmith',('Room_nailsmith',18,6)),('boss-grey-prince-zote mask-bretta',('Room_Bretta',19.8,7.7)),
 ('boss-zote boss-oblobbles boss-god-tamer ore-colosseum notch-colosseum',('Room_Colosseum_Bronze',103.3,12)),('bench-colosseum',at('Room_Colosseum_02','^RestBench')),('bench-mato',at('Room_nailmaster','^RestBench')),
 ('cyclone',at('Room_nailmaster','Mato')),('great-slash',at('Room_nailmaster_02','Sheo')),('dash-slash',at('Room_nailmaster_03','Oro')),('spirit',at('Crossroads_ShamanTemple','Shiny')),('stag-stag-nest',at('Cliffs_03','Stag')),
 ('boss-hollow-knight boss-radiance',('Room_Final_Boss_Core',46.6,12)),('shop-jiji',at('Room_Ouiji','Jiji')),('boss-no-eyes',at('Fungus1_35','No Eyes'))):
    for i in ids.split(): FIX[i]=to
THING={'dark':('Mines_35','^Crystal Shaman$'),'boss-uumuu':('Fungus3_archive_02_boss','^Mega Jellyfish$'),'boss-false-knight':('Crossroads_10_boss','False Knight New$'),'boss-failed-champion':('Crossroads_10','Ghost False Knight NPC'),'boss-brooding-mawlek':('Crossroads_09','Mawlek Body$'),'boss-gruz-mother':('Crossroads_04','Giant Fly$'),'boss-hornet-1':('Fungus1_04_boss','Hornet Boss 1$'),
'boss-mantis-lords':('Fungus2_15_boss','Mantis Lord Throne 2$'),'boss-soul-master':('Ruins1_24_boss','^Mage Lord$'),'boss-soul-tyrant':('Ruins1_24_boss','Mage Lord Phase2'),'boss-crystal-guardian':('Mines_18_boss','Mega Zombie Beam Miner'),'boss-enraged-guardian':('Mines_32','Beam Miner Rematch'),'boss-flukemarm':('Waterways_12_boss','Fluke Mother'),'boss-dung-defender':('Waterways_05_boss','Dung Defender'),
'boss-broken-vessel':('Abyss_19','^Infected Knight'),'boss-lost-kin':('Abyss_19','Ghost Infected Knight NPC'),'boss-hornet-2':('Deepnest_East_Hornet_boss','Hornet Boss 2'),'boss-watcher-knights':('Ruins2_03_boss','Black Knight 1$'),'boss-nosk':('Deepnest_32','^Mimic Spider$'),'boss-traitor-lord':('Fungus3_23_boss','Mantis Traitor Lord$'),'boss-collector':('Ruins2_11_boss','Jar Collector$'),'boss-hive-knight':('Hive_05','Scene/Hive Knight$'),
'boss-pale-lurker':('GG_Lurker','Corpse Pale Lurker'),'boss-elder-hu':('Fungus2_32','Ghost Warrior Hu$'),'boss-xero':('RestingGrounds_02_boss','Ghost Warrior NPC'),'boss-gorb':('Cliffs_02_boss','Ghost Warrior NPC'),'boss-marmu':('Fungus3_40_boss','Ghost Warrior NPC'),'boss-galien':('Deepnest_40','Ghost Warrior NPC'),'boss-markoth':('Deepnest_East_10','Ghost Warrior NPC'),'boss-vengefly-king':('Fungus1_20_v02','Giant Buzzer$'),
'boss-massive-moss-charger':('Fungus1_29','Mega Moss Charger$'),'boss-soul-warrior':('Ruins1_23','^Mage Knight$'),'boss-soul-warrior-2':('Ruins1_31b','^Mage Knight$'),'soul':('Ruins1_31b','^Ruins Shaman$'),'ore-crystal-peak':('Mines_34','Shiny Item Stand$'),'ore-basin':('Abyss_17','Ore/Lesser Mawlek 2$'),'ore-nosk':('Deepnest_32','^Mimic Spider$'),'notch-shrumal-ogres':('Fungus2_05','Completed/Shiny Item$'),'notch-fog-canyon':('Fungus3_28','/Shiny Item$'),
'dive':('Ruins1_24','Quake Pickup$'),'isma':('Waterways_13','^Shiny Item Acid$'),'dash':('Fungus1_04','/Shiny Item$'),'claw':('Fungus2_14','^Shiny Item Stand$'),'heart':('Mines_31','Get/Inspect Region$'),'wings':('Abyss_21','^Shiny Item DJ$'),'shade':('Abyss_10','^Shiny Item$'),'shriek':('Abyss_12','^Scream 2 Get$'),'dream-nail':('RestingGrounds_04','Binding Shield Activate'),'bench-dirtmouth':('Town','^RestBench$'),
'cornifer-upper':('Deepnest_01b','^Cornifer Deepnest$'),'cornifer-right':('Fungus2_25','^Cornifer Deepnest$'),'cornifer-resting-grounds-map':('RestingGrounds_09','^Cornifer Card$')}
for i,(s,n) in THING.items(): t=next(t for t in R[s]['things'] if re.search(n,t[0])); FIX[i]=(re.sub('_boss$','',s),round(t[1],1),round(t[2],1))
FIX['wraiths']=('Room_Fungus_Shaman',133,11.8); FIX['dreamer-monomon']=('Fungus3_archive_02',57,82.3); FIX['white-queen']=('Room_Queen',70.2,13)
C_ROOT=[(s,round(t[1],1),round(t[2],1),t[0],'',{}) for s,r in R.items() if '_boss' not in s for t in r['things'] if re.search('(^|/)Dream Plant$',t[0])]
for i,v in new.items(): out[i]=[*v,'new']
C['root']=C_ROOT
todo=[p for p in pins if p.get('sheet') is None and p['id'] not in out]
pairs=[]
for p in todo:
    if p['id'] in FIX: out[p['id']]=[*FIX[p['id']],'hand']; continue
    X,Y=p['x']*W,p['y']*H; k=p['kind']
    if k=='charm':
        n=re.match(r'charm-(\d+)$',p['id']); c=[t for t in things if n and t[4]=='Shiny Control' and t[5].get('Charm ID')==int(n[1])]
        if c: t=min(c,key=lambda t:math.dist(px(*t[:3]) or (9e9,0),(X,Y))); q=px(*t[:3]); pairs.append((math.dist(q,(X,Y)) if q else 999,p['id'],t)); continue
    for t in C.get(k,[]):
        q=px(*t[:3])
        if q: pairs.append((math.dist(q,(X,Y)),p['id'],t))
used=set()
for d,i,t in sorted(pairs,key=lambda q:q[0]):
    lim=200 if i.startswith('charm') else 60
    if i in out or (t[:3] in used and not re.match('shop|charm',i)) or d>lim: continue
    out[i]=[*t[:3],'object %d'%d]; used.add(t[:3])
for p in todo:
    if p['id'] not in out: out[p['id']]=[*[q if isinstance(q,str) else round(q,1) for q in back(p['x']*W,p['y']*H)],'place']
out.update({'bench-palace-entrance':['White_Palace_01',70.4,33.2,'hand'],'bench-palace-atrium':['White_Palace_03_hub',53.2,46.2,'hand'],'bench-palace-balcony':['White_Palace_06',35.1,62.2,'hand'],'white-king':['White_Palace_09',60.8,97.3,'hand']}); json.dump(out,open('spots.json','w')); c=collections.Counter((next((p['kind'] for p in pins if p['id']==i),''),v[3].split()[0]) for i,v in out.items()); print(c)
print('by place only:'); print(' '.join(f"{i}={v[0]}({v[1]:.0f},{v[2]:.0f})" for i,v in out.items() if v[3]=='place'))
print('far:',[(i,v) for i,v in out.items() if v[3].startswith('object') and int(v[3].split()[1])>22])
