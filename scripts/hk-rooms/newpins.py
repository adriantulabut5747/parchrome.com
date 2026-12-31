"""New places on the drawn map, out of the game's own rooms: relics, trams and lifts, hot springs, tablets and people."""
import json,re,collections,math,sys
ROOT='C:/Users/adrian/Downloads/parchrome.com/app/sections/hk/map-hk.json'
P=json.load(open('places2.json')); R={r['scene']:r for r in json.load(open('scan.json'))}; I=json.load(open('items.json')); F=json.load(open('fit.json'))
W,H=4096,2715; pins=[p for p in json.load(open(ROOT,encoding='utf8')) if p['kind'] not in ('relic','tram','spa','lore','person')]
on={s for s in P if s in R}
AREA={'Crossroads':'Forgotten Crossroads','Green_Path':'Greenpath','Fungal Wastes':'Fungal Wastes','Fog_Canyon':'Fog Canyon','Queens_Gardens':'Queen’s Gardens','Kingdoms_Edge':'Kingdom’s Edge','Resting_Grounds':'Resting Grounds','Crystal Peak':'Crystal Peak','City of Tears':'City of Tears','Waterways':'Royal Waterways','Ancient Basin':'Ancient Basin','Deepnest':'Deepnest','Cliffs':'Howling Cliffs','Town_Tutorial':'Dirtmouth'}
G=collections.defaultdict(list) # room -> (door, x, y, next room)
for s,r in R.items():
    for n,x,y,to,ent,act in r.get('gates',[]):
        if to in R: G[s].append((n,x,y,to))
def host(s): # the closest room that is on the map, and the door into it
    if s in on: return s,None
    seen={s}; q=[s]
    while q:
        a=q.pop(0)
        for n,x,y,to in G[a]:
            if to in on: d=next(((gx,gy) for gn,gx,gy,gt in G[to] if gt==a),None); return to,d
            if to not in seen: seen.add(to); q.append(to)
    raise SystemExit('no way to '+s)
def spot(s,x,y):
    h,d=host(s)
    if h!=s: x,y=d or (R[h]['w']/2,R[h]['h']/2)
    p,r=P[h],R[h]; x=min(max(x,1),r['w']-1); y=min(max(y,1),r['h']-1)
    return F['x'][0]*(p['x']+p['w']*x/r['w'])+F['x'][1],F['y'][0]*(p['y']+p['h']*y/r['h'])+F['y'][1]
def area(s):
    h,_=host(s)
    if s=='Ruins_House_03': return 'City of Tears'
    if h.startswith('Tutorial'): return 'King’s Pass'
    if h.startswith('Hive'): return 'Hive'
    if s in('Cliffs_03',): return 'Stag Nest'
    if s.startswith('Fungus3_archive'): return 'Teacher’s Archives'
    return AREA[P[h]['area']]
# which bench stands in which room: the pin closest to where the bench is drawn
B=[p for p in pins if p['kind']=='bench' and not p.get('sheet')]; bench={}
for s,v in I.items():
    if s.startswith(('GG_','White','Dream','Room_Tram')): continue
    for x,y,act,path,fsm,var in v:
        if fsm=='Bench Control':
            a,b=spot(s,x,y); p=min(B,key=lambda p:math.hypot((p['x']-a)*W,(p['y']-b)*H)); d=math.hypot((p['x']-a)*W,(p['y']-b)*H)
            if d<70: bench[s]=p['name']
SIDE={'left':'left','right':'right','top':'up','bot':'down','door':'in'}
def way(s):
    if s=='Deepnest_Spider_Town': return 'In the same room as the bench: Beast’s Den. It lies at the very bottom, on the left.' # its bench stands too far from its spot on the drawn map to be found
    if s in bench: return f'In the same room as the bench: {bench[s]}.'
    back={s:None}; q=[s]
    while q: # from the place back to the bench: every step is then turned round
        a=q.pop(0)
        if a in bench: break
        for b in G: 
            if b in back or b.startswith(('Dream','GG_At','GG_Work','Grimm_N')): continue
            g=next((g for g in G[b] if g[3]==a),None)
            if g: back[b]=(a,re.match('[a-z]+',g[0])[0]); q.append(b)
    else: return ''
    turns=[]; c=a
    while back[c]: n,d=back[c]; turns.append(SIDE.get(d,'in')); c=n
    out=[]
    for d in turns:
        if out and out[-1][0]==d: out[-1][1]+=1
        else: out.append([d,1])
    say=[('through the door' if d=='in' and n==1 else f'through {n} doors' if d=='in' else f'{d} {n} room{"s" if n>1 else ""}') for d,n in out]
    return f'From the bench “{bench[a]}”: '+', then '.join(say)+'.'
