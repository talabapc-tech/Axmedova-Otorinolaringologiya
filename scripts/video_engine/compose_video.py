# -*- coding: utf-8 -*-
"""Ultra-fast 1080p 30fps Apple iOS 26 Liquid Glass motion compositor -> H.264 MP4.
Combines Chrome-rendered RGBA Liquid Glass sprites with real-time NumPy/Pillow:
- Luminous drifting Apple aurora mesh background + spatial grid
- Spring-physics staggered card choreography & smooth slide cross-fades
- Live Dynamic Island with voice-RMS 9-bar waveform + circular progress ring
- Live animated medical vector effects on top of anatomical diagrams
- Apple Music Lyrics karaoke subtitles synced to exact WordBoundary timestamps
- Segmented Apple Keynote bottom chapter progress bar
"""
import json, math, pathlib, re, subprocess, sys, time
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import imageio_ffmpeg

W, H = 1920, 1080
FONT_DIR = "C:/Windows/Fonts/"
_fonts = {}


def F(size: int, weight: str = "s") -> ImageFont.FreeTypeFont:
    key = (size, weight)
    if key not in _fonts:
        fname = {"r": "segoeui.ttf", "s": "seguisb.ttf", "b": "segoeuib.ttf"}[weight]
        _fonts[key] = ImageFont.truetype(FONT_DIR + fname, size)
    return _fonts[key]


def clamp(v: float, a: float = 0.0, b: float = 1.0) -> float:
    return a if v < a else (b if v > b else v)


def ease_out(t: float, delay: float = 0.0, dur: float = 0.45) -> float:
    x = clamp((t - delay) / dur)
    return 1.0 - (1.0 - x) ** 3


def spring(t: float, delay: float = 0.0, dur: float = 0.72) -> float:
    x = clamp((t - delay) / dur)
    if x <= 0.0 or x >= 1.0:
        return x
    return 1.0 - (2.0 ** (-9.0 * x)) * math.cos(x * (2.0 * math.pi / 4.3))


class AuroraBG:
    """Fast NumPy luminous Apple iOS 26 mesh aurora + spatial grid."""
    def __init__(self):
        self.gw, self.gh = 160, 90
        gx, gy = np.meshgrid(np.linspace(0.0, 1.0, self.gw), np.linspace(0.0, 1.0, self.gh))
        self.gx = gx.astype(np.float32)
        self.gy = (gy * (H / W)).astype(np.float32)

        # Deep sapphire-midnight base gradient
        base = np.zeros((self.gh, self.gw, 3), dtype=np.float32)
        base[:, :, 0] = 6.0 + (1.0 - gy) * 7.0
        base[:, :, 1] = 13.0 + (1.0 - gy) * 18.0
        base[:, :, 2] = 26.0 + (1.0 - gy) * 32.0
        self.base = base

        self.orbs = [
            dict(c=np.array([28, 175, 205], np.float32), x=0.18, y=0.14, ax=0.09, ay=0.07, fx=0.20, fy=0.16, ph=0.2, r=0.40),
            dict(c=np.array([45, 108, 228], np.float32), x=0.80, y=0.45, ax=0.10, ay=0.08, fx=0.17, fy=0.14, ph=1.8, r=0.44),
            dict(c=np.array([104, 112, 232], np.float32), x=0.48, y=0.08, ax=0.12, ay=0.06, fx=0.14, fy=0.19, ph=3.4, r=0.38),
            dict(c=np.array([32, 178, 162], np.float32), x=0.22, y=0.78, ax=0.08, ay=0.07, fx=0.22, fy=0.17, ph=4.9, r=0.36),
        ]

        # Prebuild crisp subtle spatial grid mask (RGBA)
        grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        gd = ImageDraw.Draw(grid)
        for x in range(0, W, 64):
            gd.line([(x, 0), (x, H)], fill=(255, 255, 255, 8), width=1)
        for y in range(0, H, 64):
            gd.line([(0, y), (W, y)], fill=(255, 255, 255, 8), width=1)
        self.grid = grid

        # Prebuild frosted subtitle dock backdrop (1920x1080 transparent except dock)
        self.dock_x0, self.dock_y0, self.dock_x1, self.dock_y1 = 160, 944, 1760, 1044
        dock = Image.new("RGBA", (self.dock_x1 - self.dock_x0 + 40, self.dock_y1 - self.dock_y0 + 40), (0, 0, 0, 0))
        dd = ImageDraw.Draw(dock)
        dd.rounded_rectangle([20, 20, dock.width - 20, dock.height - 20], radius=28,
                             fill=(8, 16, 32, 208), outline=(255, 255, 255, 52), width=2)
        # Top specular sheen line
        dd.line([(54, 21), (dock.width - 54, 21)], fill=(255, 255, 255, 96), width=1)
        self.dock_img = dock

    def render(self, t: float) -> Image.Image:
        img = self.base.copy()
        for o in self.orbs:
            cx = o["x"] + math.sin(t * o["fx"] + o["ph"]) * o["ax"]
            cy = (o["y"] + math.cos(t * o["fy"] + o["ph"]) * o["ay"]) * (H / W)
            d2 = (self.gx - cx) ** 2 + (self.gy - cy) ** 2
            w = np.exp(-d2 / (o["r"] ** 2 * 0.48))
            img += w[..., None] * o["c"] * 0.42
        arr = np.clip(img, 0, 255).astype(np.uint8)
        bg = Image.fromarray(arr, mode="RGB").resize((W, H), resample=Image.BILINEAR).convert("RGBA")
        bg.alpha_composite(self.grid)
        return bg


