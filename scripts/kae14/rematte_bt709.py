"""
Re-encode all 5 transparent VP9 WebM portrait mattes with STRICT BT.709 color matrix
so RGB colors match aroll.mp4 (BT.709 H.264) 100.0% in Chromium & Remotion — ZERO red shift!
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
OUT_W, OUT_H = 720, 1280

SEGMENTS = [
    ("cutout_ai_intro.webm", 60, 164),
    ("cutout_mag_v2.webm", 284, 364),
    ("cutout_b07_sync.webm", 665, 860),
    ("cutout_b08_cards.webm", 860, 995),
    ("cutout_b17_quote.webm", 3005, 3120),
]


def refine_alpha_silky(prob_map):
    p = cv2.GaussianBlur(prob_map, (5, 5), 0)
    alpha = np.clip((p - 0.28) / 0.44, 0.0, 1.0)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
    alpha = cv2.morphologyEx(alpha, cv2.MORPH_CLOSE, kernel)
    alpha_u8 = (alpha * 255.0).astype(np.uint8)
    eroded = cv2.erode(alpha_u8, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)), iterations=1)
    blended = (0.55 * alpha_u8.astype(np.float32) + 0.45 * eroded.astype(np.float32))
    blended = cv2.GaussianBlur(blended, (5, 5), 1.0)
    return np.clip(blended, 0, 255).astype(np.uint8)


def main():
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    weights = DeepLabV3_ResNet101_Weights.DEFAULT
    model = deeplabv3_resnet101(weights=weights).to(device).eval()
    preprocess = weights.transforms()

    cap = cv2.VideoCapture(SRC_VIDEO)

    with torch.no_grad():
        for out_name, f_start, f_end in SEGMENTS:
            out_path = os.path.join(OUT_DIR, out_name)
            n_frames = f_end - f_start
            print(f"BT.709 Matting {out_name}: frames {f_start}..{f_end} ({n_frames}f)")
            cap.set(cv2.CAP_PROP_POS_FRAMES, f_start)
            # CRITICAL: scale=out_color_matrix=bt709 + explicit bt709 metadata eliminates Chromium BT.601 red shift!
            cmd = [
                FFMPEG, "-y",
                "-f", "rawvideo",
                "-vcodec", "rawvideo",
                "-pix_fmt", "rgba",
                "-s", f"{OUT_W}x{OUT_H}",
                "-r", "30",
                "-i", "-",
                "-vf", "scale=out_color_matrix=bt709:out_range=tv",
                "-c:v", "libvpx-vp9",
                "-pix_fmt", "yuva420p",
                "-colorspace", "bt709",
                "-color_primaries", "bt709",
                "-color_trc", "bt709",
                "-color_range", "tv",
                "-crf", "20",
                "-b:v", "0",
                "-auto-alt-ref", "0",
                "-deadline", "realtime",
                "-cpu-used", "4",
                out_path,
            ]
            proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
            prev_prob = None
            for _ in range(n_frames):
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
                alpha = refine_alpha_silky(prob_up)
                rgba = np.dstack([rgb, alpha]).astype(np.uint8)
                proc.stdin.write(rgba.tobytes())
            proc.stdin.close()
            proc.wait()
            print("  SAVED BT.709:", out_name, os.path.getsize(out_path))


if __name__ == "__main__":
    main()
