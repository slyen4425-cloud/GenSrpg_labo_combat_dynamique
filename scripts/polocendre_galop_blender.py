"""Blender layered gallop prototype: official Polocendre face/dos; idle unchanged.
Usage: blender -b -t 4 --python scripts/polocendre_galop_blender.py -- FACE_OR_DOS INPUT_PNG OUTPUT_DIR
"""
import bpy, math, sys, os
import numpy as np
from PIL import Image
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
    outline=[(0,270),(87,264),(100,282),(118,295),(142,305),(153,294),(164,283),(177,278),(211,278),(231,273),(242,285),(251,302),(269,315),(286,316),(300,304),(313,288),(329,280),(348,285),(368,294),(382,278),(512,270)]
    tailpoly=[(350,204),(390,174),(445,185),(480,221),(478,267),(450,304),(396,306),(382,263)]
else:
    polygons={
      "hind_L":[(151,262),(205,258),(211,300),(188,341),(177,379),(185,421),(169,477),(99,477),(97,429),(119,382),(126,349),(141,325)],
      "hind_R":[(208,262),(275,263),(286,301),(275,348),(273,392),(295,445),(292,490),(201,490),(199,445),(221,398),(211,345)],
      "front_L":[(276,260),(319,261),(333,294),(321,335),(318,377),(325,418),(318,453),(268,453),(263,422),(274,380),(278,348),(273,303)],
      "front_R":[(332,252),(395,250),(401,290),(388,333),(393,374),(414,422),(415,467),(327,467),(324,426),(342,382),(334,344),(335,302)]
    }
    outline=[(0,275),(108,278),(141,289),(157,304),(178,310),(194,293),(210,281),(229,291),(248,305),(266,305),(279,290),(300,296),(322,286),(341,280),(360,283),(379,278),(410,265),(512,265)]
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

