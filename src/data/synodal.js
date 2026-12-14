import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { inflateRawSync } from "node:zlib";

const archivePath = resolve(
  process.cwd(),
  "src/data/chapters/russian translate.zip"
);
const archive = readFileSync(archivePath);

const bookFiles = {
  ruth: 8,
  ecclesiastes: 21,
  "song-of-solomon": 22,
  obadiah: 31,
  jonah: 32,
  nahum: 34,
  matthew: 40,
  mark: 41,
  luke: 42,
  john: 43,
  acts: 44
};

function readZipEntry(fileNumber) {
  let end = -1;
  for (let i = archive.length - 22; i >= Math.max(0, archive.length - 65558); i--) {
    if (archive.readUInt32LE(i) === 0x06054b50) {
      end = i;
      break;
    }
  }
  if (end < 0) throw new Error("Synodal archive: ZIP directory not found");

  const entries = archive.readUInt16LE(end + 10);
  let cursor = archive.readUInt32LE(end + 16);

  for (let i = 0; i < entries; i++) {
    if (archive.readUInt32LE(cursor) !== 0x02014b50) {
      throw new Error("Synodal archive: invalid ZIP directory entry");
    }
    const method = archive.readUInt16LE(cursor + 10);
    const compressedSize = archive.readUInt32LE(cursor + 20);
    const nameLength = archive.readUInt16LE(cursor + 28);
    const extraLength = archive.readUInt16LE(cursor + 30);
    const commentLength = archive.readUInt16LE(cursor + 32);
    const localOffset = archive.readUInt32LE(cursor + 42);
    const name = archive.toString("utf8", cursor + 46, cursor + 46 + nameLength);

    if (name.toLowerCase().endsWith(`/${fileNumber}-rus.htm`)) {
      const localNameLength = archive.readUInt16LE(localOffset + 26);
      const localExtraLength = archive.readUInt16LE(localOffset + 28);
      const dataOffset = localOffset + 30 + localNameLength + localExtraLength;
      const compressed = archive.subarray(dataOffset, dataOffset + compressedSize);
      const bytes = method === 0
        ? compressed
        : method === 8
          ? inflateRawSync(compressed)
          : null;
      if (!bytes) throw new Error(`Synodal archive: unsupported ZIP method ${method}`);
      return new TextDecoder("windows-1251").decode(bytes);
    }

    cursor += 46 + nameLength + extraLength + commentLength;
  }
  throw new Error(`Synodal archive: file ${fileNumber}-rus.HTM not found`);
}

function decodeHtml(value) {
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/\s+/g, " ")
    .trim();
}

function parseBook(html) {
  const chapters = {};
  const headingPattern = /<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi;
  const headings = [...html.matchAll(headingPattern)];

  for (let i = 0; i < headings.length; i++) {
    const heading = headings[i];
    const headingText = decodeHtml(heading[1]);
    const chapterMatch = headingText.match(/(\d+)\s*$/);
    if (!chapterMatch) continue;

    const chapterNumber = Number(chapterMatch[1]);
    const start = heading.index + heading[0].length;
    const end = i + 1 < headings.length ? headings[i + 1].index : html.length;
    const chapterHtml = html.slice(start, end);
    const verses = {};

    const versePattern = /<sup[^>]*>\s*(\d+)\s*<\/sup>\s*([\s\S]*?)(?=<sup[^>]*>\s*\d+\s*<\/sup>|<br\s*\/?>|$)/gi;
    for (const match of chapterHtml.matchAll(versePattern)) {
      const verseNumber = Number(match[1]);
      const verseText = decodeHtml(match[2]);
      if (verseText) verses[verseNumber] = verseText;
    }

    if (Object.keys(verses).length) chapters[chapterNumber] = verses;
  }

  return chapters;
}

export const synodal = Object.fromEntries(
  Object.entries(bookFiles).map(([slug, fileNumber]) => [
    slug,
    parseBook(readZipEntry(fileNumber))
  ])
);
