/**
 * Общая база ономастических статей для всех книг Библии.
 * Описания сформулированы вне контекста отдельной книги; ссылки на места Писания перечислены отдельно.
 */
export const onomastics = {
  elimelech: {
    title: "Елимелех",
    category: "Имя человека",
    original: "אֱלִימֶלֶךְ",
    transliteration: "ʾĔlīmeleḵ",
    summary: "Елимелех — муж Ноемини и отец Махлона и Хилеона. Он происходил из Вифлеема Иудейского и переселился с семьёй в Моав во время голода.",
    context: "",
    references: ["Руфь 1:1–3", "Руфь 1:2"],
    forms: { ru: "Елимелех", be: "Елімелех", uk: "Елімелех", pl: "Elimelek", cs: "Elimelech", sk: "Elimelech", bg: "Елимелех", mk: "Елимелех", sr: "Елимелех", hr: "Elimelek", sl: "Elimeleh" },
    related: ["naomi", "mahlon", "chilion", "bethlehem", "moab"]
  },
  naomi: {
    title: "Ноеминь",
    category: "Имя человека",
    original: "נָעֳמִי",
    transliteration: "Nāʿŏmī",
    summary: "Ноеминь — жена Елимелеха, мать Махлона и Хилеона, свекровь Руфи и Орфы. Имя Мара, означающее «горькая», она использует как выражение пережитого горя.",
    context: "",
    references: ["Руфь 1:2–22"],
    forms: { ru: "Ноеминь", be: "Наомі", uk: "Ноомінь", pl: "Noemi", cs: "Noemi", sk: "Noemi", bg: "Ноемин", mk: "Ноемина", sr: "Ноемина", hr: "Noemi", sl: "Noemi" },
    related: ["elimelech", "mahlon", "chilion", "orpah", "ruth"]
  },
  mahlon: {
    title: "Махлон",
    category: "Имя человека",
    original: "מַחְלוֹן",
    transliteration: "Maḥlōn",
    summary: "Махлон — сын Елимелеха и Ноемини, брат Хилеона и первый муж Руфи. Он умер во время пребывания семьи в Моаве.",
    context: "",
    references: ["Руфь 1:2–5", "Руфь 4:9–10"],
    forms: { ru: "Махлон", be: "Махлон", uk: "Махлон", pl: "Machlon", cs: "Machlon", sk: "Machlon", bg: "Махлон", mk: "Махлон", sr: "Махлон", hr: "Mahlon", sl: "Mahlon" },
    related: ["elimelech", "naomi", "chilion", "ruth"]
  },
  chilion: {
    title: "Хилеон",
    category: "Имя человека",
    original: "כִּלְיוֹן",
    transliteration: "Kilyōn",
    summary: "Хилеон — сын Елимелеха и Ноемини, брат Махлона и муж Орфы. Он умер во время пребывания семьи в Моаве.",
    context: "",
    references: ["Руфь 1:2–5", "Руфь 4:9"],
    forms: { ru: "Хилеон", be: "Хілеон", uk: "Хіліон", pl: "Kilion", cs: "Kiljón", sk: "Kiljón", bg: "Хилеон", mk: "Хилеон", sr: "Хилеон", hr: "Kiljon", sl: "Kiljon" },
    related: ["elimelech", "naomi", "mahlon"]
  },
  orpah: {
    title: "Орфа",
    category: "Имя человека",
    original: "עָרְפָּה",
    transliteration: "ʿOrpā",
    summary: "Орфа — моавитянка, жена Хилеона и невестка Ноемини. После смерти мужа она рассталась с Ноеминью и вернулась к своему народу.",
    context: "",
    references: ["Руфь 1:4, 1:14–15"],
    forms: { ru: "Орфа", be: "Орфа", uk: "Орфа", pl: "Orpa", cs: "Orpa", sk: "Orpa", bg: "Орфа", mk: "Орфа", sr: "Орфа", hr: "Orpa", sl: "Orpa" },
    related: ["naomi", "chilion", "ruth", "moab"]
  },
  ruth: {
    title: "Руфь",
    category: "Имя человека",
    original: "רוּת",
    transliteration: "Rūṯ",
    summary: "Руфь — женщина из Моава, жена Махлона, а позднее Вооза. Она стала праматерью рода Давида и входит в родословную Иисуса Христа в Евангелии от Матфея.",
    context: "",
    references: ["Руфь 1:4–22"],
    forms: { ru: "Руфь", be: "Рут", uk: "Рут", pl: "Rut", cs: "Rút", sk: "Rút", bg: "Рут", mk: "Рут", sr: "Рута", hr: "Ruta", sl: "Ruta" },
    related: ["naomi", "orpah", "mahlon", "moab", "bethlehem"]
  },
  bethlehem: {
    title: "Вифлеем",
    category: "Географическое название · город",
    original: "בֵּית לֶחֶם",
    transliteration: "Bēṯ Leḥem",
    summary: "Вифлеем — древний город в Иудейской горной местности, к югу от Иерусалима. Он связан с родом Давида и в Новом Завете назван местом рождения Иисуса.",
    context: "",
    references: ["Руфь 1:1–2, 1:19, 1:22"],
    forms: { ru: "Вифлеем", be: "Віфлеем", uk: "Вифлеєм", pl: "Betlejem", cs: "Betlém", sk: "Betlehem", bg: "Витлеем", mk: "Витлеем", sr: "Витлејем", hr: "Betlehem", sl: "Betlehem" },
    related: ["judea", "elimelech", "naomi", "ruth"]
  },
  judea: {
    title: "Иудея",
    category: "Географическое название · область",
    original: "יְהוּדָה",
    transliteration: "Yəhūḏā",
    summary: "Иудея — историческая область в южной части древнего Израиля. В разные периоды её границы и политический статус менялись; её главным городом был Иерусалим.",
    context: "",
    references: ["Руфь 1:1, 1:7"],
    forms: { ru: "Иудея", be: "Юдэя", uk: "Юдея", pl: "Judea", cs: "Judsko", sk: "Judsko", bg: "Юдея", mk: "Јудеја", sr: "Јудеја", hr: "Judeja", sl: "Judeja" },
    related: ["bethlehem", "moab"]
  },
  moab: {
    title: "Моав",
    category: "Географическое название · страна",
    original: "מוֹאָב",
    transliteration: "Mōʾāḇ",
    summary: "Моав — древнее царство к востоку от Мёртвого моря. Его население, моавитяне, говорило на близкородственном древнееврейскому моавитском языке.",
    context: "",
    references: ["Руфь 1:1–6, 1:22"],
    forms: { ru: "Моав", be: "Мааў", uk: "Моав", pl: "Moab", cs: "Moáb", sk: "Moáb", bg: "Моав", mk: "Моав", sr: "Моав", hr: "Moab", sl: "Moab" },
    related: ["ruth", "orpah", "bethlehem", "judea"]
  },
  ephrathites: {
    title: "Ефрафяне",
    category: "Название жителей · этноним",
    original: "אֶפְרָתִים",
    transliteration: "ʾEfrāṯīm",
    summary: "Ефрафяне — люди, связанные с Ефрафой (Ефратой), местностью, традиционно отождествляемой с окрестностями Вифлеема.",
    context: "",
    references: ["Руфь 1:2"],
    forms: { ru: "Ефрафяне", be: "Эфрафяне", uk: "Ефраф'яни", pl: "Efratejczycy", cs: "Efratejci", sk: "Efratejci", bg: "Ефратци", mk: "Ефратци", sr: "Ефратци", hr: "Efratejci", sl: "Efratejci" },
    related: ["bethlehem", "elimelech"]
  },
  moabites: {
    title: "Моавитяне",
    category: "Название народа · этноним",
    original: "מוֹאָבִי",
    transliteration: "Mōʾāḇī",
    summary: "Моавитяне — народ древнего Моава, царства к востоку от Мёртвого моря. В библейской традиции их происхождение связывается с Моавом, сыном Лота.",
    context: "",
    references: ["Руфь 1:4, 1:22"],
    forms: { ru: "Моавитяне", be: "Маавіцяне", uk: "Моавітяни", pl: "Moabici", cs: "Moabité", sk: "Moabčania", bg: "Моавци", mk: "Моавци", sr: "Моавци", hr: "Moapci", sl: "Moabci" },
    related: ["moab", "ruth", "orpah"]
  },
  jehovah: {
    title: "Иегова",
    category: "Божественное имя",
    original: "יהוה",
    transliteration: "YHWH",
    summary: "יהוה — личное имя Бога в еврейском тексте Библии. В различных переводческих традициях оно передаётся как «Господь», «Яхве», «Иегова» и другими формами.",
    context: "",
    references: ["Руфь 1:8–9, 1:13, 1:17, 1:21"],
    forms: { ru: "Господь (Иегова)", be: "Госпадзь (Іегова)", uk: "Господь (Єгова)", pl: "Pan (Jahwe)", cs: "Hospodin (Jehova)", sk: "Pán (Jehova)", bg: "Господ (Йехова)", mk: "Господ (Јехова)", sr: "Господ (Јехова)", hr: "Gospodin (Jahve)", sl: "Gospod (Jehova)" },
    related: ["god", "almighty"]
  },
  god: {
    title: "Бог",
    category: "Божественное наименование",
    original: "אֱלֹהִים",
    transliteration: "ʾĔlōhīm",
    summary: "Элохим (אֱלֹהִים) — одно из основных еврейских обозначений Бога. Форма грамматически множественного числа обычно употребляется в единственном значении, когда речь идёт о Боге Израиля.",
    context: "",
    references: ["Руфь 1:6, 1:16", "Екклесиаст 1:13; 2:24–26; 3:10–15, 3:17–21; 5:1–7, 5:18–20; 6:1–2, 6:10–12; 7:13–14, 7:26–29; 8:12–17; 9:1–9; 11:5, 11:9–10; 12:1, 12:7, 12:13–14"],
    forms: { ru: "Бог", be: "Бог", uk: "Бог", pl: "Bóg", cs: "Bůh", sk: "Boh", bg: "Бог", mk: "Бог", sr: "Бог", hr: "Bog", sl: "Bog" },
    related: ["jehovah", "almighty"]
  },
  almighty: {
    title: "Вседержитель",
    category: "Божественное наименование",
    original: "שַׁדַּי",
    transliteration: "Šadday",
    summary: "Шаддай (שַׁדַּי) — древнееврейское божественное наименование, традиционно передаваемое как «Всемогущий» или «Вседержитель». Его точная этимология остаётся предметом обсуждения.",
    context: "",
    references: ["Руфь 1:20–21"],
    forms: { ru: "Вседержитель", be: "Усемагутны", uk: "Всемогутній", pl: "Wszechmogący", cs: "Všemohoucí", sk: "Všemohúci", bg: "Всемогъщият", mk: "Семоќниот", sr: "Свемогући", hr: "Svemogući", sl: "Vsemogočni" },
    related: ["jehovah", "god"]
  },
  jerusalem: {
    title: "Иерусалим",
    category: "Географическое название · город",
    original: "יְרוּשָׁלַ‍ִם",
    transliteration: "Yərūšālayim",
    summary: "Иерусалим — древний город в Иудейских горах. Он стал политическим и религиозным центром Израильского и Иудейского царств и занимает центральное место в библейской истории.",
    context: "",
    references: ["Екклесиаст 1:1, 1:12", "Песнь песней 1:5; 2:7; 3:5; 5:8, 5:16; 6:4; 8:4"],
    forms: { ru: "Иерусалим", be: "Ерусалім", uk: "Єрусалим", pl: "Jerozolima", cs: "Jeruzalém", sk: "Jeruzalem", bg: "Йерусалим", mk: "Ерусалим", sr: "Јерусалим", hr: "Jeruzalem", sl: "Jeruzalem" },
    related: ["david", "israel"]
  },
  israel: {
    title: "Израиль",
    category: "Географическое название · древнее царство",
    original: "יִשְׂרָאֵל",
    transliteration: "Yiśrāʾēl",
    summary: "Израиль — имя патриарха Иакова, данное ему, согласно Библии, после борьбы у Пенуэла; также название его потомков, их земли и исторических царств.",
    context: "",
    references: ["Екклесиаст 1:12"],
    forms: { ru: "Израиль", be: "Ізраіль", uk: "Ізраїль", pl: "Izrael", cs: "Izrael", sk: "Izrael", bg: "Израел", mk: "Израел", sr: "Израел", hr: "Izrael", sl: "Izrael" },
    related: ["jerusalem", "david", "israelites"]
  },
  "solomon": {
    title: "Соломон",
    category: "Имя человека",
    original: "שְׁלֹמֹה",
    transliteration: "Šəlōmōh",
    summary: "Соломон — сын Давида и Вирсавии, царь объединённого Израильского царства. Библейские повествования связывают с ним строительство Первого храма в Иерусалиме, мудрость и обширные торговые связи.",
    context: "",
    references: ["Песнь песней 1:1, 1:5", "3:7, 3:9, 3:11", "8:11–12"],
    forms: {"ru":"Соломон","be":"Саламон","uk":"Саламон","pl":"Salomon","cs":"Šalomoun","sk":"Šalamún","bg":"Соломон","mk":"Соломон","sr":"Соломон","hr":"Salomon","sl":"Salomon"},
    related: ["david","jerusalem","israel"]
  },
  "kedar": {
    title: "Кедар",
    category: "Географическое название · область и племя",
    original: "קֵדָר",
    transliteration: "Qēḏār",
    summary: "Кедар — один из сыновей Измаила, имя которого стало названием североаравийского племени. В древних источниках кедариты известны как кочевой или полукочевой народ Аравии.",
    context: "",
    references: ["Песнь песней 1:5"],
    forms: {"ru":"Кедар","be":"Кедар","uk":"Кедар","pl":"Kedar","cs":"Kedar","sk":"Kedar","bg":"Кедар","mk":"Кедар","sr":"Кедар","hr":"Kedar","sl":"Kedar"},
    related: ["jerusalem"]
  },
  "pharaoh": {
    title: "Фараон",
    category: "Титул правителя",
    original: "פַּרְעֹה",
    transliteration: "Parʿōh",
    summary: "Фараон — традиционный титул царей Древнего Египта. В библейских повествованиях так обозначаются различные египетские правители, а не один конкретный человек.",
    context: "",
    references: ["Песнь песней 1:9"],
    forms: {"ru":"Фараон","be":"Фараон","uk":"Фараон","pl":"Faraon","cs":"Faraon","sk":"Faraón","bg":"Фараон","mk":"Фараон","sr":"Фараон","hr":"Faraon","sl":"Faraon"},
    related: ["solomon"]
  },
  "en-gedi": {
    title: "Эн-Геди",
    category: "Географическое название · оазис",
    original: "עֵין גֶּדִי",
    transliteration: "ʿĒn Geḏī",
    summary: "Эн-Геди — оазис на западном берегу Мёртвого моря, известный источниками пресной воды и плодородной растительностью.",
    context: "",
    references: ["Песнь песней 1:14"],
    forms: {"ru":"Эн-Геди","be":"Эн-Гедзі","uk":"Ен-Геді","pl":"En-Gedi","cs":"En-Gedi","sk":"En-Gedi","bg":"Ен-Геди","mk":"Ен-Геди","sr":"Ен-Геди","hr":"En-Gedi","sl":"En-Gedi"},
    related: ["judah"]
  },
  "gilead": {
    title: "Галаад",
    category: "Географическое название · область",
    original: "גִּלְעָד",
    transliteration: "Gilʿāḏ",
    summary: "Галаад — историческая гористая область к востоку от реки Иордан. В библейских текстах этим названием обозначается как территория, так и населявшие её группы.",
    context: "",
    references: ["Песнь песней 4:1, 4:4", "6:5"],
    forms: {"ru":"Галаад","be":"Галаад","uk":"Гілеад","pl":"Gilead","cs":"Gileád","sk":"Gileád","bg":"Галаад","mk":"Галад","sr":"Галад","hr":"Gilead","sl":"Gilead"},
    related: ["lebanon"]
  },
  "zion": {
    title: "Сион",
    category: "Географическое название · холм и область",
    original: "צִיּוֹן",
    transliteration: "Ṣiyyōn",
    summary: "Сион — название древней крепости или холма в Иерусалиме. Со временем оно стало поэтическим и религиозным обозначением Иерусалима, его жителей, а в некоторых текстах — всего народа Бога.",
    context: "",
    references: ["Песнь песней 3:11"],
    forms: {"ru":"Сион","be":"Сіён","uk":"Сіон","pl":"Syjon","cs":"Sión","sk":"Sion","bg":"Сион","mk":"Сион","sr":"Сион","hr":"Sion","sl":"Sion"},
    related: ["jerusalem","solomon"]
  },
  "lebanon": {
    title: "Ливан",
    category: "Географическое название · страна и горный массив",
    original: "לְבָנוֹן",
    transliteration: "Ləḇānōn",
    summary: "Ливан — горная страна к северу от древнего Израиля, известная кедровыми лесами и горными хребтами. В библейской поэзии Ливан часто служит образом величия, плодородия и красоты.",
    context: "",
    references: ["Песнь песней 3:9", "4:8, 4:11, 4:15", "5:15", "7:4"],
    forms: {"ru":"Ливан","be":"Ліван","uk":"Ліван","pl":"Liban","cs":"Libanon","sk":"Libanon","bg":"Ливан","mk":"Либан","sr":"Либан","hr":"Libanon","sl":"Libanon"},
    related: ["gilead","hermon","damascus"]
  },
  "amana": {
    title: "Амана",
    category: "Географическое название · гора",
    original: "אֲמָנָה",
    transliteration: "ʾĂmānāh",
    summary: "Амана — название горной вершины или хребта, обычно связываемого с Антиливанскими горами. Точное местоположение библейской Аманы достоверно не установлено.",
    context: "",
    references: ["Песнь песней 4:8"],
    forms: {"ru":"Амана","be":"Амана","uk":"Амана","pl":"Amana","cs":"Amana","sk":"Amana","bg":"Амана","mk":"Амана","sr":"Амана","hr":"Amana","sl":"Amana"},
    related: ["lebanon","senir","hermon"]
  },
  "senir": {
    title: "Сенир",
    category: "Географическое название · гора",
    original: "שְׂנִיר",
    transliteration: "Śənīr",
    summary: "Сенир — древнее название горы Хермон или её части. Эта форма известна также из внебиблейских древних источников.",
    context: "",
    references: ["Песнь песней 4:8"],
    forms: {"ru":"Сенир","be":"Сенір","uk":"Сенір","pl":"Senir","cs":"Senír","sk":"Senír","bg":"Сенир","mk":"Сенир","sr":"Сенир","hr":"Senir","sl":"Senir"},
    related: ["amana","hermon"]
  },
  "hermon": {
    title: "Хермон",
    category: "Географическое название · горный массив",
    original: "חֶרְמוֹן",
    transliteration: "Ḥermōn",
    summary: "Хермон — высокий горный массив на северо-востоке современного Израиля, на границе Ливана и Сирии. Он образует заметную часть северного горизонта исторической земли Израиля.",
    context: "",
    references: ["Песнь песней 4:8"],
    forms: {"ru":"Хермон","be":"Хермон","uk":"Хермон","pl":"Hermon","cs":"Hermon","sk":"Hermon","bg":"Хермон","mk":"Хермон","sr":"Хермон","hr":"Hermon","sl":"Hermon"},
    related: ["lebanon","amana","senir"]
  },
  "tirzah": {
    title: "Тирца",
    category: "Географическое название · город",
    original: "תִּרְצָה",
    transliteration: "Tirṣāh",
    summary: "Тирца — древний город в центральной части Самарии. В период раннего Израильского царства он некоторое время служил царской резиденцией.",
    context: "",
    references: ["Песнь песней 6:4"],
    forms: {"ru":"Тирца","be":"Тірца","uk":"Тірца","pl":"Tirsa","cs":"Tirsa","sk":"Tirsa","bg":"Тирца","mk":"Тирца","sr":"Тирца","hr":"Tirsa","sl":"Tirsa"},
    related: ["jerusalem","israel"]
  },
  "mahanaim": {
    title: "Маханаим",
    category: "Географическое название · город",
    original: "מַחֲנָיִם",
    transliteration: "Maḥănāyim",
    summary: "Маханаим — древнее поселение к востоку от Иордана, в области Галаада. Его название по-еврейски означает «два стана» или «два лагеря».",
    context: "",
    references: ["Песнь песней 6:13"],
    forms: {"ru":"Маханаим","be":"Маханаім","uk":"Маханаїм","pl":"Machanaim","cs":"Mahanaim","sk":"Mahanaim","bg":"Маханаим","mk":"Маханаим","sr":"Маханаим","hr":"Mahanaim","sl":"Mahanaim"},
    related: ["gilead"]
  },
  "heshbon": {
    title: "Есевон",
    category: "Географическое название · город",
    original: "חֶשְׁבּוֹן",
    transliteration: "Ḥešbōn",
    summary: "Есевон (Хешбон) — древний город к востоку от Иордана, известный как столица аморейского царя Сигона. Позднее он входил в территорию, связанную с коленом Рувима.",
    context: "",
    references: ["Песнь песней 7:4"],
    forms: {"ru":"Есевон","be":"Хешбон","uk":"Хешбон","pl":"Cheszbon","cs":"Chešbón","sk":"Chešbón","bg":"Есевон","mk":"Хешбон","sr":"Хешбон","hr":"Hešbon","sl":"Hešbon"},
    related: ["gilead"]
  },
  "bath-rabbim": {
    title: "Ворота Бат-Раббима",
    category: "Географическое название · ворота или местность",
    original: "בַּת־רַבִּים",
    transliteration: "Bat-Rabbīm",
    summary: "Бат-Раббим — название, которое обычно понимают как «дочь многих» или связывают с воротами Есевона. Точное значение и местоположение этого обозначения остаются неясными.",
    context: "",
    references: ["Песнь песней 7:4"],
    forms: {"ru":"Ворота Бат-Раббима","be":"Врата Бат-Рабіма","uk":"Брама Бат-Раббім","pl":"Brama Bat-Rabbim","cs":"Brána Bat-Rabbim","sk":"Brána Bat-Rabbim","bg":"Портите Бат-Рабим","mk":"Порта Бат-Рабим","sr":"Врата Бат-Рабима","hr":"Vrata Bat-Rabbima","sl":"Vrata Bat-Rabbima"},
    related: ["heshbon"]
  },
  "damascus": {
    title: "Дамаск",
    category: "Географическое название · город",
    original: "דַּמֶּשֶׂק",
    transliteration: "Dammeśeq",
    summary: "Дамаск — один из древнейших непрерывно населённых городов мира, расположенный на юго-западе Сирии. В библейскую эпоху он был важным политическим и торговым центром Арамейского мира.",
    context: "",
    references: ["Песнь песней 7:4"],
    forms: {"ru":"Дамаск","be":"Дамаск","uk":"Дамаск","pl":"Damaszek","cs":"Damašek","sk":"Damask","bg":"Дамаск","mk":"Дамаск","sr":"Дамаск","hr":"Damask","sl":"Damask"},
    related: ["lebanon"]
  },
  "carmel": {
    title: "Кармил",
    category: "Географическое название · гора",
    original: "כַּרְמֶל",
    transliteration: "Karmel",
    summary: "Кармил (Кармель) — горный массив и историческая область на побережье Средиземного моря на северо-западе Израиля. Название связано с плодородием и садовой растительностью.",
    context: "",
    references: ["Песнь песней 7:5"],
    forms: {"ru":"Кармил","be":"Карміл","uk":"Кармел","pl":"Karmel","cs":"Karmel","sk":"Karmel","bg":"Кармил","mk":"Кармил","sr":"Кармил","hr":"Karmel","sl":"Karmel"},
    related: ["israel"]
  },
  "baal-hamon": {
    title: "Баал-Гамон",
    category: "Географическое название · местность",
    original: "בַּעַל הָמוֹן",
    transliteration: "Baʿal Hāmōn",
    summary: "Баал-Гамон — название местности, точное расположение которой неизвестно. Его этимология предположительно связана с именем Баала и словом, обозначающим множество или изобилие.",
    context: "",
    references: ["Песнь песней 8:11"],
    forms: {"ru":"Баал-Гамон","be":"Баал-Гамон","uk":"Баал-Гамон","pl":"Baal-Hamon","cs":"Baal-Hamon","sk":"Baal-Hamon","bg":"Ваал-Гамон","mk":"Ваал-Гамон","sr":"Вал-Гамон","hr":"Baal-Hamon","sl":"Baal-Hamon"},
    related: ["solomon"]
  },
  "jah": {
    title: "Ях",
    category: "Божественное имя",
    original: "יָהּ",
    transliteration: "Yāh",
    summary: "Ях (יָהּ) — краткая поэтическая форма имени יהוה. Она встречается в древнееврейской религиозной поэзии и входит в состав ряда библейских выражений и имён.",
    context: "",
    references: ["Песнь песней 8:6"],
    forms: {"ru":"Ях","be":"Јах","uk":"Яг","pl":"Jah","cs":"Jah","sk":"Jah","bg":"Ях","mk":"Јах","sr":"Јах","hr":"Jah","sl":"Jah"},
    related: ["jehovah"]
  }
};

