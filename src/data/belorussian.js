import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { inflateRawSync } from "node:zlib";

const archive = readFileSync(
  resolve(process.cwd(), "src/data/chapters/belorussian translate.zip")
);

const bookFolders = {
  ruth: "RU",
  ecclesiastes: "ECC",
  "song-of-solomon": "SOS",
  obadiah: "OB",
  jonah: "JON",
  nahum: "NAH",
  matthew: "MT",
  mark: "MK",
  luke: "LK",
  john: "JN",
  acts: "AC"
};

const chapterCounts = {
  ruth: 4,
  ecclesiastes: 12,
  "song-of-solomon": 8,
  obadiah: 1,
  jonah: 4,
  nahum: 3,
  matthew: 28,
  mark: 16,
  luke: 24,
  john: 21,
  acts: 28
};

let zipEntries;

function getZipEntries() {
  if (zipEntries) return zipEntries;

  let end = -1;
  for (let i = archive.length - 22; i >= Math.max(0, archive.length - 65558); i--) {
    if (archive.readUInt32LE(i) === 0x06054b50) {
      end = i;
      break;
    }
  }
  if (end < 0) throw new Error("Belarusian archive: ZIP directory not found");

  const count = archive.readUInt16LE(end + 10);
  let cursor = archive.readUInt32LE(end + 16);
  zipEntries = new Map();

  for (let i = 0; i < count; i++) {
    if (archive.readUInt32LE(cursor) !== 0x02014b50) {
      throw new Error("Belarusian archive: invalid ZIP directory entry");
    }

    const method = archive.readUInt16LE(cursor + 10);
    const compressedSize = archive.readUInt32LE(cursor + 20);
    const nameLength = archive.readUInt16LE(cursor + 28);
    const extraLength = archive.readUInt16LE(cursor + 30);
    const commentLength = archive.readUInt16LE(cursor + 32);
    const localOffset = archive.readUInt32LE(cursor + 42);
    const name = archive
      .toString("utf8", cursor + 46, cursor + 46 + nameLength)
      .replace(/\\/g, "/")
      .toLowerCase();

    zipEntries.set(name, { method, compressedSize, localOffset });
    cursor += 46 + nameLength + extraLength + commentLength;
  }

  return zipEntries;
}

function readChapter(folder, chapter) {
  const name = `${folder}/${folder.toLowerCase()}${chapter}.htm`.toLowerCase();
  const entry = getZipEntries().get(name);
  if (!entry) return null;

  const { method, compressedSize, localOffset } = entry;
  const localNameLength = archive.readUInt16LE(localOffset + 26);
  const localExtraLength = archive.readUInt16LE(localOffset + 28);
  const dataOffset = localOffset + 30 + localNameLength + localExtraLength;
  const compressed = archive.subarray(dataOffset, dataOffset + compressedSize);

  const bytes =
    method === 0
      ? compressed
      : method === 8
        ? inflateRawSync(compressed)
        : null;

  if (!bytes) {
    throw new Error(`Belarusian archive: unsupported ZIP method ${method}`);
  }

  // The archive declares UTF-8 in its HTML metadata.
  return new TextDecoder("utf-8").decode(bytes);
}

function decodeHtml(value) {
  return value
    .replace(/<script[\\s\\S]*?<\\/script>/gi, " ")
    .replace(/<style[\\s\\S]*?<\\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&quot;/gi, '"')
    .replace(/&apos;|&#39;/gi, "'")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/\\s+/g, " ")
    .trim();
}

function parseChapter(html) {
  const verses = {};
  const versePattern =
    /<DT\\b[^>]*>\\s*<A\\b[^>]*name\\s*=\\s*["'](\\d+)["'][^>]*>\\s*\\1\\s*<\\/A>\\s*<\\/DT>\\s*<DD\\b[^>]*>([\\s\\S]*?)<\\/DD>/gi;

  for (const match of html.matchAll(versePattern)) {
    const number = Number(match[1]);
    const text = decodeHtml(match[2]);
    if (text) verses[number] = text;
  }

  return verses;
}

export const belorussian = Object.fromEntries(
  Object.entries(bookFolders).map(([slug, folder]) => {
    const chapters = {};
    for (let chapter = 1; chapter <= chapterCounts[slug]; chapter++) {
      const html = readChapter(folder, chapter);
      if (html) {
        const verses = parseChapter(html);
        if (Object.keys(verses).length) chapters[chapter] = verses;
      }
    }
    return [slug, chapters];
  })
);
