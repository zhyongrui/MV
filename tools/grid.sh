#!/bin/bash
# 用法：grid.sh 输入图 输出图  —— 缩到 800 宽，每 10% 画一条红线（数字标在左上，单位是原图百分比）
in="$1"; out="$2"
read W H < <(magick identify -format "%w %h" "$in")
h=$(( 800 * H / W ))
d=""; for i in 1 2 3 4 5 6 7 8 9; do x=$((80*i)); y=$((h*i/10)); d="$d line $x,0 $x,$h line 0,$y 800,$y"; done
magick "$in" -resize 800x -stroke red -strokewidth 1 -fill none -draw "$d" "$out"
echo "$(basename "$in") ${W}x${H}"
