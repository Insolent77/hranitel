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
rotate(pivot('BrassLatch'),[(1,0),(5,0),(14,18),(23,33),(35,30),(120,30)])
for j in range(3):
    rotate(pivot('Flyleaf'+str(j)),[(1,0),(18,1),(43,25-j*5),(64,74-j*15),
           (74+j*2,85-j*17),(94-j*3,45-j*14),(109-j*4,4),(118-j*3,0),(120,0)])
dolly=pivot('CameraTravel')
for frame,amount in [(1,0),(16,.025),(42,.22),(74,.63),(101,.94),(120,1)]:
    dolly.location.x=amount;dolly.keyframe_insert(data_path='location',frame=frame)
scene.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'opening.blend'))
bpy.ops.export_scene.gltf(filepath=str(out/'opening.glb'),export_yup=False,
                          export_animations=True, export_force_sampling=True)