# V2: rebuild the missing skin underneath the armor and around every
# attachment. This is supplementary material, not a crop-only puppet.
# The historical Polocendre movement drawings are donor texture sources
# for its own red fur, not replacement rendered poses or Raiiven pixels.
original=bpy.data.images.load(source);original.pack()
master=np.asarray(Image.open(source).convert("RGBA"),dtype=np.float32)/255
src_alpha=master[:,:,3]
atlas_path=Path.cwd()/"assets/library/capture/creatures/cheval-de-feu/animations"/("movement-opponent.webp" if view=="face" else "movement-player.webp")
atlas=np.asarray(Image.open(atlas_path).convert("RGBA"),dtype=np.float32)/255
assert atlas.shape[0]==512 and atlas.shape[1]%512==0,atlas.shape
def choose_fur():
    best=None
    for f in range(atlas.shape[1]//512):
        a=atlas[:,f*512:(f+1)*512,:]
        for y in range(225,336,7):
            for x in range(100,376,7):
                p=a[y:y+24,x:x+24,:]
                r,g,b=p[:,:,0],p[:,:,1],p[:,:,2]
                fur=(r>1.3*g)&(g>1.08*b)&(r>.23)&(r<.93)&(g<.60)
                opaque=float((p[:,:,3]>.97).mean())
                if opaque<.97:continue
                score=float(fur.mean())+min(.12,float(r.std()))
                if best is None or score>best[0]:best=(score,p[:,:,:3].copy(),f,x,y)
    assert best is not None,("no opaque donor fur",view)
    print("V2 supplemental fur donor",view,best[2:])
    return best[1]
donor=choose_fur()
texdir=Path(source).parent/("galop_v2_materials_"+view)
texdir.mkdir(exist_ok=True)
def ellipse(cx,cy,rx,ry):
    d=np.sqrt(((X-cx)/rx)**2+((Y-cy)/ry)**2)
    return np.clip((1-d)*min(rx,ry)+.5,0,1)
def capsule(a,b,r0,r1):
    ax,ay=a;bx,by=b;dx=bx-ax;dy=by-ay
    u=np.clip(((X-ax)*dx+(Y-ay)*dy)/(dx*dx+dy*dy),0,1)
    r=r0+(r1-r0)*u
    d=np.hypot(X-ax-u*dx,Y-ay-u*dy)
    return np.clip(r-d+.5,0,1)
def mirror_index(a,n):
    t=np.mod(a,2*n-2)
    return np.where(t<n,t,2*n-2-t).astype(int)
def reconstruct(name,visible_mask,extension,seed=0):
    # Source pixels retain their original colors. Rebuild only the newly
    # exposed area, using a local color-continuation band plus donor fur.
    old=np.clip(visible_mask*src_alpha,0,1)
    alpha=np.maximum(old,extension)
    yy,xx=np.where(alpha>.001)
    assert len(xx)>0,name
    x0=max(0,int(xx.min())-3);x1=min(512,int(xx.max())+4)
    y0=max(0,int(yy.min())-3);y1=min(512,int(yy.max())+4)
    sl=(slice(y0,y1),slice(x0,x1))
    original_rgb=master[sl][:,:,:3].copy()
    old_local=old[sl];target=alpha[sl]
    known=old_local>.94
    valid=known.copy()
    rgb=original_rgb.copy()
    distance=np.zeros(valid.shape,np.float32)
    # Propagate the nearest actual edge color into hidden tissue, with
    # symmetric averaging rather than hard copied rectangular seams.
    for step in range(1,65):
        missing=(target>.001)&~valid
        if not missing.any():break
        total=np.zeros_like(rgb);count=np.zeros_like(target)
        for dy,dx in ((-1,0),(1,0),(0,-1),(0,1),(-1,-1),(-1,1),(1,-1),(1,1)):
            vv=np.roll(valid,(dy,dx),(0,1))
            if dy>0:vv[:dy,:]=False
            if dy<0:vv[dy:,:]=False
            if dx>0:vv[:,:dx]=False
            if dx<0:vv[:,dx:]=False
            total+=np.roll(rgb,(dy,dx),(0,1))*vv[:,:,None]
            count+=vv
        new=missing&(count>0)
        if not new.any():break
        rgb[new]=total[new]/count[new,None]
        distance[new]=step
        valid|=new
    py=mirror_index(np.arange(y0,y1)+seed*7,donor.shape[0])
    px=mirror_index(np.arange(x0,x1)+seed*11,donor.shape[1])
    tile=donor[py[:,None],px[None,:]]
    if known.any():
        # Match the hue/value of the local surface, not the whole sprite.
        sample=original_rgb[known]
        red=(sample[:,0]>1.22*sample[:,1])&(sample[:,1]>sample[:,2]*1.05)
        target_color=np.median(sample[red] if red.sum()>20 else sample,axis=0)
    else:target_color=np.median(donor.reshape(-1,3),axis=0)
    donor_color=np.median(donor.reshape(-1,3),axis=0)
    tile=np.clip(target_color+(tile-donor_color)*.8,0,1)
    missing=(target>0)&~known
    rgb[~valid]=tile[~valid]
    blend=np.clip((distance-2)/11,0,1)*.70
    rgb=np.where(missing[:,:,None],rgb*(1-blend[:,:,None])+tile*blend[:,:,None],rgb)
    # Blend back to exact source pixels at partially transparent edges.
    src_mix=np.clip(old_local/np.maximum(target,1e-6),0,1)
    rgb=rgb*(1-src_mix[:,:,None])+original_rgb*src_mix[:,:,None]
    rgba=np.zeros((512,512,4),np.uint8)
    rgba[sl][:,:,:3]=np.uint8(np.clip(rgb,0,1)*255+.5)
    rgba[sl][:,:,3]=np.uint8(np.clip(target,0,1)*255+.5)
    newpixels=int(((alpha-old)>.25).sum())
    assert newpixels>20,("missing reconstruction",name,newpixels)
    print("V2 rebuilt textured pixels",view,name,newpixels)
    file=texdir/(name+".png");Image.fromarray(rgba,"RGBA").save(file)
    im=bpy.data.images.load(str(file));im.pack()
    return im,alpha,(x0,y0,x1-1,y1-1)
def material(name,mask,texture=None):
    m=bpy.data.materials.new(name);m.use_nodes=True
    nd=m.node_tree.nodes;nd.clear();lk=m.node_tree.links
    tx=nd.new("ShaderNodeTexImage");tx.image=texture or original;tx.interpolation="Linear";tx.extension="CLIP"
    alpha=tx.outputs["Alpha"]
    if texture is None:
        mi=bpy.data.images.new(name+" alpha",width=512,height=512,alpha=True,float_buffer=True)
        mi.colorspace_settings.name="Non-Color"
        rgba=np.ones((512,512,4),dtype=np.float32);rgba[:,:,:3]=mask[::-1,:,None]
        mi.pixels.foreach_set(rgba.ravel());mi.pack()
        mt=nd.new("ShaderNodeTexImage");mt.image=mi;mt.interpolation="Linear";mt.extension="CLIP"
        mult=nd.new("ShaderNodeMath");mult.operation="MULTIPLY"
        lk.new(alpha,mult.inputs[0]);lk.new(mt.outputs["Color"],mult.inputs[1]);alpha=mult.outputs[0]
    em=nd.new("ShaderNodeEmission");tr=nd.new("ShaderNodeBsdfTransparent");mx=nd.new("ShaderNodeMixShader");end=nd.new("ShaderNodeOutputMaterial")
    lk.new(tx.outputs["Color"],em.inputs["Color"]);lk.new(alpha,mx.inputs[0]);lk.new(tr.outputs[0],mx.inputs[1]);lk.new(em.outputs[0],mx.inputs[2]);lk.new(mx.outputs[0],end.inputs["Surface"])
    return m
def mesh_layer(name,mask,z,bounds,weights,step=4,texture=None,curve=None):
    x0,y0,x1,y1=bounds
    xs=list(range(x0,x1,step))+[x1];ys=list(range(y0,y1,step))+[y1]
    xy=[(x,y) for y in ys for x in xs];w=len(xs)
    v=[(xyz(p)[0],xyz(p)[1],z+(curve(*p) if curve else 0)) for p in xy]
    fs=[(j*w+i,(j+1)*w+i,(j+1)*w+i+1,j*w+i+1) for j in range(len(ys)-1) for i in range(w-1)]
    me=bpy.data.meshes.new(name);me.from_pydata(v,[],fs);me.update()
    ob=bpy.data.objects.new(name,me);sc.collection.objects.link(ob)
    uv=me.uv_layers.new()
    for poly in me.polygons:
        for li in poly.loop_indices:
            x,y=xy[me.loops[li].vertex_index]
            uv.data[li].uv=(x/512,1-y/512)
    ob.data.materials.append(material(name,mask,texture))
    groups={}
    for i,(x,y) in enumerate(xy):
        for n,value in weights(x,y).items():
            if value<=1e-7:continue
            if n not in groups:groups[n]=ob.vertex_groups.new(name=n)
            groups[n].add([i],value,"REPLACE")
    mod=ob.modifiers.new("Anatomical armature","ARMATURE");mod.object=rig;mod.use_deform_preserve_volume=True
    return ob,xy,v

def limb_weights(name,x,y):
    # Wide smooth bands around the flexion points, rigid hoof beyond
    # the fetlock. Each reconstructed cap follows the same skeleton.
    ky=points[name+"_lower"][0][1];ay=points[name+"_hoof"][0][1]
    lo=smooth(ky-17,ky+17,y);ho=smooth(ay-11,ay+9,y)
    return {name+"_upper":1-lo,name+"_lower":lo*(1-ho),name+"_hoof":lo*ho}
def segment_distance(x,y,a,b):
    dx=b[0]-a[0];dy=b[1]-a[1]
    u=max(0,min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)))
    return math.hypot(x-a[0]-u*dx,y-a[1]-u*dy),u
