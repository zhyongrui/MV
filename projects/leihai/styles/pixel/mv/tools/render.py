"""按 mv/edl.json 渲染《泪海》。

每一镜：有 clip 就从素材里截取，没有就生成字卡（镜号、画面描述、歌词）。
小标、大字、片尾字都先用 Pillow 画成透明 PNG，再由 ffmpeg 叠加（本机 ffmpeg 没有 drawtext）。

用法（在 projects/leihai/styles/pixel 下）：
  uv run --with pillow python mv/tools/render.py            # 预演版：右上角带镜号和歌曲时间
  uv run --with pillow python mv/tools/render.py --clean    # 干净版：不带调试信息
  uv run --with pillow python mv/tools/render.py --only S27-S31   # 只渲染部分镜头（小样）

输出在 mv/renders/（不进版本库）。
"""
import argparse, hashlib, json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
EDL = ROOT / "mv" / "edl.json"
OUT = ROOT / "mv" / "renders"
CACHE = OUT / ".cache"
FONT = "/System/Library/Fonts/Hiragino Sans GB.ttc"
LATIN = "/System/Library/Fonts/Supplemental/Arial Unicode.ttf"  # 葡语等带变音符的拉丁文字

ap = argparse.ArgumentParser()
ap.add_argument("--clean", action="store_true")
ap.add_argument("--only")
ap.add_argument("--name", default=None)
args = ap.parse_args()

edl = json.loads(EDL.read_text(encoding="utf-8"))
FPS = edl["fps"]; W, H = edl["size"]
shots = edl["shots"]
if args.only:
    a, b = args.only.split("-")
    ids = [s["id"] for s in shots]
    shots = shots[ids.index(a): ids.index(b) + 1]
CACHE.mkdir(parents=True, exist_ok=True)

def font(size, idx=0):
    return ImageFont.truetype(FONT, size, index=idx)

def fmt(t):
    return f"{int(t // 60)}:{t % 60:04.1f}"

def wrap(draw, text, f, width):
    lines = []
    for para in text.split("\n"):
        cur = ""
        for ch in para:
            if draw.textlength(cur + ch, font=f) > width and cur:
                lines.append(cur); cur = ch
            else:
                cur += ch
        lines.append(cur)
    return lines

def png(name, fn):
    p = CACHE / name
    if not p.exists():
        im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        fn(im, ImageDraw.Draw(im))
        im.save(p)
    return p

def card(s):
    """无素材时的字卡。"""
    key = hashlib.md5(json.dumps([s["id"], s["picture"], s["lyric"], s["material"], s["framing"]], ensure_ascii=False).encode()).hexdigest()[:10]
    def draw(im, d):
        d.rectangle([0, 0, W, H], fill=(18, 20, 24, 255))
        d.text((120, 90), f"{s['id']}  ·  {s['material']}  ·  {s['framing']}   预演 · 素材未到", font=font(36), fill=(130, 135, 145))
        f = font(56)
        y = 200
        for ln in wrap(d, s["picture"], f, W - 240):
            d.text((120, y), ln, font=f, fill=(215, 218, 224)); y += 82
        if s["lyric"]:
            d.text((120, H - 300), s["lyric"], font=font(46), fill=(200, 170, 120))
    return png(f"card2-{s['id']}-{key}.png", draw)

def label_png(text):
    key = hashlib.md5(text.encode()).hexdigest()[:10]
    def draw(im, d):
        f = font(38)
        lines = text.split("\n")
        y = H - 90 - 54 * (len(lines) - 1)
        for ln in lines:
            d.text((92, y + 2), ln, font=f, fill=(0, 0, 0, 160))
            d.text((90, y), ln, font=f, fill=(240, 240, 240, 255)); y += 54
    return png(f"label-{key}.png", draw)

def title_png(text):
    key = hashlib.md5(text.encode()).hexdigest()[:10]
    def draw(im, d):
        lines = text.split("\n")
        sizes = [44 if any(c.isascii() and c.isalpha() for c in ln) and not any("一" <= c <= "鿿" for c in ln) else 60 for ln in lines]
        total = sum(sz * 1.7 for sz in sizes)
        y = (H - total) / 2
        for ln, sz in zip(lines, sizes):
            cjk = any("\u4e00" <= c <= "\u9fff" for c in ln)
            f = font(sz) if cjk else ImageFont.truetype(LATIN, sz)
            for sub in wrap(d, ln, f, W - 300):
                w = d.textlength(sub, font=f)
                d.text(((W - w) / 2 + 2, y + 2), sub, font=f, fill=(0, 0, 0, 180))
                d.text(((W - w) / 2, y), sub, font=f, fill=(245, 245, 245, 255))
                y += sz * 1.7
    return png(f"title-{key}-{Path(LATIN).stem.replace(' ', '')}.png", draw)

