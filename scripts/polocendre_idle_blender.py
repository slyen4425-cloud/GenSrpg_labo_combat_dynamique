"""Blender 2D rig prototype: official Polocendre face/dos, no runtime writes.
Usage: blender -b -t 4 --python scripts/polocendre_idle_blender.py -- FACE_OR_DOS INPUT_PNG OUTPUT_DIR
"""
import bpy, math, sys, os
from mathutils import Vector, Quaternion
from pathlib import Path

view, source, output = sys.argv[sys.argv.index("--")+1:]
assert view in ("face","dos")
source = str(Path(source).resolve())
out = Path(output).resolve()
out.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
# Coordinates measured against the official 512x512 sprites. Anatomical L/R,
# not screen L/R; the four legs are independently anchored for an idle.
if view=="face":
    points = {
        "root":((260,300),(260,250)), "thorax":((268,293),(268,320)),
        "chest_breath":((143,218),(143,263)), "shoulder_idle":((218,228),(218,264)), "neck":((205,230),(151,137)), "head":((151,137),(119,174)),
        "mane_low":((205,217),(232,151)), "mane_high":((232,151),(172,45)),
        "tail_base":((353,222),(400,221)), "tail_tip":((400,221),(449,277)),
        "front_R_upper":((118,270),(111,336)), "front_R_lower":((111,336),(87,416)), "front_R_hoof":((87,416),(87,456)),
        "front_L_upper":((207,270),(200,345)), "front_L_lower":((200,345),(186,431)), "front_L_hoof":((186,431),(186,470)),
        "hind_R_upper":((296,282),(283,342)), "hind_R_lower":((283,342),(277,407)), "hind_R_hoof":((277,407),(267,447)),
        "hind_L_upper":((355,271),(385,348)), "hind_L_lower":((385,348),(408,421)), "hind_L_hoof":((408,421),(411,458)),
    }
else:
    points = {
        "root":((255,300),(255,250)), "thorax":((322,268),(322,300)),
        "chest_breath":((368,270),(368,295)), "shoulder_idle":((372,225),(372,259)), "neck":((320,231),(340,125)), "head":((340,125),(365,148)),
        "mane_low":((310,217),(282,147)), "mane_high":((282,147),(311,46)),
        "tail_base":((204,219),(148,249)), "tail_tip":((148,249),(79,350)),
        "hind_L_upper":((174,269),(148,346)), "hind_L_lower":((148,346),(139,427)), "hind_L_hoof":((139,427),(137,470)),
        "hind_R_upper":((250,276),(243,354)), "hind_R_lower":((243,354),(252,443)), "hind_R_hoof":((252,443),(252,483)),
        "front_L_upper":((304,274),(296,352)), "front_L_lower":((296,352),(294,416)), "front_L_hoof":((294,416),(293,448)),
        "front_R_upper":((367,258),(367,344)), "front_R_lower":((367,344),(375,420)), "front_R_hoof":((375,420),(375,459)),
    }
def xyz(p): return ((p[0]-256)/256,(256-p[1])/256,0)
arm = bpy.data.armatures.new("Polocendre anatomy "+view)
rig = bpy.data.objects.new("Polocendre skeleton "+view, arm)
sc.collection.objects.link(rig)
bpy.context.view_layer.objects.active=rig
rig.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
for name,(a,b) in points.items():
    bone=arm.edit_bones.new(name); bone.head=xyz(a); bone.tail=xyz(b)
    if name!="root":
        parent={"head":"neck","mane_low":"neck","mane_high":"mane_low","tail_tip":"tail_base"}.get(name,"root")
        if name.endswith("_lower"): parent=name.replace("_lower","_upper")
        if name.endswith("_hoof"): parent=name.replace("_hoof","_lower")
        bone.parent=arm.edit_bones[parent]
bpy.ops.object.mode_set(mode="OBJECT")
rig.show_in_front=True
for b in arm.bones:
    if hasattr(b,"color"):
        b.color.palette="THEME04" if "_L_" in b.name else "THEME01" if "_R_" in b.name else "THEME03" if b.name.startswith("tail") else "DEFAULT"
