#!/usr/bin/env python3
"""按工程里实际用到的字，从 Google Fonts 下载裁剪过的 woff2。

中文字体完整版动辄几 MB，这里只取用到的汉字和常用符号，通常几十到一百多 KB。
改了歌词或画面文案之后要重新跑一遍，否则新字会回退成系统字体。

用法：
  python3 tools/subset_fonts.py <工程目录> "Noto Serif SC:600" "Ma Shan Zheng:400"

会扫描工程目录下的 .html / .js，输出到 <工程目录>/assets/fonts/<字体名>-<字重>.woff2。
CSS 里的 @font-face 需要自己指向这些文件。
"""
import os
import re
import sys
import urllib.parse
import urllib.request

UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"}
EXTRA = "0123456789·×©ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz "


def used_chars(root):
    chars = set()
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in ("node_modules", ".hyperframes", "renders", "assets")]
        for name in filenames:
            if name.endswith((".html", ".js")):
                with open(os.path.join(dirpath, name), encoding="utf-8", errors="ignore") as f:
                    for c in f.read():
                        if "　" <= c <= "鿿" or "＀" <= c <= "￯":
                            chars.add(c)
    return "".join(sorted(chars)) + EXTRA


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    root, specs = sys.argv[1], sys.argv[2:]
    text = used_chars(root)
    out_dir = os.path.join(root, "assets", "fonts")
    os.makedirs(out_dir, exist_ok=True)
    print(f"{len(text) - len(EXTRA)} 个汉字/全角字符")
    for spec in specs:
        family, _, weight = spec.partition(":")
        weight = weight or "400"
        url = "https://fonts.googleapis.com/css2?family=" + urllib.parse.quote(family) + ":wght@" + weight + "&text=" + urllib.parse.quote(text)
        css = urllib.request.urlopen(urllib.request.Request(url, headers=UA)).read().decode()
        src = re.findall(r"url\((https://[^)]+)\)", css)[0]
        data = urllib.request.urlopen(urllib.request.Request(src, headers=UA)).read()
        out = os.path.join(out_dir, re.sub(r"\s+", "-", family.lower()) + f"-{weight}.woff2")
        with open(out, "wb") as f:
            f.write(data)
        print(f"{family} {weight} → {out}（{len(data) // 1024} KB）")


if __name__ == "__main__":
    main()
