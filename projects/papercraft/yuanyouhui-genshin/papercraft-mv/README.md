# 《园游会》纸艺 MV 样片

这是独立于现有 HyperFrames 工程的 papercraft 试验目录。

- 片段：已扩展到歌曲 0:00–4:13 的完整时间轴；开头 48 秒是第一版纸艺样片，48–2:07 接入副歌、夜场和第二段主歌，2:07 以后进入烟火尾奏。
- 画幅：默认 16:9；另捕获一版 9:16 检查构图。
- 素材：沿用项目内已有的透明角色图和祭典素材，场景结构、地面、摊位、树和灯笼由 papercraft 代码绘制。
- 中后段纸卡素材放在 `assets/gen/` 和 `assets/official/`，是从同项目 `mv/assets/` 选出的副本；图片会被压成带纸纹和切边的立体卡片。
- 渲染：使用上游 `skills/papercraft/scripts/capture.py`，不改现有 `mv/`。

最近一次完整渲染：[`renders-full/full.mp4`](renders-full/full.mp4)，253.2 秒，1280×720，24 fps，已混入原曲。

示例命令（在仓库根目录执行）：

```bash
python3 /tmp/papercraft-review.6OXCc8/skills/papercraft/scripts/capture.py \
  projects/papercraft/yuanyouhui-genshin/papercraft-mv \
  clip:timeline=48,24 \
  --size 1280x720 \
  --music-wav projects/papercraft/yuanyouhui-genshin/mv/assets/song.mp3 \
  --audio --verify-frames 4
```

从副歌中段开始检查时，可以只渲染 48–112 秒这一段（第三个数字是歌曲时间轴上的起点）：

```bash
python3 /tmp/papercraft-review.6OXCc8/skills/papercraft/scripts/capture.py \
  projects/papercraft/yuanyouhui-genshin/papercraft-mv \
  clip:timeline=64,24,48 \
  --size 1280x720 \
  --music-wav projects/papercraft/yuanyouhui-genshin/mv/assets/song.mp3 \
  --audio --verify-frames 4
```
