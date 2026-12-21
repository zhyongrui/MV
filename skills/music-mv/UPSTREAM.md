# music-mv 来源与使用

- 上游仓库：[Win-Hao/music-mv](https://github.com/Win-Hao/music-mv)
- 固定版本：[4be9cf255ad69abb6de6411f89a8cd34137da57e](https://github.com/Win-Hao/music-mv/tree/4be9cf255ad69abb6de6411f89a8cd34137da57e)
- 收录日期：2026-11-20
- 许可证：原始 [MIT LICENSE](LICENSE)；第三方说明见 [NOTICE.md](NOTICE.md)。

本目录完整收录该版本的文件，保留上游内容；本文件为本工作区补充。预览 GIF 通过本仓库 Git LFS 同步。

## 使用

制作代码角色动画时，可以向 AI 发出：

> 阅读 skills/music-mv/SKILL.md，按这个 skill 为指定歌曲制作动画 MV。项目需求与把关约定以本次指令和 creative-brief.md 为准。

流程入口：[SKILL.md](SKILL.md)。人工阅读教程：[教程.md](教程.md)。脚本和模板均相对本目录定位。

这是随项目保存的 skill 副本，不代表已经安装到任何工具的全局 skill 目录。使用前按上游流程检查运行环境。

本 skill 使用 Canvas / p5.js 逐帧绘制；本工作区已有 HyperFrames 素材叙事项目沿用各自工程。选择路线见 [MV 创作手册](../../docs/mv-creation/README.md)。

## 更新

更新时先比较上游新版本的 SKILL.md、脚本接口与许可证说明，再整体替换对应源码；保留本文件并更新固定版本与收录日期，同时核对创作手册中的版本差异。不要在未核对时把截图中的旧版要求视为当前 skill 的要求。
