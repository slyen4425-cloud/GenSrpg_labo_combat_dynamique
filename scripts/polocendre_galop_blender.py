"""Blender layered gallop prototype: official Polocendre face/dos; idle unchanged.
Usage: blender -b -t 4 --python scripts/polocendre_galop_blender.py -- FACE_OR_DOS INPUT_PNG OUTPUT_DIR
"""
import bpy, math, sys, os
import numpy as np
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

# Separate transparent texture masks for each limb. The belly and all
# overlapping upper armor are a separate torso layer above the limbs.
# These hand-traced polygons refer to the unmodified official 512px sprite.
if view=="face":
    polygons={
      "front_R":[(91,258),(140,258),(151,299),(145,343),(131,383),(143,418),(123,462),(53,465),(55,428),(78,378),(91,340),(85,306)],
      "front_L":[(169,258),(237,256),(245,293),(229,325),(226,370),(241,426),(232,481),(149,483),(149,429),(170,380),(164,339),(169,303)],
      "hind_R":[(246,277),(316,269),(325,297),(314,343),(302,368),(323,418),(306,455),(236,455),(235,418),(252,376),(263,345),(241,314)],
      "hind_L":[(310,243),(368,244),(389,273),(390,307),(412,352),(449,407),(453,463),(362,463),(350,422),(354,375),(334,346),(315,316)]
    }
    outline=[(0,294),(80,302),(112,314),(139,316),(171,306),(199,292),(229,304),(260,316),(283,318),(309,302),(338,306),(362,311),(389,301),(512,292)]
    tailpoly=[(350,204),(390,174),(445,185),(480,221),(478,267),(450,304),(396,306),(382,263)]
else:
    polygons={
      "hind_L":[(151,262),(205,258),(211,300),(188,341),(177,379),(185,421),(169,477),(99,477),(97,429),(119,382),(126,349),(141,325)],
      "hind_R":[(208,262),(275,263),(286,301),(275,348),(273,392),(295,445),(292,490),(201,490),(199,445),(221,398),(211,345)],
      "front_L":[(276,260),(319,261),(333,294),(321,335),(318,377),(325,418),(318,453),(268,453),(263,422),(274,380),(278,348),(273,303)],
      "front_R":[(332,252),(395,250),(401,290),(388,333),(393,374),(414,422),(415,467),(327,467),(324,426),(342,382),(334,344),(335,302)]
    }
    outline=[(0,280),(108,294),(149,314),(174,316),(205,307),(235,308),(263,304),(288,297),(320,293),(346,303),(376,307),(410,298),(512,285)]
    tailpoly=[(59,256),(92,215),(148,193),(188,211),(179,270),(153,307),(124,347),(111,385),(63,376),(48,330)]
# Anatomical labels and occlusion order: distant limbs first.
order=["hind_R","front_R","hind_L","front_L"] if view=="face" else ["hind_L","front_L","hind_R","front_R"]
Y,X=np.mgrid[0:512,0:512].astype(np.float32)
def poly_mask(poly, feather=1.5):
    inside=np.zeros(X.shape,dtype=bool)
    distance=np.full(X.shape,1e9,dtype=np.float32)
    for i,(ax,ay) in enumerate(poly):
        bx,by=poly[(i+1)%len(poly)]
        inside ^= ((ay>Y)!=(by>Y)) & (X<(bx-ax)*(Y-ay)/(by-ay+1e-12)+ax)
        dx,dy=bx-ax,by-ay
        u=np.clip(((X-ax)*dx+(Y-ay)*dy)/(dx*dx+dy*dy),0,1)
        distance=np.minimum(distance,np.hypot(X-ax-u*dx,Y-ay-u*dy))
    signed=np.where(inside,distance,-distance)
    return np.clip(.5+signed/(2*feather),0,1).astype(np.float32)
def smooth(a,b,x):
    t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)
def oval(x,y,cx,cy,rx,ry):
    return 1-smooth(.2,1,math.hypot((x-cx)/rx,(y-cy)/ry))
def rectmask(x,y,x0,y0,x1,y1,feather=10):
    return 1-smooth(0,feather,math.hypot(max(x0-x,0,x-x1),max(y0-y,0,y-y1)))
