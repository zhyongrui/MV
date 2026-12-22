# 封面

| 文件 | 尺寸 | 用在哪 |
| --- | --- | --- |
| `发如雪_封面_16x9.png` | 3840×2160 | B 站 16:9 |
| `发如雪_封面_4x3.png` | 2880×2160 | 抖音、B 站、小红书 4:3 |

画面取自片中第 27 镜（现在的石台，满月下两人隔桌碰杯，1P、2P 都亮），加像素标题“发如雪”、原唱和画风说明、“1P ♥ 双人模式 ♥ 2P”。
4:3 版裁的是同一画面中间 240×180 的小画布（x 70–310），标题和人物都在里面。

封面由 `mv/index.html` 的封面模式直接画出，改了画面重出（在项目目录下）：

```bash
node ../../../../skills/music-mv/scripts/render_frames.mjs --page "mv/index.html?cover" --times 0 --width 3840 --height 2160 --format png --out cover --name 发如雪_封面_16x9
node ../../../../skills/music-mv/scripts/render_frames.mjs --page "mv/index.html?cover&fmt=43" --times 0 --width 2880 --height 2160 --format png --out cover --name 发如雪_封面_4x3
```
