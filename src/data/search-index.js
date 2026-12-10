import { allBooks } from "./books.js";
import { ruth } from "./chapters/ruth.js";
import { jonah } from "./chapters/jonah.js";
import { ecclesiastes } from "./chapters/ecclesiastes.js";

function extractVerses(source) {
  const verses = [];
  let lastVerse = null;
  const paragraphs = Array.isArray(source) ? source : [source];

  for (const paragraph of paragraphs) {
    const line = String(paragraph ?? "").trim();
    if (!line) continue;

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
      const verse = {
        number: Number(match[1]),
        text: line.slice(start, end).trim()
      };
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
  { slug: "ecclesiastes", chapters: ecclesiastes }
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
