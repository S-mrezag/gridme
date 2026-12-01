#!/usr/bin/env python3
"""Packages the sibling ../GridMe folder + scripts/INSTALL.md into downloads/GridMe-Illustrator-CEP.zip."""

import os
import shutil
import tempfile
import zipfile

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
WEBSITE_ROOT = os.path.dirname(SCRIPT_DIR)
WORKSPACE_ROOT = os.path.dirname(WEBSITE_ROOT)
SOURCE_EXT = os.path.join(WORKSPACE_ROOT, "GridMe")
INSTALL_GUIDE = os.path.join(SCRIPT_DIR, "INSTALL.md")
DOWNLOADS_DIR = os.path.join(WEBSITE_ROOT, "downloads")
OUT_ZIP = os.path.join(DOWNLOADS_DIR, "GridMe-Illustrator-CEP.zip")


def main():
    if not os.path.isdir(SOURCE_EXT):
        raise FileNotFoundError(f"Source GridMe directory not found: {SOURCE_EXT}")
    if not os.path.isfile(INSTALL_GUIDE):
        raise FileNotFoundError(f"INSTALL.md not found: {INSTALL_GUIDE}")

    os.makedirs(DOWNLOADS_DIR, exist_ok=True)
    fd, tmp_zip = tempfile.mkstemp(suffix=".zip")
    os.close(fd)

    try:
        with zipfile.ZipFile(tmp_zip, "w", compression=zipfile.ZIP_DEFLATED) as zf:
            zf.write(INSTALL_GUIDE, arcname="INSTALL.md")
            for root, _, files in os.walk(SOURCE_EXT):
                for fname in sorted(files):
                    abs_path = os.path.join(root, fname)
                    rel_path = os.path.relpath(abs_path, WORKSPACE_ROOT).replace("\\", "/")
                    zf.write(abs_path, arcname=rel_path)

        shutil.copyfile(tmp_zip, OUT_ZIP)
    finally:
        if os.path.exists(tmp_zip):
            os.remove(tmp_zip)

    print(f"Built {OUT_ZIP} ({os.path.getsize(OUT_ZIP)} bytes)")


if __name__ == "__main__":
    main()
