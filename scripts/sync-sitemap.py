"""Generate the plain-text sitemap from the XML sitemap."""

import argparse
from pathlib import Path
from xml.etree import ElementTree


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()

    root = Path(__file__).resolve().parents[1]
    namespace = {"sitemap": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    xml = ElementTree.parse(root / "sitemap.xml")
    urls = [(location.text or "").strip() for location in xml.findall("sitemap:url/sitemap:loc", namespace)]
    if not urls or any(not url.startswith("https://marcorhs.github.io/") for url in urls):
        raise SystemExit("sitemap.xml must contain absolute URLs on the portfolio site.")
    if len(set(urls)) != len(urls):
        raise SystemExit("sitemap.xml contains duplicate URLs.")

    content = "\n".join(urls) + "\n"
    text_sitemap = root / "sitemap.txt"
    if args.check:
        if not text_sitemap.is_file() or text_sitemap.read_text(encoding="utf-8") != content:
            raise SystemExit("Run python3 scripts/sync-sitemap.py to update sitemap.txt.")
    else:
        text_sitemap.write_text(content, encoding="utf-8")

    print(f"Text sitemap verified for {len(urls)} URLs.")


if __name__ == "__main__":
    main()
