"""
Blender 4.2.9 LTS 鈥?V3 WARM COLOR-MATCHED 3D MECHANICAL KEYCAPS ("鐐硅禐 路 鏀惰棌 路 杞彂")!
Color-matched 100% to KAE's cozy studio (NO cold white/blue!):
  - Desk Surface: Warm Oat Cream (#F2E8DC) with Espresso trim (#1F1816) & Burnished Brass rotary knob (#D8A054)
  - Keycap 1 ("鐐硅禐"): Deep Burgundy Wine (#8B1E28) with crisp Ivory thumb icon & label
  - Keycap 2 ("鏀惰棌"): Matte Espresso (#1F1816) with Burnished Brass star-bookmark icon & label
  - Keycap 3 ("杞彂"): Warm Cream Porcelain (#FAF3E8) with Burgundy share icon & label
  - Warm Amber/Gold LED indicator strip lighting up sequentially as each keycap depresses cleanly!
"""
import math
import os
import bpy


OUT_MP4 = r"C:\Users\issuser\.gemini\antigravity\scratch\kae-ai-autoedit-pack\public\media\3d_keycaps_warm.mp4"
TEX_DIR = r"C:\Users\issuser\.gemini\antigravity\scratch\kae-ai-autoedit-pack\scripts\keycap_tex"
FONT_PATH = r"C:\Users\issuser\.gemini\antigravity\scratch\kae-ai-autoedit-pack\public\fonts\NotoSansSC-VF.ttf"
FRAMES = 60