tail_mask=poly_mask(tailpoly)
cut=np.interp(np.arange(512),[a for a,b in outline],[b for a,b in outline])
body_mask=np.maximum(np.clip((cut[None,:]-Y+2)/4,0,1),tail_mask)
# Partition leg masks in visible overlap. Upper leg roots overlap under
# the body, while no tail pixels are duplicated on a moving hind limb.
leg_masks={n:poly_mask(polygons[n])*(1-tail_mask) for n in order}
for i,n in enumerate(order):
    for nearer in order[i+1:]:
        leg_masks[n]*=(1-leg_masks[nearer])
original=bpy.data.images.load(source);original.pack()
def material(name,mask):
    mi=bpy.data.images.new(name+" alpha",width=512,height=512,alpha=True,float_buffer=True)
    mi.colorspace_settings.name="Non-Color"
    rgba=np.ones((512,512,4),dtype=np.float32)
    rgba[:,:,:3]=mask[::-1,:,None]
    mi.pixels.foreach_set(rgba.ravel());mi.pack()
    m=bpy.data.materials.new(name);m.use_nodes=True
    nd=m.node_tree.nodes;nd.clear();lk=m.node_tree.links
    tx=nd.new("ShaderNodeTexImage");tx.image=original;tx.interpolation="Linear";tx.extension="CLIP"
    mt=nd.new("ShaderNodeTexImage");mt.image=mi;mt.interpolation="Linear";mt.extension="CLIP"
    mult=nd.new("ShaderNodeMath");mult.operation="MULTIPLY"
    lk.new(tx.outputs["Alpha"],mult.inputs[0]);lk.new(mt.outputs["Color"],mult.inputs[1])
    em=nd.new("ShaderNodeEmission");tr=nd.new("ShaderNodeBsdfTransparent");mx=nd.new("ShaderNodeMixShader");end=nd.new("ShaderNodeOutputMaterial")
    lk.new(tx.outputs["Color"],em.inputs["Color"]);lk.new(mult.outputs[0],mx.inputs[0]);lk.new(tr.outputs[0],mx.inputs[1]);lk.new(em.outputs[0],mx.inputs[2]);lk.new(mx.outputs[0],end.inputs["Surface"])
    return m
def mesh_layer(name,mask,z,bounds,weights,step=4):
    x0,y0,x1,y1=bounds
    xs=list(range(x0,x1,step))+[x1];ys=list(range(y0,y1,step))+[y1]
    xy=[(x,y) for y in ys for x in xs];w=len(xs)
    v=[(xyz(p)[0],xyz(p)[1],z) for p in xy]
    fs=[(j*w+i,(j+1)*w+i,(j+1)*w+i+1,j*w+i+1) for j in range(len(ys)-1) for i in range(w-1)]
    me=bpy.data.meshes.new(name);me.from_pydata(v,[],fs);me.update()
    ob=bpy.data.objects.new(name,me);sc.collection.objects.link(ob)
    uv=me.uv_layers.new()
    for poly in me.polygons:
        for li in poly.loop_indices:
            x,y=xy[me.loops[li].vertex_index]
            uv.data[li].uv=(x/512,1-y/512)
    ob.data.materials.append(material(name,mask))
    groups={}
    for i,(x,y) in enumerate(xy):
        for n,value in weights(x,y).items():
            if value<=1e-7:continue
            if n not in groups:groups[n]=ob.vertex_groups.new(name=n)
            groups[n].add([i],value,"REPLACE")
    mod=ob.modifiers.new("Anatomical armature","ARMATURE");mod.object=rig;mod.use_deform_preserve_volume=False
    return ob,xy,v
def limb_weights(name,x,y):
    # Joint bands only. Broad stone greaves and hooves follow their own
    # rigid bone; no skinning to neighboring leg or body pixels.
    ky=points[name+"_lower"][0][1];ay=points[name+"_hoof"][0][1]
    lo=smooth(ky-10,ky+10,y);ho=smooth(ay-9,ay+9,y)
    return {name+"_upper":1-lo,name+"_lower":lo*(1-ho),name+"_hoof":lo*ho}
for i,n in enumerate(order):
    p=polygons[n]
    bounds=(max(0,min(x for x,y in p)-5),max(0,min(y for x,y in p)-5),min(512,max(x for x,y in p)+5),min(512,max(y for x,y in p)+5))
    mesh_layer("Isolated "+n,leg_masks[n],.006+i*.005,bounds,lambda x,y,n=n:limb_weights(n,x,y))
