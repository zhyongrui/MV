# Workspace Map

Before starting a new animation, music-video, 3D, or visual task:

- Read `README.md` and search `external/catalog.yaml` by `tags` and `suitable_for`.
- If `external/<id>/` is empty after cloning, run `git submodule update --init --recursive` before using it.
- Open the matched project's `skill_path` before using its templates or scripts.
- Treat `external/<id>/` as a clean upstream checkout. Put project-specific adaptations under `projects/<style>/<project>/`.
- When adding another reusable external project, add one record to `external/catalog.yaml` and one row to `external/README.md`.
- After updating an upstream checkout, record its exact commit in the catalog.

## 提交规则

- 音频文件和所有尺寸的封面导出图只保存在本地，包括原曲、配乐、配音、音效、分轨和工作音频。严禁通过 Git、Git LFS 或 `git add -f` 提交这些文件。
- 提交歌词时间轴、封面源码和导出脚本。封面导出图放在项目的 `cover/` 目录，音频按项目 README 的路径在本地准备。
- 提交前用 `git diff --cached --name-only` 检查暂存清单，确认没有音频或封面导出图。
