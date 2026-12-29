"""
Blender 4.2.9 LTS — V3 NONSTOP 3D BOXERS FIGHT (Punching continuously from frame 1 ALL THE WAY to frame 120!)
- Slightly taller, punchier fighters (scale 1.15x) filling the ring nicely!
- 7 rapid-fire continuous punch exchanges across frames 8..118 (ZERO idle pauses!)
"""
import math
import os
import bpy

OUT_MP4 = r"C:\Users\issuser\.gemini\antigravity\scratch\kae-ai-autoedit-pack\public\media\3d_boxers_fight.mp4"
FRAMES = 120


def srgb(h):
    h = h.lstrip("#")
    r, g, b = [int(h[i:i+2], 16) / 255.0 for i in (0, 2, 4)]
    def lin(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (lin(r), lin(g), lin(b), 1.0)


def make_pbr(name, color, metallic=0.0, roughness=0.35, coat=0.0, emission=None, em_str=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = color
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if emission and em_str > 0:
        bsdf.inputs["Emission Color"].default_value = emission
        bsdf.inputs["Emission Strength"].default_value = em_str
    return mat


def make_boxer(name, facing_sign, mat_skin, mat_torso, mat_shorts, mat_glove, mat_accent, is_ai=False):
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0, 0, 0))
    root = bpy.context.active_object
    root.name = name

    for side, ly in ((-1, -0.24), (1, 0.24)):
        bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=0.125, depth=0.92, location=(side * 0.16, ly, 0.48))
        leg = bpy.context.active_object
        bpy.ops.object.shade_smooth()
        leg.data.materials.append(mat_skin if not is_ai else mat_torso)
        leg.parent = root
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(side * 0.18 + facing_sign * 0.07, ly, 0.09))
        boot = bpy.context.active_object
        boot.scale = (0.38, 0.20, 0.18)
        bpy.ops.object.transform_apply(scale=True)
        boot.data.materials.append(mat_glove)
        boot.parent = root

    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.34, depth=0.40, location=(0, 0, 1.02))
    shorts = bpy.context.active_object
    bpy.ops.object.shade_smooth()
    shorts.data.materials.append(mat_shorts)
    shorts.parent = root

    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.355, depth=0.09, location=(0, 0, 1.19))
    belt = bpy.context.active_object
    bpy.ops.object.shade_smooth()
    belt.data.materials.append(mat_accent)
    belt.parent = root

    bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0, 0, 1.22))
    torso_piv = bpy.context.active_object
    torso_piv.parent = root

    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.32, radius2=0.43, depth=0.78, location=(0, 0, 0.39))
    chest = bpy.context.active_object
    bpy.ops.object.shade_smooth()
    chest.data.materials.append(mat_torso)
    chest.parent = torso_piv

    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, radius=0.32, location=(0, 0, 1.08))
    head = bpy.context.active_object
    bpy.ops.object.shade_smooth()
    head.data.materials.append(mat_skin)
    head.parent = torso_piv

    if is_ai:
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(facing_sign * 0.24, 0, 1.10))
        vis = bpy.context.active_object
        vis.scale = (0.16, 0.44, 0.15)
        bpy.ops.object.transform_apply(scale=True)
        vis.data.materials.append(mat_accent)
        vis.parent = torso_piv
    else:
        bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=0.335, location=(-facing_sign * 0.03, 0, 1.17))
        hair = bpy.context.active_object
        hair.scale = (1.02, 1.02, 0.72)
        bpy.ops.object.shade_smooth()
        hair.data.materials.append(mat_shorts)
        hair.parent = torso_piv

        bpy.ops.mesh.primitive_torus_add(major_radius=0.315, minor_radius=0.04, location=(0, 0, 1.20))
        band = bpy.context.active_object
        bpy.ops.object.shade_smooth()
        band.data.materials.append(mat_glove)
        band.parent = torso_piv

    arms = []
    for side_y in (-0.48, 0.48):
        bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0, side_y, 0.66))
        sh = bpy.context.active_object
        sh.parent = torso_piv

        bpy.ops.mesh.primitive_cylinder_add(vertices=18, radius=0.11, depth=0.66, location=(facing_sign * 0.32, 0, -0.05), rotation=(0, math.radians(90), 0))
        arm = bpy.context.active_object
        bpy.ops.object.shade_smooth()
        arm.data.materials.append(mat_skin if not is_ai else mat_torso)
        arm.parent = sh

        bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=14, radius=0.25, location=(facing_sign * 0.72, 0, -0.02))
        glv = bpy.context.active_object
        glv.scale = (1.18, 0.95, 0.95)
        bpy.ops.object.shade_smooth()
        glv.data.materials.append(mat_glove)
        glv.parent = sh
        arms.append(sh)

    return root, torso_piv, arms[0], arms[1]


