"""
RTX 5090 Plan A: 3D Viewport Deconstruction Video Passes (frames 60..164 = 104 frames @ 30fps)
Generates 3 pixel-locked transparent VP9 WebM (yuva420p, 720x1280) passes from aroll.mp4:
  1. cutout_ai_intro.webm — Crisp real-color foreground portrait cutout (isolated in 3D viewport)
  2. clay_ai_intro.webm   — Blender Warm Alabaster Clay Shader pass (surface-smoothed matte sculpture with rim light)
  3. wire_ai_intro.webm   — 3D Topology Wireframe pass (anatomical contour lines + subtle quad mesh in warm brass over dark matte)
"""
import os
import subprocess
import cv2
import numpy as np
import torch
from torchvision.models.segmentation import deeplabv3_resnet101, DeepLabV3_ResNet101_Weights

FFMPEG = r"D:\GPT-SoVITS\app\ffmpeg.exe"
SRC_VIDEO = r"C:\Users\issuser\.gemini\antigravity\scratch\kae-ai-autoedit-pack\public\media\aroll.mp4"
OUT_DIR = r"C:\Users\issuser\.gemini\antigravity\scratch\kae-ai-autoedit-pack\public\media"
QA_DIR = r"C:\Users\issuser\.gemini\antigravity\brain\d316ceb0-d643-4e9d-82dc-3f81f7ab92f7\scratch\qa_plan_a"
os.makedirs(QA_DIR, exist_ok=True)

OUT_W, OUT_H = 720, 1280
F_START, F_END = 60, 164  # 104 frames (covers 02.00s .. 05.47s cleanly)


def refine_alpha(prob_map):
    p = cv2.GaussianBlur(prob_map, (5, 5), 0)
    alpha = np.clip((p - 0.30) / 0.42, 0.0, 1.0)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
    alpha = cv2.morphologyEx(alpha, cv2.MORPH_CLOSE, kernel)
    alpha = cv2.GaussianBlur(alpha, (5, 5), 1.1)
    alpha = np.clip(alpha * 1.08 - 0.04, 0.0, 1.0)
    return (alpha * 255.0).astype(np.uint8)


def make_clay_pass(bgr, alpha_u8):
    """Blender-style warm alabaster matte clay sculpture pass preserving facial volume & lips."""
    # Edge-preserving bilateral smooth removes fabric micro-noise & skin pores like matte 3D clay
    smooth = cv2.bilateralFilter(bgr, d=9, sigmaColor=55, sigmaSpace=55)
    smooth = cv2.bilateralFilter(smooth, d=7, sigmaColor=42, sigmaSpace=42)
    gray = cv2.cvtColor(smooth, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255.0

    # Compute subtle 3D normal-like shading from image luminance gradients
    gx = cv2.Sobel(gray, cv2.CV_32F, 1, 0, ksize=3)
    gy = cv2.Sobel(gray, cv2.CV_32F, 0, 1, ksize=3)
    # Directional studio key light from upper-left (-0.55, -0.65)
    ndotl = np.clip(0.55 + (-0.55 * gx - 0.65 * gy) * 1.45, 0.0, 1.0)
    shade = np.clip(gray * 0.72 + ndotl * 0.36, 0.0, 1.0)
    # Sculpted S-curve contrast
    shade = np.clip((shade - 0.08) * 1.18, 0.0, 1.0)

    # Subtle edge rim light along portrait alpha silhouette (classic Blender MatCap clay look!)
    a_f = alpha_u8.astype(np.float32) / 255.0
    a_blur = cv2.GaussianBlur(a_f, (21, 21), 6.0)
    rim = np.clip((a_f - a_blur) * 3.2, 0.0, 1.0)
    shade = np.clip(shade + rim * 0.24, 0.0, 1.0)

    # Map luminance to Warm Alabaster Clay palette: shadow #4F443E -> highlight #F0E6DA (RGB)
    r = (79 + shade * (242 - 79))
    g = (68 + shade * (230 - 68))
    b = (62 + shade * (216 - 62))
    rgb = np.stack([r, g, b], axis=2).clip(0, 255).astype(np.uint8)
    return np.dstack([rgb, alpha_u8])


def make_wireframe_pass(bgr, alpha_u8, grid_overlay):
    """3D Topology Wireframe pass: dark matte espresso base + glowing warm brass contour & quad mesh."""
    smooth = cv2.bilateralFilter(bgr, d=7, sigmaColor=45, sigmaSpace=45)
    gray = cv2.cvtColor(smooth, cv2.COLOR_BGR2GRAY)

    # Multi-scale crisp anatomical contours (eyes, nose, lips, hair, scarf folds, sweater outline)
    e1 = cv2.Canny(gray, 36, 105)
    e2 = cv2.Canny(cv2.GaussianBlur(gray, (5, 5), 1.2), 22, 68)
    # Silhouette outline from alpha mask
    sil = cv2.Canny(alpha_u8, 60, 160)
    sil = cv2.dilate(sil, np.ones((2, 2), np.uint8), iterations=1)

    # Combine fine wireframe contours + topological quad grid modulated by luminance
    edges = np.maximum(e1, (e2 * 0.65).astype(np.uint8))
    edges = np.maximum(edges, sil)
    edges_glow = cv2.GaussianBlur(edges.astype(np.float32) / 255.0, (5, 5), 1.2)
    edges_f = np.clip(edges.astype(np.float32) / 255.0 + edges_glow * 0.75, 0.0, 1.0)

    # Subtle shaded matte espresso clay under-body so 3D form remains readable
    lum = (gray.astype(np.float32) / 255.0)
    base_r = 26 + lum * 32
    base_g = 20 + lum * 25
    base_b = 18 + lum * 22

    # Warm Champagne Brass (#E6BD83) wireframe + subtle Burgundy (#A92733) contour accents
    wire_intensity = np.clip(edges_f * 1.15 + grid_overlay * (0.22 + lum * 0.28), 0.0, 1.0)
    r = base_r * (1.0 - wire_intensity) + 235 * wire_intensity
    g = base_g * (1.0 - wire_intensity) + 194 * wire_intensity
    b = base_b * (1.0 - wire_intensity) + 132 * wire_intensity

    # Highlight silhouette edge in bright ivory-gold
    sil_f = (sil.astype(np.float32) / 255.0)
    r = np.clip(r + sil_f * 90, 0, 255)
    g = np.clip(g + sil_f * 70, 0, 255)
    b = np.clip(b + sil_f * 45, 0, 255)

    rgb = np.stack([r, g, b], axis=2).astype(np.uint8)
    return np.dstack([rgb, alpha_u8])


def build_topo_grid(w, h):
    """Precompute a subtle curved 3D-feel quad + diagonal topology mesh (0..1 float)."""
    canvas = np.zeros((h, w), dtype=np.float32)
    step = 26
    # Subtle barrel-warped contour grid centered around face/torso (x=360, y=520)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    dx = (xx - 360.0) / 360.0
    dy = (yy - 520.0) / 640.0
    r2 = dx * dx + dy * dy
    u = xx + dx * r2 * 48.0
    v = yy + dy * r2 * 42.0
    line_u = (np.abs((u % step) - step * 0.5) < 0.75).astype(np.float32)
    line_v = (np.abs((v % step) - step * 0.5) < 0.75).astype(np.float32)
    # Vertex dots at intersections
    verts = (line_u * line_v) * 1.8
    canvas = np.clip(np.maximum(line_u, line_v) * 0.55 + verts, 0.0, 1.0)
    return canvas


def start_vp9_writer(out_path):
    cmd = [
        FFMPEG, "-y",
        "-f", "rawvideo",
        "-vcodec", "rawvideo",
        "-pix_fmt", "rgba",
        "-s", f"{OUT_W}x{OUT_H}",
        "-r", "30",
        "-i", "-",
        "-c:v", "libvpx-vp9",
        "-pix_fmt", "yuva420p",
        "-crf", "22",
        "-b:v", "0",
        "-auto-alt-ref", "0",
        "-deadline", "realtime",
        "-cpu-used", "4",
        out_path,
    ]
    return subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)


