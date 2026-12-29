#!/usr/bin/env python3
"""
Print the URLs to submit to Bing Webmaster URL Submission for today.

Sources:
  - commits in the last 24h (git log --name-only): new/updated news articles,
    product changes, page changes
  - optional --days N to widen the window

Usage:
  python scripts/bing-url-list.py            # last 24 hours
  python scripts/bing-url-list.py --days 2   # last 2 days
  python scripts/bing-url-list.py --pages    # only non-article pages
"""
import argparse
import os
import re
import subprocess

SITE = "https://www.semwheelchair.com"
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)


def git(args):
    r = subprocess.run(["git"] + args, cwd=REPO, capture_output=True,
                       text=True, encoding="utf-8", errors="replace")
    return r.stdout or ""


def urls_from_news(since):
    """New article slugs from lib/news.js in the working tree, dated within the window."""
    path = os.path.join(REPO, "lib", "news.js")
    if not os.path.exists(path):
        return []
    s = open(path, encoding="utf-8", errors="replace").read()
    out = []
    for m in re.finditer(r'(?:["\']?slug["\']?)\s*:\s*["\']([a-z0-9\-]+)["\']', s):
        seg = s[m.end():m.end() + 800]
        d = re.search(r'(?:["\']?date["\']?)\s*:\s*["\'](20\d\d-\d\d-\d\d)["\']', seg)
        if d and d.group(1) >= since:
            out.append(f"{SITE}/news/{m.group(1)}")
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--days", type=int, default=1)
    ap.add_argument("--pages", action="store_true")
    args = ap.parse_args()

    import datetime
    since = (datetime.date.today() - datetime.timedelta(days=args.days)).isoformat()

    urls = set()

    # 1) article URLs dated in the window
    urls.update(urls_from_news(since))

    # 2) non-article pages touched in recent commits
    log = git(["log", f"--since={args.days}.days", "--name-only", "--pretty=format:"])
    for line in log.splitlines():
        p = line.strip().replace("\\", "/")
        m = re.match(r"app/\(en\)/(.+)/page\.js$", p)
        if m:
            seg = m.group(1)
            urls.add(f"{SITE}/" + ("" if seg == "" else seg))
        if p.startswith("lib/products.js"):
            urls.add(SITE + "/products")
            urls.add(SITE + "/specifications")

    if args.pages:
        urls = {u for u in urls if "/news/" not in u}

    urls = sorted(urls)
    print(f"# {len(urls)} URL(s) for the last {args.days} day(s) - paste into Bing URL Submission")
    for u in urls:
        print(u)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