# Original raster mapped 1:1 onto fine mesh. No redrawing, no color change.
N=128
verts=[xyz((i*512/N,j*512/N)) for j in range(N+1) for i in range(N+1)]
faces=[]
for j in range(N):
    for i in range(N):
        a=j*(N+1)+i
        faces.append((a,a+N+1,a+N+2,a+1))
mesh=bpy.data.meshes.new("Original sprite deformation lattice")
mesh.from_pydata(verts,[],faces); mesh.update()
obj=bpy.data.objects.new("Official sprite "+view,mesh); sc.collection.objects.link(obj)
uv=mesh.uv_layers.new()
for poly in mesh.polygons:
    for li in poly.loop_indices:
        idx=mesh.loops[li].vertex_index
        uv.data[li].uv=((idx%(N+1))/N,1-(idx//(N+1))/N)
mat=bpy.data.materials.new("Unlit original RGBA");mat.use_nodes=True
nodes=mat.node_tree.nodes;nodes.clear();links=mat.node_tree.links
tex=nodes.new("ShaderNodeTexImage");tex.image=bpy.data.images.load(source);tex.image.pack();tex.interpolation="Linear";tex.extension="CLIP"
em=nodes.new("ShaderNodeEmission");trans=nodes.new("ShaderNodeBsdfTransparent");mix=nodes.new("ShaderNodeMixShader");end=nodes.new("ShaderNodeOutputMaterial")
links.new(tex.outputs["Color"],em.inputs["Color"]);links.new(tex.outputs["Alpha"],mix.inputs[0]);links.new(trans.outputs[0],mix.inputs[1]);links.new(em.outputs[0],mix.inputs[2]);links.new(mix.outputs[0],end.inputs["Surface"]);obj.data.materials.append(mat)
def dist(p,a,b):
    dx=b[0]-a[0];dy=b[1]-a[1]
    t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)))
    return math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)
def smooth(a,b,x):
    t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)
# V2: explicit painted anatomical zones, not proximity to bones.
# All armor, facial features, legs and hooves have exactly zero animated
# influence. Only the exposed abdominal soft tissue and free flame tips move.
def oval(x,y,cx,cy,rx,ry):
    d=math.hypot((x-cx)/rx,(y-cy)/ry)
    return 1-smooth(.20,1,d)
# V3: preserve the V2 abdominal rig and tail swing, but remove mane
# rotation. Fire uses local periodic traveling-wave shape keys, separate
# from anatomy. Explicit ear exclusion includes a fixed safety margin.
def rectmask(x,y,x0,y0,x1,y1,feather=10):
    d=math.hypot(max(x0-x,0,x-x1),max(y0-y,0,y-y1))
    return 1-smooth(0,feather,d)
def earlock(x,y):
    if view=="face":
        return max(rectmask(x,y,89,51,119,102),rectmask(x,y,145,48,178,101))
    return max(rectmask(x,y,273,44,309,89),rectmask(x,y,354,35,389,93))
def regions(x,y):
    if view=="face":
        belly=oval(x,y,273,302,47,37)*(1-smooth(298,330,x))*smooth(265,286,y)
        crown=oval(x,y,174,42,92,42)*(1-smooth(67,89,y))
        mane=oval(x,y,238,119,48,78)*smooth(190,219,x)*(1-smooth(171,191,y))
        tail=smooth(357,390,x)*oval(x,y,426,238,88,84)*(1-smooth(285,305,y))
        tip=smooth(413,450,x)
        tailfire=oval(x,y,442,254,36,49)*smooth(400,426,x)
    else:
        belly=oval(x,y,321,277,36,39)*smooth(250,268,y)*(1-smooth(336,356,x))
        crown=oval(x,y,310,47,81,44)*(1-smooth(339,355,x))
        mane=oval(x,y,262,123,54,76)*(1-smooth(305,326,x))*(1-smooth(166,185,y))
        tail=(1-smooth(138,181,x))*oval(x,y,113,280,112,123)*(1-smooth(367,390,y))
        tip=1-smooth(76,132,x)
        tailfire=oval(x,y,92,310,52,79)*(1-smooth(111,157,x))
    flame=max(crown,mane)*(1-earlock(x,y))
    return belly if y<=345 else 0,tail,tip,flame,tailfire
