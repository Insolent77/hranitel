"""Rebuild with Blender 4.2: blender -b -P model/author.py."""
import bpy, math
from pathlib import Path
from mathutils import Quaternion

out = Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = 30
scene.frame_start, scene.frame_end = 1, 120

def pivot(name):
    obj = bpy.data.objects.new(name, None)
    scene.collection.objects.link(obj)
    return obj

def rotate(obj, keys):
    obj.rotation_mode = 'QUATERNION'
    for frame, degrees in keys:
        obj.rotation_quaternion = Quaternion((0, -1, 0), math.radians(degrees))
        obj.keyframe_insert(data_path='rotation_quaternion', frame=frame)
    for curve in obj.animation_data.action.fcurves:
        for key in curve.keyframe_points:
            key.handle_left_type = key.handle_right_type = 'AUTO_CLAMPED'

hinge = pivot('CoverHinge')
rotate(hinge, [(1,0),(12,2),(27,17),(48,65),(66,108),(87,159),(105,178),(120,180)])
bpy.ops.mesh.primitive_cube_add(size=1, location=(.5,-.67,-.007))
board=bpy.context.object
board.name='LeatherBoard'
board.dimensions=(1,1.34,.014)
bpy.ops.object.transform_apply(location=True,rotation=False,scale=True)
board.parent=hinge
bevel=board.modifiers.new('Rounded leather edges','BEVEL')
bevel.width=.004;bevel.segments=4
bpy.ops.object.modifier_apply(modifier=bevel.name)
uv=board.data.uv_layers.active
for lp in board.data.loops:
    p=board.data.vertices[lp.vertex_index].co
    uv.data[lp.index].uv=(p.x,1+p.y/1.34)
mat=bpy.data.materials.new('Oxblood leather')
mat.diffuse_color=(.18,.042,.022,1)
board.data.materials.append(mat)

# Solid clasp components share the board's coordinates; its long pin runs
# parallel to the spine. The recessed leather backing covers the photo hardware.
def finish_part(name, bevel_width=0):
    obj = bpy.context.object
    obj.name = name
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    if bevel_width:
        mod = obj.modifiers.new('Hand-rounded edges', 'BEVEL')
        mod.width, mod.segments = bevel_width, 4
        bpy.ops.object.modifier_apply(modifier=mod.name)
    for poly in obj.data.polygons:
        poly.use_smooth = True
    mod = obj.modifiers.new('Face normals', 'WEIGHTED_NORMAL')
    bpy.ops.object.modifier_apply(modifier=mod.name)
    return obj

def slab(name, x, y, z, width, height, depth, bevel_width):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x,y,z))
    bpy.context.object.dimensions = (width,height,depth)
    return finish_part(name, bevel_width)

def plaque(name, outline, z, depth, bevel_width):
    count = len(outline)
    verts = [(x,y,h) for h in (z,z+depth) for x,y in outline]
    faces = [tuple(reversed(range(count))),tuple(range(count,count*2))]
    faces += [(i,(i+1)%count,(i+1)%count+count,i+count) for i in range(count)]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    obj = bpy.data.objects.new(name,mesh)
    scene.collection.objects.link(obj)
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    return finish_part(name, bevel_width)

outline = [(1,-.855),(.856,-.855),(.823,-.826),(.761,-.826),
           (.726,-.783),(.667,-.735),(.651,-.667),(.668,-.604),
           (.731,-.553),(.768,-.514),(.827,-.514),(.859,-.536),(1,-.536)]
plaque('LeatherMount', list(reversed(outline)), .001,.013,.005)
slab('HingePlate',.831,-.678,.022,.107,.166,.017,.007)
bpy.ops.mesh.primitive_cylinder_add(vertices=40,radius=.016,depth=.142,
    location=(.848,-.678,.046),rotation=(math.pi/2,0,0))
finish_part('HingePin',.002)
# Closed oval bail with a slight crown, pivoted at its inboard end.
bpy.ops.mesh.primitive_torus_add(major_segments=64,minor_segments=12,
    major_radius=1,minor_radius=.135,location=(.935,-.678,.052))
obj=bpy.context.object
obj.scale=(.091,.055,.069)
finish_part('SwingBail')
for i, y in enumerate((-.740,-.616)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,
        radius=1,location=(.797,y,.031))
    bpy.context.object.scale=(.009,.009,.005)
    finish_part('Stud'+str(i))
slab('EdgeKeeper',1.004,-.678,.079,.023,.057,.146,.008)
slab('KeeperHead',1.004,-.678,.155,.040,.072,.020,.008)
rotate(pivot('BrassLatch'),[(1,0),(5,0),(14,18),(23,33),(35,30),(120,30)])
for j in range(3):
    rotate(pivot('Flyleaf'+str(j)),[(1,0),(18,1),(43,25-j*5),(64,74-j*15),
           (74+j*2,85-j*17),(94-j*3,45-j*14),(109-j*4,4),(118-j*3,0),(120,0)])
dolly=pivot('CameraTravel')
for frame,amount in [(1,0),(16,.025),(42,.22),(74,.63),(101,.94),(120,1)]:
    dolly.location.x=amount;dolly.keyframe_insert(data_path='location',frame=frame)
scene.frame_set(1)
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(out/'opening.blend'))
bpy.ops.export_scene.gltf(filepath=str(out/'opening.glb'),export_yup=False,
                          export_animations=True, export_force_sampling=True)
