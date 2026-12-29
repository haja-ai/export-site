#!/usr/bin/env python3
"""
Submit URLs to Bing Webmaster (URL Submission API).

Reads BING_WEBMASTER_API_KEY from export-site/.env.production (never printed).

Usage:
  python scripts/bing-submit.py --days 1        # URLs touched in the last 24h
  python scripts/bing-submit.py <url> [<url>]   # explicit URLs
  python scripts/bing-submit.py --quota         # show remaining daily quota

Bing API docs: SubmitUrlBatch / GetUrlSubmissionQuota.
"""
import argparse
import datetime
import json
import os
import re
import subprocess
import sys

_PINNED_REPO = r"C:\\Users\\Administrator\\Desktop\\export-site"
REPO = _PINNED_REPO if os.path.isdir(os.path.join(_PINNED_REPO, "lib")) else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://www.semwheelchair.com"
ENV = os.path.join(REPO, ".env.production")
ENDPOINTS = [
    "https://ssl.bing.com/webmaster/api.svc/json/SubmitUrlbatch",
    "https://www.bing.com/webmaster/api.svc/json/SubmitUrlbatch",
]
QUOTA_URL = "https://ssl.bing.com/webmaster/api.svc/json/GetUrlSubmissionQuota"


def load_key():
    for line in open(ENV, encoding="utf-8", errors="replace"):
        if line.startswith("BING_WEBMASTER_API_KEY="):
            return line.split("=", 1)[1].strip()
    raise SystemExit("BING_WEBMASTER_API_KEY not found in .env.production")


def curl(url, data=None):
    cmd = ["curl", "-sS", "--max-time", "60", "-A", "Mozilla/5.0", "-w", "\n%{http_code}", url]
    if data is not None:
        cmd += ["-H", "Content-Type: application/json; charset=utf-8", "--data-binary", json.dumps(data)]
    r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    out = (r.stdout or "").strip()
    body, _, code = out.rpartition("\n")
    return code.strip(), body


def changed_urls(days):
    since = (datetime.date.today() - datetime.timedelta(days=days)).isoformat()
    urls = set()

    # new articles from lib/news.js dated in the window
    path = os.path.join(REPO, "lib", "news.js")
    if os.path.exists(path):
        s = open(path, encoding="utf-8", errors="replace").read()
        for m in re.finditer(r'(?:["\']?slug["\']?)\s*:\s*["\']([a-z0-9\-]+)["\']', s):
            seg = s[m.end():m.end() + 800]
            d = re.search(r'(?:["\']?date["\']?)\s*:\s*["\'](20\d\d-\d\d-\d\d)["\']', seg)
            if d and d.group(1) >= since:
                urls.add(f"{SITE}/news/{m.group(1)}")

    # pages changed in recent commits
    r = subprocess.run(["git", "log", f"--since={days}.days", "--name-only", "--pretty=format:"],
                       cwd=REPO, capture_output=True, text=True, encoding="utf-8", errors="replace")
    for line in (r.stdout or "").splitlines():
        p = line.strip().replace("\\", "/")
        m = re.match(r"app/\(en\)/(.+)/page\.js$", p)
        if m:
            urls.add(f"{SITE}/{m.group(1)}")

    return sorted(urls)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("urls", nargs="*")
    ap.add_argument("--days", type=int, default=1)
    ap.add_argument("--quota", action="store_true")
    args = ap.parse_args()

    key = load_key()

    if args.quota:
        code, body = curl(f"{QUOTA_URL}?apikey={key}&siteUrl={SITE}")
        print("quota:", code, body[:300])
        return 0

    urls = args.urls or changed_urls(args.days)
    if not urls:
        print("[bing-submit] no URLs changed - nothing to submit")
        return 0

    code, body = curl(f"{ENDPOINTS[0]}?apikey={key}", {"siteUrl": SITE, "urlList": urls[:500]})
    if code not in ("200", "204"):
        code, body = curl(f"{ENDPOINTS[1]}?apikey={key}", {"siteUrl": SITE, "urlList": urls[:500]})
    print(f"[bing-submit] submitted {len(urls)} URL(s) -> HTTP {code}")
    if code not in ("200", "204"):
        print("response:", body[:400])
        return 1
    for u in urls:
        print("  ", u)
    return 0


if __name__ == "__main__":
    sys.exit(main())
