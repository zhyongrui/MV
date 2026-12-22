"""从 storyboard.md 的分镜表生成 mv/edl.json（剪辑表）。

只在分镜结构变化时运行；之后的切点微调直接改 edl.json。
已存在的 edl.json 中每镜的 clip 字段会被保留。
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SB = ROOT / "storyboard.md"
OUT = ROOT / "mv" / "edl.json"

def t2s(t):
    t = t.replace("*", "").strip()
    m, s = t.split(":")
    return round(int(m) * 60 + float(s), 3)

def clean(x):
    return re.sub(r"\*\*", "", x).strip()

rows, section = [], None
for line in SB.read_text(encoding="utf-8").splitlines():
    if line.startswith("## ") and "素材表" not in line and "时长" not in line and "说明" not in line and "下一步" not in line:
        section = line[3:].strip()
    m = re.match(r"^\|\s*\**(S\d+b?)\**\s*\|(.+)$", line)
    if not m:
        continue
    cells = [c.strip() for c in m.group(2).split("|")]
    t0, t1 = [x for x in re.split(r"[–-]", clean(cells[0])) if x.strip()][:2]
    sub = clean(cells[5])
    label = None; title = None
    lm = re.search(r"小标(?:两行)?：([^；|]+)", sub)
    if lm:
        label = lm.group(1).strip().rstrip("。").replace(" / ", "\n")
    tm = re.search(r"大字(?:（两行）)?：(.+?)(?:；|$)", sub)
    if tm:
        title = tm.group(1).strip()
    rows.append({
        "id": m.group(1),
        "section": section,
        "start": t2s(t0),
        "end": t2s(t1),
        "lyric": clean(cells[1]),
        "material": clean(cells[2]),
        "picture": clean(cells[3]),
        "framing": clean(cells[4]),
        "notes": sub,
        "label": label,
        "title": title,
        "clip": None,
    })

old = {}
if OUT.exists():
    old = {s["id"]: s for s in json.loads(OUT.read_text(encoding="utf-8"))["shots"]}
for r in rows:
    if r["id"] in old:
        for k in ("clip", "label", "title", "end_card"):
            if old[r["id"]].get(k) is not None:
                r[k] = old[r["id"]][k]

# 连续性检查
for a, b in zip(rows, rows[1:]):
    if abs(a["end"] - b["start"]) > 0.01:
        print(f"时间不连续：{a['id']} 结束 {a['end']} / {b['id']} 开始 {b['start']}", file=sys.stderr)
OUT.write_text(json.dumps({"song": "../../audio/泪海-许茹芸#1fYk.mp3", "fps": 30, "size": [1920, 1080], "shots": rows}, ensure_ascii=False, indent=1), encoding="utf-8")
print(len(rows), "镜，", rows[0]["start"], "→", rows[-1]["end"])