const nameAliases = [
  ["elimelech", ["Elimeleh", "Elimeleha", "Elimelehu", "Елимелех", "Елимелеха"]],
  ["naomi", ["Naomi", "Maroja", "Maroju", "Ноеминь", "Ноемини", "Ноеминью", "Мара", "Марою"]],
  ["mahlon", ["Mahlon", "Махлон", "Махлона", "Махлонову"]],
  ["chilion", ["Kiljon", "Kiljona", "Хилеон", "Хилеона", "Хилеоново"]],
  ["orpah", ["Orpa", "Орфа", "Орфы", "Орфе"]],
  ["ruth", ["Rut", "Rutju", "Ruty", "Руфь", "Руфи", "Руфью"]],
  ["bethlehem", ["Bejt-Lehem", "Bejt-Lehema", "Bejt-Lehemu", "Вифлеем", "Вифлеема", "Вифлееме"]],
  ["judea", ["Judeja", "Judeji", "Judeje", "Judeju", "Иудея", "Иудейского", "Иудейскую", "Иудейской", "Иудейскую"]],
  ["moab", ["Moav", "Moava", "Moavu", "Моав", "Моава", "Моавских", "Моавитских"]],
  ["ephrathites", ["efrataně", "Ефрафяне"]],
  ["moabites", ["moavicah", "moavica", "maoviceju", "Моавитянок", "Моавитянка", "Моавитянкой", "Моавитянки", "Моавитянку"]],
  ["jehovah", ["Jehova", "Jehovy", "Jehovu", "Jehovoju", "Jehovoj", "Господь", "Господа", "Господня", "Господню"]],
  ["god", ["Bog", "Boga", "Bogom", "Бог", "Бога", "Богом"]],
  ["almighty", ["Vsemoguči", "Вседержитель"]],
  ["david", ["David", "Davida", "Davida", "Давид", "Давида", "Давиду"]],
  ["jerusalem", ["Jerušalaim", "Jerušalaimu", "Jerušalaima", "Иерусалим", "Иерусалиме", "Иерусалима"]],
  ["israel", ["Israel", "Israelja", "Израиль", "Израиля", "Израиле"]],
  ["solomon", ["Šlomo","Šloma","Šlomoju","Šlomova","Šlomovu","Šlomovy","Соломон","Соломона","Соломону"]],
  ["kedar", ["Kedar","Kedara","Кедар","Кедара"]],
  ["pharaoh", ["faraonovo","Faraon","Фараон","фараона"]],
  ["en-gedi", ["En-Gedi","En-Gedi","Эн-Геди","Эн-Геди"]],
  ["gilead", ["Gilad","Gilada","Giladu","Галаад","Галаада","Галааде"]],
  ["zion", ["Cijon","Cijona","Cijonu","Сион","Сиона","Сионе"]],
  ["lebanon", ["Levan","Levana","Levanu","Levana","Ливан","Ливана","Ливане"]],
  ["amana", ["Amana","Amany","Аману","Амана"]],
  ["senir", ["Senir","Senira","Сенир","Сенира"]],
  ["hermon", ["Hermon","Hermona","Hermonu","Хермон","Хермона"]],
  ["tirzah", ["Tirca","Tircy","Тирца","Тирцы"]],
  ["mahanaim", ["Mahanaim","Mahanaimsky","Маханаим","Маханаимский"]],
  ["heshbon", ["Hešbon","Hešboně","Есевон","Есевоне"]],
  ["bath-rabbim", ["Bat-Rabbima","Bat-Rabima","Bat-Rabbim","Бат-Раббима"]],
  ["damascus", ["Damask","Damaska","Damasku","Дамаск","Дамаска","Дамаске"]],
  ["carmel", ["Karmel","Karmela","Karmelu","Кармил","Кармилу"]],
  ["baal-hamon", ["Baal-Hamon","Baal-Hamona","Baal-Hamoně","Баал-Гамон","Баал-Гамона"]],
  ["jah", ["Jah","Ях","Яха"]],
  ["israelites", ["Israelja","Israeljane","Израильтяне","Израильтян","Израильтянe"]],
  ["jerusalem", ["Jeršalaim","Jeršalaima","Jeršalaimu"]]
];

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Превращает каждое вхождение имени в ссылку, сохраняя исходное написание и регистр. */
export function linkifyOnomasticNames(value, baseUrl = "") {
  const escaped = escapeHtml(value);
  const aliases = nameAliases
    .flatMap(([slug, forms]) => forms.map((form) => ({ slug, form })))
    .sort((a, b) => b.form.length - a.form.length);
  const pattern = new RegExp(
    `(^|[^\\p{L}\\p{M}])(${aliases.map(({ form }) => escapeRegExp(form)).join("|")})(?=$|[^\\p{L}\\p{M}])`,
    "giu"
  );

  return escaped.replace(pattern, (match, prefix, name) => {
    const entry = aliases.find(({ form }) => form.toLocaleLowerCase() === name.toLocaleLowerCase());
    if (!entry) return match;
    return `${prefix}<a class="onomastic-link" href="${baseUrl}/onomastics/${entry.slug}/" title="Открыть статью: ${onomastics[entry.slug].title}">${name}</a>`;
  });
}

