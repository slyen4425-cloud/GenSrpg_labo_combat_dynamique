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
        "root":((260,300),(260,250)), "thorax":((265,285),(200,228)),
        "neck":((205,230),(151,137)), "head":((151,137),(119,174)),
        "mane_low":((205,217),(232,151)), "mane_high":((232,151),(172,45)),
        "tail_base":((353,230),(400,221)), "tail_tip":((400,221),(449,277)),
        "front_R_upper":((118,270),(111,336)), "front_R_lower":((111,336),(87,416)), "front_R_hoof":((87,416),(87,456)),
        "front_L_upper":((207,270),(200,345)), "front_L_lower":((200,345),(186,431)), "front_L_hoof":((186,431),(186,470)),
        "hind_R_upper":((296,282),(283,342)), "hind_R_lower":((283,342),(277,407)), "hind_R_hoof":((277,407),(267,447)),
        "hind_L_upper":((355,271),(385,348)), "hind_L_lower":((385,348),(408,421)), "hind_L_hoof":((408,421),(411,458)),
    }
else:
    points = {
        "root":((255,300),(255,250)), "thorax":((265,285),(322,231)),
        "neck":((320,231),(340,125)), "head":((340,125),(365,148)),
        "mane_low":((310,217),(282,147)), "mane_high":((282,147),(311,46)),
        "tail_base":((204,227),(148,249)), "tail_tip":((148,249),(79,350)),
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
N=64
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
names=[n for n in points if n!="root"]
groups={n:obj.vertex_groups.new(name=n) for n in points}
for idx in range(len(verts)):
    x=(idx%(N+1))*512/N;y=(idx//(N+1))*512/N
    w={}
    for n in names:
        d=dist((x,y),*points[n])
        isleg=n.startswith(("front_","hind_"))
        sig=26 if isleg else 43 if n=="thorax" else 30
        v=math.exp(-0.5*(d/sig)**2)
        if isleg: v*=smooth(255,330,y)
        elif n.startswith("tail"):
            v*=smooth(325,390,x) if view=="face" else (1-smooth(125,215,x))
        elif n.startswith("mane"):
            v*=1-smooth(205,265,y)
        elif n in ("head","neck"):
            v*=1-smooth(215,285,y)
        elif n=="thorax": v*=1-smooth(325,400,y)
        w[n]=v
    # Lower legs and hoof pixels remain absolutely still. Root blend also
    # suppresses accidental motion outside head, body and tail.
    if y>=390:
        w={n:v for n,v in w.items() if n.startswith(("front_","hind_"))}
    w["root"]=0.07+0.35*smooth(340,410,y)
    top=sorted(w,key=w.get,reverse=True)[:4];total=sum(w[n] for n in top)
    for n in top:
        if w[n]>0:groups[n].add([idx],w[n]/total,"REPLACE")
mod=obj.modifiers.new("Anatomical armature","ARMATURE");mod.object=rig;mod.use_deform_preserve_volume=False
# 16 poses, 120ms each; frame 17 equals frame 1 but isn't exported.
F=16
def zrot(b,angle):
    axis=b.bone.matrix_local.to_3x3().inverted()@Vector((0,0,1))
    b.rotation_mode="QUATERNION";b.rotation_quaternion=Quaternion(axis,angle)
for f in range(1,F+2):
    t=2*math.pi*(f-1)/F
    wave=math.sin(t)
    for b in rig.pose.bones:
        n=b.name
        a={"neck":0.012*wave,"head":-0.017*math.sin(t+.3),
           "mane_low":.025*math.sin(t-.5),"mane_high":.038*math.sin(t-1),
           "tail_base":.028*math.sin(t-.6),"tail_tip":.045*math.sin(t-1.2)}.get(n,0)
        if view=="dos":a=-a
        zrot(b,a)
        b.scale=(1+.012*wave,1+.006*wave,1) if n=="thorax" else (1,1,1)
        b.keyframe_insert(data_path="rotation_quaternion",frame=f)
        b.keyframe_insert(data_path="scale",frame=f)
# Orthographic camera matching source pixels.
cam_data=bpy.data.cameras.new("Sprite camera");cam_data.type="ORTHO";cam_data.ortho_scale=2
cam=bpy.data.objects.new("Sprite camera",cam_data);sc.collection.objects.link(cam);cam.location=(0,0,5);sc.camera=cam
sc.render.engine="CYCLES";sc.cycles.samples=4;sc.cycles.use_denoising=False
sc.render.resolution_x=sc.render.resolution_y=512;sc.render.resolution_percentage=100
sc.render.film_transparent=True;sc.render.image_settings.file_format="PNG";sc.render.image_settings.color_mode="RGBA"
sc.view_settings.view_transform="Standard";sc.view_settings.look="None";sc.view_settings.exposure=0;sc.view_settings.gamma=1
sc.render.fps=25;sc.render.fps_base=3.0
sc.frame_start=1;sc.frame_end=F;sc.frame_set(1)
sc.render.filepath=str(out/"frame_")
bpy.ops.wm.save_as_mainfile(filepath=str(out/("polocendre_idle_"+view+".blend")))
for f in range(1,F+1):
    sc.frame_set(f);sc.render.filepath=str(out/("frame_%03d.png"%f));bpy.ops.render.render(write_still=True)
print("DONE",view)
