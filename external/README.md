# 外部项目索引

这里保存后续项目可能复用的开源工具、技能和参考实现。每个项目用 Git submodule 固定到一个可追踪的上游 commit，根目录的 [catalog.yaml](catalog.yaml) 是给人和 agent 读取的检索入口。

## Agent 查找规则

1. 开始新的动画、音乐 MV、3D 场景或纸艺视觉任务前，先查 `catalog.yaml` 的 `tags` 和 `suitable_for`。
2. 找到匹配项目后，先读它的 `skill_path`，再看 `entrypoints` 指向的模板、脚本和 gallery。
3. 只把需要的库和模板复制进具体项目；`external/<id>/` 保持为干净的上游副本，不直接在里面做项目改稿。
4. 第一次克隆这个仓库时初始化 submodule：

   ```bash
   git submodule update --init --recursive
   ```

5. 更新外部项目时使用它自己的 Git：

   ```bash
   git -C external/papercraft pull --ff-only
   ```

   拉取后同步更新 `catalog.yaml` 的 `upstream_commit`。

## 当前项目

| id | 适用方向 | 本地入口 |
| --- | --- | --- |
| `papercraft` | 纸艺、立体书、3D 纸片、代码动画、音乐 MV | `external/papercraft/skills/papercraft/SKILL.md` |
| `paper-lyric-mv` | 纸艺剧情歌词 MV、角色表演、动态歌词与逐帧渲染流程 | `external/paper-lyric-mv/SKILL.md` |
| `mv-director` | 节拍同步、逐字对齐、逐句分镜、卡点检查和可量化审片的代码 MV 流程 | `external/mv-director/SKILL.md` |

当前 `papercraft` 是从 [xikhar/papercraft](https://github.com/xikhar/papercraft) 的 `main` 拉取的 submodule，具体 commit 和用途见 [catalog.yaml](catalog.yaml)。

`paper-lyric-mv` 是从 [YT-smart/paper-lyric-mv](https://github.com/YT-smart/paper-lyric-mv) 的 `main` 拉取的 submodule。它专注纸艺剧情歌词 MV；其中的故事、分镜、角色连续性和样片确认流程也可作为像素 MV 的方法参考，但不替代现有像素渲染引擎。具体 commit、入口和许可证状态见 [catalog.yaml](catalog.yaml)。

`mv-director` 是从 [Yari-tuber/mv-director](https://github.com/Yari-tuber/mv-director) 的 `main` 拉取的 submodule。它专注音乐拆解、逐字强制对齐、卡点表、逐句出图和草稿审片；适合把节拍与验收门槛接进现有 MV 项目，不替代具体画风或角色实现。具体 commit、入口和许可证状态见 [catalog.yaml](catalog.yaml)。