# V6: rigid translation of a small shoulder patch; feather in adjacent fur.
# Keep the entire abdominal, head, flame and hoof regions unchanged.
def shoulder_weight(x,y):
    if view=="face":
        w=rectmask(x,y,190,204,238,249,18)
        w*=1-smooth(252,265,y)
    else:
        w=rectmask(x,y,354,205,384,242,14)
        w*=1-smooth(249,261,y)
    belly,tail,tip,flame,tailfire=regions(x,y)
    if max(belly,tail,flame,tailfire)>1e-7:return 0
    return w
# V7: coherent rigid head translation. Face and ears share the same
# transform, feather only at the neck/mane boundary.
def head_weight(x,y):
    if view=="face":
        w=rectmask(x,y,88,53,175,185,20)*(1-smooth(185,211,y))
    else:
        w=rectmask(x,y,275,39,386,154,20)*(1-smooth(154,194,y))
    w=max(w,earlock(x,y))
    belly,tail,tip,flame,tailfire=regions(x,y)
    if max(belly,tail,tailfire,shoulder_weight(x,y))>1e-7:return 0
    return w
# V8: expand exposed chest fur only, synchronized with the original belly.
# Do not displace a plate, the head, or any previously animated anatomy.
def chest_weight(x,y):
    if view=="face":
        w=oval(x,y,132,244,48,54)*(1-smooth(166,185,x))*smooth(185,205,y)
    else:
        # Chest is mostly occluded in this view; only its exposed side.
        w=oval(x,y,374,282,17,26)*smooth(257,271,y)
    belly,tail,tip,flame,tailfire=regions(x,y)
    if max(belly,tail,flame,tailfire,shoulder_weight(x,y),head_weight(x,y))>1e-7:return 0
    return w
