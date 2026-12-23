#!/usr/bin/env python3
"""Download project media from the external media store."""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import sys
import tempfile
import urllib.request
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "media" / "manifest.json"


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def is_valid(path: Path, item: dict) -> bool:
    return (
        path.is_file()
        and path.stat().st_size == item["size"]
        and sha256(path) == item["sha256"]
    )


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project", nargs="?", help="project name, for example faruxue")
    parser.add_argument("--force", action="store_true", help="download even when a valid file exists")
    args = parser.parse_args()

    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    items = manifest["files"]
    if args.project:
        prefix = f"projects/{args.project}/"
        items = [item for item in items if item["path"].startswith(prefix)]
        if not items:
            print(f"No media entries for project: {args.project}", file=sys.stderr)
            return 1

    for item in items:
        target = ROOT / item["path"]
        if not args.force and is_valid(target, item):
            print(f"skip {item['path']}")
            continue

        target.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.NamedTemporaryFile(dir=target.parent, delete=False) as temp:
            temporary = Path(temp.name)
        try:
            print(f"download {item['path']}")
            urllib.request.urlretrieve(item["url"], temporary)
            if not is_valid(temporary, item):
                raise RuntimeError(f"checksum or size mismatch: {item['path']}")
            os.replace(temporary, target)
        finally:
            temporary.unlink(missing_ok=True)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
