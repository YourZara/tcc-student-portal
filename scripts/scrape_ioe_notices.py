#!/usr/bin/env python3
"""Scrape important student notices (last 1 year) from IOE Pashchimanchal Campus.

Source: https://ioepas.edu.np/category/news-notices (WordPress REST API)
Outputs:
  Notice/notice.json
  Notice/images/<id>-<n>.<ext>
"""

from __future__ import annotations

import argparse
import html
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

API_BASE = "https://ioepas.edu.np/wp-json/wp/v2/posts"
CATEGORY_ID = 1  # News & Notices
USER_AGENT = "TCC-Student-Portal-Notice-Scraper/1.0"

# Student-relevant notices (keep). Anything matching EXCLUDE_TERMS is dropped.
EXCLUDE_TERMS = [
    "tender", "bid", "quotation", "price list", "procurement", "auction",
    "rate", "मूल्यसूची", "दरभाउपत्र", "बोलपत्र", "सिलबन्दी", "कोटेशन",
]

# If it matches these, it's clearly student-relevant.
INCLUDE_TERMS = [
    "exam", "examination", "result", "routine", "form", "admit", "registration",
    "entrance", "admission", "scholarship", "orientation", "class", "semester",
    "hostel", "library", "book", "holiday", "notice", "schedule", "fee", "internship",
    "project", "defense", "viva", "practical", "back", "re-total", "retotal",
    "makeup", "make up", "calendar", "id card", "grade", "marksheet", "transcript",
    "छात्र", "परीक्षा", "नतिजा", "तालिका", "फाराम", "भर्ना", "प्रवेश", "छात्रवृत्ति",
    "अभिमुखीकरण", "कक्षा", "सेमेष्टर", "सेमेस्टर", "छात्रावास", "पुस्तकालय", "बिदा",
    "सूचना", "पठनपाठन", "आवेदन", "दाखिला", "परीक्षाफाराम", "रुटिन",
]


def fetch_json(url: str) -> object:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def fetch_bytes(url: str) -> tuple[bytes, str]:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return resp.read(), resp.headers.get("Content-Type", "")


