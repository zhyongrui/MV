# Workspace Map

Before starting a new animation, music-video, 3D, or visual task:

- Read `README.md` and search `external/catalog.yaml` by `tags` and `suitable_for`.
- If `external/<id>/` is empty after cloning, run `git submodule update --init --recursive` before using it.
- Open the matched project's `skill_path` before using its templates or scripts.
- Treat `external/<id>/` as a clean upstream checkout. Put project-specific adaptations under `projects/<style>/<project>/`.
- When adding another reusable external project, add one record to `external/catalog.yaml` and one row to `external/README.md`.
- After updating an upstream checkout, record its exact commit in the catalog.
