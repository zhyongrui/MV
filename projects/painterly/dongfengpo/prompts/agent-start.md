# 给同学 Agent 的短启动提示词

如果手头已有《东风破》初版成片，请执行[全片审查与修复任务](review-and-fix.md)。先完成全片审查和问题登记，再逐项修复、复验并交付新版。

先拉取主分支并初始化 submodule：

```bash
git clone -b main https://github.com/zhyongrui/MV.git
cd MV
git submodule update --init --recursive
git pull --ff-only origin main
```

然后读取并完整执行：

`projects/painterly/dongfengpo/prompts/mv-director-painterly.md`

使用 `external/mv-director/SKILL.md`、Remotion 和 Three.js 制作《东风破》完整 MV。素材在 `projects/painterly/dongfengpo/audio/`，画风是 `Painterly Ink-Sketch Color Reveal`：黑白手绘线稿、三维山水路径、颜料显色、厚涂笔触和音乐高潮爆色。

依赖缺失时自行安装并记录。先完成 4 张关键定格和 15 秒风格验证片，再完成逐句静帧、30 秒草稿、完整 MV、16:9 与 4:3 封面和最终检查。草稿默认通过，除阻断性错误外不要等待确认，持续做到最终交付。全片使用代码绘制，不用生图、照片、网图或外部视频。
