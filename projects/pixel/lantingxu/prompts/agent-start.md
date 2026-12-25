# 给同学 Agent 的启动提示词

先拉取主分支并初始化 submodule：

```bash
git clone -b main https://github.com/zhyongrui/MV.git
cd MV
git submodule update --init --recursive
git pull --ff-only origin main
```

然后读取并完整执行 `projects/pixel/lantingxu/prompts/mv-director-pixel-rpg.md`，使用 `external/mv-director/SKILL.md` 制作《兰亭序》完整像素 MV。音频和 LRC 已在 `projects/pixel/lantingxu/audio/`，画风固定为 Lemo-Opuscar `pixel-rpg`。

依赖缺失时自行安装并记录；完成音乐分析、逐句分镜、lint、静帧、两张封面、约 30 秒草稿和完整 MV。草稿默认通过，除阻断性错误外不要等待用户确认，持续做到最终 `check.py` 通过。封面为 `cover/兰亭序_封面_16x9.png`（1920×1080）和 `cover/兰亭序_封面_4x3.png`（1600×1200）。全片使用 Canvas 代码绘制，不用生图、照片或网图。
