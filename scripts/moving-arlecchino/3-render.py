# blender -b --factory-startup -P 3-render.py -- <out dir> <scale> <first> <last> <every>   the nets, flat, one behind the other, on nothing; the flame takes its own picture on each frame
import bpy,sys,os,glob,numpy as np
o,sc,a,b,ev=sys.argv[sys.argv.index('--')+1:]; sc=float(sc); here=os.path.dirname(os.path.abspath(__file__)); P=np.load(here+'/pose.npz'); X0,X1,Y0,Y1=225,2285,85,1300
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; S.render.engine='BLENDER_EEVEE'; S.eevee.taa_render_samples=24; S.render.film_transparent=True; S.view_settings.view_transform='Standard'; S.view_settings.look='None'
S.render.resolution_x,S.render.resolution_y=round((X1-X0)*sc),round((Y1-Y0)*sc); S.render.resolution_percentage=100; S.render.filter_size=1.1; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.render.image_settings.compression=15
w=bpy.data.worlds.new('w'); S.world=w
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=max(X1-X0,Y1-Y0)/100; c.clip_end=100; co=bpy.data.objects.new('c',c); co.location=((X0+X1)/200,-(Y0+Y1)/200,20); S.collection.objects.link(co); S.camera=co
M={}
for i,k in enumerate(P['order']):
    k=str(k); v=P[k]; f=P[k+'_f']; uv=P[k+'_uv']; n=v.shape[1]; me=bpy.data.meshes.new(k); me.from_pydata(np.c_[v[0]/100*[1,-1],np.zeros(n)].tolist(),[],f.tolist()); u=me.uv_layers.new(); u.data.foreach_set('uv',uv[f.ravel()].ravel())
    m=bpy.data.materials.new(k); m.use_nodes=True; m.surface_render_method='BLENDED'; m.use_backface_culling=False; t=m.node_tree; t.nodes.clear(); im=bpy.data.images.load(sorted(glob.glob(here+'/flame/*.png'))[0] if k=='flame' else here+f'/tex/{k}.png'); im.alpha_mode='CHANNEL_PACKED'
    I=t.nodes.new('ShaderNodeTexImage'); I.image=im; I.extension='EXTEND'; E=t.nodes.new('ShaderNodeEmission'); B=t.nodes.new('ShaderNodeBsdfTransparent'); X=t.nodes.new('ShaderNodeMixShader'); O=t.nodes.new('ShaderNodeOutputMaterial')
    t.links.new(I.outputs['Color'],E.inputs['Color']); t.links.new(I.outputs['Alpha'],X.inputs[0]); t.links.new(B.outputs[0],X.inputs[1]); t.links.new(E.outputs[0],X.inputs[2]); t.links.new(X.outputs[0],O.inputs[0]); me.materials.append(m)
    ob=bpy.data.objects.new(k,me); ob.location.z=i*.5; S.collection.objects.link(ob); M[k]=(me,v,np.zeros((n,3),np.float32))
    if k=='flame': fire,fim=ob,im
for fr in ([int(x) for x in ev.split(",")] if "," in ev else range(int(a),int(b),int(ev))):
    for me,v,q in M.values(): q[:,0]=v[fr,:,0]/100; q[:,1]=-v[fr,:,1]/100; me.vertices.foreach_set('co',q.ravel()); me.update()
    now=here+f'/flame/{fr:04d}.png'; fire.hide_render=not os.path.exists(now)
    if not fire.hide_render: fim.filepath=now; fim.reload()
    S.render.filepath=f'{o}/{fr:04d}.png'; bpy.ops.render.render(write_still=True)
