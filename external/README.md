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

当前 `papercraft` 是从 [xikhar/papercraft](https://github.com/xikhar/papercraft) 的 `main` 拉取的 submodule，具体 commit 和用途见 [catalog.yaml](catalog.yaml)。