def main():
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print("Loading DeepLabV3-ResNet101 on", device)
    weights = DeepLabV3_ResNet101_Weights.DEFAULT
    model = deeplabv3_resnet101(weights=weights).to(device).eval()
    preprocess = weights.transforms()

    topo_grid = build_topo_grid(OUT_W, OUT_H)

    p_cut = os.path.join(OUT_DIR, "cutout_ai_intro.webm")
    p_clay = os.path.join(OUT_DIR, "clay_ai_intro.webm")
    p_wire = os.path.join(OUT_DIR, "wire_ai_intro.webm")

    w_cut = start_vp9_writer(p_cut)
    w_clay = start_vp9_writer(p_clay)
    w_wire = start_vp9_writer(p_wire)

    cap = cv2.VideoCapture(SRC_VIDEO)
    cap.set(cv2.CAP_PROP_POS_FRAMES, F_START)
    n_frames = F_END - F_START
    print(f"Generating 3 passes for frames {F_START}..{F_END} ({n_frames}f)...")

    prev_prob = None
    with torch.no_grad():
        for idx in range(n_frames):
            ret, frame_bgr = cap.read()
            if not ret:
                break
            bgr = cv2.resize(frame_bgr, (OUT_W, OUT_H), interpolation=cv2.INTER_AREA)
            rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
            inp = torch.from_numpy(rgb).permute(2, 0, 1)
            batch = preprocess(inp).unsqueeze(0).to(device)
            logits = model(batch)["out"][0]
            probs = torch.softmax(logits, dim=0)[15].cpu().numpy()
            prob_up = cv2.resize(probs, (OUT_W, OUT_H), interpolation=cv2.INTER_LINEAR)

            if prev_prob is not None:
                prob_up = 0.72 * prob_up + 0.28 * prev_prob
            prev_prob = prob_up

            alpha = refine_alpha(prob_up)
            rgba_cut = np.dstack([rgb, alpha]).astype(np.uint8)
            rgba_clay = make_clay_pass(bgr, alpha)
            rgba_wire = make_wireframe_pass(bgr, alpha, topo_grid)

            w_cut.stdin.write(rgba_cut.tobytes())
            w_clay.stdin.write(rgba_clay.tobytes())
            w_wire.stdin.write(rgba_wire.tobytes())

            # Save QA triptych on frame idx=50 (global f110, middle of "这个我")
            if idx == 50:
                bg_dark = np.full((OUT_H, OUT_W, 3), (20, 24, 30), dtype=np.float32)
                def comp(rgba):
                    a = (rgba[:, :, 3:4].astype(np.float32) / 255.0)
                    c_bgr = rgba[:, :, 2::-1].astype(np.float32)
                    return (c_bgr * a + bg_dark * (1.0 - a)).astype(np.uint8)
                triptych = np.hstack([comp(rgba_cut), comp(rgba_clay), comp(rgba_wire)])
                cv2.imwrite(os.path.join(QA_DIR, "passes_triptych.jpg"), cv2.resize(triptych, (1080, 640)))

    for w in (w_cut, w_clay, w_wire):
        w.stdin.close()
        w.wait()
    print("DONE:", p_cut, os.path.getsize(p_cut), "|", p_clay, os.path.getsize(p_clay), "|", p_wire, os.path.getsize(p_wire))


if __name__ == "__main__":
    main()