def composite_sprite(canvas: Image.Image, sp_img: Image.Image, x: float, y: float, alpha: float = 1.0):
    if alpha <= 0.01:
        return
    if alpha >= 0.995:
        canvas.alpha_composite(sp_img, (int(round(x)), int(round(y))))
    else:
        im = sp_img.copy()
        a = im.getchannel("A").point(lambda v: int(v * alpha))
        im.putalpha(a)
        canvas.alpha_composite(im, (int(round(x)), int(round(y))))


def draw_dynamic_island(canvas: Image.Image, label: str, rms: float, global_t: float, slide_idx: int, total_slides: int, total_prog: float):
    d = ImageDraw.Draw(canvas)

    # Dynamic Island pill (top center, y=30..82)
    font_lbl = F(17, "s")
    tw = int(font_lbl.getlength(label))
    pill_w = max(360, tw + 180)
    x0 = (W - pill_w) // 2
    y0, y1 = 30, 82
    x1 = x0 + pill_w

    # Subtle outer glow around island
    d.rounded_rectangle([x0 - 2, y0 - 2, x1 + 2, y1 + 2], radius=28, fill=(56, 217, 245, 22))
    d.rounded_rectangle([x0, y0, x1, y1], radius=26, fill=(7, 11, 20, 238), outline=(255, 255, 255, 58), width=1)
    d.line([(x0 + 26, y0 + 1), (x1 - 26, y0 + 1)], fill=(255, 255, 255, 92), width=1)

    # Pulsing cyan status dot
    dot_x, dot_y = x0 + 28, (y0 + y1) // 2
    gr = int(7 + rms * 5)
    d.ellipse([dot_x - gr, dot_y - gr, dot_x + gr, dot_y + gr], fill=(56, 217, 245, 75))
    d.ellipse([dot_x - 5, dot_y - 5, dot_x + 5, dot_y + 5], fill=(90, 232, 255, 255))

    # Label text
    d.text((x0 + 48, y0 + 15), label, font=font_lbl, fill=(242, 249, 255, 255))

    # Divider
    sep_x = x1 - 92
    d.line([(sep_x, y0 + 15), (sep_x, y1 - 15)], fill=(255, 255, 255, 45), width=1)

    # 9-bar live audio waveform synced to rms
    weights = (0.42, 0.72, 0.95, 1.0, 0.85, 1.0, 0.88, 0.65, 0.45)
    wx = sep_x + 16
    cy = (y0 + y1) // 2
    for i, wgt in enumerate(weights):
        mod = 0.55 + 0.45 * math.sin(global_t * 13.0 + i * 1.15)
        bh = max(4.0, 5.0 + rms * 22.0 * wgt * mod)
        bx0 = wx + i * 7
        col = (103, 232, 249, 255) if i % 2 == 0 else (96, 165, 250, 255)
        d.rounded_rectangle([bx0, cy - bh / 2, bx0 + 4, cy + bh / 2], radius=2, fill=col)

    # Top-right counter pill + live radial progress ring
    cx0, cy0, cx1, cy1 = W - 196, 30, W - 56, 84
    d.rounded_rectangle([cx0, cy0, cx1, cy1], radius=27, fill=(16, 32, 60, 175), outline=(255, 255, 255, 50), width=1)
    # Ring
    rx, ry, rr = cx0 + 28, (cy0 + cy1) // 2, 13
    d.arc([rx - rr, ry - rr, rx + rr, ry + rr], start=0, end=360, fill=(255, 255, 255, 46), width=3)
    if total_prog > 0.005:
        d.arc([rx - rr, ry - rr, rx + rr, ry + rr], start=-90, end=-90 + total_prog * 360.0, fill=(56, 217, 245, 255), width=3)
    f_num = F(18, "b")
    f_dim = F(16, "r")
    s_cur = f"{slide_idx + 1:02d}"
    s_tot = f" / {total_slides:02d}"
    d.text((cx0 + 54, cy0 + 14), s_cur, font=f_num, fill=(255, 255, 255, 255))
    d.text((cx0 + 54 + int(f_num.getlength(s_cur)), cy0 + 16), s_tot, font=f_dim, fill=(180, 200, 224, 210))


