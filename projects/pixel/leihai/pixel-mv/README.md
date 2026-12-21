# 《泪海》像素 MV 工程

这是代码驱动的像素动画工程。页面使用 320×180 工作网格，浏览器以 1920×1080 预览和渲染。

## 当前状态

- 已完成第一轮低照度电影感和球场灯光两个样式样图
- 已完成少年／成年 C 罗的第一版角色设定图
- 已完成 1:41.80–2:01.06 的受伤、飞蛾和担架样段
- 已输出带原曲的样片 `review/injury-sample-audio.mp4`
- 已接通 0:00–5:02 的全曲灰盒预演 `review/greybox-r1-audio.mp4`
- 全曲版本仍需逐段替换灰盒动作、补正式转场和精修群像

## 预览

直接打开 `index.html` 可以查看页面。几个固定入口如下。

- `index.html?style=lowlight` 低照度电影感样图
- `index.html?style=stadium` 球场灯光样图
- `index.html?sheet` 角色设定图
- `index.html?t=112.5` 飞蛾镜头的指定时间

## 渲染

在本目录安装 `puppeteer-core` 后，可用仓库脚本输出样图和样片。

```bash
node ../../../../skills/music-mv/scripts/render_frames.mjs \
  --page 'index.html?sheet' --times 0 --out sheets --name character-sheet --format png

node ../../../../skills/music-mv/scripts/render_frames.mjs \
  --page index.html --fps 30 --out review-frames \
  --from 101.8 --to 121.06 \
  --encode review/injury-sample.mp4 --format png

python3 ../../../../skills/music-mv/scripts/finalize_audio.py \
  review/injury-sample.mp4 /path/to/song-without-metadata.mp3 \
  -o review/injury-sample-audio.mp4 --start 101.8
```

原始歌曲文件带有中文 ID3 元数据。当前音频合成时先制作一个去除元数据的临时副本，避免本机 ffmpeg 输出非 UTF-8 错误信息影响 Python 脚本。
