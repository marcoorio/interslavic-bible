import { allBooks } from "./books.js";
import { ruth } from "./chapters/ruth.js";
import { jonah } from "./chapters/jonah.js";
import { ecclesiastes } from "./chapters/ecclesiastes.js";
import { matthew } from "./chapters/matthew.js";
import { mark } from "./chapters/mark.js";
import { luke } from "./chapters/luke.js";
import { john } from "./chapters/john.js";
import { acts } from "./chapters/acts.js";
import { songOfSolomon } from "./chapters/song-of-solomon.js";
import { obadiah } from "./chapters/obadiah.js";
import { nahum } from "./chapters/nahum.js";

function extractVerses(source) {
  const verses = [];
  let lastVerse = null;
  const lines = [];

  function collect(value) {
    if (Array.isArray(value)) {
      value.forEach(collect);
    } else if (value != null) {
      lines.push(String(value).trim());
    }
  }

  collect(source);

  for (const line of lines) {
    if (!line) continue;

    // Новые файлы хранят стихи в формате "номер|текст".
    const structured = line.match(/^(~?)(\\d+)\\|(.*)$/);
    if (structured) {
      if (structured[1] === "~") {
        if (lastVerse) lastVerse.text += " " + structured[3].trim();
        continue;
      }
      const verse = { number: Number(structured[2]), text: structured[3].trim() };
      if (verse.text) {
        verses.push(verse);
        lastVerse = verse;
      }
      continue;
    }

    // Старые файлы используют нумерованные строки и строки-продолжения.
    if (line.startsWith("~")) {
      if (lastVerse) lastVerse.text += " " + line.slice(1).trim();
      continue;
    }

    const matches = [...line.matchAll(/(?:^|\\s)(\\d{1,2})[.)]?\\s+/g)];
    if (!matches.length) continue;

    for (let i = 0; i < matches.length; i++) {
      const match = matches[i];
      const start = match.index + match[0].length;
      const end = i + 1 < matches.length ? matches[i + 1].index : line.length;
      const verse = { number: Number(match[1]), text: line.slice(start, end).trim() };
      if (verse.text) {
        verses.push(verse);
        lastVerse = verse;
      }
    }
  }

  return verses;
}

const sourceBooks = [
  { slug: "ruth", chapters: ruth },
  { slug: "jonah", chapters: jonah },
  { slug: "ecclesiastes", chapters: ecclesiastes },
  { slug: "matthew", chapters: matthew },
  { slug: "mark", chapters: mark },
  { slug: "luke", chapters: luke },
  { slug: "john", chapters: john },
  { slug: "acts", chapters: acts },
  { slug: "song-of-solomon", chapters: songOfSolomon },
  { slug: "obadiah", chapters: obadiah },
  { slug: "nahum", chapters: nahum }
];

export const searchIndex = sourceBooks.flatMap(({ slug, chapters }) => {
  const book = allBooks.find((item) => item.slug === slug);
  return Object.entries(chapters).flatMap(([chapter, content]) =>
    extractVerses(content).map(({ number, text }) => ({
      book: book?.name ?? slug,
      slug,
      chapter: Number(chapter),
      verse: number,
      text,
      href: `/bible/${slug}/${chapter}/#verse-${number}`
    }))
  );
});
