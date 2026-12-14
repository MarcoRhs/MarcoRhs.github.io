"""Check the published page families, language links and localised downloads offline."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://marcorhs.github.io/"
LANGS = ("en", "de", "es-ES")
FOLDERS = ("", "de/", "es/")
PAGES = [
    ("", "", ""),
    ("architecture.html",) * 3,
    ("askcv.html",) * 3,
    ("evidence.html",) * 3,
    ("legal.html", "impressum.html", "aviso-legal.html"),
    ("privacy.html", "datenschutz.html", "privacidad.html"),
]
CVS = ("Marco_Rohns_CV.pdf", "Marco_Rohns_Lebenslauf.pdf", "Marco_Rohns_CV_ES.pdf")


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = {}
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        self.tags.setdefault(tag, []).append(dict(attrs))


def check():
    sitemap = (ROOT / "sitemap.txt").read_text().splitlines()
    for names in PAGES:
        urls = {lang: SITE + folder + name for lang, folder, name in zip(LANGS, FOLDERS, names)}
        for lang, folder, name, cv in zip(LANGS, FOLDERS, names, CVS):
            url = urls[lang]
            path = ROOT / folder / (name or "index.html")
            tags = Page(path).tags
            assert tags["html"][0]["lang"] == lang and url in sitemap, url
            assert [a["href"] for a in tags["link"] if a.get("rel") == "canonical"] == [url], url
            alternates = {a["hreflang"]: a["href"] for a in tags["link"] if "hreflang" in a}
            assert alternates == {**urls, "x-default": urls["en"]}, (url, alternates)
            switches = {a["hreflang"]: urljoin(url, a["href"]) for a in tags["a"] if "data-lang" in a}
            assert switches == {k: v for k, v in urls.items() if k != lang}, (url, switches)
            downloads = [urlsplit(a["href"]).path for a in tags["a"] if "download" in a]
            assert cv in downloads and (ROOT / folder / cv).is_file(), (url, downloads)
            for meta in tags["meta"]:
                if meta.get("property") == "og:image":
                    image = urlsplit(meta["content"]).path.lstrip("/")
                    assert (ROOT / image).is_file(), image
            if not name:
                tracks = tags["track"]
                assert [t["srclang"] for t in tracks if "default" in t] == [lang[:2]], url
                assert {t["srclang"] for t in tracks} == {"en", "de", "es"}, url
                for track in tracks:
                    assert (path.parent / track["data-src"]).is_file(), track
    print(f"Language links, metadata and local assets checked on {len(LANGS) * len(PAGES)} pages.")


if __name__ == "__main__":
    check()
