import { onomastics } from "./onomastics.js";

/**
 * Привязка ономастических статей к отдельным главам.
 *
 * Статьи и их описания хранятся отдельно в onomastics.js.
 * Здесь указываются только идентификаторы сущностей, встречающихся
 * в конкретной главе. Одну статью можно использовать в любом числе глав.
 *
 * Новая запись:
 * "slug-knigi": {
 *   1: {
 *     people: ["person-id"],
 *     places: ["place-id"],
 *     peoples: ["people-id"],
 *     divine: ["divine-name-id"]
 *   }
 * }
 */
export const onomasticsByChapter = {
  ruth: {
    1: {
      people: ["elimelech", "naomi", "mahlon", "chilion", "orpah", "ruth"],
      places: ["bethlehem", "judea", "moab"],
      peoples: ["ephrathites", "moabites"],
      divine: ["jehovah", "god", "almighty"]
    },
    2: {
      people: ["naomi", "ruth", "boaz", "elimelech"],
      places: ["bethlehem", "moab"],
      peoples: ["moabites", "israelites"],
      divine: ["jehovah", "god"]
    },
    3: {
      people: ["naomi", "ruth", "boaz"],
      places: ["bethlehem"],
      peoples: [],
      divine: ["jehovah", "god"]
    },
    4: {
      people: ["boaz", "ruth", "naomi", "elimelech", "mahlon", "chilion", "rachel", "leah", "perez", "tamar", "judah", "obed", "jesse", "david", "hezron", "ram", "amminadab", "nahshon", "salmon"],
      places: ["bethlehem", "moab", "ephrath"],
      peoples: ["israelites"],
      divine: ["jehovah", "god"]
    }
  }
};

const categories = [
  ["people", "Люди"],
  ["places", "Географические названия"],
  ["peoples", "Народы и группы жителей"],
  ["divine", "Божественные наименования"]
];

/**
 * Возвращает группы для главы в готовом для отображения виде.
 * Неизвестные идентификаторы пропускаются, чтобы ошибочная ссылка
 * не приводила к падению сборки сайта.
 */
export function getOnomasticGroups(bookSlug, chapterNumber) {
  const chapterData = onomasticsByChapter[bookSlug]?.[chapterNumber];
  if (!chapterData) return [];

  return categories
    .map(([key, title]) => ({
      title,
      entries: [...new Set(chapterData[key] ?? [])].filter((slug) => Object.hasOwn(onomastics, slug))
    }))
    .filter((group) => group.entries.length > 0);
}
