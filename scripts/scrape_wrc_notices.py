#!/usr/bin/env python3
"""Scrape IOE Pashchimanchal Campus (WRC) notices from wrc.edu.np (WordPress REST API).

Outputs:
  Notice/notice.json        - notice metadata + content + local image paths
  Notice/images/<id>-<name> - downloaded notice images (when available)

Source: https://wrc.edu.np (official IOE Pashchimanchal Campus website)
API:    https://wrc.edu.np/wp-json/wp/v2/posts?categories=1
"""

from __future__ import annotations

import argparse
import html
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

BASE = "https://wrc.edu.np/wp-json/wp/v2/posts"
# Category 1 = "News & Notices" (parent). This captures notices posted under it.
DEFAULT_CATEGORY = 1
USER_AGENT = "TCC-Student-Portal-Notice-Scraper/1.0 (+https://github.com/YourZara/tcc-student-portal)"


def fetch_json(url: str) -> object:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def fetch_bytes(url: str) -> tuple[bytes, str]:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=60) as resp:
        content_type = resp.headers.get("Content-Type", "")
        return resp.read(), content_type


def strip_tags(raw: str) -> str:
    text = re.sub(r"<br\s*/?>", "\n", raw, flags=re.I)
    text = re.sub(r"</p\s*>", "\n", text, flags=re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    text = html.unescape(text)
    # normalize whitespace but keep paragraph breaks
    lines = [re.sub(r"\s+", " ", line).strip() for line in text.splitlines()]
    # collapse multiple blank lines
    out: list[str] = []
    blank = False
    for line in lines:
        if not line:
            if not blank:
                out.append("")
            blank = True
        else:
            out.append(line)
            blank = False
    return "\n".join(out).strip()


def extract_urls(content_html: str) -> tuple[list[str], list[str], list[str]]:
    imgs = re.findall(r'''src=["']([^"']+)["']''', content_html, flags=re.I)
    hrefs = re.findall(r'''href=["']([^"']+)["']''', content_html, flags=re.I)
    pdfs = []
    other_links = []
    for href in hrefs:
        low = href.lower()
        if any(low.split("?", 1)[0].endswith(ext) for ext in (".pdf", ".doc", ".docx", ".xls", ".xlsx")):
            pdfs.append(href)
        elif low.startswith("http") and "wrc.edu.np/wp-content/" not in low and not any(
            low.split("?", 1)[0].endswith(ext) for ext in (".jpg", ".jpeg", ".png", ".webp", ".gif")
        ):
            other_links.append(href)
    # de-dup preserving order
    def uniq(items: list[str]) -> list[str]:
        seen: set[str] = set()
        res = []
        for it in items:
            if it not in seen:
                seen.add(it)
                res.append(it)
        return res

    return uniq(imgs), uniq(pdfs), uniq(other_links)


def slugify(text: str) -> str:
    text = html.unescape(text).lower()
    text = re.sub(r"[^\w\s-]", "", text, flags=re.UNICODE)
    text = re.sub(r"[\s_]+", "-", text).strip("-")
    text = re.sub(r"-{2,}", "-", text)
    return text[:80] or "notice"


def guess_ext(url: str, content_type: str) -> str:
    path = urllib.parse.urlparse(url).path.lower()
    for ext in (".jpg", ".jpeg", ".png", ".webp", ".gif", ".pdf"):
        if path.endswith(ext):
            return ".jpg" if ext == ".jpeg" else ext
    ct = content_type.lower()
    if "png" in ct:
        return ".png"
    if "webp" in ct:
        return ".webp"
    if "gif" in ct:
        return ".gif"
    if "pdf" in ct:
        return ".pdf"
    return ".jpg"


def download_image(url: str, dest_dir: Path, basename: str) -> str | None:
    # Skip non-direct image URLs (e.g. google drive preview embeds)
    low = url.lower()
    if "drive.google.com/file/d/" in low and "/preview" in low:
        return None
    try:
        data, content_type = fetch_bytes(url)
    except Exception as e:
        print(f"  ! image download failed: {url} ({e})", file=sys.stderr)
        return None
    if len(data) < 200:
        print(f"  ! image too small, skipping: {url}", file=sys.stderr)
        return None
    ext = guess_ext(url, content_type)
    name = f"{basename}{ext}"
    path = dest_dir / name
    path.write_bytes(data)
    return name


def category_label(cat_ids: list[int], cat_map: dict[int, str]) -> str:
    # Prefer the most specific known notice category.
    priority = [
        "admission-notice",
        "admin-notice",
        "rmu-notice",
        "cssgs-notice",
        "electrical-department-notice",
        "geomatics-department-notice",
        "tuta-notice",
        "news-notices",
    ]
    slugs = [cat_map.get(c, "") for c in cat_ids]
    for p in priority:
        if p in slugs:
            # human label
            return p.replace("-", " ").title().replace("Rmu", "RMU").replace("Cssgs", "CSSGS").replace("Tuta", "TUTA")
    return "Notice"


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--category", type=int, default=DEFAULT_CATEGORY, help="WP category ID (default: 1 = News & Notices)")
    parser.add_argument("--limit", type=int, default=0, help="Max notices to fetch (0 = all)")
    parser.add_argument("--out", default="Notice/notice.json", help="Output JSON path")
    parser.add_argument("--images-dir", default="Notice/images", help="Directory for downloaded images")
    parser.add_argument("--skip-images", action="store_true", help="Do not download images")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent.parent
    out_path = (root / args.out).resolve()
    images_dir = (root / args.images_dir).resolve()
    images_dir.mkdir(parents=True, exist_ok=True)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    # category map
    cats = fetch_json("https://wrc.edu.np/wp-json/wp/v2/categories?per_page=100")
    cat_map = {int(c["id"]): c["slug"] for c in cats}

    notices: list[dict] = []
    page = 1
    per_page = 100
    while True:
        url = (
            f"{BASE}?per_page={per_page}&page={page}&categories={args.category}"
            f"&_fields=id,date,modified,slug,link,title,categories,content"
        )
        print(f"Fetching page {page}...", file=sys.stderr)
        try:
            batch = fetch_json(url)
        except Exception as e:
            # WP returns 400 when page exceeds total pages
            msg = str(e)
            if "400" in msg or "rest_post_invalid_page_number" in msg:
                break
            raise
        if not isinstance(batch, list) or not batch:
            break
        for p in batch:
            content_html = p.get("content", {}).get("rendered", "") or ""
            imgs, pdfs, other_links = extract_urls(content_html)
            title = html.unescape((p.get("title", {}) or {}).get("rendered", "")).strip()
            text = strip_tags(content_html)
            notice = {
                "id": int(p["id"]),
                "slug": p.get("slug", ""),
                "title": title,
                "date": (p.get("date") or "")[:10],
                "published_at": p.get("date") or "",
                "modified_at": p.get("modified") or "",
                "source_url": p.get("link") or "",
                "categories": [cat_map.get(int(c), str(c)) for c in (p.get("categories") or [])],
                "category_label": category_label([int(c) for c in (p.get("categories") or [])], cat_map),
                "content_text": text,
                "content_html": content_html,
                "image_urls": imgs,
                "pdf_urls": pdfs,
                "other_links": other_links,
                "images": [],
            }
            notices.append(notice)
            if args.limit and len(notices) >= args.limit:
                batch = []
                break
        if args.limit and len(notices) >= args.limit:
            break
        if len(batch) < per_page:
            break
        page += 1
        time.sleep(0.2)

    # Download images
    if not args.skip_images:
        for i, n in enumerate(notices, 1):
            local_images: list[dict[str, str]] = []
            for idx, img_url in enumerate(n.get("image_urls", []), 1):
                base = f"{n['id']}-{idx}-{slugify(n['title'])}"[:120]
                print(f"[{i}/{len(notices)}] image {n['id']} -> {img_url[:90]}", file=sys.stderr)
                name = download_image(img_url, images_dir, base)
                if name:
                    local_images.append({
                        "source_url": img_url,
                        "local_path": f"Notice/images/{name}",
                        "filename": name,
                    })
            n["images"] = local_images
            # keep a convenience primary image
            n["image"] = local_images[0]["local_path"] if local_images else None

    # sort newest first
    notices.sort(key=lambda x: (x.get("published_at") or "", x.get("id", 0)), reverse=True)

    payload = {
        "source": {
            "name": "IOE Pashchimanchal Campus (WRC), Pokhara",
            "website": "https://wrc.edu.np",
            "api": "https://wrc.edu.np/wp-json/wp/v2/posts?categories=1",
            "category_id": args.category,
            "category_name": cat_map.get(args.category, str(args.category)),
            "scraped_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
        },
        "count": len(notices),
        "notices": notices,
    }

    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {len(notices)} notices -> {out_path}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
