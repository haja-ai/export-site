#!/usr/bin/env python3
"""
IndexNow ping for semwheelchair.com (Bing / Yandex / other IndexNow engines).

IndexNow tells participating search engines that URLs changed - which matters for
GEO because ChatGPT's browsing and several AI answers lean on Bing's index, and
Bing otherwise re-crawls new pages on its own schedule (days to weeks).

Usage:
  python scripts/indexnow-ping.py                 # submit the whole sitemap (first run)
  python scripts/indexnow-ping.py --new           # submit only URLs created/modified in the last commit
  python scripts/indexnow-ping.py <url> [<url>..] # submit specific URLs

The key file lives in public/<KEY>.txt and is served at https://www.semwheelchair.com/<KEY>.txt
"""

import argparse
import json
import os
import re
import subprocess
import sys

SITE = "https://www.semwheelchair.com"
HOST = "www.semwheelchair.com"
KEY_LOCATION = SITE + "/{key}.txt"
ENDPOINT = "https://api.indexnow.org/indexnow"

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)


def find_key():
    pub = os.path.join(REPO, "public")
    for name in os.listdir(pub):
        if len(name) == 36 and name.endswith(".txt"):
            key = name[:-4]
            if re.fullmatch(r"[0-9a-f]{32}", key):
                return key
    raise SystemExit("no IndexNow key file found in public/ (expected a 32-hex .txt)")


EDGE_IPS = ["216.198.79.1", "76.76.21.21", "64.29.17.1"]


def sitemap_urls():
    """Fetch the live sitemap and return the URL list.

    Local DNS for www.semwheelchair.com is polluted on this host, so pin the
    Vercel edge IP with curl --resolve (same trick the GEO monitor uses).
    """
    for ip in EDGE_IPS:
        out = subprocess.run(
            ["curl", "-sS", "--max-time", "40", "-A", "Mozilla/5.0",
             "--resolve", f"{HOST}:443:{ip}", SITE + "/sitemap.xml"],
            capture_output=True, text=True, encoding="utf-8", errors="replace",
        )
        urls = re.findall(r"<loc>([^<]+)</loc>", out.stdout or "")
        if urls:
            return urls
    return []


def changed_urls():
    """URLs touched in the most recent commit (git show --name-only)."""
    out = subprocess.run(["git", "show", "--name-only", "--pretty=format:"], cwd=REPO,
                         capture_output=True, text=True, encoding="utf-8", errors="replace")
    urls = set()
    for path in (out.stdout or "").splitlines():
        path = path.strip().replace("\\", "/")
        m = re.match(r"app/\(en\)/(.+)/page\.js$", path)
        if m:
            urls.add(SITE + "/" + m.group(1))
        elif path.startswith("lib/news.js"):
            urls.add(SITE + "/news")
        elif path.startswith("lib/products.js"):
            urls.add(SITE + "/products")
    return sorted(urls)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("urls", nargs="*")
    ap.add_argument("--new", action="store_true", help="only URLs from the last commit")
    ap.add_argument("--dry", action="store_true")
    args = ap.parse_args()

    key = find_key()
    if args.urls:
        urls = args.urls
    elif args.new:
        urls = changed_urls()
    else:
        urls = sitemap_urls()

    if not urls:
        print("no URLs to submit")
        return 0

    payload = {"host": HOST, "key": key, "keyLocation": KEY_LOCATION.format(key=key), "urlList": urls[:10000]}
    body = json.dumps(payload)
    print(f"submitting {len(urls)} URL(s) to IndexNow ...")
    if args.dry:
        print(body[:400])
        return 0

    r = subprocess.run(
        ["curl", "-sS", "-o", "-", "-w", "\n%{http_code}", "--max-time", "60",
         "-H", "Content-Type: application/json; charset=utf-8", "-d", body, ENDPOINT],
        capture_output=True, text=True, encoding="utf-8", errors="replace",
    )
    out = (r.stdout or "").strip()
    code = out.rsplit("\n", 1)[-1] if out else "?"
    print("IndexNow response:", code or "no response")
    print("(200/202 = accepted; 400 = bad request; 403 = key not reachable; 429 = too many)")
    return 0 if code in ("200", "202") else 1


if __name__ == "__main__":
    sys.exit(main())
