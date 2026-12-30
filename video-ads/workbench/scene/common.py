"""Blender 場景共用：材質、倒角方塊、鍵盤、燈光、輸出。純程式建模；環境反射用 @pmndrs/assets 的 CC0 HDRI。"""
import bpy, math, os, sys, json
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
A=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','assets','plate'))
def reset(samples=64):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'
    s.world=bpy.data.worlds.new('w')
    c=s.cycles; c.samples=samples; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=6; c.sample_clamp_indirect=4; c.caustics_reflective=c.caustics_refractive=False
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.render.image_settings.file_format='PNG'; s.render.use_persistent_data=True; return s
def mat(name,color,rough=.5,metal=0,coat=0,emis=None,es=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes.get('Principled BSDF') or next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=(*color,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat
    if emis: b.inputs['Emission Color'].default_value=(*emis,1); b.inputs['Emission Strength'].default_value=es
    m['b']=b.name; return m
def bsdf(m): return m.node_tree.nodes[m['b']]
def wood(dark=(.030,.013,.006),light=(.135,.062,.028),rough=.34,scale=1):
    m=mat('wood',light,rough,0,.25); nt=m.node_tree; N=nt.nodes; L=nt.links; b=bsdf(m)
    tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1.6*scale,22*scale,1); L.new(tc.outputs['Object'],mp.inputs['Vector'])
    n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=2.2; n.inputs['Detail'].default_value=12; n.inputs['Roughness'].default_value=.62; n.inputs['Distortion'].default_value=.9; L.new(mp.outputs[0],n.inputs['Vector'])
    f=N.new('ShaderNodeTexNoise'); f.inputs['Scale'].default_value=14; f.inputs['Detail'].default_value=8; L.new(mp.outputs[0],f.inputs['Vector'])
    mx=N.new('ShaderNodeMath'); mx.operation='MULTIPLY_ADD'; mx.inputs[1].default_value=.28; L.new(f.outputs[0],mx.inputs[0]); L.new(n.outputs[0],mx.inputs[2])
    r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.46; r.color_ramp.elements[0].color=(*dark,1); r.color_ramp.elements[1].position=.86; r.color_ramp.elements[1].color=(*light,1); L.new(mx.outputs[0],r.inputs[0]); L.new(r.outputs[0],b.inputs['Base Color'])
    bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.12; bp.inputs['Distance'].default_value=.002; L.new(mx.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal']); return m
def box(size,loc,m,bev=.002,seg=3,rot=(0,0,0),parent=None,name='box'):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.name=name; o.scale=size; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bev: d=o.modifiers.new('b','BEVEL'); d.width=bev; d.segments=seg; d.limit_method='NONE'
    for p in o.data.polygons:p.use_smooth=True
    o.data.materials.append(m); o.parent=parent; return o
def cyl(r,h,loc,m,rot=(0,0,0),r2=None,bev=.001,v=64,parent=None,caps='NGON'):
    bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r if r2 is None else r2,depth=h,location=loc,rotation=rot,end_fill_type=caps); o=bpy.context.object
    if bev and caps!='NOTHING': d=o.modifiers.new('b','BEVEL'); d.width=bev; d.segments=3; d.limit_method='ANGLE'
    for p in o.data.polygons:p.use_smooth=len(p.vertices)<=4
    o.data.materials.append(m); o.parent=parent; return o
def image_plane(pts,img,strength,name='screen'):
    me=bpy.data.meshes.new(name); me.from_pydata(pts,[],[(0,1,2,3)]); uv=me.uv_layers.new(); 
    for i,c in enumerate(((0,0),(1,0),(1,1),(0,1))): uv.data[i].uv=c
    o=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(o); m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); e=nt.nodes.new('ShaderNodeEmission'); out=nt.nodes.new('ShaderNodeOutputMaterial'); e.inputs['Strength'].default_value=strength
    if isinstance(img,str): t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(img); nt.links.new(t.outputs[0],e.inputs[0])
    else: e.inputs[0].default_value=(*img,1)
    nt.links.new(e.outputs[0],out.inputs[0]); me.materials.append(m); return o
def area(loc,target,size,power,color):
    d=bpy.data.lights.new('a','AREA'); d.size=size; d.energy=power; d.color=color; o=bpy.data.objects.new('a',d); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.collection.objects.link(o); return o
def hdri(name,strength,rot=0,cam=(0.004,.003,.003)):
    """環境只給反射與補光；鏡頭直接看到的背景另給暗色"""
    w=bpy.context.scene.world; w.use_nodes=True; nt=w.node_tree; nt.nodes.clear(); N=nt.nodes.new; L=nt.links.new
    t=N('ShaderNodeTexEnvironment'); t.image=bpy.data.images.load(f'{A}/{name}.exr'); mp=N('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,0,rot); tc=N('ShaderNodeTexCoord'); L(tc.outputs['Generated'],mp.inputs[0]); L(mp.outputs[0],t.inputs[0])
    b=N('ShaderNodeBackground'); b.inputs[1].default_value=strength; L(t.outputs[0],b.inputs[0]); c=N('ShaderNodeBackground'); c.inputs[0].default_value=(*cam,1); lp=N('ShaderNodeLightPath'); mx=N('ShaderNodeMixShader'); L(lp.outputs['Is Camera Ray'],mx.inputs[0]); L(b.outputs[0],mx.inputs[1]); L(c.outputs[0],mx.inputs[2]); o=N('ShaderNodeOutputWorld'); L(mx.outputs[0],o.inputs[0])
def bokeh(items,parent=None):
    for (x,y,z,r,c,s) in items:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=(x,y,z),segments=16,ring_count=8); o=bpy.context.object; o.data.materials.append(mat('bk',c,1,0,0,c,s))
def camera(loc,target,lens,fstop,focus):
    d=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',d); bpy.context.collection.objects.link(o); bpy.context.scene.camera=o; d.lens=lens; d.sensor_fit='HORIZONTAL'; d.sensor_width=36; d.dof.use_dof=True; d.dof.aperture_fstop=fstop; d.dof.focus_distance=focus; d.dof.aperture_blades=0; d.clip_start=.01; aim(o,loc,target); return o
def aim(o,loc,target,roll=0):
    o.location=loc; q=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y'); o.rotation_euler=q.to_euler(); o.rotation_euler.rotate_axis('Z',roll); bpy.context.view_layer.update()
def corners(cam,pts):
    s=bpy.context.scene; bpy.context.view_layer.update(); r=[]
    for p in pts: c=world_to_camera_view(s,cam,Vector(p)); r.append((c.x*s.render.resolution_x,(1-c.y)*s.render.resolution_y))
    return r
def shoot(path,w,h,pct=100,samples=None):
    s=bpy.context.scene; s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=pct; s.render.filepath=path
    if samples: s.cycles.samples=samples
    bpy.ops.render.render(write_still=True)
