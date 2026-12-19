"""Build the bound winter volume with Blender 4.2 (blender -b -P model/author.py)."""
import math
from pathlib import Path
import bpy
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0
out = Path(__file__).resolve().parent
scene = bpy.context.scene
def material(name, color, metal=0, rough=.62):
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*color,1)
    m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Roughness'].default_value=rough
    p.inputs['Metallic'].default_value=metal
    return m

leather=material('Morocco',(.042,.095,.073))
garnet=material('Cordovan',(.17,.032,.025))
brass=material('Burnished',(.63,.39,.143),.74,.32)
foil=material('Stamping',(.83,.58,.25),.48,.42)
pages=material('Vellum',(.78,.63,.40))
silk=material('Woven silk',(.39,.036,.03))
def pivot(name,parent=None):
    o=bpy.data.objects.new(name,None)
    scene.collection.objects.link(o)
    o.parent=parent
    return o
lid=pivot('FrontJoint')
lever=pivot('LeverJoint',lid)
lever.location=(.892,-.67,.032)
groups={}
def keep(obj,parent,mat):
    obj.parent=parent
    obj.data.materials.append(mat)
    groups.setdefault((parent,mat),[]).append(obj)
    return obj
def cube(parent,mat,center,dimensions,r):
    bpy.ops.mesh.primitive_cube_add(size=1,location=center)
    o=bpy.context.object
    o.dimensions=dimensions
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    b=o.modifiers.new('Turned edges','BEVEL');b.width=r;b.segments=4
    bpy.ops.object.modifier_apply(modifier=b.name)
    n=o.modifiers.new('Surface normals','WEIGHTED_NORMAL')
    bpy.ops.object.modifier_apply(modifier=n.name)
    return keep(o,parent,mat)
def line(parent,mat,coords,r,loop=False):
    c=bpy.data.curves.new('Tooling','CURVE');c.dimensions='3D';c.resolution_u=1
    c.bevel_depth=r;c.bevel_resolution=2
    s=c.splines.new('POLY');s.points.add(len(coords)-1)
    for p,v in zip(s.points,coords):p.co=(*v,1)
    s.use_cyclic_u=loop
    o=bpy.data.objects.new('Tooling',c);scene.collection.objects.link(o)
    return keep(o,parent,mat)
def ellipse(parent,mat,x,y,z,rx,ry,r):
    line(parent,mat,[(x+rx*math.cos(i*math.tau/96),y+ry*math.sin(i*math.tau/96),z) for i in range(96)],r,True)
def rect(parent,mat,x1,y1,x2,y2,z,r):
    line(parent,mat,[(x1,y1,z),(x2,y1,z),(x2,y2,z),(x1,y2,z)],r,True)
def label(words,y,size):
    c=bpy.data.curves.new(words,'FONT')
    font=Path('C:/Windows/Fonts/georgia.ttf')
    if font.exists(): c.font=bpy.data.fonts.load(str(font),check_existing=True)
    c.body=words;c.size=size;c.align_x='CENTER';c.resolution_u=5
    c.extrude=.00042;c.bevel_depth=.00019;c.bevel_resolution=1
    o=bpy.data.objects.new(words,c);scene.collection.objects.link(o);o.location=(.508,y,.0163 if y>-.42 else .0135)
    keep(o,lid,foil)

cube(None,leather,(.495,-.67,.012),(1.01,1.35,.028),.012)
cube(lid,leather,(.495,-.67,0),(1.01,1.35,.026),.012)
cube(None,garnet,(-.009,-.67,.065),(.051,1.346,.116),.023)
cube(lid,garnet,(.021,-.67,.004),(.064,1.343,.021),.009)
for y in (-.11,-.20,-1.14,-1.23):
    cube(None,garnet,(-.012,y,.065),(.057,.023,.12),.009)
rect(lid,foil,.071,-1.287,.952,-.052,.014,.0018)
rect(lid,foil,.081,-1.277,.942,-.062,.014,.0009)
for x,dx in ((.091,1),(.932,-1)):
    for y,dy in ((-.077,-1),(-1.26,1)):
        for t in range(6):
            a=t*.017
            line(lid,foil,[(x+a*dx,y+a*dy,.0145),(x+(a+.026)*dx,y+a*dy,.0145),(x+(a+.041)*dx,y+(a+.011)*dy,.0145)],.0018)
            line(lid,foil,[(x+a*dx,y+a*dy,.0145),(x+a*dx,y+(a+.026)*dy,.0145)],.0017)
cube(lid,garnet,(.506,-.282,.0137),(.736,.267,.0028),.0013)
rect(lid,foil,.144,-.407,.867,-.156,.016,.0012)
label('Хранитель',-.277,.125)
label('троп',-.382,.127)
label('Н О В О Г О Д Н Я Я   С К А З К А',-1.189,.031)
for rx,ry,r in ((.268,.309,.0032),(.278,.320,.0014)):
    ellipse(lid,foil,.496,-.775,.015,rx,ry,r)
