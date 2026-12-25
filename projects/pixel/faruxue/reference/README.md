# 《发如雪》官方影像参考

6 部视频均已下载为 1920×1080，发布频道为 Genshin Impact，频道 ID 为 `UCiS882YPwZt1NfaM0gR0D9Q`。下表中文为项目内的检索标签，原始英文标题和来源记录见 `sources.json`。

| 项目内标签 | 文件目录 | 用途 | 官方来源 |
| --- | --- | --- | --- |
| 尘中之梦 | `official_pv/echoes_of_the_heart/` | 核心参考：归终、机关、铃铛、众仙回忆及离别 | [Echoes of the Heart](https://www.youtube.com/watch?v=d1OANwZ29ww) |
| 钟离·听书人 | `official_pv/zhongli_the_listener/` | 饮茶、侧脸、服装、岩元素与水墨构图 | [Zhongli: The Listener](https://www.youtube.com/watch?v=4oBpaBEMBIM) |
| 钟离·额外的记账 | `official_pv/zhongli_an_additional_expense/` | 日常、器物、璃月街景及人物动作 | [Zhongli: An Additional Expense](https://www.youtube.com/watch?v=CvCzYbVei04) |
| 创龙点睛 | `official_pv/through_the_eyes_of_a_dragon/` | 岩王帝君、久远历史、山石与记忆的画面语言 | [Through the Eyes of a Dragon](https://www.youtube.com/watch?v=1jUemn6Jk-o) |
| 逐月节·韶光抚月 | `official_pv/flavors_of_the_world/` | 古时璃月、归离集及岁月变迁的补充参考；主角并非归终 | [Flavors of the World](https://www.youtube.com/watch?v=sHshbPUOXo4) |
| 流光拾遗之旅·顾绣 | `official_pv/adeptal_tales_gu_embroidery/` | 《尘中之梦》相关刺绣、纹理与工艺视觉参考，含真人纪录片画面 | [Adeptal Tales: Gu Embroidery](https://www.youtube.com/watch?v=L53gb0UK3V4) |

完整官方视频与封面通过 Git LFS 随仓库同步，精简来源记录见 `sources.json`。每部视频同目录还保留详细下载元数据与简介，仅在本地保存。用于 MV 时需静音，并按实际镜头筛选人物、字幕和标志。

预览帧放在 `../sources/pv_frames/`，文件名例如 `036s.jpg` 表示从原视频第 36 秒提取，可据此回到原片精确选段。抽帧只是预览，并非已审核可直接使用的片段。

## 像素风通用参考

跨项目像素风参考统一放在 [projects/pixel/reference/](../../reference/)，不放在某首歌的目录下。使用时运行 `python3 tools/download_media.py pixel`；参考视频保存在外部媒体服务器，不进 GitHub。