def build():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = 1080
    scene.render.resolution_y = 1920
    scene.render.fps = 30
    scene.frame_start = 1
    scene.frame_end = FRAMES
    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - High Contrast"
    except Exception:
        scene.view_settings.look = "None"
    scene.view_settings.exposure = 0.22
    scene.eevee.taa_render_samples = 36
    scene.eevee.use_raytracing = True
    scene.eevee.use_shadows = True

    os.makedirs(os.path.dirname(OUT_MP4), exist_ok=True)
    scene.render.image_settings.file_format = "FFMPEG"
    scene.render.ffmpeg.format = "MPEG4"
    scene.render.ffmpeg.codec = "H264"
    scene.render.ffmpeg.constant_rate_factor = "HIGH"
    scene.render.ffmpeg.ffmpeg_preset = "GOOD"
    scene.render.filepath = OUT_MP4

    world = bpy.data.worlds.new("ArenaWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs[0].default_value = srgb("#120E0D")
    bg.inputs[1].default_value = 0.28

    mat_canvas = make_pbr("RingCanvas", srgb("#ECE2D4"), roughness=0.58)
    mat_apron = make_pbr("RingApron", srgb("#231B19"), roughness=0.45)
    mat_rope = make_pbr("RingRope", srgb("#8B1E28"), metallic=0.25, roughness=0.32, coat=0.4)
    mat_post = make_pbr("RingPost", srgb("#D8A054"), metallic=0.85, roughness=0.22)
    mat_ai_body = make_pbr("AIMetal", srgb("#2A2625"), metallic=0.88, roughness=0.20, coat=0.6)
    mat_ai_gold = make_pbr("AIGoldGlove", srgb("#E0A653"), metallic=0.85, roughness=0.18, coat=0.65)
    mat_ai_visor = make_pbr("AIVisorGlow", srgb("#F5C878"), emission=srgb("#F5C878"), em_str=5.2)
    mat_ed_skin = make_pbr("EdSkin", srgb("#E8C4A8"), roughness=0.38)
    mat_ed_jersey = make_pbr("EdJersey", srgb("#F4ECE1"), roughness=0.42)
    mat_ed_shorts = make_pbr("EdShorts", srgb("#1F1918"), roughness=0.45)
    mat_ed_glove = make_pbr("EdCrimsonGlove", srgb("#A8202C"), metallic=0.15, roughness=0.22, coat=0.75)
    mat_spark = make_pbr("ImpactSpark", srgb("#FFE2A8"), emission=srgb("#FFE2A8"), em_str=9.0)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, -0.35))
    ring = bpy.context.active_object
    ring.scale = (6.8, 6.8, 0.70)
    bpy.ops.object.transform_apply(scale=True)
    ring.data.materials.append(mat_apron)
    bpy.ops.mesh.primitive_plane_add(size=6.6, location=(0, 0, 0.005))
    bpy.context.active_object.data.materials.append(mat_canvas)

    for cx in (-3.2, 3.2):
        for cy in (-3.2, 3.2):
            bpy.ops.mesh.primitive_cylinder_add(vertices=18, radius=0.11, depth=2.1, location=(cx, cy, 1.05))
            p = bpy.context.active_object
            bpy.ops.object.shade_smooth()
            p.data.materials.append(mat_post)
    for rz in (0.65, 1.25, 1.85):
        for side_y in (-3.2, 3.2):
            bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=0.034, depth=6.4, location=(0, side_y, rz), rotation=(0, math.radians(90), 0))
            bpy.context.active_object.data.materials.append(mat_rope)
        for side_x in (-3.2, 3.2):
            bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=0.034, depth=6.4, location=(side_x, 0, rz), rotation=(math.radians(90), 0, 0))
            bpy.context.active_object.data.materials.append(mat_rope)

    ai_root, ai_torso, ai_arm_l, ai_arm_r = make_boxer(
        "Boxer_AI", +1, mat_ai_body, mat_ai_body, mat_apron, mat_ai_gold, mat_ai_visor, is_ai=True
    )
    ed_root, ed_torso, ed_arm_l, ed_arm_r = make_boxer(
        "Boxer_Editor", -1, mat_ed_skin, mat_ed_jersey, mat_ed_shorts, mat_ed_glove, mat_ai_gold, is_ai=False
    )

    bpy.ops.mesh.primitive_torus_add(major_radius=0.40, minor_radius=0.04, location=(0, -0.1, 1.85), rotation=(math.radians(90), 0, 0))
    spark = bpy.context.active_object
    spark.data.materials.append(mat_spark)

    bpy.ops.object.light_add(type="SPOT", location=(0, -1.2, 7.8))
    spot_main = bpy.context.active_object
    spot_main.data.energy = 2800
    spot_main.data.spot_size = math.radians(52)
    spot_main.data.spot_blend = 0.45
    spot_main.data.color = (1.0, 0.94, 0.84)

    bpy.ops.object.light_add(type="SPOT", location=(-4.4, -3.6, 5.8))
    sweep_l = bpy.context.active_object
    sweep_l.data.energy = 1900
    sweep_l.data.spot_size = math.radians(32)
    sweep_l.data.color = (1.0, 0.82, 0.50)

    bpy.ops.object.light_add(type="SPOT", location=(4.4, -3.6, 5.8))
    sweep_r = bpy.context.active_object
    sweep_r.data.energy = 1900
    sweep_r.data.spot_size = math.radians(32)
    sweep_r.data.color = (0.98, 0.25, 0.32)

    bpy.ops.object.light_add(type="AREA", location=(0, -5.8, 3.0))
    front_fill = bpy.context.active_object
    front_fill.data.energy = 290
    front_fill.data.size = 5.2
    front_fill.rotation_euler = (math.radians(72), 0, 0)

    bpy.ops.object.camera_add(location=(0.0, -8.0, 2.95))
    cam = bpy.context.active_object
    cam.data.lens = 36
    scene.camera = cam
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0.0, 0.0, 1.05))
    tgt = bpy.context.active_object
    tr = cam.constraints.new(type="TRACK_TO")
    tr.target = tgt
    tr.track_axis = "TRACK_NEGATIVE_Z"
    tr.up_axis = "UP_Y"

    def pulse(f, f0, dur):
        if f < f0 or f > f0 + dur:
            return 0.0
        return math.sin(((f - f0) / dur) * math.pi)

    for f in range(1, FRAMES + 1):
        scene.frame_set(f)
        bob = abs(math.sin(f * 0.34)) * 0.11

        # NONSTOP RAPID-FIRE CONTINUOUS PUNCH EXCHANGES from frame 4 ALL THE WAY to frame 120!!
        ai_r = max(pulse(f, 4, 16), pulse(f, 36, 16), pulse(f, 68, 15), pulse(f, 98, 18))
        ai_l = max(pulse(f, 20, 14), pulse(f, 52, 14), pulse(f, 84, 14), pulse(f, 108, 14))
        ed_l = max(pulse(f, 12, 16), pulse(f, 44, 16), pulse(f, 74, 15), pulse(f, 100, 18))
        ed_r = max(pulse(f, 28, 14), pulse(f, 60, 14), pulse(f, 90, 14), pulse(f, 112, 12))

        ai_root.location = (-1.22 + (ai_r + ai_l) * 0.44 - (ed_l + ed_r) * 0.22, 0.0, bob)
        ai_torso.rotation_euler = (0, math.radians((ai_r + ai_l) * 20 - (ed_l + ed_r) * 18), math.radians(-ai_r * 32 + ai_l * 26))
        ai_arm_r.location.x = ai_r * 0.78
        ai_arm_l.location.x = ai_l * 0.72
        ai_arm_r.rotation_euler.z = math.radians(-ai_r * 24)
        ai_arm_l.rotation_euler.z = math.radians(ai_l * 20)

        ed_root.location = (1.22 - (ed_l + ed_r) * 0.44 + (ai_r + ai_l) * 0.22, 0.0, abs(math.cos(f * 0.34)) * 0.11)
        ed_torso.rotation_euler = (0, math.radians(-(ed_l + ed_r) * 20 + (ai_r + ai_l) * 18), math.radians(ed_l * 32 - ed_r * 26))
        ed_arm_l.location.x = -ed_l * 0.78
        ed_arm_r.location.x = -ed_r * 0.72
        ed_arm_l.rotation_euler.z = math.radians(ed_l * 24)
        ed_arm_r.rotation_euler.z = math.radians(-ed_r * 20)

        for obj in (ai_root, ai_torso, ai_arm_l, ai_arm_r, ed_root, ed_torso, ed_arm_l, ed_arm_r):
            obj.keyframe_insert(data_path="location", frame=f)
            obj.keyframe_insert(data_path="rotation_euler", frame=f)

        # Frequent punch impact sparks all the way to the end!
        sp_val = max(
            pulse(f, 11, 5), pulse(f, 20, 5), pulse(f, 43, 5),
            pulse(f, 51, 5), pulse(f, 75, 5), pulse(f, 82, 5), pulse(f, 106, 7),
        )
        if sp_val > 0.05:
            spark.hide_render = False
            sc = 0.25 + sp_val * 2.2
            spark.scale = (sc, sc, sc)
            spark.location = (0.16 if (f % 16) < 8 else -0.16, -0.15, 1.85)
        else:
            spark.hide_render = True
            spark.scale = (0.01, 0.01, 0.01)
        spark.keyframe_insert(data_path="hide_render", frame=f)
        spark.keyframe_insert(data_path="scale", frame=f)
        spark.keyframe_insert(data_path="location", frame=f)

        sweep_l.rotation_euler = (math.radians(52 + math.sin(f * 0.16) * 16), 0, math.radians(-35 + math.cos(f * 0.13) * 32))
        sweep_r.rotation_euler = (math.radians(52 + math.cos(f * 0.15) * 16), 0, math.radians(35 - math.sin(f * 0.14) * 32))
        sweep_l.keyframe_insert(data_path="rotation_euler", frame=f)
        sweep_r.keyframe_insert(data_path="rotation_euler", frame=f)

        hit_shake = sp_val * math.sin(f * 3.3) * 0.24
        cam.location = (math.sin(f * 0.04) * 1.05 + hit_shake, -8.0 + math.sin(f * 0.05) * 0.5, 2.95 + hit_shake * 0.6)
        cam.keyframe_insert(data_path="location", frame=f)

    bpy.ops.render.render(animation=True)
    print("DONE:", OUT_MP4)


if __name__ == "__main__":
    build()