def draw_diagram_motion(canvas: Image.Image, slide: dict, local_t: float, diag_rect: dict | None):
    """Adds smooth 30fps glowing animated medical cues directly over the Chrome diagram."""
    if not diag_rect:
        return
    d = ImageDraw.Draw(canvas)
    dx, dy, dw, dh = diag_rect["x"], diag_rect["y"], diag_rect["w"], diag_rect["h"]
    kind = slide.get("diagram", "")

    if kind == "ear_hero":
        # Expanding concentric acoustic rings around the hero ear emblem
        cx = dx + dw * 0.50
        cy = dy + dh * 0.50
        for k in range(3):
            p = ((local_t * 0.45) + k / 3.0) % 1.0
            r = 125 + p * 185
            a = int((1.0 - p) * 115)
            d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(103, 232, 249, a), width=2)

    elif kind == "ear_overview":
        # Traveling soundwave pulses inside outer ear canal + nerve impulse along VIII nerve
        sx0 = dx + dw * 0.14
        sy = dy + dh * 0.48
        for k in range(3):
            p = ((local_t * 0.72) + k / 3.0) % 1.0
            px = sx0 + p * (dw * 0.22)
            a = int(math.sin(p * math.pi) * 210)
            d.arc([px - 14, sy - 22, px + 14, sy + 22], start=-55, end=55, fill=(125, 240, 255, a), width=4)
        # Electric pulse racing along VIII nerve on right
        p_nerve = (local_t * 1.15) % 1.0
        nx = dx + dw * (0.83 + p_nerve * 0.11)
        ny = dy + dh * 0.49
        d.ellipse([nx - 11, ny - 11, nx + 11, ny + 11], fill=(56, 217, 245, 100))
        d.ellipse([nx - 5, ny - 5, nx + 5, ny + 5], fill=(255, 255, 255, 240))

    elif kind == "outer_ear":
        # Traveling soundwaves along S-shaped canal + tympanic glow
        sy = dy + dh * 0.505
        for k in range(4):
            p = ((local_t * 0.58) + k / 4.0) % 1.0
            px = dx + dw * (0.24 + p * 0.52)
            a = int(math.sin(p * math.pi) * 200)
            d.arc([px - 16, sy - 26, px + 16, sy + 26], start=-55, end=55, fill=(103, 232, 249, a), width=4)
        vib = 0.5 + 0.5 * math.sin(local_t * 16.0)
        tx, ty = dx + dw * 0.79, dy + dh * 0.505
        r_glow = 18 + vib * 16
        d.ellipse([tx - r_glow, ty - r_glow * 2.2, tx + r_glow, ty + r_glow * 2.2],
                  outline=(253, 230, 138, int(80 + vib * 110)), width=3)

    elif kind == "middle_ear":
        # Pulsing oval window amplification halo + rising air pressure bubbles in Eustachian tube
        osc = 0.5 + 0.5 * math.sin(local_t * 12.0)
        ox, oy = dx + dw * 0.765, dy + dh * 0.44
        rr = 22 + osc * 22
        d.ellipse([ox - rr, oy - rr, ox + rr, oy + rr], outline=(199, 210, 254, int(175 - osc * 110)), width=3)
        for k in range(2):
            p = ((local_t * 0.55) + k * 0.5) % 1.0
            ax = dx + dw * (0.41 + p * 0.095)
            ay = dy + dh * (0.85 - p * 0.21)
            a = int(math.sin(p * math.pi) * 225)
            d.ellipse([ax - 7, ay - 7, ax + 7, ay + 7], fill=(251, 191, 36, a))

    elif kind == "inner_ear":
        # Orbiting balance particles + cochlea ripple + VIII nerve impulse beads
        ang = local_t * 2.1
        bx = dx + dw * 0.33 + math.cos(ang) * 44
        by = dy + dh * 0.31 + math.sin(ang) * 38
        d.ellipse([bx - 8, by - 8, bx + 8, by + 8], fill=(94, 234, 212, 210))
        pulse = (local_t * 0.85) % 1.0
        cx, cy = dx + dw * 0.59, dy + dh * 0.61
        cr = 18 + pulse * 54
        d.ellipse([cx - cr, cy - cr, cx + cr, cy + cr], outline=(253, 230, 138, int((1 - pulse) * 190)), width=3)
        for k in range(3):
            p = ((local_t * 0.95) + k / 3.0) % 1.0
            nx = dx + dw * (0.68 + p * 0.24)
            ny = dy + dh * 0.46
            d.ellipse([nx - 6, ny - 6, nx + 6, ny + 6], fill=(255, 255, 255, 235))


