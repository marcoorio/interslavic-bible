#!/usr/bin/env python3
"""Generate Synodal New Testament comparison data from the archived HTML files."""
from html.parser import HTMLParser
from pathlib import Path
from zipfile import ZipFile
import json
import re

ARCHIVE = Path("src/data/chapters/синодальный перевод.zip")
OUTPUT = Path("src/data/chapters/synodal-gospels.js")
BOOKS = {
    "52.HTM": ("mark", "От Марка"),
    "53.HTM": ("luke", "От Луки"),
    "54.HTM": ("john", "От Иоанна"),
    "55.HTM": ("acts", "Деяния"),
}


class ChapterParser(HTMLParser):
    def __init__(self, expected_heading):
        super().__init__(convert_charrefs=True)
        self.expected_heading = expected_heading
        self.in_heading = False
        self.chapter = None
        self.verse = None
        self.text = []
        self.chapters = {}

    def handle_starttag(self, tag, attrs):
        if tag == "h4":
            self.in_heading = True
        elif tag == "sup":
            self.verse = ""
            self.text = []
        elif tag == "br" and self.verse is not None:
            self.save_verse()

    def handle_endtag(self, tag):
        if tag == "h4":
            self.in_heading = False

    def handle_data(self, data):
        if self.in_heading:
            match = re.search(re.escape(self.expected_heading) + r"\\s+(\\d+)", data)
            if match:
                self.chapter = int(match.group(1))
        elif self.verse is not None:
            if self.verse == "":
                self.verse = data.strip()
            else:
                self.text.append(data)

    def save_verse(self):
        content = " ".join("".join(self.text).split())
        if self.chapter is not None and self.verse and content:
            self.chapters.setdefault(self.chapter, []).append(
                f"{self.verse} {content}"
            )
        self.verse = None
        self.text = []

    def close(self):
        super().close()
        if self.verse is not None:
            self.save_verse()


def main():
    if not ARCHIVE.exists():
        raise SystemExit(f"Missing source archive: {ARCHIVE}")

    result = {}
    with ZipFile(ARCHIVE) as archive:
        names = {Path(name).name.upper(): name for name in archive.namelist()}
        for filename, (slug, heading) in BOOKS.items():
            entry = names.get(filename)
            if not entry:
                raise SystemExit(f"Missing {filename} in {ARCHIVE}")
            html = archive.read(entry).decode("cp1251")
            parser = ChapterParser(heading)
            parser.feed(html)
            parser.close()
            expected_chapters = {"mark": 16, "luke": 24, "john": 21, "acts": 28}[slug]
            if len(parser.chapters) != expected_chapters:
                raise SystemExit(
                    f"{filename}: expected {expected_chapters} chapters, "
                    f"found {len(parser.chapters)}"
                )
            result[slug] = parser.chapters

    lines = [
        "// Generated from the Synodal translation archive; do not edit by hand.",
        "export const synodalGospels = " +
        json.dumps(result, ensure_ascii=False, indent=2) + ";",
        "",
    ]
    OUTPUT.write_text("\\n".join(lines), encoding="utf-8")
    print(f"Generated Synodal comparison data: {sum(len(v) for b in result.values() for v in b.values())} verses")


if __name__ == "__main__":
    main()