new=[]; used=set()
slug=lambda t: re.sub(r'[^a-z0-9]+','-',t.lower().replace('’','')).strip('-')
def add(kind,name,s,x,y,text='',gets=None,needs=None,key=None):
    ar=area(s); base=f'{kind}-{slug(key or name)}'
    if key is None: base+='-'+slug(ar)
    i=base; n=2
    while i in used: i=f'{base}-{n}'; n+=1
    used.add(i); a,b=spot(s,x,y); d=dict(id=i,kind=kind,x=a,y=b,name=name,area=ar,how=(text+' '+way(s)).strip())
    if gets: d['gets']=gets
    if needs: d['needs']=needs
    new.append(d); d['_s']=[s,x,y]
REL={1:('Wanderer’s Journal','200 geo from Relic Seeker Lemm.'),2:('Hallownest Seal','450 geo from Relic Seeker Lemm.'),3:('King’s Idol','800 geo from Relic Seeker Lemm.'),4:('Arcane Egg','1,200 geo from Relic Seeker Lemm.')}
for s,v in I.items():
    if s=='Crossroads_38' or s.startswith(('GG_A','GG_W')): continue
    for x,y,act,path,fsm,var in v:
        if var.get('Trinket Num') in REL and fsm=='Shiny Control': n,g=REL[var['Trinket Num']]; add('relic',n,s,x,y,'In a chest.' if 'Chest' in path else '',g)
for s,n in {'Crossroads_46':'Upper tram, Forgotten Crossroads','Crossroads_46b':'Upper tram, Resting Grounds','Abyss_03':'Lower tram, Ancient Basin','Abyss_03_b':'Lower tram, Deepnest','Abyss_03_c':'Lower tram, Kingdom’s Edge'}.items():
    i=next(i for i in I[s] if i[3].split('/')[-1]=='Tram Call Box'); add('tram',n,s,i[0],i[1],('Rides between Forgotten Crossroads and Resting Grounds.' if 'Upper' in n else 'Rides between Deepnest, Ancient Basin and Kingdom’s Edge.'),None,'Tram Pass.',key=n)
for s,n,t in (('Crossroads_49','Left lift, top','Forgotten Crossroads'),('Crossroads_49b','Left lift, foot','City of Tears'),('Ruins2_10','Right lift, top','Resting Grounds'),('Ruins2_10b','Right lift, foot','City of Tears')):
    o={'Crossroads_49':'Down to the City of Tears.','Crossroads_49b':'Up to the Forgotten Crossroads.','Ruins2_10':'Down to King’s Station in the City of Tears.','Ruins2_10b':'Up to the Resting Grounds.'}[s]
    i=next((i for i in I[s] if 'Lift Call Lever' in i[3]),None); add('tram',n,s,*(i[:2] if i else (R[s]['w']/2,R[s]['h']/2)),o,key=n)
for s in ('Crossroads_30','Ruins_Bathhouse','Deepnest_30','Room_Colosseum_02'):
    i=next(i for i in I[s] if i[4]=='Spa Region'); add('spa','Hot spring',s,i[0],i[1],'Stand in it to fill up health and soul.')
TAB=[('TUT_TAB','Tablet'),('PILGRIM_TAB','Pilgrim’s tablet'),('RUIN_TAB','City tablet'),('MAGE_COMP','Record of the Soul Sanctum'),('GREEN_TABLET','Greenpath tablet'),('FUNG_TAB','Fungal tablet'),('MANTIS_PLAQUE','Mantis plaque'),('ARCHIVE_0','Record of the Archives'),('LURIAN_JOURNAL','Lurien’s journal'),('RUINS_MARISSA','Marissa’s poster'),('CLIFF_TAB','Cliffs tablet'),('ABYSS_TUT_TAB','Tablet of the Abyss'),('SENSE_TAB','Tablet in the Black Egg'),('DUNG_DEF_SIGN','Sign of the Dung Defender'),('MR_MUSH_RIDDLE','Riddle of the mushroom')]
for s,v in I.items():
    if s.startswith('Room_Final'): continue
    for x,y,act,path,fsm,var in v:
        c=var.get('Game Text Convo') or var.get('Convo Name') or ''
        t=next((n for k,n in TAB if c.startswith(k)),None)
        if t and act and fsm in('inspect_region','Inspection'): add('lore',t,s,x,y)