def strip_tags(raw: str) -> str:
    text = re.sub(r"<br\s*/?>", "\n", raw, flags=re.I)
    text = re.sub(r"</p\s*>", "\n", text, flags=re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    text = html.unescape(text)
    lines = [re.sub(r"\s+", " ", line).strip() for line in text.splitlines()]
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
    pdfs, other_links = [], []
    for href in hrefs:
        low = href.lower()
        if any(low.split("?", 1)[0].endswith(ext) for ext in (".pdf", ".doc", ".docx", ".xls", ".xlsx")):
            pdfs.append(href)
        elif low.startswith("http") and "wp-content/" not in low and not any(
            low.split("?", 1)[0].endswith(ext) for ext in (".jpg", ".jpeg", ".png", ".webp", ".gif")
        ):
            other_links.append(href)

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
    return text[:60] or "notice"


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
    low = url.lower()
    if "drive.google.com/file/d/" in low and "/preview" in low:
        return None
    try:
        data, content_type = fetch_bytes(url)
    except Exception as e:
        print(f"  ! image download failed: {url} ({e})", file=sys.stderr)
        return None
    if len(data) < 200:
        return None
    ext = guess_ext(url, content_type)
    name = f"{basename}{ext}"
    (dest_dir / name).write_bytes(data)
    return name


def is_student_important(title: str, text: str, category_label: str) -> bool:
    hay = f"{title} {text} {category_label}".lower()
    if any(term.lower() in hay for term in EXCLUDE_TERMS):
        return False
    # Keep if clearly student-relevant; also keep general "सूचना/notice" style campus notices.
    if any(term.lower() in hay for term in INCLUDE_TERMS):
        return True
    # default: keep general notices unless excluded
    return True


def category_label(cat_ids: list[int], cat_map: dict[int, str]) -> str:
    priority = [
        "admission-notice", "admin-notice", "rmu-notice", "cssgs-notice",
        "electrical-department-notice", "geomatics-department-notice",
        "tuta-notice", "news-notices",
    ]
    slugs = [cat_map.get(c, "") for c in cat_ids]
    for p in priority:
        if p in slugs:
            return p.replace("-", " ").title().replace("Rmu", "RMU").replace("Cssgs", "CSSGS").replace("Tuta", "TUTA")
    return "Notice"


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--days", type=int, default=365, help="Validity window in days (default 365)")
    parser.add_argument("--out", default="Notice/notice.json")
    parser.add_argument("--images-dir", default="Notice/images")
    parser.add_argument("--skip-images", action="store_true")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent.parent
    out_path = (root / args.out).resolve()
    images_dir = (root / args.images_dir).resolve()
    images_dir.mkdir(parents=True, exist_ok=True)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    cutoff = datetime.now(timezone.utc) - timedelta(days=args.days)
    cutoff_iso = cutoff.strftime("%Y-%m-%dT%H:%M:%S")

    cats = fetch_json("https://ioepas.edu.np/wp-json/wp/v2/categories?per_page=100")
    cat_map = {int(c["id"]): c["slug"] for c in cats}

    notices: list[dict] = []
    page = 1
    per_page = 100
    while True:
        url = (
            f"{API_BASE}?per_page={per_page}&page={page}&categories={CATEGORY_ID}"
            f"&after={urllib.parse.quote(cutoff_iso)}"
            f"&_fields=id,date,modified,slug,link,title,categories,content"
        )
        print(f"Fetching page {page}...", file=sys.stderr)
        try:
            batch = fetch_json(url)
        except Exception as e:
            if "400" in str(e):
                break
            raise
        if not isinstance(batch, list) or not batch:
            break

        for p in batch:
            content_html = p.get("content", {}).get("rendered", "") or ""
            imgs, pdfs, other_links = extract_urls(content_html)
            title = html.unescape((p.get("title", {}) or {}).get("rendered", "")).strip()
            text = strip_tags(content_html)
            cat_ids = [int(c) for c in (p.get("categories") or [])]
            label = category_label(cat_ids, cat_map)
            if not is_student_important(title, text, label):
                print(f"  - skip (not student-important): {title[:80]}", file=sys.stderr)
                continue

            safe_slug = f"notice-{p['id']}-{slugify(title) or 'notice'}"
            notice = {
                "id": int(p["id"]),
                "slug": safe_slug,
                "source_slug": p.get("slug", ""),
                "title": title,
                "date": (p.get("date") or "")[:10],
                "published_at": p.get("date") or "",
                "modified_at": p.get("modified") or "",
                "source_url": (p.get("link") or "").replace("wrc.edu.np", "ioepas.edu.np"),
                "categories": [cat_map.get(c, str(c)) for c in cat_ids],
                "category_label": label,
                "content_text": text,
                "image_urls": imgs,
                "pdf_urls": pdfs,
                "other_links": other_links,
                "images": [],
                "image": None,
            }
            notices.append(notice)

        if len(batch) < per_page:
            break
        page += 1
        time.sleep(0.2)

    if not args.skip_images:
        for i, n in enumerate(notices, 1):
            local_images = []
            for idx, img_url in enumerate(n.get("image_urls", []), 1):
                base = f"{n['id']}-{idx}-{slugify(n['title'])}"[:100]
                print(f"[{i}/{len(notices)}] image {n['id']}", file=sys.stderr)
                name = download_image(img_url, images_dir, base)
                if name:
                    local_images.append({
                        "source_url": img_url,
                        "local_path": f"Notice/images/{name}",
                        "filename": name,
                    })
            n["images"] = local_images
            n["image"] = local_images[0]["local_path"] if local_images else None

    notices.sort(key=lambda x: (x.get("published_at") or "", x.get("id", 0)), reverse=True)

    payload = {
        "source": {
            "name": "IOE Pashchimanchal Campus (WRC), Pokhara",
            "website": "https://ioepas.edu.np",
            "category_page": "https://ioepas.edu.np/category/news-notices",
            "api": "https://ioepas.edu.np/wp-json/wp/v2/posts?categories=1",
            "category_id": CATEGORY_ID,
            "category_name": cat_map.get(CATEGORY_ID, str(CATEGORY_ID)),
            "scraped_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
            "validity_days": args.days,
            "filter": "student-important notices from last 1 year (tenders/bids/quotations excluded)",
        },
        "count": len(notices),
        "notices": notices,
    }
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {len(notices)} notices -> {out_path}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
