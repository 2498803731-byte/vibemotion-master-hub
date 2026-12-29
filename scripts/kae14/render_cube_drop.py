"""
Blender 4.2.9 LTS — Bespoke 3D Scene 2: Antigravity Black-Gold Cube SLAM + Rock Scatter ("一起交给AI")
- Cube starts high overhead (f1..f11), SLAMS down hard at frame 12 with camera shake!
- 26 geometric faceted ivory & brass rocks launch outward from impact center with realistic gravity arcs & spin!
- Clean warm studio lighting + crisp 'Antigravity / 口播动画 Skill' glowing face centered cleanly in upper-middle half!
"""
import math
import os
import random
import bpy

OUT_MP4 = r"C:\Users\issuser\.gemini\antigravity\scratch\kae-ai-autoedit-pack\public\media\3d_cube_drop.mp4"
FRAMES = 72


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
    scene.view_settings.exposure = 0.08
    scene.eevee.taa_render_samples = 40
    scene.eevee.use_raytracing = True
    scene.eevee.use_shadows = True

    os.makedirs(os.path.dirname(OUT_MP4), exist_ok=True)
    scene.render.image_settings.file_format = "FFMPEG"
    scene.render.ffmpeg.format = "MPEG4"
    scene.render.ffmpeg.codec = "H264"
    scene.render.ffmpeg.constant_rate_factor = "HIGH"
    scene.render.ffmpeg.ffmpeg_preset = "GOOD"
    scene.render.filepath = OUT_MP4

    world = bpy.data.worlds.new("StudioWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs[0].default_value = srgb("#F0E9DF")
    bg.inputs[1].default_value = 0.85

    mat_floor = make_pbr("Floor", srgb("#EFE8DF"), roughness=0.42)
    mat_obsidian = make_pbr("Obsidian", srgb("#161312"), metallic=0.45, roughness=0.14, coat=0.85)
    mat_chrome = make_pbr("BrassChrome", srgb("#D8A258"), metallic=0.92, roughness=0.16, coat=0.4)
    mat_rock_ivory = make_pbr("RockIvory", srgb("#E6DDD1"), roughness=0.38)
    mat_rock_burg = make_pbr("RockBurg", srgb("#8B1E28"), metallic=0.18, roughness=0.28, coat=0.35)
    mat_glow = make_pbr("LogoGlow", srgb("#FAF3E8"), emission=srgb("#FAF3E8"), em_str=3.2)
    mat_crack = make_pbr("CrackLine", srgb("#3A2F2B"), roughness=0.5)

    # Seamless floor & back wall
    bpy.ops.mesh.primitive_plane_add(size=32, location=(0, 0, 0))
    bpy.context.active_object.data.materials.append(mat_floor)
    bpy.ops.mesh.primitive_plane_add(size=32, location=(0, 4.5, 6), rotation=(math.radians(90), 0, 0))
    bpy.context.active_object.data.materials.append(mat_floor)

    # Radial impact floor crack lines (appear on impact!)
    cracks = []
    for k in range(8):
        ang = k * (math.pi / 4.0) + 0.2
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(math.cos(ang)*1.8, math.sin(ang)*1.8, 0.008), rotation=(0, 0, ang))
        c = bpy.context.active_object
        c.scale = (3.4, 0.032, 0.014)
        bpy.ops.object.transform_apply(scale=True)
        c.data.materials.append(mat_crack)
        cracks.append(c)

    # Main Heavy Antigravity Black-Gold Cube Rig
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0, 0, 6.2))
    cube_rig = bpy.context.active_object

    bpy.ops.mesh.primitive_cube_add(size=1.85, location=(0, 0, 0.925))
    body = bpy.context.active_object
    mod = body.modifiers.new("Bevel", "BEVEL")
    mod.width = 0.14
    mod.segments = 5
    bpy.ops.object.shade_smooth()
    body.data.materials.append(mat_obsidian)
    body.parent = cube_rig

    # Burnished brass beveled outer frame rim on front face
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, -0.86, 0.925))
    rim = bpy.context.active_object
    rim.scale = (1.92, 0.18, 1.92)
    bpy.ops.object.transform_apply(scale=True)
    m2 = rim.modifiers.new("Bevel", "BEVEL")
    m2.width = 0.06
    m2.segments = 4
    bpy.ops.object.shade_smooth()
    rim.data.materials.append(mat_chrome)
    rim.parent = cube_rig

    # Inset glossy black front faceplate
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, -0.94, 0.925))
    plate = bpy.context.active_object
    plate.scale = (1.68, 0.06, 1.68)
    bpy.ops.object.transform_apply(scale=True)
    plate.data.materials.append(mat_obsidian)
    plate.parent = cube_rig

    # Iconic 6-petal Antigravity glowing emblem on front face!
    for p_i in range(6):
        pa = p_i * (math.pi / 3.0)
        bpy.ops.mesh.primitive_torus_add(
            major_radius=0.22, minor_radius=0.042,
            location=(math.cos(pa) * 0.24, -0.985, 1.15 + math.sin(pa) * 0.24),
            rotation=(math.radians(90), 0, 0),
        )
        pet = bpy.context.active_object
        bpy.ops.object.shade_smooth()
        pet.data.materials.append(mat_glow)
        pet.parent = cube_rig

    # Crisp 3D glowing "AI SKILL" lettering under emblem
    bpy.ops.object.text_add(location=(0, -0.99, 0.42), rotation=(math.radians(90), 0, 0))
    txt = bpy.context.active_object
    txt.data.body = "AI SKILL"
    txt.data.align_x = 'CENTER'
    txt.data.size = 0.28
    txt.data.extrude = 0.025
    txt.data.materials.append(mat_glow)
    txt.parent = cube_rig

    # 26 Faceted Low-Poly Rocks resting around impact zone -> SCATTER OUTWARD at frame 12!
    rng = random.Random(2026)
    rocks = []
    for i in range(26):
        ang = (i / 26.0) * math.tau + rng.uniform(-0.18, 0.18)
        r0 = rng.uniform(0.55, 1.15)
        sz = rng.uniform(0.11, 0.26)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=sz, location=(math.cos(ang)*r0, math.sin(ang)*r0, sz*0.75))
        rk = bpy.context.active_object
        rk.scale = (rng.uniform(0.75, 1.3), rng.uniform(0.75, 1.3), rng.uniform(0.65, 1.15))
        rk.data.materials.append(mat_rock_burg if i % 5 == 0 else (mat_chrome if i % 7 == 0 else mat_rock_ivory))
        speed = rng.uniform(2.0, 4.6)
        vz = rng.uniform(1.6, 4.2)
        spin = (rng.uniform(-6, 6), rng.uniform(-6, 6), rng.uniform(-6, 6))
        rocks.append((rk, math.cos(ang)*r0, math.sin(ang)*r0, sz*0.75, math.cos(ang)*speed, math.sin(ang)*speed, vz, spin))

    # Lighting
    bpy.ops.object.light_add(type="SUN", location=(4, -5, 9))
    sun = bpy.context.active_object
    sun.rotation_euler = (math.radians(44), math.radians(15), math.radians(32))
    sun.data.energy = 3.2
    sun.data.color = (1.0, 0.96, 0.90)

    bpy.ops.object.light_add(type="AREA", location=(-4, -3.5, 4.5))
    fill = bpy.context.active_object
    fill.rotation_euler = (math.radians(55), 0, math.radians(-42))
    fill.data.energy = 260
    fill.data.size = 5.0

    bpy.ops.object.camera_add(location=(0.0, -7.2, 2.35))
    cam = bpy.context.active_object
    cam.data.lens = 36
    scene.camera = cam
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0.0, 0.0, 0.72))
    tgt = bpy.context.active_object
    tr = cam.constraints.new(type="TRACK_TO")
    tr.target = tgt
    tr.track_axis = "TRACK_NEGATIVE_Z"
    tr.up_axis = "UP_Y"

    IMPACT_F = 12
    for f in range(1, FRAMES + 1):
        scene.frame_set(f)

        # Heavy Cube Drop (f1..f12 accelerating slam, f12..f18 subtle elastic squash bounce, then solid hero presence!)
        if f < IMPACT_F:
            u = (f - 1) / (IMPACT_F - 1)
            z = 6.2 * (1.0 - u * u * u)
            tilt = (1.0 - u) * 14.0
        elif f <= IMPACT_F + 8:
            u = (f - IMPACT_F) / 8.0
            z = 0.20 * math.sin(u * math.pi) * (1.0 - u)
            tilt = 0.0
        else:
            z = 0.0
            tilt = 0.0

        cube_rig.location.z = z
        cube_rig.rotation_euler.x = math.radians(tilt)
        cube_rig.rotation_euler.z = math.radians((f - IMPACT_F) * 0.14 if f > IMPACT_F else -tilt * 0.8)
        cube_rig.keyframe_insert(data_path="location", frame=f)
        cube_rig.keyframe_insert(data_path="rotation_euler", frame=f)

        # Cracks pop on impact
        for c in cracks:
            c.hide_render = (f < IMPACT_F)
            c.keyframe_insert(data_path="hide_render", frame=f)

        # Rocks launch outward dynamically with gravity bounce!
        for rk, x0, y0, z0, vx, vy, vz, spin in rocks:
            if f < IMPACT_F:
                rk.location = (x0, y0, z0)
                rk.rotation_euler = (0, 0, 0)
            else:
                dt = (f - IMPACT_F) / 30.0
                drag = 1.0 - math.exp(-dt * 1.9)
                x = x0 + vx * (drag / 1.9)
                y = y0 + vy * (drag / 1.9)
                # Parabolic jump + damped second bounce
                z_raw = z0 + vz * dt - 4.9 * dt * dt
                if z_raw < z0:
                    t_hit = (vz + math.sqrt(max(0.0, vz * vz))) / 9.8
                    dt2 = max(0.0, dt - t_hit)
                    z_raw = max(z0, z0 + (vz * 0.36) * dt2 - 4.9 * dt2 * dt2)
                rk.location = (x, y, z_raw)
                rk.rotation_euler = (spin[0] * drag, spin[1] * drag, spin[2] * drag)
            rk.keyframe_insert(data_path="location", frame=f)
            rk.keyframe_insert(data_path="rotation_euler", frame=f)

        # Heavy camera shake on impact + slow dramatic orbit
        shake = math.sin((f - IMPACT_F) * 2.8) * 0.22 * max(0.0, 1.0 - (f - IMPACT_F) / 11.0) if IMPACT_F <= f <= IMPACT_F + 11 else 0.0
        t_all = (f - 1) / (FRAMES - 1)
        cam.location.x = math.sin(t_all * 0.6) * 0.55 + shake
        cam.location.y = -7.2 + t_all * 0.5
        cam.location.z = 2.35 + shake * 0.7
        cam.keyframe_insert(data_path="location", frame=f)

    bpy.ops.render.render(animation=True)
    print("DONE:", OUT_MP4)


if __name__ == "__main__":
    build()