# Oval miniature, with UVs limited to the stag engraving on the supplied cover.
def mesh(name,verts,faces,uvs):
    m=bpy.data.meshes.new(name);m.from_pydata(verts,[],faces);m.update()
    uv=m.uv_layers.new()
    for lp in m.loops:uv.data[lp.index].uv=uvs[lp.vertex_index]
    o=bpy.data.objects.new(name,m);scene.collection.objects.link(o)
    return o
angles=[i*math.tau/96 for i in range(96)]
circle=[(0,0)]+[(math.cos(a),math.sin(a)) for a in angles]
cameo=mesh('StagMiniature',[(.496+x*.266,-.775+y*.308,.015) for x,y in circle],
           [(0,i+1,(i+1)%96+1) for i in range(96)],[(.405+x*.245,.483+y*.191) for x,y in circle])
cameo.parent=lid
# Transfer the original gilded tooling to narrow inlaid strips around the new binding.
positions=[];faces=[];atlas=[]
def strip(x0,y0,x1,y1,u0,v0,u1,v1):
    a=len(positions)
    positions.extend([(x0,y0,.014),(x1,y0,.014),(x1,y1,.014),(x0,y1,.014)])
    atlas.extend([(u0,v0),(u1,v0),(u1,v1),(u0,v1)])
    faces.append((a,a+1,a+2,a+3))
strip(.048,-1.318,.985,-1.276,.03,.004,.994,.052)
strip(.048,-.065,.985,-.017,.03,.945,.994,.995)
strip(.047,-1.276,.080,-.065,.043,.055,.098,.944)
strip(.951,-1.276,.985,-.065,.098,.055,.043,.944)
frame=mesh('GildedInlays',positions,faces,atlas)
frame.parent=lid
# Individual folded gatherings and uneven deckle catch the light along the fore-edge.
for i in range(14):
    # Short rings follow the rise from the sewn fold into the bulk of each gathering.
    verts=[];quads=[]
    for j in range(33):
        x=.006+j/32*(.963+.002*math.sin(i*3))
        fullness=.09+.91*(1-math.exp(-11*x))
        z=.028+i*.0057*fullness
        end=-1.321+.001*math.cos(i)
        verts.extend([(x,-.021,z),(x,end,z),(x,end,z+.0059*fullness),(x,-.021,z+.0059*fullness)])
        if j:
            a=(j-1)*4
            for k in range(4):quads.append((a+k,a+4+k,a+4+(k+1)%4,a+(k+1)%4))
    quads.extend([(0,1,2,3),(131,130,129,128)])
    signature=mesh('Gathering',verts,quads,[(x,1+y/1.34) for x,y,z in verts])
    keep(signature,None,pages)
cube(None,silk,(.254,-1.304,.038),(.034,.143,.003),.0014)
# Restrained brass book fastener: escutcheon, pivot barrel, open bail and keeper.
cube(lid,garnet,(.914,-.67,.019),(.169,.100,.017),.008)
cube(lid,brass,(.875,-.67,.029),(.082,.071,.011),.005)
line(lid,brass,[(.892,-.707,.032),(.892,-.633,.032)],.010)
coords=[]
for i in range(81):
    a=math.tau*i/80
    coords.append((.065*(1-math.cos(a)),.028*math.sin(a),.006+.008*(1-math.cos(a))))
line(lever,brass,coords,.0055,True)
for y in (-.695,-.645):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,radius=.0048,location=(.849,y,.035))
    keep(bpy.context.object,lid,foil)
cube(None,brass,(1.004,-.67,.094),(.013,.029,.135),.005)
cube(None,brass,(1.004,-.67,.160),(.018,.035,.012),.005)
# Regular columns let the web reader integrate curvature without stretching the sheet.
nx,ny=48,16
uv=[(i/nx,j/ny) for j in range(ny+1) for i in range(nx+1)]
face=[]
for j in range(ny):
    for i in range(nx):
        a=j*(nx+1)+i
        face.append((a,a+1,a+nx+2,a+nx+1))
mesh('BoundLeaf',[(.959*u,-1.314+1.288*v,0) for u,v in uv],face,uv)
# Batch static tooling per joint/material. Keep origins at each mechanical pivot.
for (parent,mat),objects in groups.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects:o.select_set(True)
    bpy.context.view_layer.objects.active=objects[0]
    bpy.ops.object.convert(target='MESH')
    bpy.ops.object.join()
    o=bpy.context.object
    bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    o.name=(parent.name if parent else 'Binding')+'_'+mat.name
lid.location.z=.144
bpy.ops.wm.save_as_mainfile(filepath=str(out/'winter-volume.blend'))
bpy.ops.export_scene.gltf(filepath=str(out/'winter-volume.glb'),export_yup=False)
