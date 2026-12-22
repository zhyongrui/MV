# C 罗 ×《泪海》参考片

用户于 2026-11-25 提供两个下载文件。它们不是重复文件：一个只有 AAC 音轨，另一个只有 H.264 画面。下载目录原文件保留，仓库中的两份原始流副本均已逐字节校验。

| 文件 | 内容与用途 |
| --- | --- |
| `original/cr7-leihai-audio-only.mp4` | 原始音频文件，约 252.31 秒；虽是 MP4 容器，只有音轨 |
| `original/cr7-leihai-video-only.mp4` | 原始静音视频，1282×720、30 fps，约 252.17 秒 |
| `cr7-leihai-douyin.mp4` | 两者通过 FFmpeg stream copy 无重编码合成的观看版，约 4 分 12 秒 |
| `cr7-leihai-douyin-audio.m4a` | 从原始音频文件无重编码导出的独立 AAC 音轨 |
| `cr7-leihai-contact-sheet.jpg` | 每 12 秒抽样的全片总览 |
| `cr7-leihai-contact-01.jpg` 至 `03.jpg` | 每 4 秒抽样的带时间标签总览；标签为采样区间中心的近似时间 |
| `sources.json` | 原始文件名、SHA-256、分享链接和派生方法 |
| `audio-match.json` | 与本地歌曲录音的窗口匹配结果 |
| `scene-candidates.json` | 画面变化检测的候选切点，不等同于完整镜头表 |

分享入口：[抖音短链接](https://v.douyin.com/Cwy-7KUl1xk/)；[视频页面](https://www.douyin.com/video/7709109903416175818)。分享作者名“CR7”和标题来自用户分享文本。片内可见 CCTV-5、《天下足球》与“C罗：孤勇者”标识；原始节目播出日期与该转载是否改过配乐尚未核实。

分析见 [参考片分析](../styles/pixel/reference-analysis.md)，历史事件资料见 [资料与事实核对](../research.md)，创作方案见 [故事情景](../styles/pixel/story-treatment.md)。

上述媒体通过 Git LFS 同步，文本说明正常提交。转载样本用于创作研究，实际选用比赛素材时另记原始来源与比赛语境。
