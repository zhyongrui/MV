# 外部媒体

大体积音频和参考视频放在外部媒体服务器，不再通过脚本手动寻找下载地址。

清单在 `media/manifest.json`，包含每个文件的路径、下载地址、大小和 SHA-256。

按项目下载：

```bash
python3 tools/download_media.py faruxue
```

下载全部清单：

```bash
python3 tools/download_media.py
```

脚本会校验已有文件；大小和 SHA-256 都匹配时会跳过下载。