def body_weights(x,y):
    if view=="face":
        head=rectmask(x,y,87,42,183,181,23)*(1-smooth(172,216,y))
        neck=oval(x,y,174,177,70,89)*(1-smooth(215,251,y))
        tail=smooth(353,393,x)*oval(x,y,422,238,91,92)
        tip=smooth(410,450,x)
    else:
        head=rectmask(x,y,275,37,390,150,22)*(1-smooth(148,200,y))
        neck=oval(x,y,320,154,77,92)*(1-smooth(195,241,y))
        tail=(1-smooth(138,183,x))*oval(x,y,111,279,115,125)
        tip=1-smooth(76,132,x)
    head*=1-tail;neck*=1-max(head,tail)
    w={"head":head,"neck":neck,"tail_base":tail*(1-tip),"tail_tip":tail*tip}
    total=sum(w.values())
    if total>1:w={n:v/total for n,v in w.items()}
    w["root"]=max(0,1-sum(w.values()))
    return w
body,xy,verts=mesh_layer("Torso and rigid armor",body_mask,.04,(0,0,512,512),body_weights)
# Independent traveling fire waves on the torso layer, as in the
# approved idle, with exclusion masks for the ears.
def fire_mask(x,y):
    if view=="face":
        ear=max(rectmask(x,y,89,51,119,102),rectmask(x,y,145,48,178,101))
        mane=max(oval(x,y,174,42,92,42)*(1-smooth(67,89,y)),oval(x,y,238,119,48,78)*smooth(190,219,x)*(1-smooth(171,191,y)))
        tail=oval(x,y,442,254,36,49)*smooth(400,426,x)
    else:
        ear=max(rectmask(x,y,273,44,309,89),rectmask(x,y,354,35,389,93))
        mane=max(oval(x,y,310,47,81,44)*(1-smooth(339,355,x)),oval(x,y,262,123,54,76)*(1-smooth(305,326,x))*(1-smooth(166,185,y)))
        tail=oval(x,y,92,310,52,79)*(1-smooth(111,157,x))
    return mane*(1-ear)+.75*tail
body.shape_key_add(name="Basis",from_mix=False)
firekeys=[]
for harmonic,ax,ay,wavelength in ((2,4.0,2.4,65),(3,2.1,1.3,41)):
    for phase in ("sin","cos"):
        key=body.shape_key_add(name=f"Gallop fire {harmonic} {phase}",from_mix=False);key.slider_min=-1;key.slider_max=1
        for i,((x,y),v) in enumerate(zip(xy,verts)):
            w=fire_mask(x,y)
            if w<1e-7:continue
            p=2*math.pi*y/wavelength+.032*x
            fn=math.cos if phase=="sin" else math.sin
            key.data[i].co=Vector(v)+Vector((ax*w*fn(p)/256,-ay*w*fn(p+1.15)/256,0))
        firekeys.append((key,harmonic,phase))
# A 4-beat transverse gallop: hind R, hind L, front R, front L,
# followed by a genuine all-feet airborne interval. Each limb's target
# drives its upper and lower bone via a two-link analytic IK solution.
F=16;MS=70
direction=-1 if view=="face" else 1
offset={"hind_R":0.0,"hind_L":.12,"front_R":.39,"front_L":.52}
duty=.29
def rotate(v,a):
    c,s=math.cos(a),math.sin(a);return Vector((c*v.x-s*v.y,s*v.x+c*v.y))
def V(p):return Vector(p)
def ang(v):return math.atan2(v.y,v.x)
def wrap(a):return math.atan2(math.sin(a),math.cos(a))
def zrot(b,a):
    axis=b.bone.matrix_local.to_3x3().inverted()@Vector((0,0,1))
    b.rotation_mode="QUATERNION";b.rotation_quaternion=Quaternion(axis,a)
def pose(n,screen_angle=0,delta=(0,0)):
    b=rig.pose.bones[n];zrot(b,-screen_angle);b.scale=(1,1,1)
    b.location=b.bone.matrix_local.to_3x3().inverted()@Vector((delta[0]/256,-delta[1]/256,0))
def keys(f):
    for b in rig.pose.bones:
        b.keyframe_insert(data_path="location",frame=f)
        b.keyframe_insert(data_path="rotation_quaternion",frame=f)
        b.keyframe_insert(data_path="scale",frame=f)
