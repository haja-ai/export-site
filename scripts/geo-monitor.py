#!/usr/bin/env python3
"""
GEO visibility monitor for semwheelchair.com

Runs the machine-checkable half of a GEO health check:
  - llms.txt reachable, size, line count
  - every GEO asset page: HTTP status, title/description length, FAQPage count
  - Organization JSON-LD: required entity fields present
  - sitemap URL count, product page count, news article count
  - robots.txt: which AI crawlers are explicitly allowed

Writes a markdown report and appends one row per run to a CSV history so a
week-on-week diff is possible. The AI-citation half of GEO cannot be automated
without a search-API key; use the manual sampling sheet instead.

Local DNS for www.semwheelchair.com is polluted on this host, so requests are
pinned to the Vercel edge IP with curl --resolve.
"""

import csv
import datetime
import json
import os
import re
import subprocess
import sys

SITE = "www.semwheelchair.com"
EDGE_IPS = ["216.198.79.1", "76.76.21.21", "64.29.17.1"]

HERE = os.path.dirname(os.path.abspath(__file__))
# When copied under the Hermes profile scripts/ directory the repo is not the
# parent, so resolve it explicitly and fall back to the parent-directory guess.
_PINNED_REPO = r"C:\Users\Administrator\Desktop\export-site"
REPO = _PINNED_REPO if os.path.isdir(os.path.join(_PINNED_REPO, "lib")) else os.path.dirname(HERE)
HISTORY = os.path.join(REPO, "logs", "geo-monitor-history.csv")

GEO_PAGES = [
    "/",
    "/specifications",
    "/compare",
    "/buying-guide",
    "/warranty-service",
    "/certifications",
    "/evidence",
    "/about",
    "/products",
]

AI_CRAWLERS = [
    "GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-Web",
    "anthropic-ai", "Google-Extended", "PerplexityBot", "CCBot", "Amazonbot",
    "Applebot-Extended", "Bytespider",
]


def fetch(path, timeout=45, tries=3):
    """Return (status_code:int, body:bytes) using curl pinned to the edge IP."""
    for ip in EDGE_IPS:
        for attempt in range(tries):
            cmd = [
                "curl", "-sS", "-L", "--max-time", str(timeout),
                "--resolve", "{}:443:{}".format(SITE, ip),
                "-A", "Mozilla/5.0 (compatible; GeoMonitor/1.0)",
                "-H", "Cache-Control: no-cache",
                "-o", "-", "-w", "\n%{http_code}",
                "https://{}{}".format(SITE, path),
            ]
            try:
                out = subprocess.run(cmd, capture_output=True, timeout=timeout + 20)
            except Exception:
                continue
            raw = out.stdout or b""
            if not raw:
                continue
            body, _, code = raw.rpartition(b"\n")
            code = code.strip().decode("ascii", "ignore")
            if code.isdigit() and int(code) in (200, 404, 301, 302, 308):
                return int(code), body
    return 0, b""


def meta_of(html):
    title = re.search(r"<title>(.*?)</title>", html, re.S)
    desc = re.search(r'<meta name="description" content="(.*?)"', html, re.S)
    return (
        (title.group(1).strip() if title else ""),
        (desc.group(1).strip() if desc else ""),
    )


def check_pages():
    rows = []
    for path in GEO_PAGES:
        code, body = fetch(path)
        html = body.decode("utf-8", "replace") if body else ""
        title, desc = meta_of(html)
        rows.append({
            "path": path,
            "status": code,
            "bytes": len(body),
            "title_len": len(title),
            "desc_len": len(desc),
            "faq_schema": html.count("FAQPage"),
            "questions": html.count('"@type":"Question"'),
            "error_marker": html.count("__next_error__"),
        })
    return rows


def check_llms():
    code, body = fetch("/llms.txt")
    text = body.decode("utf-8", "replace") if body else ""
    return {
        "status": code,
        "bytes": len(body),
        "lines": len(text.splitlines()),
        "has_products": "## Product line" in text,
        "has_warranty": "## Warranty and service" in text,
        "has_compliance": "## Compliance" in text,
        "product_urls": len(re.findall(r"/products/miniredone-", text)),
    }