Q='Quirrel moves on as your story does, so you may be too late here.'; C='Cloth moves on as your story does.'
WHO=[('Town','Elderbug','Elderbug','The first face in Dirtmouth.'),('Town','Zote Town','Zote','Here once you have freed Zote in Greenpath and in Deepnest.'),('Town','Gravedigger NPC','Gravedigger','A ghost on the graveyard. You need the Dream Nail to talk to it.'),
 ('Room_temple','Quirrel','Quirrel',Q),('Room_Slug_Shrine','Quirrel Slug Shrine','Quirrel',Q),('Fungus2_01','Quirrel Station NPC','Quirrel',Q),('Fungus2_14','Quirrel Mantis NPC','Quirrel',Q),('Ruins1_02','Quirrel Bench','Quirrel',Q),('Mines_13','Quirrel Mines','Quirrel',Q),('Deepnest_30','Quirrel Spa','Quirrel',Q),('Fungus3_47','Quirrel Archive Ext','Quirrel',Q),('Crossroads_50','Quirrel Lakeside','Quirrel','The last time you meet.'),
 ('Fungus2_09','Cloth NPC 1','Cloth',C),('Deepnest_14','Cloth NPC 2','Cloth',C),('Abyss_17','Cloth NPC Tramway','Cloth',C),('Fungus3_34','Cloth NPC QG Entrance','Cloth',C),
 ('Crossroads_47','Tiso Bench NPC','Tiso','On the way to the Colosseum.'),('Crossroads_50','Tiso Lake NPC','Tiso','On the way to the Colosseum.'),('Ruins1_06','Zote Ruins','Zote','Here after you have freed Zote in Greenpath.'),
 ('Room_nailmaster','NM Mato NPC','Nailmaster Mato','Teaches you the Cyclone Slash.'),('Room_nailmaster_02','NM Sheo NPC','Nailmaster Sheo','Teaches you the Great Slash.'),('Room_nailmaster_03','NM Oro NPC','Nailmaster Oro','Teaches you the Dash Slash for 800 geo.'),
 ('Room_Mask_Maker','Maskmaker NPC','Mask Maker',''),('Room_Mansion','Xun NPC','Grey Mourner','Asks you to carry a Delicate Flower to Queen’s Gardens.'),('Ruins_House_03','Emilitia NPC','Eternal Emilitia',''),('Ruins_Bathhouse','Ghost NPC','Marissa','A ghost that sings on the stage.'),('Ruins_Elevator','Ghost NPC','Poggy Thorax','A ghost in the elevator.'),
 ('Fungus1_08','Hunter Hangout NPC','The Hunter','Gives you the Hunter’s Journal.'),('Fungus2_34','Giraffe NPC','Willoh',''),('Waterways_03','Tuk NPC','Tuk','Gives you a Rancid Egg.'),('Deepnest_41','NPC','Midwife',''),('Hive_05','Vespa NPC','Hive Queen Vespa','A ghost. You need the Dream Nail to talk to it.'),
 ('Crossroads_45','Myla Crazy NPC','Myla','Mines away by the way up to Crystal Peak.'),('Abyss_04','Fountain Donation','Fountain','Takes 3,000 geo and gives you a vessel fragment.'),
 ('Tutorial_01','Mr Mushroom NPC (1)','Mister Mushroom, last','Come here after the six others.')]
MUSH=[('Fungus2_18','1'),('Deepnest_East_01','2'),('Deepnest_40','3'),('Room_nailmaster','4'),('Abyss_21','5'),('Fungus3_44','6')]
for s,go,n,t in WHO:
    i=next((i for i in I[s] if i[3].split('/')[-1]==go),None); assert i,(s,go); add('person',n,s,i[0],i[1],t)
for s,k in MUSH: i=next(i for i in I[s] if i[3].split('/')[-1]=='Mr Mushroom NPC'); add('person','Mister Mushroom',s,i[0],i[1],'Listens only if you wear Spore Shroom.')
# push the new ones off the places that are there already
at=[[p['x']*W,p['y']*H] for p in pins if not p.get('sheet')]; mv=[[p['x']*W,p['y']*H] for p in new]
for _ in range(300):
    go=False
    for i,a in enumerate(mv):
        for b in at+mv[:i]:
            dx,dy=a[0]-b[0],a[1]-b[1]; d=math.hypot(dx,dy)
            if d<15:
                if d<.01: dx,dy,d=math.cos(i*2.4),math.sin(i*2.4),1
                a[0]+=dx/d*2; a[1]+=dy/d*2; go=True
    if not go: break
for p,(x,y) in zip(new,mv): p['x'],p['y']=round(x/W,4),round(y/H,4)
json.dump({p['id']:p.pop('_s') for p in new},open('new-at.json','w'))
print(collections.Counter(p['kind'] for p in new),'benches found',len(bench)); print([p['id'] for p in new if not p['how']])
for p in new[::7]: print(p)
if '--write' in sys.argv: open(ROOT,'w',encoding='utf8',newline='\n').write('[\n'+',\n'.join(json.dumps(p,ensure_ascii=False,separators=(',',':')) for p in pins+new)+'\n]\n')