root=V(points["root"][0])
suspensions=0;contact_counts=[];motions={n:[] for n in order};reach_errors=[]
for f in range(1,F+2):
    cycle=(f-1)/F;t=2*math.pi*cycle
    # Weight is carried by the legs: measured modest vertical travel
    # and pitch follow support/suspension, not a scale of the sprite.
    phase={n:(cycle-offset[n])%1 for n in order}
    contacts=[n for n,p in phase.items() if p<duty]
    if f<=F:
        contact_counts.append(len(contacts))
        suspensions+=not contacts
    airborne=max(0,math.sin(math.pi*((cycle-.81)/.19))) if .81<cycle<1 else 0
    rise=-3.0-6.0*airborne+3.0*math.cos(t-.4)
    pitch=direction*.032*math.sin(t-.5)
    delta=Vector((0,rise))
    for n in points:pose(n)
    pose("root",pitch,delta)
    pose("neck",direction*.035*math.sin(t-.75))
    pose("head",-direction*.022*math.sin(t-.75))
    pose("tail_base",direction*(.055+.065*math.sin(t-1.0)))
    pose("tail_tip",direction*.065*math.sin(t-1.75))
    for n,p in phase.items():
        h=V(points[n+"_upper"][0]);k0=V(points[n+"_lower"][0]);a0=V(points[n+"_hoof"][0])
        l1=(k0-h).length;l2=(a0-k0).length
        stride=31 if n.startswith("front") else 35
        if p<duty:
            s=p/duty;dx=stride*(1-2*s);lift=0;toe=0
        else:
            s=(p-duty)/(1-duty)
            # Swing trajectory is continuous through takeoff and landing.
            u=s*s*(3-2*s)
            dx=stride*(2*u-1);lift=(48 if n.startswith("front") else 43)*math.sin(math.pi*s)**1.35
            toe=direction*.32*math.sin(math.pi*s)
        world_target=a0+Vector((direction*dx,-lift))
        target=root+rotate(world_target-root-delta,-pitch)
        d=target-h;d0=d.length;unit=d.normalized()
        dlen=max(abs(l1-l2)+.5,min(l1+l2-.8,d0))
        along=(l1*l1-l2*l2+dlen*dlen)/(2*dlen)
        height=math.sqrt(max(0,l1*l1-along*along))
        perp=Vector((-unit.y,unit.x))
        # Fore carpus folds with knee forward; hind hock folds rearward.
        side=-direction if n.startswith("front") else direction
        k=h+unit*along+perp*height*side
        ankle=h+unit*dlen
        upper=wrap(ang(k-h)-ang(k0-h))
        lower=wrap(ang(ankle-k)-ang(a0-k0)-upper)
        hoof=wrap(toe-pitch-upper-lower)
        pose(n+"_upper",upper);pose(n+"_lower",lower);pose(n+"_hoof",hoof)
        if f<=F:
            motions[n].append(root+rotate(ankle-root,pitch)+delta)
            if p<duty:reach_errors.append(abs(dlen-d0))
    for key,harmonic,phase_name in firekeys:
        key.value=(math.sin if phase_name=="sin" else math.cos)(harmonic*t)
        key.keyframe_insert(data_path="value",frame=f)
    keys(f)
assert suspensions>=2,("no suspension",contact_counts)
for n,ps in motions.items():
    horizontal=max(p.x for p in ps)-min(p.x for p in ps)
    vertical=max(p.y for p in ps)-min(p.y for p in ps)
    assert horizontal>25 and vertical>25,(n,horizontal,vertical)
    print("Gait target range",view,n,round(horizontal,2),round(vertical,2))
print("Gait contact counts",view,contact_counts,"suspension frames",suspensions,"max stance target clamp",max(reach_errors,default=0))
# True 512x512 transparent Blender rendering; no generated replacement images.
cam_data=bpy.data.cameras.new("Sprite camera");cam_data.type="ORTHO";cam_data.ortho_scale=2
cam=bpy.data.objects.new("Sprite camera",cam_data);sc.collection.objects.link(cam);cam.location=(0,0,5);sc.camera=cam
sc.render.engine="CYCLES";sc.cycles.samples=16;sc.cycles.use_denoising=False
sc.render.resolution_x=sc.render.resolution_y=512;sc.render.resolution_percentage=100
sc.render.film_transparent=True;sc.render.image_settings.file_format="PNG";sc.render.image_settings.color_mode="RGBA"
sc.view_settings.view_transform="Standard";sc.view_settings.look="None";sc.view_settings.exposure=0;sc.view_settings.gamma=1
sc.render.fps=100;sc.render.fps_base=7
sc.frame_start=1;sc.frame_end=F;sc.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=str(out/("polocendre_galop_"+view+".blend")))
for f in range(1,F+1):
    sc.frame_set(f);sc.render.filepath=str(out/("frame_%03d.png"%f));bpy.ops.render.render(write_still=True)
print("DONE GALOP V1",view)
