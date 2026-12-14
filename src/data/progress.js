import { allBooks, oldTestament, newTestament } from "./books.js";

// Verse totals follow the conventional 66-book Protestant canon used by this site.
const verseTotals = {
  genesis:1533, exodus:1213, leviticus:859, numbers:1288, deuteronomy:959,
  joshua:658, judges:618, ruth:85, "1-samuel":810, "2-samuel":695,
  "1-kings":816, "2-kings":719, "1-chronicles":942, "2-chronicles":822,
  ezra:280, nehemiah:406, esther:167, job:1070, psalms:2461, proverbs:915,
  ecclesiastes:222, "song-of-solomon":117, isaiah:1292, jeremiah:1364,
  lamentations:154, ezekiel:1273, daniel:357, hosea:197, joel:73, amos:146,
  obadiah:21, jonah:48, micah:105, nahum:47, habakkuk:56, zephaniah:53,
  haggai:38, zechariah:211, malachi:55,
  matthew:1071, mark:678, luke:1151, john:879, acts:1007, romans:433,
  "1-corinthians":437, "2-corinthians":257, galatians:149, ephesians:155,
  philippians:104, colossians:95, "1-thessalonians":89, "2-thessalonians":47,
  "1-timothy":113, "2-timothy":83, titus:46, philemon:25, hebrews:303,
  james:108, "1-peter":105, "2-peter":61, "1-john":105, "2-john":13,
  "3-john":14, jude:25, revelation:404
};

const publishedBookSlugs = new Set([
  "ruth", "jonah", "ecclesiastes", "matthew", "mark", "luke", "john",
  "acts", "song-of-solomon", "obadiah", "nahum"
]);
const chapterModules = import.meta.glob("./chapters/*.js", { eager: true });
const chapterData = Object.fromEntries(
  Object.entries(chapterModules)
    .filter(([path]) => publishedBookSlugs.has(path.split("/").pop().replace(/\\.js$/, "")))
    .map(([path, module]) => {
    const slug = path.split("/").pop().replace(/\.js$/, "");
    const data = Object.values(module).find(
      (value) => value && typeof value === "object"
    );
    return [slug, data ?? {}];
  })
);

function collectStrings(value, result = []) {
  if (typeof value === "string") result.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectStrings(item, result));
  else if (value && typeof value === "object") Object.values(value).forEach((item) => collectStrings(item, result));
  return result;
}

function getVerseNumbers(chapterValue) {
  const strings = collectStrings(chapterValue);
  const numbers = new Set();

  if (strings.some((line) => line.includes("|"))) {
    for (const line of strings) {
      const match = line.match(/^\s*~?(\d+)\s*\|/);
      if (match) numbers.add(Number(match[1]));
    }
    return numbers;
  }

  // Ruth is stored as a multiline text with several numbered verses per line.
  if (typeof chapterValue === "string") {
    for (const line of chapterValue.trim().split("\n")) {
      const match = line.match(/^\s*(\d+)\s+(.+)$/);
      if (!match) continue;
      numbers.add(Number(match[1]));
      for (const embedded of line.matchAll(/(?<=[.!?»”])\s+(\d{1,2})\s+/g)) {
        numbers.add(Number(embedded[1]));
      }
    }
    return numbers;
  }

  // Paragraph-based books use the same verse-number recognition as the reader.
  for (const paragraph of strings) {
    const trimmed = paragraph.trim();
    if (!trimmed || trimmed.startsWith("~")) continue;
    for (const match of paragraph.matchAll(/(?:^|\s)(\d{1,2})[.)]?\s+/g)) {
      numbers.add(Number(match[1]));
    }
  }
  return numbers;
}

function getBookProgress(book) {
  const totalVerses = verseTotals[book.slug] ?? 0;
  const chapters = chapterData[book.slug] ?? {};
  let translatedVerses = 0;
  let chaptersWithText = 0;

  for (const chapter of Object.values(chapters)) {
    const count = getVerseNumbers(chapter).size;
    if (count > 0) chaptersWithText += 1;
    translatedVerses += count;
  }

  translatedVerses = Math.min(translatedVerses, totalVerses);
  const percentage = totalVerses
    ? (translatedVerses / totalVerses) * 100
    : 0;

  return {
    slug: book.slug,
    name: book.name,
    totalChapters: book.chapters,
    chaptersWithText,
    totalVerses,
    translatedVerses,
    percentage,
    isComplete: totalVerses > 0 && translatedVerses >= totalVerses
  };
}

function getTestamentProgress(books) {
  const items = books.map(getBookProgress);
  const totalVerses = items.reduce((sum, item) => sum + item.totalVerses, 0);
  const translatedVerses = items.reduce((sum, item) => sum + item.translatedVerses, 0);
  return {
    books: items,
    totalBooks: books.length,
    booksWithText: items.filter((item) => item.translatedVerses > 0).length,
    completedBooks: items.filter((item) => item.isComplete).length,
    totalVerses,
    translatedVerses,
    percentage: totalVerses ? (translatedVerses / totalVerses) * 100 : 0
  };
}

export function getBookProgressBySlug(slug) {
  const book = allBooks.find((item) => item.slug === slug);
  return book ? getBookProgress(book) : null;
}

export function getTranslationProgress() {
  const old = getTestamentProgress(oldTestament);
  const current = getTestamentProgress(newTestament);
  const totalVerses = old.totalVerses + current.totalVerses;
  const translatedVerses = old.translatedVerses + current.translatedVerses;

  return {
    old,
    new: current,
    totalBooks: allBooks.length,
    booksWithText: old.booksWithText + current.booksWithText,
    completedBooks: old.completedBooks + current.completedBooks,
    totalVerses,
    translatedVerses,
    percentage: totalVerses ? (translatedVerses / totalVerses) * 100 : 0
  };
}

export { getBookProgress, getTestamentProgress };
