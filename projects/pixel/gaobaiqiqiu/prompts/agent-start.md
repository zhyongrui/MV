# 给另一个 Agent 的启动提示词

请先把主分支拉到最新状态，然后在本地仓库执行这个任务：

```bash
git clone -b main https://github.com/zhyongrui/MV.git
cd MV
git submodule update --init --recursive
git pull --ff-only origin main
```

使用项目内的 `external/mv-director/SKILL.md`，并严格按照下面的制作提示词开始工作：

`projects/pixel/gaobaiqiqiu/prompts/mv-director-pixel-rpg.md`

目标是制作周杰伦《告白气球》的完整像素剧情 MV，固定使用 Lemo-Opuscar 的 `pixel-rpg` 画法。素材位于：

- `projects/pixel/gaobaiqiqiu/audio/告白气球-周杰伦#1PUQv.mp3`
- `projects/pixel/gaobaiqiqiu/audio/告白气球-周杰伦.lrc`

不要直接跳到整片渲染。按顺序完成：

1. 运行 `python -I external/mv-director/scripts/doctor.py` 并报告环境缺项。
2. 读取 `mv-director/SKILL.md` 和 `mv-director/references/接画风.md`。
3. 获取并读取 Lemo-Opuscar 的 `styles/pixel-rpg/STYLE.md`、`DEMO.md`、`style.json` 和示例源码；只借画法，不复制示例角色或构图。
4. 初始化项目，完成 `song.json`、`song.md`、`songmap.png`、`plan.md` 和 `cues.json`。
5. 先输出角色设定、关键静帧和两张封面：`cover/告白气球_封面_16x9.png`（1920×1080）以及 `cover/告白气球_封面_4x3.png`（1600×1200）。
6. 运行 cue lint，输出逐句静帧和每小节静帧，修复所有 `✗`。
7. 渲染约 30 秒草稿，运行 `check.py --draft`，根据审片结果修改。
8. 通过草稿审片后才渲染完整版，运行最终 `check.py`，并把过程写入 `NOTES.md`。

画面必须全部用 Canvas 代码绘制，不使用生图、照片、网图或外部视频。每个阶段完成后先汇报产物、检查结果和下一步，不要在没有检查的情况下继续整片渲染。

