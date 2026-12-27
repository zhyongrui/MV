# ecyyymv · 音乐 × 二次元 MV 工作区

把一首歌和合适的二次元角色放在一起，讲一个能打动人的小故事。
音乐决定节奏和情绪，歌词落进画面里，角色和场景负责把感情演出来。

项目按画风和歌曲放在 `projects/<style>/<song>/` 下；尚未确定画风的歌曲先放在 `projects/unassigned/<song>/`。共用的脚本放在 `tools/`，独立的画风参考项目也放在对应的画风目录下。
做法、踩过的坑和每段交付前的自查清单见 [docs/制作经验.md](docs/制作经验.md)，每个项目做完都回来更新。
新片策划与提示词见 [MV 创作手册](docs/mv-creation/README.md)：含六步流程、截图提示词卡片和可复制的项目模板。
后续制作 AI 还应遵循 [AI 协作与审美决策](docs/mv-creation/AI协作与审美决策.md)：先做出版本，再沉淀 skill；AI 负责研究实现，人负责目标、审美和取舍。
代码动画 MV 的 skill 已收录在 [skills/music-mv/SKILL.md](skills/music-mv/SKILL.md)，来源为 [Win-Hao/music-mv](https://github.com/Win-Hao/music-mv)，版本与使用方式见 [来源说明](skills/music-mv/UPSTREAM.md)。
发布到 public 的 `MV` 仓库时，提交代码、分镜、配置和必要的工程素材；原始音频和大多数来源素材库、参考视频留在本地并由 `.gitignore` 排除。已经选定为跨项目风格参考的少量视频可以按项目说明加入 Git LFS。项目 README 仍记录素材来源和使用范围。

可复用的外部工具和 agent skill 集中放在 [外部项目索引](external/README.md)，机器可检索的项目记录在 [external/catalog.yaml](external/catalog.yaml)。开始新的动画或视觉项目时，先按标签和用途查这个索引。

## 项目

| 目录 | 内容 | 状态 |
| --- | --- | --- |
| [projects/papercraft/yuanyouhui](projects/papercraft/yuanyouhui/) | 周杰伦《园游会》× 原神（宵宫 × 空） | 纸艺版本第二版全曲完成，封面已出 |
| [projects/pixel/faruxue](projects/pixel/faruxue/) | 周杰伦《发如雪》像素动画 MV（原创角色，代码绘制） | 外壳与分镜已整理，待继续制作 |
| [projects/unassigned/daoxiang](projects/unassigned/daoxiang/) | 周杰伦《稻香》（角色与制作路线待定） | 原始音频与 LRC 已整理，待校对和策划 |
| [projects/cel/qingtian](projects/cel/qingtian/) | 周杰伦《晴天》× 原神校园 AU | 赛璐璐代码动画第一版已完成；逐帧审片找出 37 处问题，其中 6 处优先修复 |
| [projects/pixel/leihai](projects/pixel/leihai/) | 许茹芸《泪海》× C 罗国家队旅程 | 参考片、分析与历史资料已整理，故事方案待讨论 |
| [projects/genshin](projects/genshin/) | 原神风格参考集合 | 当前只登记用户提供的一支参考视频 |
| [projects/storybook/yard-reference](projects/storybook/yard-reference/) | 绘本／毛毡公仔风格参考 | 《我想有个小院子》视频，供后续绘本叙事和暖色生活场景参考 |
| [projects/ink-wash](projects/ink-wash/) | 中国水墨长卷和国风绘本风格参考 | 《八千里路明月照_水墨版》和《蹦蹦哒》两个参考项目 |
| [projects/ink-wash/bengbengda-reference](projects/ink-wash/bengbengda-reference/) | 水墨绘本／国风奇趣动画参考 | 《蹦蹦哒》视频，供后续水墨绘本、动物拟人和古镇横向叙事参考 |
| [projects/cinematic-3d/resilient-reference](projects/cinematic-3d/resilient-reference/) | 暗色电影感 3D 叙事参考 | 《常常觉得自己不够坚韧》视频，供后续雨夜城市、克制表演和引语字幕构图参考 |
| [projects/painterly/paint-splash-sketch-reference](projects/painterly/paint-splash-sketch-reference/) | 彩色颜料显色手绘风参考 | 黑白线稿、厚涂颜料、飞溅显色和连续穿行镜头，供艺术涂料广告感 MV 参考 |
| [projects/painterly/dongfengpo](projects/painterly/dongfengpo/) | 周杰伦《东风破》彩色颜料显色手绘风 MV | Remotion + Three.js 三维山水、线稿显色和颜料爆发流程 |

## 目录约定

```
projects/<style>/<song>/    一个画风下的一首歌项目
  README.md                 歌曲概况、来源和整体进度
  audio/                    原曲与歌词时间轴（lrc / srt / csv + 校对说明）
  sources/                  原始素材与来源记录
  reference/                该歌曲的参考视频和图片
  storyboard.md             该画风的分镜
  mv/                       HyperFrames 或代码动画工程
    assets/                 工程实际用到的素材副本
    assets/gen/             AI 生成的素材
    renders/                渲染输出（不进版本库）
projects/unassigned/<song>/ 尚未确定画风的歌曲项目
tools/                      跨项目通用脚本
docs/                       制作经验与踩坑记录
```

## 不进版本库的东西

见 [.gitignore](.gitignore)，主要是：

- 所有 mp4、mov 和 zip，包括渲染出的成片和参考视频。成片随时可以重新渲染。
- `sources/` 和工程缓存里的原图、原始音频和视频。大多数媒体由外部媒体服务器按 `media/manifest.json` 提供。

所以克隆下来后，每个 `projects/<style>/<song>/mv/` 都能直接预览和渲染；需要的外部媒体用 `python3 tools/download_media.py <song>` 下载。

《发如雪》项目例外：原始音频、下载图片、完整参考视频和浏览页缩略图也通过 Git LFS 同步，便于协作时继续筛选素材。
《稻香》项目的原始音频也通过 Git LFS 同步；LRC 作为文本文件正常提交。
《泪海》项目的原始音频、用户提供的参考音画与关键帧也通过 Git LFS 同步；LRC 与分析文档作为文本文件正常提交。

图片、音频和工程用到的视频片段走 **Git LFS**（见 [.gitattributes](.gitattributes)）。克隆前先装好 `git lfs`（`brew install git-lfs && git lfs install`），否则拿到的只是指针文件。

## 通用工具

| 脚本 | 作用 |
| --- | --- |
| `tools/lyrics_to_js.py` | 把逐句时间轴 CSV（开始秒数 / 结束秒数 / 歌词）转成工程用的 `lyrics.js` |
| `tools/subset_fonts.py` | 扫描工程用到的汉字，从 Google Fonts 下载裁剪过的 woff2；改了文案要重新跑 |
| `tools/grid.sh` | 给图片画 10% 网格，量裁切和定位坐标用 |
| `tools/greenscreen_cut.sh` | 把纯绿背景的道具图抠成透明 webp |

## 新开一个项目

```bash
mkdir -p projects/<style>/<song>/{audio,sources,reference}
cd projects/<style>/<song> && npx --yes hyperframes init mv --non-interactive
```

然后把歌曲与歌词放进 `projects/<style>/<song>/audio/`，工程放在同一歌曲目录的 `mv/`；用 `tools/lyrics_to_js.py` 生成 `mv/lyrics.js`。

## 预览与渲染（以某个项目为例）

```bash
cd projects/papercraft/yuanyouhui/mv
npx --yes hyperframes@0.9.7 check
npx --yes hyperframes@0.9.7 render --output renders/out.mp4
```
