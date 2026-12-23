# 《晴天》MV

周杰伦《晴天》×《原神》校园 AU 动画 MV：雨停之后，长大的空撑着旧黄伞回到坡顶的秋千，把和绫华的那几年重新走了一遍。赛璐璐代码动画，全部由 Canvas 绘制，1920×1080，24 fps，269.75 秒，61 镜。

## 交付

| 文件 | 说明 |
| --- | --- |
| `mv/renders/qingtian-mv.mp4` | 成片（不进版本库，约 1 分钟可重新渲染） |
| `mv/renders/samples/sample-rain-v1.mp4` | 19 秒难点小样 |
| [cover/cover-16x9.png](cover/cover-16x9.png) | 16:9 封面，3840×2160 |
| [cover/cover-4x3.png](cover/cover-4x3.png) | 4:3 封面，2880×2160，单独构图 |

策划：[简报](creative-brief.md) · [音乐分析](song.md) · [画风](style.md) · [角色](character-sheet.md) · [分镜](storyboard.md) · [提示词](prompts/00-master.md) · [审片记录](review/review.md) · [逐帧审片问题](review/逐帧审片问题.md)

## 命令

```bash
npm i                                   # 首次：安装 puppeteer-core；还需要本机 Chrome 与 ffmpeg
node tools/render.mjs                   # 整片
node tools/render.mjs --from 65.81 --to 84.9 --out mv/renders/samples/sample.mp4
node tools/audit.mjs                    # 逐帧骨架审计
node tools/review.mjs                   # 检查图，并导出 storyboard.md 与 motion-contract.md
node tools/cover.mjs                    # 两张封面
```

直接用浏览器打开 `mv/index.html` 可以带音乐预览和拖动。

## 当前进度

- 2026-12-22 从用户的下载目录复制原始音频与 LRC，保留原文件名；下载目录中的原文件保留。
- 音频可被 ffprobe 读取：MP3、44.1 kHz、双声道，时长约 269.75 秒（4 分 30 秒）。
- LRC 含歌曲信息和歌词时间标记，起唱点已用人声起音测量抽查，歌词文字未与官方歌词核对。
- 2026-12-23 完成音乐分析、路线比较、提示词、19 秒小样、全曲第一版与两张封面。
- 2026-12-23 逐段看完成片，记录 37 处问题，其中 6 处必须先修；成片尚未修改。

## 文件

| 路径 | 用途 |
| --- | --- |
| `audio/晴天-周杰伦#9lQ8.mp3` | 用户提供的原始音频；按仓库约定保留在本机 |
| `audio/晴天-周杰伦.lrc` | 用户提供的原始歌词时间轴，待校对 |

## 来源

两个文件由用户下载并于 2026-12-22 提供，来自本机 `Downloads/`；具体下载平台与链接尚未记录。文件名中的歌名、演唱者仅用于归档识别，尚未独立核实录音版本。

本目录就是《晴天》的赛璐璐代码动画版本。若将来制作其他画风，按仓库约定另建 `projects/<style>/qingtian/`，不要在本目录下再套一层 `styles/`。
