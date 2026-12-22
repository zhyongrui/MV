"""给素材做带时间戳的抽帧总览，用来看片定位。

用法（在 projects/leihai/styles/pixel 下）：
  uv run --with pillow python mv/tools/sheet.py sources/raw/M09-cctv-first-half.mp4 900 1200 5 -o /tmp/x.jpg
  参数：文件 起点秒 终点秒 间隔秒 [-c 列数] [-w 缩略图宽] [-o 输出]
"""
import argparse, subprocess, tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ap = argparse.ArgumentParser()
ap.add_argument("file"); ap.add_argument("start", type=float); ap.add_argument("end", type=float); ap.add_argument("step", type=float)
ap.add_argument("-c", "--cols", type=int, default=8); ap.add_argument("-w", "--width", type=int, default=320)
ap.add_argument("-o", "--out", default="sheet.jpg")
a = ap.parse_args()

font = ImageFont.truetype("/System/Library/Fonts/Hiragino Sans GB.ttc", 20)
times, t = [], a.start
while t <= a.end + 1e-6:
    times.append(t); t += a.step
thumbs = []
with tempfile.TemporaryDirectory() as td:
    for i, t in enumerate(times):
        p = Path(td) / f"{i}.jpg"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.3f}", "-i", a.file, "-frames:v", "1",
                        "-vf", f"scale={a.width}:-2", str(p)], check=False)
        if p.exists():
            im = Image.open(p).convert("RGB"); im.load(); thumbs.append((t, im))
if not thumbs:
    raise SystemExit("没有抽到帧")
w, h = thumbs[0][1].size
rows = (len(thumbs) + a.cols - 1) // a.cols
sheet = Image.new("RGB", (a.cols * (w + 4), rows * (h + 4)), (0, 0, 0))
d = ImageDraw.Draw(sheet)
for i, (t, im) in enumerate(thumbs):
    x, y = (i % a.cols) * (w + 4), (i // a.cols) * (h + 4)
    sheet.paste(im, (x, y))
    lab = f"{int(t // 60)}:{t % 60:05.2f}"
    d.rectangle([x, y, x + 96, y + 26], fill=(0, 0, 0))
    d.text((x + 4, y + 2), lab, font=font, fill=(255, 220, 90))
sheet.save(a.out, quality=85)
print(a.out, len(thumbs), "帧")
