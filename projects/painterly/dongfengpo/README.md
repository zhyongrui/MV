# 《东风破》彩色颜料显色手绘风 MV

歌曲：周杰伦《东风破》

制作路线：`mv-director` 的音乐、歌词和审片流程 + Remotion/Three.js 的三维运动绘制 + `Painterly Ink-Sketch Color Reveal` 风格。

## 素材

| 路径 | 内容 |
| --- | --- |
| `audio/东风破-周杰伦#1aHJ.mp3` | 用户提供的原始音频，约 5:15.41，44.1 kHz 双声道 |
| `audio/东风破-周杰伦.lrc.txt` | 用户提供的原始歌词文件，保留原扩展名 |
| `audio/东风破-周杰伦.lrc` | 给 `mv-director` 使用的标准 LRC 副本 |
| `prompts/mv-director-painterly.md` | 完整制作提示词 |
| `prompts/agent-start.md` | 给同学 Agent 的短启动提示词 |
| `cover/` | 16:9 和 4:3 两张风格封面及源文件 |

原始文件来自本机 `Downloads/`，下载目录中的副本保留不动。LRC 开头 4 行是歌名、词、曲、编曲信息，不是演唱歌词；初始化和对齐时排除这些行。

## 工程产物

```text
song.json       # 节拍、小节、逐字时间和段落
song.md         # 听歌拆解
songmap.png     # 音乐总览图
audio.wav       # 工作音频
plan.md         # 故事、画风卡和制作计划
cues.json       # 逐句分镜与卡点
src/            # Remotion + Three.js 场景和材质
public/         # 字体和可复用的代码资源
cover/          # 16:9 与 4:3 封面
out/            # 静帧、15 秒验证片、草稿、审片图和最终视频
NOTES.md        # 版本、审片、来源和许可证记录
```

