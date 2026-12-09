#!/usr/bin/env python3
"""Sammelt Schlagzeilen zur Regierung Siegmund aus Google-News-RSS und schreibt news.js.
Nur Standardbibliothek. Wird von GitHub Actions ausgeführt (.github/workflows/update.yml)."""
import json, re, sys, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

QUERIES = [
    "Siegmund Landesregierung Sachsen-Anhalt",
    "Siegmund Erlass Sachsen-Anhalt",
    "Sachsen-Anhalt Kabinett Siegmund",
    "Sachsen-Anhalt Medienstaatsvertrag Kündigung",
    "Sachsen-Anhalt Landtag Ministerpräsident Siegmund",
]
MUST = re.compile(r"siegmund|sachsen-anhalt", re.I)
MARK = re.compile(r"erlass|verordnung|staatsvertrag|kabinett|weisung|kündig", re.I)
MAX_ITEMS = 60
OUT = "news.js"


def sources(query):
    """Liefert (Name, URL) je Quelle, die der Reihe nach versucht werden."""
    return [
        ("Google News", "https://news.google.com/rss/search?" + urllib.parse.urlencode(
            {"q": query + " when:14d", "hl": "de", "gl": "DE", "ceid": "DE:de"})),
        ("Bing News", "https://www.bing.com/news/search?" + urllib.parse.urlencode(
            {"q": query, "format": "rss", "setlang": "de", "cc": "de"})),
    ]


def fetch_url(url):
    req = urllib.request.Request(url, headers={
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        "Accept": "application/rss+xml, application/xml, text/xml, */*",
        "Accept-Language": "de-DE,de;q=0.9"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def fetch(query):
    """Probiert die Quellen nacheinander, nimmt die erste, die Einträge liefert."""
    last_err = None
    for name, url in sources(query):
        try:
            items = parse(fetch_url(url))
            print(f"  {name}: {len(items)} Treffer für '{query}'")
            if items:
                return items
        except Exception as e:
            last_err = e
            print(f"  {name}: Fehler für '{query}': {e}", file=sys.stderr)
    if last_err:
        raise last_err
    return []


def parse(xml_bytes):
    items = []
    root = ET.fromstring(xml_bytes)
    for it in root.iter("item"):
        title = (it.findtext("title") or "").strip()
        link = (it.findtext("link") or "").strip()
        pub = it.findtext("pubDate")
        src = (it.findtext("source") or "").strip()
        if "bing.com/news/apiclick" in link:
            q = urllib.parse.parse_qs(urllib.parse.urlparse(link).query).get("url")
            if q:
                link = q[0]
        if not src:
            src = (it.findtext("{https://www.bing.com/news/search}Source") or "").strip()
        if not title or not link or not pub:
            continue
        try:
            dt = parsedate_to_datetime(pub).astimezone(timezone.utc)
        except Exception:
            continue
        # Google hängt " - Quelle" an den Titel an
        if src and title.endswith(" - " + src):
            title = title[: -len(src) - 3]
        if not MUST.search(title):
            continue
        items.append({"titel": title, "url": link, "quelle": src or "Google News",
                      "datum": dt.strftime("%Y-%m-%dT%H:%M:%SZ"), "markiert": bool(MARK.search(title))})
    return items


def load_old():
    try:
        txt = open(OUT, encoding="utf-8").read()
        m = re.search(r"window\.NEWS\s*=\s*(\{.*\});?\s*$", txt, re.S)
        return json.loads(m.group(1)).get("items", []) if m else []
    except Exception:
        return []


def main():
    new, errors = [], 0
    for q in QUERIES:
        try:
            new += fetch(q)
        except Exception as e:
            errors += 1
            print("Fehler bei", q, ":", e, file=sys.stderr)
    if errors == len(QUERIES):
        print("Alle Abfragen fehlgeschlagen, news.js bleibt unverändert.", file=sys.stderr)
        sys.exit(1)  # roter Lauf, damit man den Fehler sieht
    merged, seen = [], set()
    for it in sorted(new + load_old(), key=lambda x: x["datum"], reverse=True):
        key = re.sub(r"\W+", "", it["titel"].lower())[:80]
        if key in seen:
            continue
        seen.add(key)
        merged.append(it)
    merged = merged[:MAX_ITEMS]
    out = {"aktualisiert": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "items": merged}
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("// Automatisch erzeugt von update_news.py, nicht von Hand ändern.\n")
        f.write("window.NEWS = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
    print(len(merged), "Meldungen geschrieben")


if __name__ == "__main__":
    main()
