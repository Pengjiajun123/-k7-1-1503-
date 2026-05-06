#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import configparser
import mimetypes
import os
import sys

from qcloud_cos import CosConfig, CosS3Client


ENV_REGION = "ap-shanghai"
STATIC_BUCKET = "b4b7-static-campus-intel-demo-d6d2ofe803d3c9-1426839609"
LOCAL_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")
CLOUD_PREFIX = "home-k7-1-1503"


def load_cos_credentials():
    config_path = os.path.expanduser("~/.cos.conf")
    parser = configparser.ConfigParser()
    parser.read(config_path, encoding="utf-8")
    if not parser.has_section("common"):
        raise RuntimeError(f"Missing COS config: {config_path}")
    return parser.get("common", "secret_id"), parser.get("common", "secret_key")


def content_type_for(path):
    content_type, _ = mimetypes.guess_type(path)
    if path.endswith(".js"):
        return "application/javascript"
    if path.endswith(".css"):
        return "text/css"
    if path.endswith(".html"):
        return "text/html; charset=utf-8"
    return content_type or "application/octet-stream"


def cache_control_for(key):
    if key.endswith(".html") or key.endswith(".txt"):
        return "max-age=120"
    return "public, max-age=31536000, immutable"


def main():
    if not os.path.isdir(LOCAL_DIR):
        raise RuntimeError(f"Missing build directory: {LOCAL_DIR}")

    secret_id, secret_key = load_cos_credentials()
    client = CosS3Client(
        CosConfig(
            Region=ENV_REGION,
            SecretId=secret_id,
            SecretKey=secret_key,
            Scheme="https",
        )
    )

    files = []
    for root, _, names in os.walk(LOCAL_DIR):
        for name in names:
            local_path = os.path.join(root, name)
            rel = os.path.relpath(local_path, LOCAL_DIR).replace("\\", "/")
            key = f"{CLOUD_PREFIX}/{rel}"
            files.append((local_path, key))

    uploaded = 0
    for index, (local_path, key) in enumerate(files, 1):
        with open(local_path, "rb") as body:
            client.put_object(
                Bucket=STATIC_BUCKET,
                Key=key,
                Body=body,
                ContentType=content_type_for(local_path),
                ContentDisposition="inline",
                CacheControl=cache_control_for(key),
            )
        uploaded += 1
        print(f"[{index}/{len(files)}] {key}")

    print(f"Uploaded {uploaded} files to {STATIC_BUCKET}/{CLOUD_PREFIX}")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        sys.exit(1)