def check_organization():
    code, body = fetch("/")
    html = body.decode("utf-8", "replace") if body else ""
    flat = html.replace('\\"', '"')
    fields = {
        "@id": '"@id":"https://www.semwheelchair.com/#organization"' in flat.replace(" ", ""),
        "legalName": "legalName" in flat,
        "alternateName": "alternateName" in flat,
        "foundingDate": "foundingDate" in flat,
        "knowsAbout": "knowsAbout" in flat,
        "areaServed": "areaServed" in flat,
        "address": "PostalAddress" in flat,
        "telephone": "telephone" in flat,
        "sameAs": "sameAs" in flat,
    }
    return {"status": code, "fields": fields}


def check_sitemap():
    code, body = fetch("/sitemap.xml")
    text = body.decode("utf-8", "replace") if body else ""
    locs = re.findall(r"<loc>([^<]+)</loc>", text)
    return {
        "status": code,
        "locs": len(locs),
        "product_pages": len([l for l in locs if "/products/" in l]),
        "news_pages": len([l for l in locs if "/news/" in l]),
    }


def check_robots():
    code, body = fetch("/robots.txt")
    text = body.decode("utf-8", "replace") if body else ""
    allowed = [bot for bot in AI_CRAWLERS if re.search(r"User-Agent:\s*" + re.escape(bot), text, re.I)]
    return {"status": code, "ai_crawlers_listed": allowed, "count": len(allowed)}


def pct(ok, total):
    return "{}/{}".format(ok, total)


