import fs from "node:fs/promises";
import path from "node:path";

const OUTPUT_DIR = path.resolve("src/data/chapters");
const OUTPUT_FILE = path.join(OUTPUT_DIR, "ecclesiastes.js");

function decodeHtml(text) {
  return text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/'|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) =>
      String.fromCodePoint(Number(n))
    )
    .replace(/&#x([0-9a-f]+);/gi, (_, n) =>
      String.fromCodePoint(parseInt(n, 16))
    );
}

function htmlToParagraphs(html) {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p\s*>/gi, "\n\n")
    .replace(/<\/div\s*>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .split(/\n+/)
    .map(line => decodeHtml(line).replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

async function getPage(slug) {
  const apiUrl =
    `https://public-api.wordpress.com/wp/v2/sites/isvbible.wordpress.com/pages?slug=${slug}`;

  const response = await fetch(apiUrl);

  if (!response.ok) {
    throw new Error(
      `WordPress API вернул ошибку ${response.status}: ${await response.text()}`
    );
  }

  const pages = await response.json();

  if (!Array.isArray(pages) || pages.length === 0) {
    throw new Error(`Страница ${slug} не найдена через API`);
  }

  return pages[0].content.rendered;
}

const chapters = {};

for (let chapter = 1; chapter <= 12; chapter++) {
  const slug = `ec-${chapter}`;

  console.log(`Получаю главу ${chapter}...`);

  try {
    const html = await getPage(slug);
    const paragraphs = htmlToParagraphs(html);

    chapters[chapter] = paragraphs;

    console.log(
      `Глава ${chapter}: получено ${paragraphs.length} абзацев`
    );
  } catch (error) {
    console.error(`Не удалось получить главу ${chapter}:`);
    console.error(error.message);
    process.exit(1);
  }
}

await fs.mkdir(OUTPUT_DIR, { recursive: true });

const output = [
  "/**",
  " * Книга Экклезиаста.",
  " * Текст получен с сайта isvbible.wordpress.com.",
  " * Перед использованием проверь сохранность текста и абзацев.",
  " */",
  "",
  "export const ecclesiastes = {",
  ...Object.entries(chapters).flatMap(([number, paragraphs]) => [
    `  ${number}: [`,
    ...paragraphs.map(paragraph =>
      `    ${JSON.stringify(paragraph)},`
    ),
    "  ],"
  ]),
  "};",
  ""
].join("\n");

await fs.writeFile(OUTPUT_FILE, output, "utf8");

console.log("");
console.log(`Готово: ${OUTPUT_FILE}`);
console.log("Проверь полученный файл перед подключением к сайту.");