groups={n:obj.vertex_groups.new(name=n) for n in points}
for idx in range(len(verts)):
    x=(idx%(N+1))*512/N;y=(idx//(N+1))*512/N
    belly,tail,tip,flame,tailfire=regions(x,y)
    w={"thorax":belly,"tail_base":tail*(1-tip),"tail_tip":tail*tip,"shoulder_idle":shoulder_weight(x,y),"head":head_weight(x,y),"chest_breath":chest_weight(x,y)}
    total=sum(w.values())
    if total>1: w={n:v/total for n,v in w.items()}
    w["root"]=max(0,1-sum(w.values()))
    for n,v in w.items():
        if v>1e-7:groups[n].add([idx],v,"REPLACE")
# Two independent spatial frequencies and temporal harmonics. Their
# phases advance upwards along the flame, not around an anatomical pivot.
# The separate sine/cosine basis keeps the loop analytically seamless.
obj.shape_key_add(name="Basis",from_mix=False)
firekeys=[]
for harmonic,ax,ay,wavelength in ((2,3.8,2.4,65),(3,1.9,1.4,41)):
    for phase in ("sin","cos"):
        key=obj.shape_key_add(name=f"Fire upward H{harmonic} {phase}",from_mix=False)
        key.slider_min=-1;key.slider_max=1
        for idx,v in enumerate(verts):
            x=(idx%(N+1))*512/N;y=(idx//(N+1))*512/N
            _,_,_,flame,tailfire=regions(x,y)
            mask=flame+0.75*tailfire
            if mask<1e-7:continue
            # y increases downwards: phase t + ky travels upwards.
            p=2*math.pi*y/wavelength+0.032*x
            q=p+1.15
            # sin(t+p)=sin(t)cos(p)+cos(t)sin(p)
            basis=math.cos if phase=="sin" else math.sin
            dx=ax*mask*basis(p)
            dy=ay*mask*basis(q)
            key.data[idx].co=Vector(v)+Vector((dx/256,-dy/256,0))
        firekeys.append((key,harmonic,phase))
# Wind flutter only over exposed ankle fur, with roots and hoof edges fixed.
# Separate phase at each leg; no global body displacement.
furzones=([(104,406,34,22,386,425),(198,410,35,23,386,432),(285,402,30,18,384,420),(402,406,42,23,384,428)]
          if view=="face" else [(142,412,38,25,388,437),(247,424,41,23,396,447),(296,404,28,17,385,421),(367,413,39,22,390,431)])
def fur_weights(x,y):
    return [oval(x,y,cx,cy,rx,ry)*smooth(lo,lo+9,y)*(1-smooth(hi-8,hi,y))
            for cx,cy,rx,ry,lo,hi in furzones]
furkeys=[]
for harmonic,amp in ((2,1.25),(3,.55)):
    for phase in ("sin","cos"):
        key=obj.shape_key_add(name=f"Ankle fur wind H{harmonic} {phase}",from_mix=False)
        key.slider_min=-1;key.slider_max=1
        for idx,v in enumerate(verts):
            x=(idx%(N+1))*512/N;y=(idx//(N+1))*512/N
            dx=dy=0
            for j,w in enumerate(fur_weights(x,y)):
                p=.13*y+.054*x+j*1.6
                basis=math.cos if phase=="sin" else math.sin
                dx+=amp*w*basis(p)
                dy+=.48*amp*w*basis(p+1.1)
            key.data[idx].co=Vector(v)+Vector((dx/256,-dy/256,0))
        furkeys.append((key,harmonic,phase))
mod=obj.modifiers.new("Anatomical armature","ARMATURE");mod.object=rig;mod.use_deform_preserve_volume=False
# 16 poses, 120ms each; frame 17 equals frame 1 but isn't exported.
F=16
def zrot(b,angle):
    axis=b.bone.matrix_local.to_3x3().inverted()@Vector((0,0,1))
    b.rotation_mode="QUATERNION";b.rotation_quaternion=Quaternion(axis,angle)
for f in range(1,F+2):
    t=2*math.pi*(f-1)/F
    wave=math.sin(t)
    for key,harmonic,phase in firekeys+furkeys:
        key.value=(math.sin if phase=="sin" else math.cos)(harmonic*t)
        key.keyframe_insert(data_path="value",frame=f)
    for b in rig.pose.bones:
        n=b.name
        # No head/neck rotation and no scaling of the plate-bearing body.
        a={"tail_base":.065*math.sin(t-.6),"tail_tip":.035*math.sin(t-1.2)}.get(n,0)
        if view=="dos":a=-a
        zrot(b,a)
        b.scale=(1,1,1)
        # Breathing: a local downward abdominal expansion, 0 to 4 pixels,
        # smoothly released over the cycle; fixed surrounding vertices.
        breath=(1-math.cos(t))/2
        world_delta=Vector((0,-4.0*breath/256,0)) if n=="thorax" else Vector((0,0,0))
        if n=="chest_breath":
            # Outward chest expansion, not a vertical bounce.
            direction=-1 if view=="face" else 1
            world_delta=Vector((direction*2.7*breath/256,-.75*breath/256,0))
        if n=="shoulder_idle":
            # 0.65 px total vertical travel; no root translation.
            world_delta=Vector((0,0.65*(1-math.cos(t-.22))/2/256,0))
        if n=="head":
            # 1.1 px peak-to-peak vertical movement, slight lateral drift.
            # No rotation, scaling or independent ear motion.
            h=math.sin(t-.55)
            world_delta=Vector((.12*math.sin(t-.9)/256,.55*h/256,0))
        b.location=b.bone.matrix_local.to_3x3().inverted()@world_delta
        b.keyframe_insert(data_path="location",frame=f)
        b.keyframe_insert(data_path="rotation_quaternion",frame=f)
        b.keyframe_insert(data_path="scale",frame=f)
# Verify actual evaluated displacement, not just intended keyframe values.
# Compare the mesh with and without the additional shoulder bone movement,
# at every exported pose, keeping abdominal and fire animation identical.
def evaluated_coords():
    bpy.context.view_layer.update()
    ob=obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    return [v.co.copy() for v in ob.data.vertices]
peak=0.0
for f in range(1,F+1):
    sc.frame_set(f)
    pose=rig.pose.bones["shoulder_idle"]
    saved=pose.location.copy()
    active=evaluated_coords()
    pose.location=(0,0,0)
    baseline=evaluated_coords()
    pose.location=saved
    for i,(a,b) in enumerate(zip(active,baseline)):
        displacement=(a-b).length*256
        peak=max(peak,displacement)
        x=(i%(N+1))*512/N;y=(i//(N+1))*512/N
        if shoulder_weight(x,y)==0:
            assert displacement<0.015, ("unexpected spill",view,f,i,displacement)
    assert max((a-b).length*256 for a,b in zip(active,baseline))<0.70
assert peak>0.4, ("shoulder not moving",view,peak)
print("V6 shoulder evaluated peak pixels",view,peak)
# Check head isolation and actual peak displacement, not just keyframe values.
head_peak=0.0
for f in range(1,F+1):
    sc.frame_set(f)
    pose=rig.pose.bones["head"]
    saved=pose.location.copy()
    active=evaluated_coords()
    pose.location=(0,0,0)
    baseline=evaluated_coords()
    pose.location=saved
    for i,(a,b) in enumerate(zip(active,baseline)):
        displacement=(a-b).length*256
        head_peak=max(head_peak,displacement)
        x=(i%(N+1))*512/N;y=(i//(N+1))*512/N
        if head_weight(x,y)==0:
            assert displacement<0.015, ("head spill",view,f,i,displacement)
    assert max((a-b).length*256 for a,b in zip(active,baseline))<0.60
assert head_peak>0.4, ("head not moving",view,head_peak)
print("V7 head evaluated peak pixels",view,head_peak)
# V8 actual evaluated chest motion must stay local and not erase belly motion.
chest_peak=0.0
tail_peak=0.0
for f in range(1,F+1):
    sc.frame_set(f)
    pose=rig.pose.bones["chest_breath"]
    saved=pose.location.copy()
    active=evaluated_coords()
    pose.location=(0,0,0)
    baseline=evaluated_coords()
    pose.location=saved
    for i,(a,b) in enumerate(zip(active,baseline)):
        displacement=(a-b).length*256
        chest_peak=max(chest_peak,displacement)
        x=(i%(N+1))*512/N;y=(i//(N+1))*512/N
        if chest_weight(x,y)==0:
            assert displacement<0.015, ("chest spill",view,f,i,displacement)
    assert max((a-b).length*256 for a,b in zip(active,baseline))<2.85
    # Tail swing checked independently of its flame waves.
    bones=[rig.pose.bones[n] for n in ("tail_base","tail_tip")]
    saved=[b.rotation_quaternion.copy() for b in bones]
    active=evaluated_coords()
    for b in bones:b.rotation_quaternion=Quaternion((1,0,0,0))
    baseline=evaluated_coords()
    for b,q in zip(bones,saved):b.rotation_quaternion=q
    for i,(a,b) in enumerate(zip(active,baseline)):
        d=(a-b).length*256
        tail_peak=max(tail_peak,d)
        x=(i%(N+1))*512/N;y=(i//(N+1))*512/N
        if regions(x,y)[1]==0:
            assert d<.015,("tail spill",view,f,i,d)
assert chest_peak>0.8,("chest not moving",view,chest_peak)
assert 2.0<tail_peak<15.0,("tail amplitude",view,tail_peak)
print("V8 measured chest / tail peak px",view,chest_peak,tail_peak)
# Orthographic camera matching source pixels.
cam_data=bpy.data.cameras.new("Sprite camera");cam_data.type="ORTHO";cam_data.ortho_scale=2
cam=bpy.data.objects.new("Sprite camera",cam_data);sc.collection.objects.link(cam);cam.location=(0,0,5);sc.camera=cam
sc.render.engine="CYCLES";sc.cycles.samples=16;sc.cycles.use_denoising=False
sc.render.resolution_x=sc.render.resolution_y=512;sc.render.resolution_percentage=100
sc.render.film_transparent=True;sc.render.image_settings.file_format="PNG";sc.render.image_settings.color_mode="RGBA"
sc.view_settings.view_transform="Standard";sc.view_settings.look="None";sc.view_settings.exposure=0;sc.view_settings.gamma=1
sc.render.fps=25;sc.render.fps_base=3.0
sc.frame_start=1;sc.frame_end=F;sc.frame_set(1)
sc.render.filepath=str(out/"frame_")
bpy.ops.wm.save_as_mainfile(filepath=str(out/("polocendre_idle_"+view+".blend")))
for f in range(1,F+1):
    sc.frame_set(f);sc.render.filepath=str(out/("frame_%03d.png"%f));bpy.ops.render.render(write_still=True)
print("DONE V8",view)
