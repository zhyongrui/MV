# 泪海素材

分镜所需 19 组素材（M01–M19，见 [storyboard.md](../styles/pixel/storyboard.md#素材表)）的片源候选与下载记录。

| 文件 | 内容 |
| --- | --- |
| [candidates-2025-2026.md](candidates-2025-2026.md) | M01、M15–M18 候选片源 |
| [candidates-2003-2024.md](candidates-2003-2024.md) | M02–M14 候选片源 |
| `raw/` | 下载的原片，按素材编号命名；mp4 经 Git LFS 同步（`.gitignore` 已放开 `sources/raw/**/*.mp4`） |
| [download-log.csv](download-log.csv) | 已下载文件的来源、时长、分辨率、大小与 SHA-256 |
| [leihai-missing-shots-supplement.zip](leihai-missing-shots-supplement.zip) | 缺口镜头补充片段合集（仅本次相关镜头，不含整套旧素材） |

## 现状（2026-11-25）

- 已下载 32 个 MP4，覆盖 M01–M19；媒体容器、时长和视频流均通过 `ffprobe` 检查。逐文件 SHA-256 与元数据见 [download-log.csv](download-log.csv)。
- M02 使用 YouTube 非官方首秀片段（720p）；M19 使用 YouTube 非官方俄罗斯–葡萄牙整场（360p）。两者只作私人创作研究素材，画面须在剪辑时逐镜核对。
- M08 采用央视网 2012 半决赛点球大战（360p）；原候选 UEFA YouTube 链接当前没有可下载格式。
- M09 另有一段 640×360 的非官方飞蛾特写（S30 已改用，仍非高清且不含完整落下过程）；2004 哭泣镜头 S14/S16 已改用 UEFA 1080p 片段。2016 受伤与担架等其他上半场镜头仍使用央视 270p。
- M18 的第三方致敬短片确认包含 7 号球衣队列、第 7 分钟全场起立和 POR7UGAL 大屏幕；S66/S67/S69 已接入粗剪。该短片只有 360p，带英文字幕和频道水印，供预演定位，不能视为干净成片素材。
- S51 已改用 FOX 1080p 点球集锦中的走向点位远景。S46、S55 暂保留 720p 天足参考片，来源角标仍在；未找到可确认更清洁的公开机位。
- 其余素材已下载候选来源，具体文件名和源链接见下载记录；此表只确认文件可读取，不代表所有目标镜头都已逐帧确认。
- **画质分两档**：UEFA、FIFA、FOX、TUDN、FPF 的 YouTube 片源为 1080p（FPF 幕后片有 4K）；央视网未登录只有 270p/360p，用于对时间点和补高清缺口。
- **最重要的单个镜头**：M09 约第 17 分钟，C 罗坐地痛哭时飞蛾落在眉眼上（分镜 S30，停留约 8.5 秒）。现用 640×360 非官方特写，仍需寻找更清晰且包含飞入、落下的完整官方机位。
- **明显缺口**：
  - M02（2003 首秀）没有官方影像。
  - M09 的受伤、担架等上半场画面没有官方高清，仍为央视 270p；S30 飞蛾仅替换为 360p 第三方近景。
  - M18（布拉加致敬）已找到第三方 360p 画面接入粗剪；仍缺可用的官方高清源。
  - M16 的 C 罗赛后反应只可能在 FOX 长集锦的 Post-match 章节。
- YouTube 公共片源已可直接下载；若后续遇到登录验证或网络重置，可用 yt-dlp 续传。央视网片源无需登录。

## 第一批下载建议

服务于两个小样（序 S01–S08、尾奏 S65–S73）和最关键的 2016、2025 两段。大小按时长估算：1080p 约 25–45 MB/分钟，央视 270p 约 3.5 MB/分钟。

| # | 素材 | 片源 | 时长 | 下载规格 | 估算大小 | 计划保存为 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | M01 | FOX [p88LkHIdxSY](https://www.youtube.com/watch?v=p88LkHIdxSY) | 9:48 | 1080p | 250–450 MB | `raw/M01-fox-highlights.mp4` |
| 2 | M01 | FPF ON VIEW #67 [6rCjO4CT0e0](https://www.youtube.com/watch?v=6rCjO4CT0e0) | 6:40 | 1080p（原片 4K） | 170–300 MB | `raw/M01-fpf-onview67.mp4` |
| 3 | M15 | TUDN [qjbfSIvh98s](https://www.youtube.com/watch?v=qjbfSIvh98s) | 25:06 | 1080p | 0.6–1.1 GB | `raw/M15-tudn-extended.mp4` |
| 4 | M15 | FOX 颁奖 [6HVsIeyQHKw](https://www.youtube.com/watch?v=6HVsIeyQHKw) | 11:16 | 1080p | 280–500 MB | `raw/M15-fox-trophy.mp4` |
| 5 | M15 | FPF ON VIEW #50 [FhYRHdaYsPM](https://www.youtube.com/watch?v=FhYRHdaYsPM) | 10:32 | 1080p（原片 4K） | 260–470 MB | `raw/M15-fpf-onview50.mp4` |
| 6 | M16 | FOX [xINJD9fo6BM](https://www.youtube.com/watch?v=xINJD9fo6BM) | 11:05 | 1080p | 280–500 MB | `raw/M16-fox-highlights.mp4` |
| 7 | M17 | C 罗本人频道 [BUtBWVaq9gU](https://www.youtube.com/watch?v=BUtBWVaq9gU) | 5:00 | 1080p | 125–225 MB | `raw/M17-obrigado-portugal.mp4` |
| 8 | M17 | FPF [a_-JGb7asE0](https://www.youtube.com/watch?v=a_-JGb7asE0) | 1:28 | 1080p | 35–65 MB | `raw/M17-fpf-obrigado-capitao.mp4` |
| 9 | M18 | FOX [A-8UPN5wiRg](https://www.youtube.com/watch?v=A-8UPN5wiRg) | 11:12 | 1080p | 280–500 MB | `raw/M18-fox-highlights.mp4` |
| 10 | M09 | 央视网 [上半场](http://eurocup.cctv.com/2016/07/11/VIDEeVhosjPrCsE0X9QOL8J7160711.shtml) | 54:20 | 270p | 约 190 MB | `raw/M09-cctv-1st-half.mp4` |
| 11 | M09 | 央视网 [加时](http://eurocup.cctv.com/2016/07/11/VIDE2OlVS0jjQnIXoaQLAyEy160711.shtml) | 35:59 | 270p | 约 125 MB | `raw/M09-cctv-extra-time.mp4` |
| 12 | M09 | 央视网 [颁奖](http://eurocup.cctv.com/2016/07/11/VIDEJ2AL1imLytWGB0oaUYC5160711.shtml) | 18:14 | 270p | 约 65 MB | `raw/M09-cctv-ceremony.mp4` |
| 13 | M09 | UEFA 短片 ×4（[埃德尔](https://www.youtube.com/watch?v=tLFzGcfcIjc)、[举杯](https://www.youtube.com/watch?v=4mGv60SVH_c)、[庆祝](https://www.youtube.com/watch?v=9SgaWPFdfhI)、[Coach Ronaldo](https://www.youtube.com/watch?v=kjb6XZMEBlw)） | 共 3:20 | 1080p | 85–150 MB | `raw/M09-uefa-*.mp4` |
| 14 | 参考 | 央视《C罗：孤勇者》[片段](https://tv.cctv.com/2026/11/16/VIDELAkbd27GYrRT3TYYInVL261116.shtml) | 35:54 | 270p | 约 125 MB | `raw/ref-cctv-guyongzhe.mp4` |

合计约 **3–4.5 GB**。第 10–12、14 项（央视）可直接下载；第 1–9、13 项（YouTube）需要先解决登录验证。

新增下载时，应在 `download-log.csv` 登记实际文件名、来源链接、下载日期、实际分辨率与大小、SHA-256；确认关键镜头后再补充用到的镜号与原片起止。

## 版权

全部是转播方、赛事方或本人的版权影像，按本仓库私有存储约定只用于创作研究与私下制作；成片若公开发布，需另行评估。转载样本与候选里的台标、字幕不进成片。

## 下载记录

截至 2026-11-25 已有 34 个媒体文件。新增片段已检查分辨率并逐帧确认对应镜头；S46/S55、M09 上半场其他镜头及 M18 的干净高清来源仍待补齐。
