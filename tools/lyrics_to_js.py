#!/usr/bin/env python3
"""把逐句歌词时间轴 CSV 转成 HyperFrames 工程用的 lyrics.js。

CSV 需要「开始秒数」「结束秒数」「歌词」三列（UTF-8，可带 BOM）。
输出：window.LYRICS = [[开始秒, 结束秒, 歌词], ...]

用法：
  python3 tools/lyrics_to_js.py projects/<项目>/audio/xxx.csv projects/<项目>/mv/lyrics.js
"""
import csv
import json
import os
import sys


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    src, out = sys.argv[1], sys.argv[2]
    with open(src, encoding="utf-8-sig") as f:
        rows = list(csv.DictReader(f))
    lines = [[float(r["开始秒数"]), float(r["结束秒数"]), r["歌词"]] for r in rows]
    rel = os.path.relpath(src, os.path.dirname(os.path.abspath(out)))
    with open(out, "w", encoding="utf-8") as f:
        f.write(f"// 由 {rel} 经 tools/lyrics_to_js.py 生成：[开始秒, 结束秒, 歌词]\n")
        f.write("window.LYRICS = " + json.dumps(lines, ensure_ascii=False) + ";\n")
    print(f"{len(lines)} 句 → {out}")


if __name__ == "__main__":
    main()