def _svg_to_canvas(item, x, y):
    """SVG koordinatalarini (viewBox) videodagi piksellarga o‘tkazish."""
    sr = item.get("svgRect") if item else None
    if not sr:
        return None
    return sr["x"] + x * sr["w"] / sr["vw"], sr["y"] + y * sr["h"] / sr["vh"], sr["w"] / sr["vw"]


def draw_fx(canvas, fx_list, local_t, item):
    """Slide JSON dagi 'fx' ro‘yxatini jonli animatsiya sifatida chizadi (SVG koordinatalarida)."""
    if not fx_list or not item:
        return
    d = ImageDraw.Draw(canvas)
    for fx in fx_list:
        kind = fx.get("type")
        col = tuple(fx.get("color", [103, 232, 249]))
        if kind == "pulse":
            m = _svg_to_canvas(item, fx["x"], fx["y"])
            if not m:
                continue
            cx, cy, sc = m
            for k in range(2):
                p = ((local_t * fx.get("speed", 0.6)) + k * 0.5) % 1.0
                r = (fx.get("r", 22) + p * fx.get("grow", 40)) * sc
                a = int((1.0 - p) * 200)
                d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=col + (a,), width=3)
        elif kind == "flow":
            pts = [_svg_to_canvas(item, px, py) for px, py in fx["pts"]]
            if any(p is None for p in pts):
                continue
            segs = [(pts[i], pts[i + 1]) for i in range(len(pts) - 1)]
            lens = [math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in segs]
            tot = sum(lens) or 1.0
            n = fx.get("n", 5)
            for k in range(n):
                u = ((local_t * fx.get("speed", 0.35)) + k / n) % 1.0
                dist = u * tot
                for (a, b), ln in zip(segs, lens):
                    if dist <= ln:
                        f = dist / ln if ln else 0
                        px = a[0] + (b[0] - a[0]) * f
                        py = a[1] + (b[1] - a[1]) * f
                        al = int(math.sin(u * math.pi) * 235)
                        rr = fx.get("size", 7) * pts[0][2]
                        d.ellipse([px - rr * 1.9, py - rr * 1.9, px + rr * 1.9, py + rr * 1.9], fill=col + (al // 4,))
                        d.ellipse([px - rr, py - rr, px + rr, py + rr], fill=(255, 255, 255, al))
                        break
                    dist -= ln
        elif kind == "glow":
            m = _svg_to_canvas(item, fx["x"], fx["y"])
            if not m:
                continue
            cx, cy, sc = m
            b = 0.5 + 0.5 * math.sin(local_t * fx.get("speed", 3.0))
            r = fx.get("r", 26) * sc * (0.85 + 0.3 * b)
            d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=col + (int(90 + 140 * b),), width=3)
        elif kind == "wave":
            m = _svg_to_canvas(item, fx["x"], fx["y"])
            if not m:
                continue
            cx, cy, sc = m
            for k in range(3):
                p = ((local_t * 0.6) + k / 3.0) % 1.0
                px = cx + p * fx.get("len", 120) * sc
                al = int(math.sin(p * math.pi) * 220)
                h = fx.get("h", 22) * sc
                d.arc([px - 10, cy - h, px + 10, cy + h], start=-55, end=55, fill=col + (al,), width=4)


def draw_karaoke_subtitles(canvas: Image.Image, bg_helper: AuroraBG, slide: dict, local_t: float):
    # Composite frosted dock
    canvas.alpha_composite(bg_helper.dock_img, (bg_helper.dock_x0 - 20, bg_helper.dock_y0 - 20))

    words = slide.get("words") or []
    if not words:
        return

    CHUNK = 9
    active_idx = 0
    for i, w in enumerate(words):
        if local_t >= w["start"] - 0.04:
            active_idx = i

    chunk_idx = active_idx // CHUNK
    s0 = chunk_idx * CHUNK
    s1 = min(len(words), s0 + CHUNK)
    seg = words[s0:s1]

    font_reg = F(30, "s")
    font_now = F(32, "b")
    gap = 15

    # Measure total width so phrase is perfectly centered
    widths = []
    texts = []
    states = []
    for w in seg:
        txt = w["text"].replace("'", "‘")
        is_now = (local_t >= w["start"] - 0.04) and (local_t <= w["end"] + 0.14)
        is_past = local_t > w["end"] + 0.14
        st = "now" if is_now else ("past" if is_past else "fut")
        fn = font_now if is_now else font_reg
        widths.append(fn.getlength(txt))
        texts.append(txt)
        states.append(st)

    total_w = sum(widths) + gap * max(0, len(widths) - 1)
    max_w = (bg_helper.dock_x1 - bg_helper.dock_x0) - 80

    # If wider than dock, wrap neatly into 2 centered lines
    if total_w <= max_w:
        lines = [list(range(len(seg)))]
    else:
        mid = len(seg) // 2 + (len(seg) % 2)
        lines = [list(range(0, mid)), list(range(mid, len(seg)))]

    d = ImageDraw.Draw(canvas)
    dock_cy = (bg_helper.dock_y0 + bg_helper.dock_y1) // 2
    line_h = 38
    y_start = dock_cy - (len(lines) * line_h) // 2

    for li, idxs in enumerate(lines):
        lw = sum(widths[k] for k in idxs) + gap * max(0, len(idxs) - 1)
        x = (W - lw) / 2.0
        y = y_start + li * line_h
        for k in idxs:
            txt = texts[k]
            st = states[k]
            if st == "now":
                # Cyan luminous glow behind active word
                for ox, oy in ((-2, 0), (2, 0), (0, -2), (0, 2)):
                    d.text((x + ox, y - 2 + oy), txt, font=font_now, fill=(56, 217, 245, 95))
                d.text((x, y - 2), txt, font=font_now, fill=(255, 255, 255, 255))
            elif st == "past":
                d.text((x, y), txt, font=font_reg, fill=(238, 246, 255, 232))
            else:
                d.text((x, y), txt, font=font_reg, fill=(220, 235, 255, 108))
            x += widths[k] + gap


def draw_progress_bar(canvas: Image.Image, slides: list, active_idx: int, local_t: float):
    d = ImageDraw.Draw(canvas)
    n = len(slides)
    left, right, y = 56, W - 56, H - 18
    gap = 8
    seg_w = (right - left - gap * (n - 1)) / n
    for i in range(n):
        x0 = left + i * (seg_w + gap)
        x1 = x0 + seg_w
        d.rounded_rectangle([x0, y, x1, y + 6], radius=3, fill=(255, 255, 255, 42))
        frac = 1.0 if i < active_idx else (0.0 if i > active_idx else clamp(local_t / max(0.1, slides[i]["duration"])))
        if frac > 0.004:
            fx1 = max(x0 + 6, x0 + seg_w * frac)
            d.rounded_rectangle([x0, y, fx1, y + 6], radius=3, fill=(56, 217, 245, 255))


def main():
    timeline_path = pathlib.Path(sys.argv[1])
    sprites_dir = pathlib.Path(sys.argv[2])
    master_wav = pathlib.Path(sys.argv[3])
    out_mp4 = pathlib.Path(sys.argv[4])
    poster_jpg = pathlib.Path(sys.argv[5])
    final_preview_dir = pathlib.Path(sys.argv[6])

    tl = json.loads(timeline_path.read_text(encoding="utf-8"))
    manifest = json.loads((sprites_dir / "manifest.json").read_text(encoding="utf-8"))
    out_mp4.parent.mkdir(parents=True, exist_ok=True)
    final_preview_dir.mkdir(parents=True, exist_ok=True)

    # Preload all RGBA sprites into RAM (tiny, ~15 MB total -> zero disk IO during render!)
    brand_info = manifest["brand"]
    brand_img = Image.open(sprites_dir / brand_info["file"]).convert("RGBA")

    slide_sprites = []
    for sm in manifest["slides"]:
        items = {}
        for it in sm["items"]:
            im = Image.open(sprites_dir / it["file"]).convert("RGBA")
            items[it["role"]] = {**it, "img": im}
        slide_sprites.append(items)

    bg_engine = AuroraBG()
    fps = tl["fps"]
    total_frames = tl["totalFrames"]
    total_dur = tl["totalDuration"]
    slides = tl["slides"]

    # Pick inspection frame for each slide + poster frame
    inspect_map = {}
    for s in slides:
        mid_t = s["startTime"] + min(s["duration"] - 1.2, max(2.5, s["duration"] * 0.58))
        inspect_map[int(mid_t * fps)] = f"final_s{s['id']:02d}.jpg"
    poster_frame = int(2.6 * fps)

    ff = imageio_ffmpeg.get_ffmpeg_exe()
    cmd = [
        ff, "-y", "-loglevel", "error",
        "-f", "rawvideo", "-vcodec", "rawvideo", "-pix_fmt", "rgb24",
        "-s", f"{W}x{H}", "-r", str(fps), "-i", "pipe:0",
        "-i", str(master_wav),
        "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
        "-shortest", "-movflags", "+faststart",
        str(out_mp4),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)

    t0 = time.time()
    print(f"Compositing {total_frames} Full HD 1080p frames ({total_dur:.1f}s @ {fps}fps)...", flush=True)

    try:
        for f in range(total_frames):
            global_t = f / fps
            # Active slide
            s_idx = len(slides) - 1
            for i, s in enumerate(slides):
                if s["startTime"] <= global_t < s["startTime"] + s["duration"]:
                    s_idx = i
                    break
            slide = slides[s_idx]
            local_t = max(0.0, global_t - slide["startTime"])
            l_frame = min(len(slide["rms"]) - 1, max(0, int(local_t * fps)))
            rms = slide["rms"][l_frame]

            # 1. Animated Aurora Mesh Background
            canvas = bg_engine.render(global_t)

            # 2. Top-left brand pill + Dynamic Island + Counter Ring
            composite_sprite(canvas, brand_img, brand_info["x"], brand_info["y"], 1.0)
            clean_badge = re.sub(r"^(?:N-\d+|A-\d+|\d+)\s*•\s*", "", slide["badge"])
            draw_dynamic_island(canvas, f"{tl['code']} • {clean_badge}", rms, global_t, s_idx, len(slides), clamp(global_t / total_dur))

            # 3. Slide entrance/exit envelope
            fade_in = ease_out(local_t, 0.0, 0.42)
            rem = slide["duration"] - local_t
            fade_out = clamp(rem / 0.36) if rem < 0.36 else 1.0
            s_alpha = fade_in * fade_out

            sp = slide_sprites[s_idx]
            layout = slide["layout"]

            if layout == "hero":
                hl = sp["hero_left"]
                hr = sp["hero_right"]
                p_hl = spring(local_t, 0.08, 0.85)
                composite_sprite(canvas, hl["img"], hl["x"], hl["y"] + (1.0 - p_hl) * 34.0, clamp(p_hl) * fade_out)
                fy = math.sin(local_t * 1.45) * 9.0
                p_hr = spring(local_t, 0.22, 0.90)
                draw_diagram_motion(canvas, slide, local_t, hr["rect"])
                draw_fx(canvas, slide.get("fx"), local_t, hr)
                composite_sprite(canvas, hr["img"], hr["x"], hr["y"] + (1.0 - p_hr) * 28.0 + fy, clamp(p_hr) * fade_out)

            elif layout == "split_diagram":
                hd = sp["header"]
                dg = sp["diagram"]
                composite_sprite(canvas, hd["img"], hd["x"], hd["y"] + (1.0 - fade_in) * 18.0, s_alpha)
                p_dg = spring(local_t, 0.12, 0.78)
                composite_sprite(canvas, dg["img"], dg["x"], dg["y"] + (1.0 - p_dg) * 24.0, clamp(p_dg) * fade_out)
                if p_dg > 0.65:
                    draw_diagram_motion(canvas, slide, local_t, dg["rect"])
                    draw_fx(canvas, slide.get("fx"), local_t, dg)
                n_cards = len(slide["cards"])
                step_d = min(3.2, (slide.get("speechDuration") or 15.0) / (n_cards + 1.15))
                for k in range(n_cards):
                    c = sp[f"card_{k}"]
                    pk = spring(local_t, 0.45 + k * step_d, 0.75)
                    composite_sprite(canvas, c["img"], c["x"] + (1.0 - pk) * 38.0, c["y"], clamp(pk) * fade_out)

            elif layout == "split_metrics":
                hd = sp["header"]
                dg = sp["diagram"]
                composite_sprite(canvas, hd["img"], hd["x"], hd["y"] + (1.0 - fade_in) * 18.0, s_alpha)
                p_dg = spring(local_t, 0.12, 0.78)
                composite_sprite(canvas, dg["img"], dg["x"], dg["y"] + (1.0 - p_dg) * 24.0, clamp(p_dg) * fade_out)
                if p_dg > 0.65:
                    draw_diagram_motion(canvas, slide, local_t, dg["rect"])
                    draw_fx(canvas, slide.get("fx"), local_t, dg)
                for k in range(len(slide["metrics"])):
                    m = sp[f"metric_{k}"]
                    pm = spring(local_t, 0.35 + k * 0.28, 0.72)
                    composite_sprite(canvas, m["img"], m["x"], m["y"] + (1.0 - pm) * 24.0, clamp(pm) * fade_out)
                for k in range(len(slide["cards"])):
                    c = sp[f"card_{k}"]
                    pc = spring(local_t, 1.5 + k * 4.2, 0.75)
                    composite_sprite(canvas, c["img"], c["x"] + (1.0 - pc) * 34.0, c["y"], clamp(pc) * fade_out)

            elif layout == "pipeline":
                hd = sp["header"]
                composite_sprite(canvas, hd["img"], hd["x"], hd["y"] + (1.0 - fade_in) * 18.0, s_alpha)
                # Frosted container behind 5 pipeline nodes
                d = ImageDraw.Draw(canvas)
                d.rounded_rectangle([64, 274, 1856, 514], radius=30,
                                    fill=(18, 36, 68, int(155 * s_alpha)),
                                    outline=(255, 255, 255, int(58 * s_alpha)), width=1)
                # Animated glowing progress rail connecting nodes 1 -> 5
                beam_prog = clamp(local_t / max(1.0, (slide.get("speechDuration") or 22.0) * 0.72))
                d.line([(180, 356), (1740, 356)], fill=(255, 255, 255, int(45 * s_alpha)), width=4)
                if beam_prog > 0.01:
                    bx1 = 180 + beam_prog * (1740 - 180)
                    d.line([(180, 356), (bx1, 356)], fill=(56, 217, 245, int(235 * s_alpha)), width=5)
                active_step = min(4, int((local_t / max(1.0, (slide.get("speechDuration") or 22.0) * 0.76)) * 5))
                for k in range(len(slide["steps"])):
                    nd = sp[f"node_on_{k}"] if k <= active_step else sp[f"node_off_{k}"]
                    pn = spring(local_t, 0.25 + k * 0.22, 0.68)
                    composite_sprite(canvas, nd["img"], nd["x"], nd["y"] + (1.0 - pn) * 22.0, clamp(pn) * fade_out)
                for k in range(len(slide["compare"])):
                    cc = sp[f"compare_{k}"]
                    pc = spring(local_t, 4.6 + k * 2.4, 0.75)
                    composite_sprite(canvas, cc["img"], cc["x"], cc["y"] + (1.0 - pc) * 26.0, clamp(pc) * fade_out)

            elif layout == "clinical":
                hd = sp["header"]
                composite_sprite(canvas, hd["img"], hd["x"], hd["y"] + (1.0 - fade_in) * 18.0, s_alpha)
                gap_t = min(5.0, (slide.get("speechDuration") or 20.0) / 3.4)
                for k in range(len(slide["alerts"])):
                    cl = sp[f"clin_{k}"]
                    pc = spring(local_t, 0.40 + k * gap_t, 0.78)
                    composite_sprite(canvas, cl["img"], cl["x"], cl["y"] + (1.0 - pc) * 34.0, clamp(pc) * fade_out)

            elif layout == "outro":
                hd = sp["header"]
                composite_sprite(canvas, hd["img"], hd["x"], hd["y"] + (1.0 - fade_in) * 18.0, s_alpha)
                for k in range(len(slide["summary"])):
                    si = sp[f"sum_{k}"]
                    ps = spring(local_t, 0.35 + k * 0.55, 0.72)
                    composite_sprite(canvas, si["img"], si["x"] - (1.0 - ps) * 32.0, si["y"], clamp(ps) * fade_out)
                hw = sp["hw"]
                ph = spring(local_t, 2.1, 0.85)
                composite_sprite(canvas, hw["img"], hw["x"], hw["y"] + (1.0 - ph) * 30.0, clamp(ph) * fade_out)

            # 4. Apple Music Lyrics Karaoke Subtitle Dock + Bottom Story Progress Bar
            draw_karaoke_subtitles(canvas, bg_engine, slide, local_t)
            draw_progress_bar(canvas, slides, s_idx, local_t)

            rgb = canvas.convert("RGB")
            if f == poster_frame:
                rgb.save(poster_jpg, "JPEG", quality=93)
            if f in inspect_map:
                rgb.save(final_preview_dir / inspect_map[f], "JPEG", quality=92)

            proc.stdin.write(rgb.tobytes())

            if (f + 1) % 300 == 0 or f == total_frames - 1:
                el = time.time() - t0
                pct = (f + 1) / total_frames * 100.0
                print(f"  Frame {f + 1}/{total_frames} ({pct:.1f}%) — {el:.1f}s ({(f + 1) / max(0.1, el):.1f} fps)", flush=True)

        proc.stdin.close()
        rc = proc.wait()
        if rc != 0:
            raise RuntimeError(f"ffmpeg exited with {rc}")
        mb = out_mp4.stat().st_size / (1024 * 1024)
        print(f"SUCCESS: {out_mp4} ({mb:.2f} MB) in {time.time() - t0:.1f}s", flush=True)
    finally:
        if proc.poll() is None:
            proc.kill()


if __name__ == "__main__":
    main()
