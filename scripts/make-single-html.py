#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import base64
import mimetypes
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "out"
BASE_PATH = "/home-k7-1-1503"
INPUT = OUT / "index.html"
OUTPUT = ROOT / "release" / "home-k7-1-1503-single.html"


def mime_for(path: Path) -> str:
    if path.suffix == ".js":
        return "application/javascript"
    if path.suffix == ".css":
        return "text/css"
    if path.suffix == ".woff2":
        return "font/woff2"
    guessed, _ = mimetypes.guess_type(str(path))
    return guessed or "application/octet-stream"


def local_path(url: str) -> Path | None:
    clean = url.split("?", 1)[0].split("#", 1)[0]
    if clean.startswith(BASE_PATH + "/"):
        clean = clean[len(BASE_PATH) + 1 :]
    elif clean.startswith("/"):
        clean = clean[1:]
    else:
        return None
    path = (OUT / clean).resolve()
    if OUT.resolve() not in path.parents and path != OUT.resolve():
        return None
    return path if path.exists() and path.is_file() else None


def data_uri(path: Path) -> str:
    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime_for(path)};base64,{encoded}"


def inline_css_urls(css: str) -> str:
    def repl(match: re.Match[str]) -> str:
        quote = match.group("quote") or ""
        url = match.group("url").strip()
        if url.startswith(("data:", "http:", "https:")):
            return match.group(0)
        path = local_path(url)
        if not path:
            return match.group(0)
        return f"url({quote}{data_uri(path)}{quote})"

    return re.sub(
        r"url\((?P<quote>['\"]?)(?P<url>[^)'\"\s]+)(?P=quote)\)",
        repl,
        css,
    )


def main() -> None:
    html = INPUT.read_text(encoding="utf-8")

    def stylesheet(match: re.Match[str]) -> str:
        href = match.group("href")
        path = local_path(href)
        if not path:
            return match.group(0)
        css = inline_css_urls(path.read_text(encoding="utf-8"))
        return f"<style data-inlined-from=\"{href}\">\n{css}\n</style>"

    html = re.sub(
        r"<link(?=[^>]*rel=\"stylesheet\")(?=[^>]*href=\"(?P<href>[^\"]+)\")[^>]*>",
        stylesheet,
        html,
    )

    def script(match: re.Match[str]) -> str:
        attrs = match.group("attrs")
        src = match.group("src")
        path = local_path(src)
        if not path:
            return match.group(0)
        keep_attrs = re.sub(r"\s*src=\"[^\"]+\"", "", attrs)
        js = path.read_text(encoding="utf-8")
        js = js.replace("</script", "<\\/script")
        return f"<script{keep_attrs} data-inlined-from=\"{src}\">\n{js}\n</script>"

    html = re.sub(
        r"<script(?P<attrs>[^>]*)\s+src=\"(?P<src>[^\"]+)\"(?P<trailing>[^>]*)></script>",
        lambda m: script(
            re.match(
                r"(?P<attrs>.*)\s+src=\"(?P<src>[^\"]+)\"(?P<trailing>.*)",
                m.group(0)[7:-9],
                re.S,
            )
            or m
        ),
        html,
    )

    def attr_url(match: re.Match[str]) -> str:
        name = match.group("name")
        quote = match.group("quote")
        url = match.group("url")
        path = local_path(url)
        if not path:
            return match.group(0)
        return f"{name}={quote}{data_uri(path)}{quote}"

    html = re.sub(
        r"(?P<name>\b(?:src|href)=)(?P<quote>['\"])(?P<url>/home-k7-1-1503/(?:assets|_next/static/media)/[^'\"]+)(?P=quote)",
        attr_url,
        html,
    )

    html = inline_css_urls(html)

    # A self-contained HTML file no longer has a route prefix.
    html = html.replace(BASE_PATH + "/", "")
    html = html.replace(f'"p":"{BASE_PATH}"', '"p":""')

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(html, encoding="utf-8")
    print(OUTPUT)
    print(OUTPUT.stat().st_size)


if __name__ == "__main__":
    main()
