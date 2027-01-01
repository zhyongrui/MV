# 封面

- `cover.html`：封面排版，1920×1080 画布，素材都引用 `../mv/assets/`。
- `园游会_封面_1080p.jpg`：1920×1080，适合直接上传当视频封面。
- `园游会_封面_4K.png`：3840×2160 无损版，需要时用下面的命令重新导出。所有尺寸的封面导出图只保存在本地。

导出 4K（在本目录下执行，用独立的临时浏览器配置，不碰你自己的 Chrome 资料）：

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --user-data-dir="$(mktemp -d)" --allow-file-access-from-files --window-size=1920,1080 \
  --force-device-scale-factor=2 --virtual-time-budget=4000 \
  --screenshot="$PWD/园游会_封面_4K.png" "file://$PWD/cover.html"
magick 园游会_封面_4K.png -resize 1920x1080 -quality 92 园游会_封面_1080p.jpg
```

画面：海边烟火夜景（G15）做底，右侧是宵宫拿苹果糖的生日贺图（裁掉了官方 logo 和角标），左侧是灯笼串、书法片名《园游会》、"夏日祭"朱印、原唱署名和标签。
