# 《泪海》MV

歌曲为许茹芸《泪海》。项目同时保留真人赛事剪辑路线和正在制作的 C 罗像素动画路线。像素路线采用完整原曲、16:9 横屏、320×180 工作网格和 Canvas 时间驱动渲染。

## 当前进度

- 2026-11-25 从用户的下载目录复制原始音频与 LRC，保留原文件名；下载目录中的原文件保留。
- 音频可被 ffprobe 读取：MP3、44.1 kHz、双声道，时长约 302.28 秒（5 分 02 秒）。
- LRC 可按 UTF-8 读取，共 35 行、35 个时间标记，时间范围为 00:00.00 至 04:03.94。时间标记数量不等于正文歌词句数，需区分片头信息与歌词。
- 歌词文字、逐句起止与本地录音版本尚未校对；最后一个时间标记不代表歌曲结束，也不能据此判断是否缺词。
- 已归档用户提供的参考片原始音频流、视频流，并无重编码合成可播放版本；附独立音轨、关键帧和来源记录，见 [参考片目录](reference/README.md)。
- 已完成 [参考片分析](styles/pixel/reference-analysis.md) 与 [资料核对](research.md)：片内可辨“C罗：孤勇者”标识，内容涉及 2022 世界杯与 2024 欧洲杯。
- 已据此改写 [故事情景《再看你走向球场》](styles/pixel/story-treatment.md)，待讨论；尚未进入逐镜分镜和工程初始化。
- 2026-11-25 补齐资料与主题库，见 [故事理解与主题库](styles/pixel/cr7-story.md) 和 `research/`：2003–2024 生涯 35 个瞬间、2025 欧国联到 2026-11 告别的事实核查、《泪海》歌曲与天足传统。参考片已做逐句歌词与画面对位。2026-11-25 按“泪海为形式、被接住为内核、交还 7 号为落点、补一场告别赛为立意”改写 [故事方案第二版](styles/pixel/story-treatment.md)，用完整原曲 5:02；人声约 4:11 结束，尾奏留给告别。结构已确认，[分镜初稿](styles/pixel/storyboard.md) 73 镜、18 组素材，素材尚未取得。
- 2026-11-25 定位 18 组素材的官方片源，见 [sources/](sources/README.md)：多数有 1080p 官方集锦，央视网有低清全场；M02 首秀无官方影像，M09 受伤与飞蛾无高清，M18 致敬画面待确认。第一批下载清单约 3–4.5 GB，已交给协作者下载，`sources/raw/` 的 mp4 经 Git LFS 同步。
- 2026-11-25 校准歌曲锚点，见 [audio/song-map.md](audio/song-map.md)：LRC 无整体偏移，已生成 `audio/lyrics.srt`；末段副歌升半音，转调点 3:33.5；尾奏主涌起 4:29.0、二次推高 4:33.5、4:59.5 静音。分镜卡点已回填。
- 2026-12-17 启动像素路线，已完成两个样式样图、第一版角色设定图、1:41.80–2:01.06 受伤／飞蛾／担架样片和 0:00–5:02 全曲灰盒预演。像素工程位于 `styles/pixel/pixel-mv/`，当前以低照度电影感作为角色和受伤段基线，下一步逐段替换灰盒动作并精修转场。

## 文件

| 路径 | 用途 |
| --- | --- |
| `audio/泪海-许茹芸#1fYk.mp3` | 用户提供的原始音频，通过 Git LFS 同步 |
| `audio/泪海-许茹芸.lrc` | 用户提供的原始歌词时间轴，经核对无整体偏移 |
| `audio/lyrics.srt` | 由 LRC 生成的逐句字幕（32 句） |
| `audio/song-map.md` | 原曲结构、转调点与尾奏锚点的测量 |
| `reference/` | 用户下载的参考音画原件、合成观看版、独立音轨、关键帧与来源记录，通过 Git LFS 同步媒体 |
| `styles/pixel/reference-analysis.md` | 参考片结构、视觉方法、音频匹配结果及适用边界 |
| `research.md` | 比赛事实、来源链接和后续素材寻找清单 |
| `cr7-story.md` | 故事理解、候选主题、母题与待定问题 |
| `research/` | 生涯时间线、2025–2026 告别核查、歌曲与球迷文化（附来源） |
| `reference/cr7-leihai-lyric-sheet.jpg` | 参考片逐句歌词抽帧 |
| `styles/pixel/story-treatment.md` | 故事方案第二版（结构已确认） |
| `styles/pixel/storyboard.md` | 分镜初稿：逐镜时间、歌词、素材编号、画面、字幕，附素材表 |
| `styles/pixel/pixel-treatment.md` | 像素版导演方案，包含故事、角色、视觉和制作路线 |
| `styles/pixel/pixel-storyboard.md` | 像素版 44 镜分镜与动作设计 |
| `styles/pixel/production-plan.md` | 像素 MV 十二步制作计划、产出和审片停点 |
| `styles/pixel/production-retro.md` | 上一版像素 MV 的封面、运动方向和角色骨架复盘 |
| `styles/pixel/agent-brief.md` | 交给制作 Agent 的任务书与创作边界 |
| `styles/pixel/tool-evaluation.md` | PopAct 对本项目的适配性评估 |
| `styles/pixel/pixel-mv/` | 像素动画工程、样图、角色设定和样片 |

后续策划可从 [项目模板](../../docs/mv-creation/项目模板.md) 建立 `creative-brief.md`，选定路线后再在对应的 `styles/<style>/mv/` 初始化工程。分镜放 `styles/pixel/storyboard.md`，参考视频放 `reference/`，素材放 `sources/`，沿用仓库目录约定。

代码动画路线可使用 [music-mv skill](../../skills/music-mv/SKILL.md)，素材叙事路线可沿用本工作区的 HyperFrames 方式；本次归档未替项目选定路线。

## 来源

两个文件由用户下载并于 2026-11-25 提供，来自本机 `Downloads/`；具体下载平台与链接尚未记录。文件名中的歌名、演唱者仅用于归档识别，尚未独立核实录音版本。

参考片由用户从抖音下载并提供，分享链接、两份原件 SHA-256 及派生方式见 `reference/sources.json`。现存完整副本可供后续创作分析；赛事出处与原始节目核查另见 `research.md`。

歌曲版权归相应权利方，沿用本仓库私有存储约定。
