"""《泪海》封面：左 2004 年 19 岁的眼泪，右 2024 年按在胸口的手，中间“泪海”。

用法（在 projects/leihai/styles/pixel 下，需要 sources/raw 里的原片）：
  uv run --with pillow python cover/make_cover.py
输出 cover/泪海_封面_16x9.png（3840×2160）与 cover/泪海_封面_4x3.png（2880×2160）。
"""
import random, subprocess, tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "cover"
SONG = "/System/Library/Fonts/Supplemental/Songti.ttc"
HEI = "/System/Library/Fonts/Hiragino Sans GB.ttc"

# 取帧：文件、时间、裁切框（相对 1920×1080 原帧，取人脸所在的竖条）
LEFT = ("sources/raw/M17-cristiano-goodbye.mp4", 126.8, (560, 0, 1700, 930))   # 2004 欧洲杯，19 岁低头的近景（告别视频收录），裁掉底部字幕
RIGHT = ("sources/raw/M13-fox-highlights.mp4", 640.6, (560, 140, 1560, 1080))   # 2024 双手按胸，裁掉顶部比分条


def grab(spec):
    f, t, box = spec
    with tempfile.TemporaryDirectory() as td:
        p = Path(td) / "f.png"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", str(ROOT / f), "-frames:v", "1", "-update", "1", str(p)], check=True)
        im = Image.open(p).convert("RGB"); im.load()
    return im.crop(box)


def grade(im):
    """与成片一致：降饱和、略提对比、轻微暖调。"""
    im = ImageEnhance.Color(im).enhance(0.8)
    im = ImageEnhance.Contrast(im).enhance(1.06)
    r, g, b = im.split()
    r = r.point(lambda v: min(255, int(v * 1.03)))
    b = b.point(lambda v: int(v * 0.95))
    return Image.merge("RGB", (r, g, b))


def cover_fill(im, w, h):
    s = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))


def grain(im, amount=10, seed=7):
    random.seed(seed)
    n = Image.effect_noise(im.size, amount).convert("L")
    n = Image.merge("RGB", (n, n, n))
    return Image.blend(im, Image.blend(im, n, 0.5), 0.12)


def make(W, H, name):
    half = W // 2
    left = cover_fill(grade(grab(LEFT)), half + H // 3, H)
    right = cover_fill(grade(grab(RIGHT)), half + H // 3, H)
    canvas = Image.new("RGB", (W, H))
    canvas.paste(right, (W - right.width, 0))
    # 左图向右渐隐，叠在右图上：两个年代在中间融成一片
    mask = Image.new("L", left.size, 255)
    md = ImageDraw.Draw(mask)
    fade = H // 3
    for i in range(fade):
        md.line([(left.width - fade + i, 0), (left.width - fade + i, H)], fill=int(255 * (1 - i / fade) ** 1.4))
    canvas.paste(left, (0, 0), mask)

    # 下方压暗，给标题留位置；四周暗角
    shade = Image.new("L", (W, H), 0)
    sd = ImageDraw.Draw(shade)
    for y in range(H):
        t = max(0.0, (y - H * 0.45) / (H * 0.55))
        sd.line([(0, y), (W, y)], fill=int(215 * t ** 1.3))
    canvas = Image.composite(Image.new("RGB", (W, H), (8, 8, 12)), canvas, shade)
    vig = Image.new("L", (W, H), 0)
    ImageDraw.Draw(vig).ellipse([-W * 0.15, -H * 0.2, W * 1.15, H * 1.2], fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(H // 6))
    canvas = Image.composite(canvas, Image.new("RGB", (W, H), (0, 0, 0)), vig)
    canvas = grain(canvas)

    d = ImageDraw.Draw(canvas)
    u = H / 2160
    # 年份：贴在两张脸的下方
    yf = ImageFont.truetype(HEI, round(54 * u))
    d.text((round(150 * u), round(H * 0.60)), "2004", font=yf, fill=(225, 215, 200))
    w24 = d.textlength("2024", font=yf)
    d.text((W - round(150 * u) - w24, round(H * 0.60)), "2024", font=yf, fill=(225, 215, 200))

    # 标题
    tf = ImageFont.truetype(SONG, round(420 * u), index=0)
    title = "泪海"
    tw = d.textlength(title, font=tf)
    ty = round(H * 0.63)
    for dx, dy, a in ((0, 10, 140), (0, 4, 90)):
        d.text(((W - tw) / 2 + dx * u, ty + dy * u), title, font=tf, fill=(0, 0, 0, a))
    d.text(((W - tw) / 2, ty), title, font=tf, fill=(246, 241, 232))

    sf = ImageFont.truetype(HEI, round(64 * u))
    sub = "许茹芸《泪海》 ×  C 罗 · 葡萄牙国家队 2003 – 2026"
    sw = d.textlength(sub, font=sf)
    d.text(((W - sw) / 2, ty + round(500 * u)), sub, font=sf, fill=(215, 205, 190))

    out = OUT / name
    canvas.save(out, optimize=True)
    print(out, canvas.size)


make(3840, 2160, "泪海_封面_16x9.png")
make(2880, 2160, "泪海_封面_4x3.png")
