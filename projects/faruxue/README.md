# 《发如雪》像素 MV

第二个音乐 MV 项目，歌曲为周杰伦《发如雪》。2026-11-20 起**完全脱离原神**：主角改为原创的古风男子（1P）与已经离开的她（2P），用代码绘制像素动画，外壳为“古风双人模式（2P 已离线）”。故事方向仍是故人已逝、旧物与回忆。

## 当前进度

- 用户已下载原曲和 LRC，统一整理到 `audio/`，保留原文件名。
- LRC 为下载版本，尚未与本地音频校对；开头包含歌曲及词曲制作信息，制作字幕时需与正文歌词区分。
- 2026-11-20 协作者决定：仿照一支像素风 MV，用代码绘制（走 [music-mv skill](../../skills/music-mv/SKILL.md) 路线），不用生图；角色起初定为原神钟离与归终，同日改为原创角色（见上）。参考片的风格分析见 [style.md](styles/pixel/style.md)。
- 外壳选定为“古风双人模式（2P 已离线）”，见 [外壳方案.md](styles/pixel/外壳方案.md)；主角选定“斗笠游侠”（设定页 `styles/pixel/styles/hero-c.png`：现在 / 回忆里的少年 / 远景站坐），已换进场景样图 `styles/pixel/styles/pixel.png`。斗笠上的红穗是她系上的发带，回忆段摘下斗笠、发带还系在他头上。
- 她（2P）选定“发如雪”：银白长发、灰蓝眼、月白襦裙、白毛领短斗篷，脑后银簪系朱红发带结。设定页 `styles/pixel/styles/her-a.png`（近景、离线灰版、回忆里两人隔桌对坐举杯）；2P 头像已换成她的灰版。
- 分镜初稿见 [storyboard.md](styles/pixel/storyboard.md)（约 45 镜，待确认）；歌曲骨架 `styles/pixel/song-analysis.json`、`styles/pixel/mv/song.js` 已生成（BPM 116，可能是 58 的倍速）。歌词时间已用 whisper 校正（LRC 整体晚约 0.56 秒），见 `audio/lyrics.srt`；草图 45 张见 `storyboard.png`（`sketches/`）。
- 2026-11-20 整片 r1 完成：`styles/pixel/mv/index.html` + `styles/pixel/mv/character.js` 逐帧绘制，渲染到 `styles/pixel/mv/renders/发如雪-r1.mp4`（不进版本库，可重渲）。自检记录在 `styles/pixel/review/`。
- 已整理 207 张角色、场景与道具图片，另有 6 部官方 1080p 视频和 195 张带时间点的预览帧。见 [素材库说明](sources/README.md) 和 [素材浏览页](sources/catalog/index.html)。

## 目录

| 路径 | 用途 |
| --- | --- |
| `audio/发如雪-周杰伦#8Tfg.mp3` | 用户提供的原始音频，通过 Git LFS 同步 |
| `audio/发如雪-周杰伦.lrc` | 用户提供的歌词时间轴，可提交；待校对 |
| `sources/` | 早期收集的原神角色、场景与官方 PV 素材（改为原创后不再使用，只作历史记录） |
| `reference/` | 官方完整参考视频、封面与来源记录；详细下载元数据只在本地保存 |
| `styles/pixel/prompts/` | 后续生图提示词 |
| `styles/pixel/mv/assets/gen/` | 后续生成的图片；`mv/` 预留为 MV 工程目录 |

分镜确定后放在 `storyboard.md`，工程初始化后再将实际使用的音频和图片副本放进 `mv/assets/`。目录中的空文件夹暂时只存在于本地。

## 素材来源

音频和 LRC 由用户于 2026-11-05 提供，具体下载平台和链接尚未记录。歌曲与角色素材版权归各自权利方，沿用仓库的私有存储约定。

本次图片来自 Genshin Impact Wiki 的镜像原图，官方视频来自 Genshin Impact YouTube 频道；逐项来源见 `sources/sources.json`、`sources/pv_frames/sources.json` 和 `reference/sources.json`。