// Дополнительные статьи общей базы ономастики.
const extraEntries = [
  ["boaz","Вооз","בֹּעַז","Bōʿaz","Вооз — состоятельный житель Вифлеема, родственник семьи Елимелеха. Он стал мужем Руфи и отцом Овида, продолжив линию, ведущую к царю Давиду.","Руфь 2:1–23; Руфь 3:2–18; Руфь 4:1–22",["Вооз","Воаз","Вооз","Boaz","Bóaz","Bóaz","Вооз","Воаз","Вооз","Boaz","Boaz"],["ruth","naomi","elimelech","obed"]],
  ["rachel","Рахиль","רָחֵל","Rāḥēl","Рахиль — жена Иакова и мать Иосифа и Вениамина. Она одна из праматерей народа Израиля.","Руфь 4:11",["Рахиль","Рахіль","Рахіль","Rachela","Ráchel","Ráchel","Рахил","Рахила","Рахиља","Rahela","Rahela"],["leah","israelites"]],
  ["leah","Лия","לֵאָה","Lēʾāh","Лия — жена Иакова и мать шести его сыновей и дочери Дины. Через её сыновей происходят несколько колен Израиля.","Руфь 4:11",["Лия","Лія","Лія","Lea","Lea","Lea","Лия","Лија","Лија","Lea","Lea"],["rachel","israelites"]],
  ["perez","Фарес","פֶּרֶץ","Pereṣ","Фарес (Перец) — сын Иуды и Фамари, брат Зары. В библейских родословиях он является предком Давида.","Руфь 4:12; Руфь 4:18",["Фарес","Фарэс","Перец","Peres","Peres","Peres","Фарес","Фарес","Фарес","Peres","Peres"],["tamar","judah","hezron","boaz"]],
  ["tamar","Фамарь","תָּמָר","Tāmār","Фамарь — невестка Иуды и мать его сыновей Фареса и Зары. Её история связана с продолжением рода Иуды.","Руфь 4:12",["Фамарь","Тамар","Тамар","Tamar","Támar","Tamar","Тамар","Тамара","Тамара","Tamar","Tamar"],["judah","perez"]],
  ["judah","Иуда","יְהוּדָה","Yəhūḏāh","Иуда — сын Иакова и Лии, один из двенадцати сыновей Израиля. Его имя стало названием одноимённого колена и позднее Иудейского царства.","Руфь 4:12",["Иуда","Юда","Юда","Juda","Juda","Júda","Юда","Јуда","Јуда","Juda","Juda"],["tamar","perez","leah"]],
  ["obed","Овид","עוֹבֵד","ʿŌḇēḏ","Овид — сын Вооза и Руфи, отец Иессея и дед царя Давида. Он занимает место в родословной линии Давида.","Руфь 4:13–17; Руфь 4:21–22",["Овид","Авед","Овед","Obed","Obéd","Obed","Овид","Овид","Овид","Obed","Obed"],["ruth","boaz","jesse","david","naomi"]],
  ["jesse","Иессей","יִשַׁי","Yišay","Иессей — житель Вифлеема, отец царя Давида и его братьев. В библейской традиции он является представителем рода, из которого происходит Давид.","Руфь 4:17; Руфь 4:22; Екклесиаст 1:1, 1:12",["Иессей","Іэсей","Єссей","Jesse","Jišaj","Izai","Йесей","Јесеј","Јесеј","Jišaj","Jese"],["obed","david"]],
  ["david","Давид","דָּוִד","Dāwiḏ","Давид — сын Иессея, царь Израиля и основатель династии, правившей в Иерусалиме. Библейская традиция связывает с ним псалмы и ожидание будущего царя из его рода.","Руфь 4:17; Руфь 4:22; Екклесиаст 1:1, 1:12; Песнь песней 4:4",["Давид","Давід","Давид","Dawid","David","Dávid","Давид","Давид","Давид","David","David"],["jesse","obed","boaz","ruth"]],
  ["hezron","Есром","חֶצְרוֹן","Ḥeṣrōn","Есром — сын Фареса и один из предков Давида. Его имя входит в несколько библейских родословий.","Руфь 4:18–19",["Есром","Эсром","Єсром","Esrom","Esrom","Esrom","Есром","Есром","Есром","Esrom","Hezron"],["perez","ram"]],
  ["ram","Арам","רָם","Rām","Арам — сын Есрома и отец Аминадава, один из предков Давида. Его имя встречается в библейских родословных списках.","Руфь 4:19",["Арам","Арам","Арам","Ram","Ram","Ram","Арам","Арам","Арам","Ram","Ram"],["hezron","amminadab"]],
  ["amminadab","Аминадав","עַמִּינָדָב","ʿAmmīnāḏāḇ","Аминадав — сын Арама и отец Наассона. Он принадлежит к родословной линии, связывающей патриархов с Давидом.","Руфь 4:19–20",["Аминадав","Амінадаў","Амінадав","Amminadab","Amínadab","Amínadab","Аминадав","Аминадав","Аминадав","Aminadab","Aminadab"],["ram","nahshon"]],
  ["nahshon","Наассон","נַחְשׁוֹן","Naḥšōn","Наассон — сын Аминадава, представитель колена Иуды и отец Салмона. В библейских списках он связан с поколением израильтян, вышедшим из Египта.","Руфь 4:20",["Наассон","Наасон","Наасон","Nachszon","Nachšón","Nachšón","Наасон","Нахшон","Нахшон","Nahšon","Nahšon"],["amminadab","salmon"]],
  ["salmon","Салмон","שַׂלְמוֹן","Śalmōn","Салмон — отец Вооза и один из предков царя Давида. Он принадлежит к родословной линии колена Иуды.","Руфь 4:20–21",["Салмон","Салмон","Салмон","Salmon","Salmon","Salmon","Салмон","Салмон","Салмон","Salmon","Salmon"],["nahshon","boaz"]],
  ["ephrath","Ефрафа","אֶפְרָתָה","ʾEfrāṯāh","Ефрафа (Ефрата) — название местности, традиционно связываемой с Вифлеемом в Иудейской горной области.","Руфь 4:11",["Ефрафа","Эфрата","Єфрата","Efrata","Efrata","Efrata","Ефрата","Ефрата","Ефрата","Efrata","Efrata"],["bethlehem","ephrathites"]],
  ["israelites","Израильтяне","יִשְׂרָאֵל","Yiśrāʾēl","Израильтяне — народ, происходящий от патриарха Иакова, которому было дано имя Израиль. В библейской истории это название относится к его потомкам и общности колен.","Руфь 2:11–12; Руфь 4:7–11; Песнь песней 3:7",["Израильтяне","Ізраільцяне","Ізраїльтяни","Izraelici","Izraelité","Izraeliti","Израилтяни","Израилци","Израелци","Izraelci","Izraelci"],["rachel","leah","judah"]]
];
const languageCodes = ["ru", "be", "uk", "pl", "cs", "sk", "bg", "mk", "sr", "hr", "sl"];
for (const [slug, title, original, transliteration, summary, referenceText, forms, related] of extraEntries) {
  onomastics[slug] = {
    title,
    category: slug === "ephrath" ? "Географическое название · местность" : slug === "israelites" ? "Название народа · этноним" : "Имя человека",
    original, transliteration, summary,
    context: "",
    references: referenceText.split("; "),
    forms: Object.fromEntries(languageCodes.map((code, index) => [code, forms[index]])),
    related
  };
}
