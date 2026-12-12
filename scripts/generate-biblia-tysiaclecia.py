#!/usr/bin/env python3
"""Generate the Biblia Tysiąclecia parallel-reading data from the supplied HTML archive."""
from __future__ import annotations

import html
import json
import re
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / "src/data/chapters/Biblia Tysiąclecia.zip"
OUTPUT = ROOT / "src/data/chapters/biblia-tysiaclecia.js"

BOOK_FILES = {
    "08.htm": "ruth",
    "25.htm": "ecclesiastes",
    "26.htm": "song-of-solomon",
    "38.htm": "obadiah",
    "39.htm": "jonah",
    "41.htm": "nahum",
    "47.htm": "matthew",
    "48.htm": "mark",
    "49.htm": "luke",
    "50.htm": "john",
    "51.htm": "acts",
}


def clean_text(value: str) -> str:
    value = re.sub(r"<[^>]+>", "", value)
    return re.sub(r"\\s+", " ", html.unescape(value)).strip()


def main() -> None:
    if not ARCHIVE.exists():
        raise SystemExit(f"Missing source archive: {ARCHIVE}")

    books: dict[str, dict[str, list[str]]] = {}
    with zipfile.ZipFile(ARCHIVE) as archive:
        available = set(archive.namelist())
        missing = set(BOOK_FILES) - available
        if missing:
            raise SystemExit("Archive is missing expected files: " + ", ".join(sorted(missing)))

        for filename, slug in BOOK_FILES.items():
            source = archive.read(filename).decode("cp1250")
            chapters: dict[str, list[str]] = {}
            sections = re.split(r"(?i)<HR\\s*/?>", source)

            for section in sections:
                lines = [line.strip() for line in section.splitlines() if line.strip()]
                if not lines:
                    continue

                heading = clean_text(lines[0])
                chapter_match = re.search(r"(\\d+)\\s*$", heading)
                if not chapter_match:
                    continue
                chapter = chapter_match.group(1)

                verses: list[tuple[int, str]] = []
                blocks = re.findall(r"(?is)<P>\\s*(.*?)(?=<P>|$)", section)
                for block in blocks:
                    paragraph = clean_text(block)
                    verse_match = re.match(r"(\\d{1,3})\\s+(.+)", paragraph, re.S)
                    if not verse_match:
                        continue

                    number = int(verse_match.group(1))
                    text = re.sub(r"\\s+", " ", verse_match.group(2)).strip()
                    if verses and verses[-1][0] == number:
                        verses[-1] = (number, verses[-1][1] + " " + text)
                    else:
                        verses.append((number, text))

                if verses:
                    chapters[chapter] = [f"{number} {text}" for number, text in verses]

            if not chapters:
                raise SystemExit(f"No chapters were parsed for {slug}")
            books[slug] = chapters

    serialized = json.dumps(books, ensure_ascii=False, indent=2)
    OUTPUT.write_text(
        "// Biblia Tysiąclecia — Polish parallel translation. Generated from the source archive.\\n"
        + "export const bibliaTysiąclecia = "
        + serialized
        + ";\\n",
        encoding="utf-8",
    )
    total_chapters = sum(len(chapters) for chapters in books.values())
    total_verses = sum(len(verses) for chapters in books.values() for verses in chapters.values())
    print(f"Generated {OUTPUT.name}: {len(books)} books, {total_chapters} chapters, {total_verses} verse entries.")


if __name__ == "__main__":
    main()
