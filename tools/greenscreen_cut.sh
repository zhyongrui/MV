#!/bin/bash
# 把纯绿 #00FF00 背景的道具图抠成透明 webp（缩到最长边 1280，并裁掉多余透明边）
# 用法：tools/greenscreen_cut.sh 输入.png 输出.webp
# alpha = 1 − (G − max(R,B) − 0.08) / 0.42；再把绿通道压到不超过 max(R,B)+0.02 去绿边
set -e
in="$1"; out="$2"
magick "$in" -resize 1280x1280 \
  \( +clone -fx "1-((g-max(r,b))-0.08)/0.42" -colorspace gray -morphology Erode Disk:1 \) \
  \( -clone 0 -channel G -fx "min(g,max(r,b)+0.02)" +channel \) \
  -delete 0 +swap -alpha off -compose copy_opacity -composite \
  -trim +repage -quality 92 -define webp:alpha-quality=100 "$out"
echo "$out $(magick identify -format '%wx%h' "$out")"