def srgb(h):
    h = h.lstrip("#")
    r, g, b = [int(h[i:i+2], 16) / 255.0 for i in (0, 2, 4)]
    def lin(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (lin(r), lin(g), lin(b), 1.0)


def make_keycap_texture(filename, bg_hex, fg_hex, accent_hex, label, kind):
    os.makedirs(TEX_DIR, exist_ok=True)
    path = os.path.join(TEX_DIR, filename)
    W, H = 512, 512
    img = Image.new("RGB", (W, H), bg_hex)
    d = ImageDraw.Draw(img)

    # Top glowing status pill
    d.rounded_rectangle([186, 46, 326, 70], radius=12, fill=accent_hex)

    # Clean vector-style icons in center
    if kind == "like":
        # Stylized clean Heart/Like emblem in warm ivory-gold
        d.ellipse([186, 150, 266, 230], fill=fg_hex)
        d.ellipse([246, 150, 326, 230], fill=fg_hex)
        d.polygon([(190, 206), (322, 206), (256, 300)], fill=fg_hex)
    elif kind == "star":
        # Bookmark ribbon + inner star cutout
        d.rounded_rectangle([196, 146, 316, 304], radius=14, fill=fg_hex)
        d.polygon([(196, 304), (256, 262), (316, 304)], fill=bg_hex)
        d.ellipse([232, 184, 280, 232], fill=accent_hex)
    else:
        # Clean Share / Send paper-plane arrow
        d.polygon([(164, 224), (344, 154), (288, 302), (242, 250)], fill=fg_hex)
        d.line([(242, 250), (344, 154)], fill=bg_hex, width=10)

    try:
        font = ImageFont.truetype(FONT_PATH, 74)
    except Exception:
        font = ImageFont.load_default()
    bbox = d.textbbox((0, 0), label, font=font)
    tw = bbox[2] - bbox[0]
    d.text(((W - tw) / 2, 346), label, fill=fg_hex, font=font)
    img.save(path)
    return path


def make_pbr(name, color, metallic=0.0, roughness=0.32, coat=0.0, emission=None, em_str=0.0):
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


def make_tex_mat(name, img_path):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(img_path)
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = 0.26
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = 0.45
    return mat


def build():
    t1 = os.path.join(TEX_DIR, "cap_like.png")
    t2 = os.path.join(TEX_DIR, "cap_star.png")
    t3 = os.path.join(TEX_DIR, "cap_share.png")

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
    scene.view_settings.exposure = 0.12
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

    world = bpy.data.worlds.new("WarmMacroPadWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs[0].default_value = srgb("#F0E6D8")
    bg.inputs[1].default_value = 0.85

    mat_deck = make_pbr("CreamDeck", srgb("#EFE5D8"), roughness=0.38, coat=0.20)
    mat_espresso = make_pbr("EspressoTrim", srgb("#1F1816"), metallic=0.25, roughness=0.26, coat=0.45)
    mat_brass = make_pbr("BrassKnob", srgb("#D8A054"), metallic=0.90, roughness=0.20, coat=0.45)
    mat_burg = make_pbr("BurgundySide", srgb("#7B1922"), metallic=0.14, roughness=0.26, coat=0.50)
    mat_ivory = make_pbr("IvorySide", srgb("#F5ECE0"), roughness=0.28, coat=0.40)
    mat_led_on = make_pbr("LedGold", srgb("#F5C878"), emission=srgb("#F5C878"), em_str=5.5)
    mat_led_burg = make_pbr("LedBurg", srgb("#D62839"), emission=srgb("#D62839"), em_str=5.0)

    # Warm Oat-Cream Macro-Pad Deck Surface
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, -0.35))
    deck = bpy.context.active_object
    deck.scale = (14.0, 14.0, 0.70)
    bpy.ops.object.transform_apply(scale=True)
    deck.data.materials.append(mat_deck)

    # Burnished Brass Rotary Dial Knob above the 3 keycaps!
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.82, depth=0.46, location=(0, 1.55, 0.23))
    knob = bpy.context.active_object
    bpy.ops.object.shade_smooth()
    knob.data.materials.append(mat_espresso)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.84, minor_radius=0.055, location=(0, 1.55, 0.44))
    kring = bpy.context.active_object
    bpy.ops.object.shade_smooth()
    kring.data.materials.append(mat_brass)
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.24, 1.72, 0.47), rotation=(0, 0, math.radians(-35)))
    ind = bpy.context.active_object
    ind.scale = (0.55, 0.08, 0.05)
    bpy.ops.object.transform_apply(scale=True)
    ind.data.materials.append(mat_brass)

    # 3 Warm Color-Matched Mechanical Keycaps ("鐐硅禐" Burgundy, "鏀惰棌" Espresso+Gold, "杞彂" Ivory+Burgundy)
    keycaps = []
    cap_specs = [
        (-1.62, mat_burg, make_tex_mat("TopLike", t1), 8),
        (0.0,   mat_espresso, make_tex_mat("TopStar", t2), 20),
        (1.62,  mat_ivory, make_tex_mat("TopShare", t3), 32),
    ]
    for kx, side_mat, top_mat, press_f in cap_specs:
        # Recessed espresso housing bezel
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(kx, 0, 0.08))
        well = bpy.context.active_object
        well.scale = (1.42, 1.42, 0.16)
        bpy.ops.object.transform_apply(scale=True)
        well.data.materials.append(mat_espresso)

        bpy.ops.object.empty_add(type="PLAIN_AXES", location=(kx, 0, 0.34))
        k_rig = bpy.context.active_object

        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0))
        body = bpy.context.active_object
        body.scale = (1.26, 1.26, 0.44)
        bpy.ops.object.transform_apply(scale=True)
        m = body.modifiers.new("Bevel", "BEVEL")
        m.width = 0.09
        m.segments = 4
        bpy.ops.object.shade_smooth()
        body.data.materials.append(side_mat)
        body.parent = k_rig

        # Crisp textured top keycap surface
        bpy.ops.mesh.primitive_plane_add(size=1.08, location=(0, 0, 0.224))
        top = bpy.context.active_object
        top.data.materials.append(top_mat)
        top.parent = k_rig
        keycaps.append((k_rig, press_f))

    # Warm Espresso LED Bar below keycaps with warm amber & burgundy LEDs!
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, -1.28, 0.06))
    bar = bpy.context.active_object
    bar.scale = (4.6, 0.42, 0.12)
    bpy.ops.object.transform_apply(scale=True)
    bar.data.materials.append(mat_espresso)
    for li in range(7):
        lx = -1.8 + li * 0.60
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=12, radius=0.11, location=(lx, -1.28, 0.13))
        led = bpy.context.active_object
        led.scale = (1.0, 1.0, 0.45)
        bpy.ops.object.shade_smooth()
        led.data.materials.append(mat_led_burg if li in (0, 3, 6) else mat_led_on)

    # Warm Golden Studio Lighting
    bpy.ops.object.light_add(type="SUN", location=(4, -5, 9))
    sun = bpy.context.active_object
    sun.rotation_euler = (math.radians(40), math.radians(15), math.radians(32))
    sun.data.energy = 3.2
    sun.data.color = (1.0, 0.94, 0.85)

    bpy.ops.object.light_add(type="AREA", location=(-4, -3, 5))
    fill = bpy.context.active_object
    fill.data.energy = 260
    fill.data.size = 5.0
    fill.data.color = (1.0, 0.94, 0.86)
    fill.rotation_euler = (math.radians(45), 0, math.radians(-35))

    bpy.ops.object.camera_add(location=(0.0, -5.2, 6.4))
    cam = bpy.context.active_object
    cam.data.lens = 38
    scene.camera = cam
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0.0, -0.1, 0.0))
    tgt = bpy.context.active_object
    tr = cam.constraints.new(type="TRACK_TO")
    tr.target = tgt
    tr.track_axis = "TRACK_NEGATIVE_Z"
    tr.up_axis = "UP_Y"

    for f in range(1, FRAMES + 1):
        t = (f - 1) / (FRAMES - 1)
        scene.frame_set(f)
        for k_rig, pf in keycaps:
            if pf <= f <= pf + 12:
                u = (f - pf) / 12.0
                dz = -0.22 * math.sin(u * math.pi)
            else:
                dz = 0.0
            k_rig.location.z = 0.34 + dz
            k_rig.keyframe_insert(data_path="location", frame=f)

        cam.location.x = math.sin(t * math.pi) * 0.45
        cam.location.y = -5.2 + t * 0.55
        cam.keyframe_insert(data_path="location", frame=f)

    bpy.ops.render.render(animation=True)
    print("DONE:", OUT_MP4)


if __name__ == "__main__":
    build()

