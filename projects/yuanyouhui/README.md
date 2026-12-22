# 《园游会》× 原神（宵宫 × 空）

周杰伦《园游会》的同人歌词 MV，用原神稻妻夏日祭的世界观来讲：前半首是白天到黄昏的祭典，后半首把同样的歌词搬到夜祭重演，尾奏是宵宫的烟火，结尾定格成一张纪念照。

## 现状

- **第一版**：已渲染（`styles/papercraft/mv/renders/`，不进版本库）。音轨和歌词对得很齐。问题有两个：人物几乎只有几张立绘重复用，金鱼池、鸡蛋糕这些手画场景比较粗糙。
- **第二版**：分段制作中，分镜见 [storyboard_v2.md](styles/papercraft/storyboard_v2.md)。全曲（4:13）已完成，成片在 `styles/papercraft/mv/renders/园游会_原神MV_v2.mp4`（不进版本库，可重新渲染）。第一版的工程可以在 git 历史里找回（提交 e3f86e8）。
  - 官方人物和祭典图已经整理好，在 `styles/papercraft/mv/assets/official/`，说明见那里的 README。
  - 按 [生图清单.md](styles/papercraft/生图清单.md) 生成的 16 张场景图和 5 张道具图已放进 `styles/papercraft/mv/assets/gen/`，编号为 G01–G16、P01–P05。场景图为 2560×1440，道具图为 2048×2048。
  - 独立提示词保存在 `styles/papercraft/prompts/`，汇总见 [全部提示词.md](styles/papercraft/prompts/全部提示词.md)。G09 参考 G08，G13 参考 G01。
  - 当前 `styles/papercraft/mv/index.html` 尚未引用这些生图；导入素材不改变现有成片。道具图保留纯绿背景，接入前还需检查抠图效果。

## 文件

| 路径 | 内容 |
| --- | --- |
| [storyboard.md](styles/papercraft/storyboard.md) | 第一版分镜（25 个场景，对应歌词时间） |
| [生图清单.md](styles/papercraft/生图清单.md) | 第二版需要生成的 16 张场景 + 5 张道具的提示词 |
| [prompts/全部提示词.md](styles/papercraft/prompts/全部提示词.md) | 可直接复制的完整提示词；同目录下每个编号各有一个 TXT |
| `styles/papercraft/mv/assets/gen/` | 第二版已生成的 21 张图片，保留原编号 |
| `audio/` | 原曲、逐句时间轴（lrc / srt / csv）、[校对说明](audio/校对说明.md) |
| `sources/MV_assets/` | 最初的素材包（立绘、稻妻场景）及来源 |
| `sources/official/` | 从原神 Wiki 下载的原图，`sources.json` 记录每张的来源链接 |
| `reference/` | 参考视频《发如雪》像素风 MV、原始 zip（不进版本库） |
| `styles/papercraft/mv/` | HyperFrames 工程，`index.html` 里的 `SCENES` 是场景表 |

## 歌词定稿说明

文字以音乐 App 的版本为准：第 1、29 句是「远方」，第 22、50 句是「瞎逛」。时间轴是 Whisper 自动对齐的结果，抽查过关键句，误差在 0.4 秒以内。
