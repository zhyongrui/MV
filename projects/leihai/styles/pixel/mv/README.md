# 泪海剪辑工程

真人实拍剪辑。分镜写成剪辑表，ffmpeg 按表渲染：改切点只改 `edl.json` 一行，重渲即可。

| 文件 | 作用 |
| --- | --- |
| `edl.json` | 剪辑表，74 镜。每镜有歌曲起止、歌词、画面描述、小标 / 大字，以及 `clip`（素材文件、入点）。**剪辑以此为准** |
| `tools/build_edl.py` | 从 `storyboard.md` 生成 `edl.json`，只在分镜结构变化时用；已填的 `clip`、`label`、`title`、`end_card` 会保留 |
| `tools/render.py` | 渲染。有 `clip` 的镜头截取素材，没有的生成字卡；文字先用 Pillow 画成透明图层再叠加（本机 ffmpeg 是不带 drawtext 的精简版） |
| `renders/` | 输出，不进版本库 |

## 用法

在 `projects/leihai/styles/pixel/` 下：

```bash
uv run --with pillow python mv/tools/render.py
```

```bash
uv run --with pillow python mv/tools/render.py --only S27-S31
```

```bash
uv run --with pillow python mv/tools/render.py --clean
```

第一条渲染整片预演（右上角带镜号与歌曲时间，约 40 秒）；第二条只渲染一段做小样；第三条输出不带调试信息的干净版。

## 挂素材

素材到了以后，在 `edl.json` 对应镜头填 `clip`：

```json
"clip": {"file": "sources/raw/M09-cctv-1st-half.mp4", "in": 1023.4, "note": "第 17 分钟飞蛾特写"}
```

`in` 是素材内的秒数，时长由镜头起止自动决定；可选 `speed`（如 0.8 为轻微慢放）。画面按比例缩放到 1920×1080，不足补黑边。

## 现状（2026-11-25）

- 粗剪 v2 更新 S14/S16、S30、S51、S66/S67/S69；重新渲染后输出在 `renders/泪海-粗剪v2.mp4`。
- 布拉加三镜已接第三方 360p 致敬短片，带英文字幕和水印，仅供预演；正式成片需替换官方高清源。
- S46（2022 替补席手托下巴）和 S55（佩佩伏肩）仍暂用 720p 天足参考片，含 CCTV / 天足标识；尚未找到更清洁公开机位。
- S51 改用 FOX 1080p 点球素材；S14/S16 改用 UEFA 1080p 终场后镜头，但 S14 不是正脸泪痕特写。
- S30 改用 640×360 飞蛾近景，优于 270p 央视源，但缺少飞蛾完整飞入、落下过程。S28/S29/S31 等 2016 受伤与担架镜头仍为央视 270p；S32/S33/S35/S40 中的竖屏素材裁成横屏约 342p。
- 与分镜的出入以 edl.json 的 picture / note 为准，主要有：2016 加时按可确认的顺序改为“加时中场与埃德尔说话 → 制胜进攻 → 进球 → 终场”；2025 无一瘸一拐离场的画面，S57 改为回到替补席拿外套，S60 跪地埋脸看不到脸；2026 终场后他没有哭也没有挥手，S62、S71 用他望向看台、低头的同一镜头。
- `clip` 支持 `speed`（放慢）与 `crop`（[宽, 高, 左, 上] 相对比例，用于裁字幕、裁竖屏、裁台标）。
- 歌曲锚点见 [../../../audio/song-map.md](../../../audio/song-map.md)。
