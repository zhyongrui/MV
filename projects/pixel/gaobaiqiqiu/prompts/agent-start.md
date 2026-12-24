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

完整的制作要求、封面规格和执行顺序都写在 `projects/pixel/gaobaiqiqiu/prompts/mv-director-pixel-rpg.md`，请先读完再执行，不要在聊天中重复这份长提示词。

执行规则：

- 发现 Python、ffmpeg、Playwright、Demucs、对齐模型或其他依赖缺失时，自动安装或补齐并记录结果，不要等待用户处理。
- 读取 `mv-director` 流程文档和 Lemo-Opuscar `pixel-rpg` 风格说明，只借画法，不复制示例角色、场景或构图。
- 依次完成音乐分析、逐字对齐、分镜、cue lint、角色设定、关键静帧、两张封面、逐句静帧、每小节静帧、30 秒草稿、完整版 MV 和最终 `check.py`。
- 草稿默认视为通过，除非出现阻断性错误；不要停下来等待用户确认，继续完成整只 MV 和两张封面。
- 画面必须全部用 Canvas 代码绘制，不使用生图、照片、网图或外部视频。
- 每个阶段把产物和检查结果写入项目文件；只有遇到无法自动修复的阻断性错误才暂停并汇报。

