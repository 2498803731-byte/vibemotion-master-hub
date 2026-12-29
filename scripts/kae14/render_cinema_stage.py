"""
Blender 4.2.9 LTS — V3 REDESIGNED HERO 3D SCENE FOR BEAT 13 ("哪该切三维"):
Warm Architectural Luxury 3D Kinetic Gyroscope + Floating Timeline Monoliths & Golden Keyframes!
- Sunlit warm oat-cream studio floor with soft glossy reflections & real cast shadows
- Centerpiece: Sculpted obsidian-espresso 3D beveled Cinema Play Monolith suspended inside
  3 counter-rotating HOLLOW burnished-brass & burgundy torus gyro-rings (true torus geometry!)
- Orbiting spiral of 18 beveled burgundy/ivory/brass 3D timeline slabs + floating golden diamond keyframes
- Bold sweeping 3D crane-dolly camera arc with subtle cinema depth-of-field
- 60 frames (2.0s @ 30fps) @ 1080x1920 H.264 BT.709
"""
import math
import os
import bpy

OUT_MP4 = r"C:\Users\issuser\.gemini\antigravity\scratch\kae-ai-autoedit-pack\public\media\3d_cinema_stage.mp4"
FRAMES = 60


def srgb(h):
    h = h.lstrip("#")
    r, g, b = [int(h[i:i+2], 16) / 255.0 for i in (0, 2, 4)]
    def lin(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (lin(r), lin(g), lin(b), 1.0)


def make_pbr(name, color, metallic=0.0, roughness=0.25, coat=0.0, emission=None, em_str=0.0):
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
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        scene.view_settings.look = "None"
    scene.view_settings.exposure = 0.05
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

    # Deep Warm Atelier Backdrop (warm espresso-champagne contrast so gold & burgundy POP!)
    world = bpy.data.worlds.new("WarmLuxuryAtelier")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs[0].default_value = srgb("#E8DDD0")
    bg.inputs[1].default_value = 0.55

    # Luxury Palette Materials (strictly locked to KAE studio)
    mat_floor = make_pbr("TravertineFloor", srgb("#ECE2D6"), metallic=0.04, roughness=0.22, coat=0.35)
    mat_wall = make_pbr("StudioCyc", srgb("#E6DACB"), metallic=0.0, roughness=0.65)
    mat_espresso = make_pbr("ObsidianEspresso", srgb("#1B1514"), metallic=0.35, roughness=0.14, coat=0.95)
    mat_brass = make_pbr("BurnishedBrass", srgb("#DDA658"), metallic=0.96, roughness=0.16, coat=0.50)
    mat_gold_glow = make_pbr("GoldKeyGlow", srgb("#F0C274"), metallic=0.85, roughness=0.14, emission=srgb("#E8AE52"), em_str=1.6)
    mat_burg = make_pbr("BurgundyLacquer", srgb("#8B1E28"), metallic=0.18, roughness=0.14, coat=0.95)
    mat_ivory = make_pbr("WarmIvory", srgb("#FAF3E8"), metallic=0.05, roughness=0.20, coat=0.55)
    mat_walnut = make_pbr("WalnutWood", srgb("#6E3E22"), metallic=0.08, roughness=0.28, coat=0.40)

    # Curved architectural studio floor & cyclorama wall
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, -2.55))
    floor = bpy.context.active_object
    floor.data.materials.append(mat_floor)

    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 11.5, 4.0), rotation=(math.radians(90), 0, 0))
    wall = bpy.context.active_object
    wall.data.materials.append(mat_wall)

    # Subtle architectural brass floor inlay grid lines
    for gx in (-2.4, -1.2, 0.0, 1.2, 2.4):
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(gx, 0, -2.54))
        line = bpy.context.active_object
        line.scale = (0.018, 18.0, 0.01)
        bpy.ops.object.transform_apply(scale=True)
        line.data.materials.append(mat_brass)

    # ==========================================================
    # HERO CENTERPIECE: Floating 3D Cinema Play Monolith + 3 Hollow Gyro Rings
    # ==========================================================
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0, 0, 0.35))
    hero_rig = bpy.context.active_object

    # Central sculpted triangular prism (3D Cinema Play Button — rotated to face camera cleanly)
    bpy.ops.mesh.primitive_cylinder_add(vertices=3, radius=0.92, depth=0.34, location=(0, 0, 0), rotation=(math.radians(90), 0, math.radians(-30)))
    play_core = bpy.context.active_object
    mod = play_core.modifiers.new("Bevel", "BEVEL")
    mod.width = 0.075
    mod.segments = 4
    bpy.ops.object.shade_smooth()
    play_core.data.materials.append(mat_burg)
    play_core.parent = hero_rig

    # Sleek brass rim triangle slightly larger behind it for layered luxury contrast
    bpy.ops.mesh.primitive_cylinder_add(vertices=3, radius=1.06, depth=0.16, location=(0, 0.14, 0), rotation=(math.radians(90), 0, math.radians(-30)))
    play_rim = bpy.context.active_object
    mod2 = play_rim.modifiers.new("Bevel", "BEVEL")
    mod2.width = 0.04
    mod2.segments = 3
    bpy.ops.object.shade_smooth()
    play_rim.data.materials.append(mat_brass)
    play_rim.parent = hero_rig

    # 3 TRUE HOLLOW GYROSCOPE RINGS (Torus!) — crisp, airy, sculptural!
    ring_specs = [
        (1.48, 0.052, mat_brass, (math.radians(78), math.radians(18), 0)),
        (1.88, 0.044, mat_espresso, (math.radians(104), math.radians(-28), math.radians(22))),
        (2.26, 0.038, mat_burg, (math.radians(66), math.radians(36), math.radians(-18))),
    ]
    rings = []
    for maj_r, min_r, mat, rot0 in ring_specs:
        bpy.ops.mesh.primitive_torus_add(
            major_segments=72, minor_segments=20,
            major_radius=maj_r, minor_radius=min_r,
            location=(0, 0, 0), rotation=rot0,
        )
        rg = bpy.context.active_object
        bpy.ops.object.shade_smooth()
        rg.data.materials.append(mat)
        rg.parent = hero_rig
        rings.append((rg, rot0))

    # 6 Accent Brass Nodes mounted along outer ring perimeter
    for k in range(6):
        ang = k * (math.tau / 6.0)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.09, location=(math.cos(ang)*1.88, math.sin(ang)*1.88, 0))
        nd = bpy.context.active_object
        bpy.ops.object.shade_smooth()
        nd.data.materials.append(mat_gold_glow)
        nd.parent = rings[1][0]

    # ==========================================================
    # 16 SCULPTED FLOATING 3D TIMELINE SLABS (Architectural Spiral)
    # ==========================================================
    slabs = []
    slab_mats = [mat_espresso, mat_burg, mat_ivory, mat_brass, mat_walnut]
    for i in range(16):
        ang = i * (math.tau / 16.0)
        dist = 2.75 + (i % 3) * 0.62
        z0 = -1.85 + (i / 15.0) * 4.4
        sx = 0.85 + (i % 3) * 0.32
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(math.cos(ang)*dist, math.sin(ang)*dist, z0))
        sl = bpy.context.active_object
        sl.scale = (sx, 0.14, 0.30)
        bpy.ops.object.transform_apply(scale=True)
        bv = sl.modifiers.new("Bevel", "BEVEL")
        bv.width = 0.032
        bv.segments = 3
        bpy.ops.object.shade_smooth()
        sl.data.materials.append(slab_mats[i % len(slab_mats)])
        slabs.append((sl, ang, dist, z0))

    # ==========================================================
    # 10 FLOATING GOLDEN KEYFRAME DIAMONDS (Octahedra)
    # ==========================================================
    diamonds = []
    for j in range(10):
        ang = j * (math.tau / 10.0) + 0.35
        dist = 1.95 + (j % 2) * 1.45
        z0 = -1.6 + (j % 5) * 0.98
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.16 + (j % 2) * 0.06, location=(math.cos(ang)*dist, math.sin(ang)*dist, z0))
        dm = bpy.context.active_object
        dm.scale = (1.0, 1.0, 1.38)
        bpy.ops.object.transform_apply(scale=True)
        dm.data.materials.append(mat_gold_glow if j % 2 == 0 else mat_burg)
        diamonds.append((dm, ang, dist, z0))

    # ==========================================================
    # CINEMA STUDIO LIGHTING (Dramatic Sun + Warm Softbox Key + Burgundy Rim)
    # ==========================================================
    bpy.ops.object.light_add(type="SUN", location=(6, -6, 10))
    sun = bpy.context.active_object
    sun.rotation_euler = (math.radians(46), math.radians(18), math.radians(34))
    sun.data.energy = 3.2
    sun.data.color = (1.0, 0.94, 0.84)

    bpy.ops.object.light_add(type="AREA", location=(-5.5, -5.0, 4.2))
    key = bpy.context.active_object
    key.data.energy = 420
    key.data.size = 5.0
    key.data.color = (1.0, 0.93, 0.82)
    key.rotation_euler = (math.radians(56), 0, math.radians(-42))

    bpy.ops.object.light_add(type="AREA", location=(5.2, -1.8, 3.0))
    rim = bpy.context.active_object
    rim.data.energy = 340
    rim.data.size = 4.2
    rim.data.color = (1.0, 0.72, 0.56)
    rim.rotation_euler = (math.radians(68), 0, math.radians(54))

    bpy.ops.object.light_add(type="AREA", location=(0.0, 3.5, 4.5))
    back = bpy.context.active_object
    back.data.energy = 260
    back.data.size = 6.0
    back.data.color = (1.0, 0.86, 0.70)
    back.rotation_euler = (math.radians(122), 0, 0)

    # ==========================================================
    # SWEEPING 3D CRANE-DOLLY CAMERA WITH DEPTH OF FIELD
    # ==========================================================
    bpy.ops.object.camera_add(location=(-4.8, -8.2, 0.9))
    cam = bpy.context.active_object
    cam.data.lens = 36
    cam.data.dof.use_dof = True
    cam.data.dof.focus_object = hero_rig
    cam.data.dof.aperture_fstop = 4.5
    scene.camera = cam

    tr = cam.constraints.new(type="TRACK_TO")
    tr.target = hero_rig
    tr.track_axis = "TRACK_NEGATIVE_Z"
    tr.up_axis = "UP_Y"

    # Animate all 60 frames with silky cubic S-curve!
    for f in range(1, FRAMES + 1):
        t = (f - 1) / (FRAMES - 1)
        scene.frame_set(f)
        # Smooth cubic ease-out-in hybrid for crisp entrance + graceful continuous sweep
        ease = 1.0 - (1.0 - t) ** 2.4

        cam_ang = math.radians(-38 + t * 74)
        cam_dist = 9.4 - ease * 2.5
        cam_z = -0.35 + ease * 1.95
        cam.location = (math.sin(cam_ang) * cam_dist, -math.cos(cam_ang) * cam_dist, cam_z)
        cam.keyframe_insert(data_path="location", frame=f)

        # Center Play Monolith gently breathes & tilts with prestige
        hero_rig.location = (0, 0, 0.35 + math.sin(t * math.pi * 2.0) * 0.14)
        hero_rig.rotation_euler = (math.radians(-6 + t * 14), math.radians(math.sin(t * math.pi) * 8), math.radians(-18 + t * 38))
        hero_rig.keyframe_insert(data_path="location", frame=f)
        hero_rig.keyframe_insert(data_path="rotation_euler", frame=f)

        # 3 Hollow Gyro Rings counter-rotate cleanly in 3D space!
        rings[0][0].rotation_euler = (rings[0][1][0] + t * math.pi * 1.15, rings[0][1][1] + t * math.pi * 0.65, t * math.pi * 0.45)
        rings[1][0].rotation_euler = (rings[1][1][0] - t * math.pi * 0.85, rings[1][1][1] + t * math.pi * 1.10, rings[1][1][2] - t * math.pi * 0.55)
        rings[2][0].rotation_euler = (rings[2][1][0] + t * math.pi * 0.55, rings[2][1][1] - t * math.pi * 0.95, rings[2][1][2] + t * math.pi * 0.80)
        for rg, _ in rings:
            rg.keyframe_insert(data_path="rotation_euler", frame=f)

        # Spiral 3D Timeline Slabs glide smoothly around the hero
        for idx, (sl, a0, dist, z0) in enumerate(slabs):
            a = a0 + t * math.pi * 0.72
            r_dyn = dist - ease * 0.28
            sl.location = (math.cos(a) * r_dyn, math.sin(a) * r_dyn, z0 + math.sin(t * math.tau + idx * 0.6) * 0.24)
            sl.rotation_euler = (math.radians(8 * math.sin(idx + t * 4)), 0, a + math.pi * 0.5)
            sl.keyframe_insert(data_path="location", frame=f)
            sl.keyframe_insert(data_path="rotation_euler", frame=f)

        # Floating Golden Keyframe Diamonds spin & orbit
        for idx, (dm, a0, dist, z0) in enumerate(diamonds):
            a = a0 - t * math.pi * 0.85
            dm.location = (math.cos(a) * dist, math.sin(a) * dist, z0 + math.cos(t * math.tau + idx) * 0.28)
            dm.rotation_euler = (t * math.pi * 1.6, t * math.pi * 2.0, idx)
            dm.keyframe_insert(data_path="location", frame=f)
            dm.keyframe_insert(data_path="rotation_euler", frame=f)

    bpy.ops.render.render(animation=True)
    print("DONE:", OUT_MP4)


if __name__ == "__main__":
    build()