def hud_png(s):
    def draw(im, d):
        t = f"{s['id']}  {fmt(s['start'])}–{fmt(s['end'])}"
        f = font(28)
        w = d.textlength(t, font=f)
        d.rectangle([W - w - 60, 30, W - 30, 78], fill=(0, 0, 0, 140))
        d.text((W - w - 45, 36), t, font=f, fill=(255, 220, 120, 255))
    return png(f"hud-{s['id']}-{s['start']}-{s['end']}.png", draw)

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        print(" ".join(map(str, cmd)), "\n", r.stderr[-2000:], file=sys.stderr); sys.exit(1)

segs = []
for s in shots:
    n = round(s["end"] * FPS) - round(s["start"] * FPS)
    dur = n / FPS
    inputs, chain = [], []
    clip = s.get("clip")
    if clip:
        src = ROOT / clip["file"]
        inputs += ["-ss", str(clip["in"]), "-i", str(src)]
        speed = clip.get("speed", 1.0)
        crop = ""
        if clip.get("crop"):  # [宽, 高, 左, 上]，均为相对比例，例如裁掉底部烧录字幕
            cw, ch, cx, cy = clip["crop"]
            crop = f"crop=iw*{cw}:ih*{ch}:iw*{cx}:ih*{cy},"
        chain.append(f"[0:v]{crop}setpts=PTS/{speed},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,fps={FPS}[v0]" if crop else
                     f"[0:v]setpts=PTS/{speed},scale={W}:{H}:force_original_aspect_ratio=decrease,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2,setsar=1,fps={FPS}[v0]")
    else:
        inputs += ["-loop", "1", "-framerate", str(FPS), "-i", str(card(s))]
        chain.append(f"[0:v]format=yuv420p,setsar=1[v0]")
    over = []
    if s.get("title"):
        over.append((title_png(s["title"]), 0, dur))
    if s.get("label"):
        over.append((label_png(s["label"]), 0, min(2.5 if "\n" not in s["label"] else 3.0, dur)))
    if s.get("end_card"):
        over.append((title_png(s["end_card"]), max(0, dur - 4.0), dur - 2.5))
    if not args.clean:
        over.append((hud_png(s), 0, dur))
    cur = "v0"
    for i, (p, a, b) in enumerate(over, start=1):
        inputs += ["-loop", "1", "-framerate", str(FPS), "-i", str(p)]
        chain.append(f"[{cur}][{i}:v]overlay=0:0:enable='between(t,{a:.3f},{b:.3f})'[v{i}]")
        cur = f"v{i}"
    if s["id"] == "S73":  # 4:59.5 起黑场
        black_at = 299.5 - s["start"]
        chain.append(f"[{cur}]fade=t=out:st={black_at - 0.5:.3f}:d=0.5[vf]"); cur = "vf"
    out = CACHE / f"seg-{s['id']}.mp4"
    run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(chain), "-map", f"[{cur}]",
         "-frames:v", str(n), "-r", str(FPS), "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
         "-pix_fmt", "yuv420p", "-an", str(out)])
    segs.append(out)
    print(f"{s['id']:>5} {fmt(s['start'])}–{fmt(s['end'])} {'素材' if clip else '字卡'}", flush=True)

lst = CACHE / "concat.txt"
lst.write_text("".join(f"file '{p}'\n" for p in segs))
name = args.name or ("泪海-预演" + ("-干净" if args.clean else "") + (f"-{args.only}" if args.only else ""))
video = CACHE / "video.mp4"
run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(video)])
t0 = shots[0]["start"]; t1 = shots[-1]["end"]
final = OUT / f"{name}.mp4"
run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-ss", str(t0), "-t", str(t1 - t0), "-i", str(ROOT / edl["song"]),
     "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-shortest", str(final)])
print("输出：", final)