def run():
    today = datetime.date.today().isoformat()
    pages = check_pages()
    llms = check_llms()
    org = check_organization()
    sitemap = check_sitemap()
    robots = check_robots()

    bad_status = [p for p in pages if p["status"] != 200]
    bad_faq = [p for p in pages if p["path"] in
               ("/specifications", "/compare", "/buying-guide", "/warranty-service",
                "/certifications", "/evidence") and p["faq_schema"] == 0]
    long_title = [p for p in pages if p["title_len"] > 65]
    short_title = [p for p in pages if 0 < p["title_len"] < 40]
    long_desc = [p for p in pages if p["desc_len"] > 165]
    errs = [p for p in pages if p["error_marker"]]
    missing_org = [k for k, v in org["fields"].items() if not v]

    lines = []
    lines.append("# GEO monitor - {}".format(today))
    lines.append("")
    lines.append("Machine-checked assets only. AI citation share is measured with the manual")
    lines.append("sampling sheet; this report does not claim any platform cites the site.")
    lines.append("")

    lines.append("## 1. GEO asset pages")
    lines.append("")
    lines.append("| Page | HTTP | bytes | title | desc | FAQ | Q |")
    lines.append("|---|---|---|---|---|---|---|")
    for p in pages:
        lines.append("| {} | {} | {:,} | {} | {} | {} | {} |".format(
            p["path"], p["status"] or "ERR", p["bytes"],
            p["title_len"], p["desc_len"], p["faq_schema"], p["questions"]))
    lines.append("")

    lines.append("## 2. Findings")
    lines.append("")
    lines.append("- Pages returning 200: {} {}".format(
        pct(len(pages) - len(bad_status), len(pages)),
        "" if not bad_status else "-> failing: " + ", ".join(p["path"] for p in bad_status)))
    lines.append("- GEO pages missing FAQPage schema: {}".format(
        "none" if not bad_faq else ", ".join(p["path"] for p in bad_faq)))
    lines.append("- Titles over 65 chars: {}".format(
        "none" if not long_title else ", ".join("{}({})".format(p["path"], p["title_len"]) for p in long_title)))
    lines.append("- Titles under 40 chars: {}".format(
        "none" if not short_title else ", ".join("{}({})".format(p["path"], p["title_len"]) for p in short_title)))
    lines.append("- Descriptions over 165 chars: {}".format(
        "none" if not long_desc else ", ".join("{}({})".format(p["path"], p["desc_len"]) for p in long_desc)))
    lines.append("- Rendered error markers: {}".format(
        "none" if not errs else ", ".join(p["path"] for p in errs)))
    lines.append("")

    lines.append("## 3. llms.txt")
    lines.append("")
    lines.append("- HTTP {}, {:,} bytes, {} lines".format(llms["status"], llms["bytes"], llms["lines"]))
    lines.append("- Product line section: {} | Warranty: {} | Compliance: {}".format(
        llms["has_products"], llms["has_warranty"], llms["has_compliance"]))
    lines.append("- Product URLs listed: {}".format(llms["product_urls"]))
    lines.append("")

    lines.append("## 4. Organization JSON-LD")
    lines.append("")
    lines.append("- Fields missing: {}".format("none" if not missing_org else ", ".join(missing_org)))
    lines.append("")

    lines.append("## 5. Index surface")
    lines.append("")
    lines.append("- sitemap.xml HTTP {}, {} URLs ({} product pages, {} news pages)".format(
        sitemap["status"], sitemap["locs"], sitemap["product_pages"], sitemap["news_pages"]))
    lines.append("- robots.txt HTTP {}, AI crawlers explicitly allowed: {}/{}".format(
        robots["status"], robots["count"], len(AI_CRAWLERS)))
    if robots["ai_crawlers_listed"]:
        lines.append("  - " + ", ".join(robots["ai_crawlers_listed"]))
    lines.append("")

    # history row for week-on-week diff
    os.makedirs(os.path.dirname(HISTORY), exist_ok=True)
    header = ["date", "pages_ok", "pages_total", "faq_pages_ok", "llms_bytes",
              "sitemap_locs", "product_pages", "news_pages", "ai_crawlers", "org_fields_ok"]
    row = [
        today,
        len(pages) - len(bad_status), len(pages),
        len([p for p in pages if p["faq_schema"] > 0]), llms["bytes"],
        sitemap["locs"], sitemap["product_pages"], sitemap["news_pages"],
        robots["count"], len(org["fields"]) - len(missing_org),
    ]
    new_file = not os.path.exists(HISTORY)
    with open(HISTORY, "a", newline="", encoding="utf-8") as fh:
        writer = csv.writer(fh)
        if new_file:
            writer.writerow(header)
        writer.writerow(row)

    # previous row, if any
    prev = None
    try:
        with open(HISTORY, newline="", encoding="utf-8") as fh:
            rows = list(csv.DictReader(fh))
        if len(rows) >= 2:
            prev = rows[-2]
    except Exception:
        prev = None

    lines.append("## 6. Week-on-week")
    lines.append("")
    if prev:
        deltas = []
        for key, label in [("sitemap_locs", "sitemap URLs"), ("news_pages", "news pages"),
                           ("product_pages", "product pages"), ("llms_bytes", "llms.txt bytes")]:
            try:
                before, after = int(prev[key]), int(row[header.index(key)])
                if after != before:
                    deltas.append("{} {:+d}".format(label, after - before))
            except Exception:
                pass
        lines.append("- Previous run {}: {}".format(prev["date"], ", ".join(deltas) if deltas else "no change"))
    else:
        lines.append("- First recorded run, no comparison yet.")
    lines.append("")
    lines.append("## 7. Manual step still required")
    lines.append("")
    lines.append("Run the citation sampling sheet (docs/geo-citation-sheet.md) in")
    lines.append("ChatGPT, Perplexity, Gemini and Google AI Overviews, and record whether")
    lines.append("semwheelchair.com is cited, mentioned without a link, or absent.")
    lines.append("")

    report = "\n".join(lines)
    out_dir = os.path.join(REPO, "logs")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "geo-monitor-{}.md".format(today))
    with open(out_path, "w", encoding="utf-8") as fh:
        fh.write(report)

    print(report)
    print("\n[written] {}".format(out_path))
    print("[history] {}".format(HISTORY))

    hard_fail = bool(bad_status or bad_faq or errs)
    return 1 if hard_fail else 0


if __name__ == "__main__":
    sys.exit(run())
