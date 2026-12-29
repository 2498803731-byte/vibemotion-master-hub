"""
Blender 4.2.9 LTS — V3 Upgraded 3D Fist Punching Taller Dominoes + 4 Natural Concentric Shockwave Rings!
- Dominoes taller (2.55 vs 1.80) & slightly thicker (0.22) matching user's red box vertical proportions
- Fist slightly larger (1.22x) punching cleanly at mid-height (z=1.35)
- 4 sleek translucent concentric shockwave ripple rings (surface_render_method='BLENDED', staggered expansion & smooth alpha fade-out!)
"""
import math
import os
import bpy

OUT_MP4 = r"C:\Users\issuser\.gemini\antigravity\scratch\kae-ai-autoedit-pack\public\media\3d_fist_domino.mp4"
FRAMES = 165


def srgb(h):
    h = h.lstrip("#")
    r, g, b = [int(h[i:i+2], 16) / 255.0 for i in (0, 2, 4)]
    def lin(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (lin(r), lin(g), lin(b), 1.0)


def make_pbr(name, color, metallic=0.0, roughness=0.35, coat=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = color
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    return mat


def make_blended_ring_mat(name, color_hex, em_strength=2.6):
    """Smooth transparent volumetric-feel shockwave ring material (BLENDED, animatable alpha via MixShader Fac!)."""
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    try:
        mat.surface_render_method = "BLENDED"
    except Exception:
        pass
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    mix = nt.nodes.new("ShaderNodeMixShader")
    trans = nt.nodes.new("ShaderNodeBsdfTransparent")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = srgb(color_hex)
    em.inputs["Strength"].default_value = em_strength
    mix.inputs["Fac"].default_value = 0.0
    nt.links.new(trans.outputs["BSDF"], mix.inputs[1])
    nt.links.new(em.outputs["Emission"], mix.inputs[2])
    nt.links.new(mix.outputs["Shader"], out.inputs["Surface"])
    return mat, mix.inputs["Fac"]


def add_bevel(obj, w=0.032, seg=4):
    mod = obj.modifiers.new("Bevel", "BEVEL")
    mod.width = w
    mod.segments = seg
    mod.limit_method = "ANGLE"
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.shade_smooth()


def build_sculpted_fist(parent, mat_body, mat_gold, mat_espresso):
    bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=0.40, depth=1.9, location=(-1.35, 0, 0), rotation=(0, math.radians(90), 0))
    arm = bpy.context.active_object
    bpy.ops.object.shade_smooth()
    arm.data.materials.append(mat_espresso)
    arm.parent = parent

    bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=0.46, depth=0.26, location=(-0.60, 0, 0), rotation=(0, math.radians(90), 0))
    cuff = bpy.context.active_object
    bpy.ops.object.shade_smooth()
    cuff.data.materials.append(mat_gold)
    cuff.parent = parent

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.04, 0, 0.02))
    palm = bpy.context.active_object
    palm.scale = (0.92, 1.04, 0.88)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(palm, 0.16, 4)
    palm.data.materials.append(mat_body)
    palm.parent = parent

    for idx, fy in enumerate([-0.36, -0.12, 0.12, 0.36]):
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.54, fy, 0.02))
        fng = bpy.context.active_object
        fng.scale = (0.42, 0.22, 0.76 - abs(idx - 1.5) * 0.06)
        bpy.ops.object.transform_apply(scale=True)
        add_bevel(fng, 0.085, 4)
        fng.data.materials.append(mat_body)
        fng.parent = parent

        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=12, radius=0.09, location=(0.68, fy, 0.22))
        kn = bpy.context.active_object
        bpy.ops.object.shade_smooth()
        kn.data.materials.append(mat_gold)
        kn.parent = parent

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.30, -0.54, -0.15), rotation=(math.radians(15), math.radians(-18), math.radians(12)))
    thumb = bpy.context.active_object
    thumb.scale = (0.68, 0.28, 0.31)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(thumb, 0.11, 4)
    thumb.data.materials.append(mat_gold)
    thumb.parent = parent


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

    world = bpy.data.worlds.new("WarmStudioWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs[0].default_value = srgb("#F4ECE0")
    bg.inputs[1].default_value = 0.90

    mat_floor = make_pbr("WarmCreamFloor", srgb("#F3EAE0"), roughness=0.45)
    mat_burgundy = make_pbr("BurgundyWine", srgb("#8B1E28"), metallic=0.16, roughness=0.22, coat=0.55)
    mat_crimson = make_pbr("DeepCrimson", srgb("#5E141C"), metallic=0.18, roughness=0.24, coat=0.50)
    mat_ivory = make_pbr("CreamPorcelain", srgb("#EFE3D3"), metallic=0.05, roughness=0.24, coat=0.45)
    mat_brass = make_pbr("BurnishedBrass", srgb("#D8A054"), metallic=0.90, roughness=0.20, coat=0.40)
    mat_espresso = make_pbr("MatteEspresso", srgb("#221A18"), metallic=0.25, roughness=0.30, coat=0.35)

    bpy.ops.mesh.primitive_plane_add(size=36, location=(0, 0, 0))
    bpy.context.active_object.data.materials.append(mat_floor)
    bpy.ops.mesh.primitive_plane_add(size=36, location=(0, 5.5, 6), rotation=(math.radians(90), 0, 0))
    bpy.context.active_object.data.materials.append(mat_floor)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.8, 0, 0.01))
    strip = bpy.context.active_object
    strip.scale = (10.2, 0.05, 0.02)
    bpy.ops.object.transform_apply(scale=True)
    strip.data.materials.append(mat_brass)

    # Larger Sculpted Fist Rig centered at mid-height of taller dominoes!
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=(-3.6, 0, 1.32))
    fist_rig = bpy.context.active_object
    build_sculpted_fist(fist_rig, mat_burgundy, mat_brass, mat_espresso)

    # 4 Natural Translucent Concentric Shockwave Ripple Rings (thin, staggered, soft fade-out!)
    shock_rings = []
    ring_cfgs = [
        ("#F5D79E", 0.018, 0.0, 2.4),
        ("#D89E52", 0.014, 3.0, 2.8),
        ("#A62631", 0.012, 6.0, 3.2),
        ("#FAF0E0", 0.010, 9.0, 3.6),
    ]
    for r_idx, (col, r_thick, delay_f, max_sc) in enumerate(ring_cfgs):
        bpy.ops.mesh.primitive_torus_add(
            major_segments=64, minor_segments=16,
            major_radius=0.60, minor_radius=r_thick,
            location=(-0.95 + r_idx * 0.06, 0, 1.34),
            rotation=(0, math.radians(90), 0),
        )
        rg = bpy.context.active_object
        bpy.ops.object.shade_smooth()
        rmat, rfac = make_blended_ring_mat(f"ShockRing_{r_idx}", col, em_strength=2.2)
        rg.data.materials.append(rmat)
        shock_rings.append((rg, rfac, delay_f, max_sc))

    # 7 TALLER, STATELIER Dominoes (height=2.55, width=0.22, spacing=0.92 -> ZERO clipping, tall dramatic silhouette!)
    dominoes = []
    mats = [mat_burgundy, mat_crimson, mat_ivory, mat_burgundy, mat_crimson, mat_ivory, mat_burgundy]
    for i in range(7):
        dx = -0.82 + i * 0.92
        bpy.ops.object.empty_add(type="PLAIN_AXES", location=(dx + 0.11, 0, 0))
        hinge = bpy.context.active_object

        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(-0.11, 0, 1.275))
        slab = bpy.context.active_object
        slab.scale = (0.22, 0.98, 2.55)
        bpy.ops.object.transform_apply(scale=True)
        add_bevel(slab, 0.026, 4)
        slab.data.materials.append(mats[i])
        slab.parent = hinge

        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(-0.11, 0, 2.565))
        cap = bpy.context.active_object
        cap.scale = (0.23, 0.99, 0.055)
        bpy.ops.object.transform_apply(scale=True)
        cap.data.materials.append(mat_brass)
        cap.parent = hinge
        dominoes.append((hinge, i))

    # Warm Lighting
    bpy.ops.object.light_add(type="SUN", location=(5, -5, 10))
    sun = bpy.context.active_object
    sun.rotation_euler = (math.radians(46), math.radians(14), math.radians(36))
    sun.data.energy = 3.5
    sun.data.angle = math.radians(3.6)
    sun.data.color = (1.0, 0.94, 0.85)

    bpy.ops.object.light_add(type="AREA", location=(-4.8, -3.8, 5.2))
    fill = bpy.context.active_object
    fill.rotation_euler = (math.radians(56), 0, math.radians(-46))
    fill.data.energy = 300
    fill.data.size = 5.5
    fill.data.color = (1.0, 0.95, 0.88)

    bpy.ops.object.light_add(type="AREA", location=(4.5, 2.5, 4.5))
    rim = bpy.context.active_object
    rim.rotation_euler = (math.radians(60), 0, math.radians(140))
    rim.data.energy = 260
    rim.data.size = 4.2
    rim.data.color = (1.0, 0.86, 0.68)

    bpy.ops.object.camera_add(location=(-0.35, -9.2, 3.65))
    cam = bpy.context.active_object
    cam.data.lens = 35
    scene.camera = cam
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0.70, 0.0, 0.55))
    tgt = bpy.context.active_object
    tr = cam.constraints.new(type="TRACK_TO")
    tr.target = tgt
    tr.track_axis = "TRACK_NEGATIVE_Z"
    tr.up_axis = "UP_Y"

    for f in range(1, FRAMES + 1):
        scene.frame_set(f)

        if f <= 18:
            u = (f - 1) / 17.0
            fx = -2.90 - 0.95 * math.sin(u * math.pi * 0.5)
            frot = -10.0 * math.sin(u * math.pi * 0.5)
        elif f <= 31:
            u = (f - 18) / 13.0
            e = u * u * u
            fx = -3.85 + e * 2.30
            frot = -10.0 + e * 16.0
        elif f <= 52:
            u = (f - 31) / 21.0
            fx = -1.55 + 0.18 * math.sin(u * math.pi) - u * 0.50
            frot = 6.0 * (1.0 - u)
        else:
            fx = -2.05
            frot = 0.0

        fist_rig.location.x = fx
        fist_rig.location.z = 1.32 + math.sin(f * 0.08) * 0.025
        fist_rig.rotation_euler.y = math.radians(frot)
        fist_rig.keyframe_insert(data_path="location", frame=f)
        fist_rig.keyframe_insert(data_path="rotation_euler", frame=f)

        # 4 Staggered Concentric Soft-Fading Shockwave Rings!
        for rg, rfac, delay_f, max_sc in shock_rings:
            start_r = 30.0 + delay_f
            dur_r = 18.0
            if start_r <= f <= start_r + dur_r:
                su = (f - start_r) / dur_r
                ease_out = 1.0 - (1.0 - su) ** 2.4
                sc = 0.25 + ease_out * max_sc
                alpha = math.sin(su * math.pi) * (1.0 - su * 0.65) * 0.68
                rg.scale = (sc, sc, sc)
                rfac.default_value = max(0.0, alpha)
            else:
                rg.scale = (0.001, 0.001, 0.001)
                rfac.default_value = 0.0
            rg.keyframe_insert(data_path="scale", frame=f)
            rfac.keyframe_insert(data_path="default_value", frame=f)

        for hinge, idx in dominoes:
            start_f = 30.0 + idx * 6.5
            if f <= start_f:
                ang = 0.0
            else:
                dt = min(1.0, (f - start_f) / 17.0)
                ease = dt * dt * (3 - 2 * dt)
                max_ang = 48.0 if idx < 6 else 84.0
                ang = ease * max_ang
            hinge.rotation_euler.y = math.radians(ang)
            hinge.keyframe_insert(data_path="rotation_euler", frame=f)

        t_all = (f - 1) / (FRAMES - 1)
        shake = math.sin((f - 30) * 2.6) * 0.18 * max(0.0, 1.0 - (f - 30) / 9.0) if 30 <= f <= 39 else 0.0
        cam.location.x = -0.55 + t_all * 2.55 + shake
        cam.location.y = -9.2 + math.sin(t_all * math.pi * 0.85) * 0.85
        cam.location.z = 3.65 + t_all * 0.45 + shake * 0.6
        cam.keyframe_insert(data_path="location", frame=f)

    bpy.ops.render.render(animation=True)
    print("DONE:", OUT_MP4)


if __name__ == "__main__":
    build()