# A reconstructed underside remains behind the moving limbs, preserving
# attachment continuity and natural fur under the belly.
body_lobes=([(132,282,37,29),(211,280,38,29),(269,294,46,32),(333,276,36,31)]
            if view=="face" else [(175,273,38,32),(245,278,41,38),(303,269,41,33),(360,266,32,31)])
under=np.maximum.reduce([ellipse(*p) for p in body_lobes])
under_tex,under_alpha,under_bounds=reconstruct("underbody",body_mask*under,under,19)
mesh_layer("Reconstructed continuous underside",under_alpha,.002,under_bounds,lambda x,y:{"root":1},step=3,texture=under_tex)
for i,n in enumerate(order):
    h=np.array(points[n+"_upper"][0],np.float32)
    k=np.array(points[n+"_lower"][0],np.float32)
    ankle=np.array(points[n+"_hoof"][0],np.float32)
    direction=(k-h)/np.linalg.norm(k-h)
    hidden=h-22*direction
    front=n.startswith("front")
    # Rounded root and knee volume, with only a narrow core at the
    # shank so existing greave and hoof silhouettes stay authoritative.
    rroot=23 if front else 27;rjoint=18 if front else 20
    extension=np.maximum(capsule(hidden,k,rroot,rjoint),capsule(k,ankle,rjoint,15 if front else 17))
    extension=np.maximum(extension,ellipse(*k,rjoint,rjoint))
    tex,alpha,bounds=reconstruct(n,leg_masks[n],extension,i+1)
    def curvature(x,y,h=h,k=k,ankle=ankle,rroot=rroot,rjoint=rjoint):
        d,u=segment_distance(x,y,h,k);r=rroot+(rjoint-rroot)*u
        d2,u2=segment_distance(x,y,k,ankle);r2=rjoint+(16-rjoint)*u2
        q=min(d/max(r,1),d2/max(r2,1))
        return .006*math.sqrt(max(0,1-q*q))
    mesh_layer("Rebuilt textured limb "+n,alpha,.012+i*.017,bounds,
               lambda x,y,n=n:limb_weights(n,x,y),step=3,texture=tex,curve=curvature)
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
body,xy,verts=mesh_layer("Torso and rigid armor",body_mask,.095,(0,0,512,512),body_weights)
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
    rise=-3.0-9.0*airborne+3.0*math.cos(t-.4)
    pitch=direction*.046*math.sin(t-.5)
    delta=Vector((0,rise))
    for n in points:pose(n)
    pose("root",pitch,delta)
    pose("neck",direction*.055*math.sin(t-.75))
    pose("head",-direction*.037*math.sin(t-.75))
    pose("tail_base",direction*(.055+.065*math.sin(t-1.0)))
    pose("tail_tip",direction*.065*math.sin(t-1.75))
    for n,p in phase.items():
        h0=V(points[n+"_upper"][0]);k0=V(points[n+"_lower"][0]);a0=V(points[n+"_hoof"][0])
        l1=(k0-h0).length;l2=(a0-k0).length
        # The shoulder and hip participate in the stride; the new
        # proximal texture overlaps the torso throughout the cycle.
        front=n.startswith("front")
        limb_phase=2*math.pi*p
        shift=Vector((direction*(3.2 if front else 5.0)*math.cos(limb_phase-.35),
                      2.4*math.sin(limb_phase-.25)))
        h=h0+shift
        stride=34 if front else 38
        if n==order[0] or n==order[1]:stride*=.86
        if p<duty:
            s=p/duty;dx=stride*(1-2*s);lift=0;toe=0
        else:
            s=(p-duty)/(1-duty)
            # Swing trajectory is continuous through takeoff and landing.
            u=s*s*(3-2*s)
            dx=stride*(2*u-1);lift=(59 if n.startswith("front") else 51)*math.sin(math.pi*s)**1.55
            toe=direction*.42*math.sin(math.pi*s)
        world_target=a0+Vector((direction*dx,(-direction)*.34*dx-lift))
        world_target.y=min(world_target.y,500-(points[n+"_hoof"][1][1]-points[n+"_hoof"][0][1]))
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
        upper=wrap(ang(k-h)-ang(k0-h0))
        lower=wrap(ang(ankle-k)-ang(a0-k0)-upper)
        hoof=wrap(toe-pitch-upper-lower)
        pose(n+"_upper",upper,shift);pose(n+"_lower",lower);pose(n+"_hoof",hoof)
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
print("DONE GALOP V2",view)
