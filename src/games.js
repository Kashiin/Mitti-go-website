/* Mitti Games: the section /{lang}/games/, the card on the Mitti GO home page and the shared /{lang}/delete-account/ page, UZ / RU / EN.
   Russian is the master copy (owner's brief, 2026-12-16). Facts come from the Mitti Games app repo (docs/PRODUCT.md, docs/GAMES.md).
   Not in the app yet, so never promised here: drawing (Mitti Art), voice instructions, an iOS date, Android TV.
   Prices are never written here: the server gives them (tools/build.mjs, gamesPricesHTML). Legal texts: src/legal.js.
   {{PRIVACY}} in an answer → the Mitti Games Privacy Policy in the same language. */

/* icon + the colour pair of a card, in the order of `games` below (the glyphs of the app's design) */
const GAME_LOOKS = [
  ["grid_view", "purple"], ["extension", "blue"], ["contrast", "cyan"], ["route", "green"],
  ["image_search", "yellow"], ["psychology", "pink"], ["looks_3", "blue"], ["category", "purple"],
  ["abc", "green"], ["pets", "yellow"], ["volume_up", "pink"], ["restaurant", "green"],
  ["piano", "purple"], ["format_list_numbered", "cyan"], ["schedule", "blue"], ["gesture", "pink"],
  ["calculate", "yellow"], ["translate", "cyan"], ["sort_by_alpha", "purple"], ["storefront", "green"],
  ["category", "yellow"], ["public", "blue"]
];
/* how many games each age sees (GAMES.md §4, without Mitti Art) */
const AGES = [["2–4", 9], ["3–5", 12], ["4–6", 16], ["5–7", 18], ["7–10", 15]];

const games = {
ru: {
  title: "Mitti Games — развивающие игры для детей 2–10 лет",
  desc: "22 короткие игры: пазлы, счёт, таблица умножения, геометрия, география, алфавит, английские слова и логика. Уровни по возрасту, работает без интернета, ошибки не наказываются.",
  nav: { games: "Игры", skills: "Развитие", parents: "Родителям", plans: "Тарифы", faq: "Вопросы" },
  navSub: "Игры для детей 2–10 лет", navLabel: "Меню Mitti Games", back: "Перейти на сайт Mitti GO",
  eyebrow: "Развивающие игры для детей 2–10 лет",
  h1: "Игры, в которые ребёнок играет сам",
  lede: "22 короткие развивающие игры для детей 2–10 лет. Вы выбираете возраст, а уровни подстраиваются под ребёнка.",
  soon: "Скоро в Google Play", cta: "Посмотреть игры",
  whyH: "Почему Mitti Games",
  why: [
    ["Небольшой выбор", "Несколько больших карточек с играми. Нет бесконечной ленты и категорий."],
    ["Ошибаться можно", "За неверный ответ ничего не отнимают. Малыш видит подсказку и пробует ещё раз."],
    ["Сложность растёт сама", "В играх по 45 уровней на возраст: от лёгких к более трудным. Если трудно, игра становится проще."],
    ["Без интернета", "Игры и уровни уже внутри приложения. Интернет нужен только для входа в аккаунт, тарифа и рекламы."]
  ],
  gamesH: "22 игры в одном приложении", gamesSub: "Каждому возрасту показываем свои игры.",
  age: "{a} года|{a} лет", count: "{n} игр",
  games: ["Найди пару", "Пазл", "Найди тень", "Лабиринт", "Найди отличия", "Подумай", "Цифры и счёт", "Цвета и фигуры", "Буквы", "Животные", "Голоса животных", "Кто что ест", "Пианино", "Сначала — потом", "Время", "Обведи по точкам", "Таблица умножения", "Английские слова", "Алфавит", "Магазин", "Геометрия", "География"],
  gameInfo: ["Открой карточки и запомни, где одинаковые", "Собери картинку из кусочков", "Подбери предмет к его тени", "Проведи героя к выходу", "Найди, чем отличаются две картинки", "Задачки на логику и смекалку", "Цифры и счёт предметов", "Узнай цвет и форму", "Знакомство с буквами", "Узнай зверя по картинке", "Кто так говорит? Угадай по звуку", "Накорми каждого зверя", "Нажимай на клавиши и слушай ноты", "Расставь события по порядку", "Часы и время дня", "Веди пальчиком по точкам", "Умножай, дели и находи пары", "Читай слова и собирай их из букв", "Все буквы: узбекские, русские и английские", "Посчитай покупку и дай сдачу", "Рассматривай фигуры и рисуй их по точкам", "Крути глобус, узнавай страны и флаги"],
  stats: [["22", "мини-игры"], ["45", "уровней на возраст"], ["5", "возрастных групп"], ["3", "языка: UZ, RU, EN"]],
  cta2: "Как это работает",
  levelsNote: "В играх по 45 уровней на возраст: от лёгких к более трудным. Если трудно, игра становится проще. В «Алфавите» уровней нет: все буквы открыты сразу.",
  skillsH: "Что развивает Mitti Games", skillsSub: "Каждая игра тренирует что-то своё.",
  skills: ["Логика и мышление", "Внимание и память", "Счёт и математика", "Буквы, чтение и английский", "Цвета и формы", "Мелкая моторика", "Окружающий мир", "Музыкальный слух"],
  agesH: "Игры под возраст ребёнка", agesSub: "Вы выбираете возраст, а Mitti Games показывает подходящие игры и уровни. Группа 7–10 — это школа, 1–3 класс.", agesLevels: "до 45 уровней в каждой",
  stepsH: "Как это работает", stepsSub: "Настроить можно за минуту.",
  steps: [["Выберите язык", "Узбекский, русский или английский"], ["Укажите возраст", "2–4, 3–5, 4–6, 5–7 или 7–10 лет"], ["Настройте игры", "Скройте лишние и поставьте PIN"], ["Ребёнок играет", "Сам, без вашей помощи"]],
  ctrlH: "Родительский контроль",
  ctrl: ["PIN-код на вход в раздел для родителей", "Любую игру можно скрыть", "Прогресс, звук и язык в одном месте", "Устройства детей настраиваются с вашего телефона", "Лимит экранного времени на день (Pro)", "Закрыть приложение на устройстве ребёнка (Pro)"],
  ctrlScreen: "Для родителей", ctrlMenu: [["schedule", "Экранное время"], ["extension", "Игры"], ["child_care", "Возраст ребёнка"], ["lock", "PIN-код"], ["insights", "Прогресс"]],
  safeH: "Безопасно для детей",
  safe: ["Имя, фото и дату рождения не спрашиваем", "Прогресс хранится только на устройстве", "Играть можно без интернета", "За ошибки ничего не отнимают"],
  freeList: ["Все игры", "Первые 15 уровней каждой игры", "Весь «Алфавит» на трёх языках", "20 картинок в каждом режиме рисования", "До 5 устройств вместе с вашим телефоном", "Возраст и игры для каждого ребёнка с вашего телефона", "Играть можно без аккаунта", "Может показываться детская реклама"],
  proList: ["Все уровни всех игр", "Все картинки в рисовании", "До 10 устройств вместе с вашим телефоном", "Время в день для каждого ребёнка", "Закрыть приложение на устройстве ребёнка со своего телефона", "Без рекламы", "Для Mitti Games или сразу для двух приложений"],
  endH: "Mitti Games скоро в Google Play", endP: "Развивающие игры для детей 2–10 лет на телефоне и планшете.", endChecks: ["Бесплатно", "Безопасно", "Для детей 2–10 лет"],
  parentsH: "Родителям", parentsSub: "Вы настраиваете, ребёнок играет.",
  parents: [
    ["Возраст вместо профиля", "Вы выбираете 2–4, 3–5, 4–6, 5–7 или 7–10 лет. Имя, фото и дату рождения мы не спрашиваем."],
    ["Раздел для родителей", "Прогресс, звук, язык и список игр. Любую игру можно скрыть, а вход закрыть PIN-кодом."],
    ["Прогресс остаётся на устройстве", "Уровни, звёзды и время игры на наш сервер не отправляются."],
    ["Экранное время", "Вы задаёте время на день. За 5 минут до конца ребёнок видит напоминание, потом спокойный экран со спящим маскотом."]
  ],
  plansH: "Тарифы", free: "Бесплатно",
  plans: [
    ["Игры", "Все игры, первые 15 уровней каждой, весь «Алфавит»", "Все уровни всех игр"],
    ["Рисование", "20 картинок в каждом режиме", "Все картинки"],
    ["Устройства вместе с вашим телефоном", "До 5", "До 10"],
    ["Возраст и игры для каждого ребёнка", "Есть", "Есть"],
    ["Экранное время", "—", "Лимит на день для каждого ребёнка"],
    ["Закрыть приложение с вашего телефона", "—", "Есть"],
    ["Реклама", "Может показываться", "Нет"],
    ["PIN и удаление данных", "Есть", "Есть"]
  ],
  plansNote: "Pro можно взять только для Mitti Games или сразу для двух приложений, Mitti Games и Mitti GO. Покупка появится после запуска в Google Play.",
  pricesH: "Цены Pro", oneH: "Только Mitti Games",
  faqH: "Вопросы",
  faq: [
    ["Это то же самое, что Mitti GO?", "Нет, это два отдельных приложения. В Mitti GO ребёнок смотрит видео, которые разрешили родители. В Mitti Games он играет в развивающие игры."],
    ["Нужен ли аккаунт?", "Нет. Бесплатные уровни работают без входа. Аккаунт Google нужен родителю для Pro, для восстановления PIN и чтобы управлять устройствами детей. Он один на оба приложения."],
    ["Если у меня Pro в Mitti GO, он работает в Mitti Games?", "Если вы взяли Pro для двух приложений, то да. Пробные 7 дней тоже открывают оба, а промокод — оба или одно из них."],
    ["Есть ли реклама?", "В бесплатной версии она может показываться. Она неперсонализированная и подходит для детей. В Pro рекламы нет."],
    ["Нужен ли интернет?", "Для самих игр нет."],
    ["Что вы знаете о моём ребёнке?", "Имя, фото и дату рождения приложение не спрашивает, а прогресс хранит только на устройстве. Подробнее — в {{PRIVACY}}."],
    ["На каких языках приложение?", "На узбекском, русском и английском."]
  ],
  privacyIn: "Политике конфиденциальности Mitti Games",
  footer: { docs: "Документы", privacy: "Политика конфиденциальности", terms: "Условия использования", other: "Другое приложение", go: "Видео, которые выбираете вы", soon: "Скоро" },
  deleteLink: "Удалить аккаунт",
  home: { eyebrow: "Другое приложение Mitti", h: "А ещё есть Mitti Games", p: "Отдельное приложение с развивающими играми для детей 2–10 лет. От той же команды.", b: "Посмотреть игры" }
},

uz: {
  title: "Mitti Games — 2–10 yoshli bolalar uchun rivojlantiruvchi o‘yinlar",
  desc: "22 ta qisqa o‘yin: pazl, hisob, ko‘paytirish jadvali, geometriya, geografiya, alifbo, inglizcha so‘zlar va mantiq. Yoshga mos darajalar, internetsiz ishlaydi, xato uchun jazo yo‘q.",
  nav: { games: "O‘yinlar", skills: "Rivojlanish", parents: "Ota-onalarga", plans: "Tariflar", faq: "Savollar" },
  navSub: "2–10 yoshli bolalar uchun o‘yinlar", navLabel: "Mitti Games menyusi", back: "Mitti GO saytiga o‘tish",
  eyebrow: "2–10 yoshli bolalar uchun rivojlantiruvchi o‘yinlar",
  h1: "Bola o‘zi o‘ynaydigan o‘yinlar",
  lede: "2–10 yoshli bolalar uchun 22 ta qisqa rivojlantiruvchi o‘yin. Siz yoshni tanlaysiz, darajalar esa bolaga moslashadi.",
  soon: "Tez kunda Google Play’da", cta: "O‘yinlarni ko‘rish",
  whyH: "Nega Mitti Games",
  why: [
    ["Tanlov kichik", "O‘yinlar bilan bir nechta katta kartochka. Cheksiz lenta va toifalar yo‘q."],
    ["Xato qilish mumkin", "Noto‘g‘ri javob uchun hech narsa olib qo‘yilmaydi. Bola maslahatni ko‘radi va yana urinib ko‘radi."],
    ["Murakkablik o‘zi oshadi", "O‘yinlarda har bir yosh uchun 45 tadan daraja: osonidan qiyinrog‘iga. Qiyin bo‘lsa, o‘yin osonlashadi."],
    ["Internetsiz", "O‘yinlar va darajalar ilovaning ichida. Internet faqat akkauntga kirish, tarif va reklama uchun kerak."]
  ],
  gamesH: "Bitta ilovada 22 ta o‘yin", gamesSub: "Har bir yoshga o‘z o‘yinlarini ko‘rsatamiz.",
  age: "{a} yosh|{a} yosh", count: "{n} ta o‘yin",
  games: ["Juftini top", "Pazl", "Soyani top", "Labirint", "Farqini top", "O‘ylab ko‘r", "Raqamlar", "Ranglar va shakllar", "Harflar", "Hayvonlar", "Hayvonlar ovozi", "Hayvonlar nima yeydi", "Pianino", "Avval — keyin", "Vaqt", "Nuqtalar bo‘ylab chiz", "Ko‘paytirish jadvali", "Inglizcha so‘zlar", "Alifbo", "Do‘kon", "Geometriya", "Geografiya"],
  gameInfo: ["Kartochkalarni och va bir xillarini esla", "Rasmni bo‘laklardan yig‘", "Narsani soyasiga mosla", "Qahramonni chiqishga olib bor", "Ikki rasmning farqini top", "Mantiq va zukkolik topshiriqlari", "Raqamlar va narsalarni sanash", "Rang va shaklni bil", "Harflar bilan tanishuv", "Hayvonni rasmidan tani", "Bu qaysi hayvon? Ovozidan top", "Har bir hayvonni ovqatlantir", "Tugmalarni bos va notalarni tingla", "Voqealarni tartib bilan joylashtir", "Soat va kun vaqtlari", "Barmoq bilan nuqtalar bo‘ylab yur", "Ko‘paytir, bo‘l va juftini top", "So‘zlarni o‘qi va harflardan yig‘", "Barcha harflar: o‘zbek, rus va ingliz", "Xaridni hisobla va qaytimini ber", "Shakllarni ko‘r va nuqtalar bo‘ylab chiz", "Globusni aylantir, davlat va bayroqlarni bil"],
  stats: [["22", "ta mini-o‘yin"], ["45", "ta daraja har bir yosh uchun"], ["5", "ta yosh guruhi"], ["3", "ta til: UZ, RU, EN"]],
  cta2: "Qanday ishlaydi",
  levelsNote: "O‘yinlarda har bir yosh uchun 45 tadan daraja: osonidan qiyinrog‘iga. Qiyin bo‘lsa, o‘yin osonlashadi. “Alifbo”da daraja yo‘q: barcha harflar birdan ochiq.",
  skillsH: "Mitti Games nimani rivojlantiradi", skillsSub: "Har bir o‘yin o‘ziga xos ko‘nikmani mashq qildiradi.",
  skills: ["Mantiq va fikrlash", "Diqqat va xotira", "Hisob va matematika", "Harflar, o‘qish va ingliz tili", "Ranglar va shakllar", "Mayda motorika", "Atrof-olam", "Musiqiy eshitish"],
  agesH: "Bolaning yoshiga mos o‘yinlar", agesSub: "Siz yoshni tanlaysiz, Mitti Games esa mos o‘yin va darajalarni ko‘rsatadi. 7–10 yosh guruhi — bu maktab, 1–3-sinflar.", agesLevels: "har birida 45 tagacha daraja",
  stepsH: "Qanday ishlaydi", stepsSub: "Bir daqiqada sozlash mumkin.",
  steps: [["Tilni tanlang", "O‘zbek, rus yoki ingliz"], ["Yoshni belgilang", "2–4, 3–5, 4–6, 5–7 yoki 7–10 yosh"], ["O‘yinlarni sozlang", "Keraksizlarini yashiring va PIN qo‘ying"], ["Bola o‘ynaydi", "O‘zi, yordamingizsiz"]],
  ctrlH: "Ota-ona nazorati",
  ctrl: ["Ota-onalar bo‘limiga kirish uchun PIN-kod", "Istalgan o‘yinni yashirish mumkin", "Natijalar, ovoz va til bir joyda", "Bolalar qurilmalari telefoningizdan sozlanadi", "Kunlik ekran vaqti limiti (Pro)", "Bola qurilmasida ilovani yopish (Pro)"],
  ctrlScreen: "Ota-onalar uchun", ctrlMenu: [["schedule", "Ekran vaqti"], ["extension", "O‘yinlar"], ["child_care", "Bolaning yoshi"], ["lock", "PIN-kod"], ["insights", "Natijalar"]],
  safeH: "Bolalar uchun xavfsiz",
  safe: ["Ism, surat va tug‘ilgan sanani so‘ramaymiz", "Natijalar faqat qurilmada saqlanadi", "Internetsiz o‘ynash mumkin", "Xato uchun hech narsa olib qo‘yilmaydi"],
  freeList: ["Barcha o‘yinlar", "Har bir o‘yinning dastlabki 15 ta darajasi", "Uch tildagi “Alifbo” to‘liq", "Rasm chizishning har bir rejimida 20 ta rasm", "Telefoningiz bilan birga 5 tagacha qurilma", "Har bir bola uchun yosh va o‘yinlar — telefoningizdan", "Akkauntsiz o‘ynash mumkin", "Bolalarga mos reklama ko‘rsatilishi mumkin"],
  proList: ["Barcha o‘yinlarning barcha darajalari", "Rasm chizishdagi barcha rasmlar", "Telefoningiz bilan birga 10 tagacha qurilma", "Har bir bola uchun kunlik vaqt", "Bola qurilmasidagi ilovani telefoningizdan yopish", "Reklamasiz", "Faqat Mitti Games uchun yoki ikkala ilova uchun"],
  endH: "Mitti Games tez kunda Google Play’da", endP: "Telefon va planshetda 2–10 yoshli bolalar uchun rivojlantiruvchi o‘yinlar.", endChecks: ["Bepul", "Xavfsiz", "2–10 yoshli bolalar uchun"],
  parentsH: "Ota-onalarga", parentsSub: "Siz sozlaysiz, bola o‘ynaydi.",
  parents: [
    ["Profil o‘rniga yosh", "Siz 2–4, 3–5, 4–6, 5–7 yoki 7–10 yoshni tanlaysiz. Ism, surat va tug‘ilgan sanani so‘ramaymiz."],
    ["Ota-onalar bo‘limi", "Natijalar, ovoz, til va o‘yinlar ro‘yxati. Istalgan o‘yinni yashirish, kirishni esa PIN-kod bilan yopish mumkin."],
    ["Natijalar qurilmada qoladi", "Darajalar, yulduzlar va o‘yin vaqti serverimizga yuborilmaydi."],
    ["Ekran vaqti", "Siz kunlik vaqtni belgilaysiz. Tugashiga 5 daqiqa qolganda bola eslatmani, keyin uxlayotgan maskotli sokin ekranni ko‘radi."]
  ],
  plansH: "Tariflar", free: "Bepul",
  plans: [
    ["O‘yinlar", "Barcha o‘yinlar, har birining dastlabki 15 ta darajasi, “Alifbo” to‘liq", "Barcha o‘yinlarning barcha darajalari"],
    ["Rasm chizish", "Har bir rejimda 20 ta rasm", "Barcha rasmlar"],
    ["Telefoningiz bilan birga qurilmalar", "5 tagacha", "10 tagacha"],
    ["Har bir bola uchun yosh va o‘yinlar", "Bor", "Bor"],
    ["Ekran vaqti", "—", "Har bir bola uchun kunlik limit"],
    ["Ilovani telefoningizdan yopish", "—", "Bor"],
    ["Reklama", "Ko‘rsatilishi mumkin", "Yo‘q"],
    ["PIN va ma’lumotlarni o‘chirish", "Bor", "Bor"]
  ],
  plansNote: "Pro’ni faqat Mitti Games uchun yoki birdaniga ikkala ilova — Mitti Games va Mitti GO uchun olish mumkin. Xarid Google Play’da ishga tushirilgandan keyin paydo bo‘ladi.",
  pricesH: "Pro narxlari", oneH: "Faqat Mitti Games",
  faqH: "Savollar",
  faq: [
    ["Bu Mitti GO bilan bir xilmi?", "Yo‘q, bu ikkita alohida ilova. Mitti GO’da bola ota-onasi ruxsat bergan videolarni ko‘radi. Mitti Games’da esa rivojlantiruvchi o‘yinlar o‘ynaydi."],
    ["Akkaunt kerakmi?", "Yo‘q. Bepul darajalar akkauntsiz ishlaydi. Google akkaunti ota-onaga Pro, PINni tiklash va bolalar qurilmalarini boshqarish uchun kerak. U ikkala ilova uchun bitta."],
    ["Mitti GO’da Pro bo‘lsa, u Mitti Games’da ishlaydimi?", "Pro’ni ikkala ilova uchun olgan bo‘lsangiz, ha. 7 kunlik sinov muddati ham ikkalasini ochadi, promokod esa ikkalasini yoki bittasini."],
    ["Reklama bormi?", "Bepul versiyada ko‘rsatilishi mumkin. U shaxsga moslashtirilmagan va bolalarga mos. Pro’da reklama yo‘q."],
    ["Internet kerakmi?", "O‘yinlarning o‘zi uchun kerak emas."],
    ["Bolam haqida nimalarni bilasiz?", "Ilova ism, surat va tug‘ilgan sanani so‘ramaydi, natijalarni esa faqat qurilmada saqlaydi. Batafsil — {{PRIVACY}}."],
    ["Ilova qaysi tillarda?", "O‘zbek, rus va ingliz tillarida."]
  ],
  privacyIn: "Mitti Games maxfiylik siyosatida",
  footer: { docs: "Hujjatlar", privacy: "Maxfiylik siyosati", terms: "Foydalanish shartlari", other: "Boshqa ilova", go: "Siz tanlagan videolar", soon: "Tez kunda" },
  deleteLink: "Akkauntni o‘chirish",
  home: { eyebrow: "Mitti’ning boshqa ilovasi", h: "Mitti Games ham bor", p: "2–10 yoshli bolalar uchun rivojlantiruvchi o‘yinlar — alohida ilova. O‘sha jamoadan.", b: "O‘yinlarni ko‘rish" }
},

en: {
  title: "Mitti Games — learning games for kids aged 2–10",
  desc: "22 short games: puzzles, counting, times table, geometry, geography, alphabet, English words and logic. Levels by age, works offline, mistakes are never punished.",
  nav: { games: "Games", skills: "Skills", parents: "For parents", plans: "Plans", faq: "FAQ" },
  navSub: "Games for ages 2–10", navLabel: "Mitti Games menu", back: "Go to the Mitti GO site",
  eyebrow: "Learning games for ages 2–10",
  h1: "Games your child can play alone",
  lede: "22 short learning games for ages 2–10. You pick the age, and the levels adapt to your child.",
  soon: "Coming soon to Google Play", cta: "See the games",
  whyH: "Why Mitti Games",
  why: [
    ["A small choice", "A few big game cards. No endless feed and no categories."],
    ["Mistakes are fine", "A wrong answer takes nothing away. Your child sees a hint and tries again."],
    ["Difficulty grows by itself", "Games have 45 levels for each age, from easy to harder. If it gets hard, the game gets easier."],
    ["No internet needed", "The games and levels are already in the app. The internet is only needed for sign-in, the plan and ads."]
  ],
  gamesH: "22 games in one app", gamesSub: "Each age sees its own games.",
  age: "Ages {a}|Ages {a}", count: "{n} games",
  games: ["Find the pair", "Puzzle", "Find the shadow", "Maze", "Spot the difference", "Think", "Numbers", "Colours & shapes", "Letters", "Animals", "Animal sounds", "Who eats what", "Piano", "First, then", "Time", "Trace the dots", "Times table", "English words", "Alphabet", "Shop", "Geometry", "Geography"],
  gameInfo: ["Flip the cards and remember the matching ones", "Put the picture together", "Match each thing to its shadow", "Lead the hero to the exit", "Find what is different in two pictures", "Little puzzles for logic and wits", "Numbers and counting things", "Learn colours and shapes", "Meet the letters", "Know each animal by its picture", "Who says that? Guess by the sound", "Feed every animal", "Press the keys and hear the notes", "Put events in the right order", "Clocks and times of day", "Follow the dots with a finger", "Multiply, divide and find the pairs", "Read words and build them from letters", "Every letter: Uzbek, Russian and English", "Add up the prices and give change", "Look at shapes and draw them by dots", "Turn the globe, learn countries and flags"],
  stats: [["22", "mini-games"], ["45", "levels per age"], ["5", "age groups"], ["3", "languages: UZ, RU, EN"]],
  cta2: "How it works",
  levelsNote: "Games have 45 levels for each age, from easy to harder. If it gets hard, the game gets easier. Alphabet has no levels: every letter is open from the start.",
  skillsH: "What Mitti Games builds", skillsSub: "Each game trains something of its own.",
  skills: ["Logic and thinking", "Attention and memory", "Counting and maths", "Letters, reading and English", "Colours and shapes", "Fine motor skills", "The world around", "An ear for music"],
  agesH: "Games for your child's age", agesSub: "You pick the age, and Mitti Games shows the right games and levels. Ages 7–10 means school, grades 1–3.", agesLevels: "up to 45 levels in each",
  stepsH: "How it works", stepsSub: "Set it up in a minute.",
  steps: [["Pick a language", "Uzbek, Russian or English"], ["Set the age", "2–4, 3–5, 4–6, 5–7 or 7–10"], ["Set up the games", "Hide some and add a PIN"], ["Your child plays", "On their own"]],
  ctrlH: "Parental controls",
  ctrl: ["A PIN to open the parent area", "Hide any game", "Progress, sound and language in one place", "Children's devices set up from your phone", "A daily Screen Time limit (Pro)", "Close the app on your child's device (Pro)"],
  ctrlScreen: "For parents", ctrlMenu: [["schedule", "Screen Time"], ["extension", "Games"], ["child_care", "Child's age"], ["lock", "PIN"], ["insights", "Progress"]],
  safeH: "Safe for children",
  safe: ["No name, photo or date of birth asked", "Progress stays on the device", "Plays without the internet", "Mistakes take nothing away"],
  freeList: ["All games", "The first 15 levels of each game", "The whole Alphabet in three languages", "20 pictures in each drawing mode", "Up to 5 devices, your phone included", "Age and games for each child, set from your phone", "No account needed to play", "Child-safe ads may be shown"],
  proList: ["Every level of every game", "Every drawing picture", "Up to 10 devices, your phone included", "A daily time limit for each child", "Close the app on your child's device from your phone", "No ads", "For Mitti Games only or for both apps"],
  endH: "Mitti Games is coming to Google Play", endP: "Learning games for ages 2–10 on a phone or tablet.", endChecks: ["Free", "Safe", "For ages 2–10"],
  parentsH: "For parents", parentsSub: "You set it up, your child plays.",
  parents: [
    ["An age instead of a profile", "You pick 2–4, 3–5, 4–6, 5–7 or 7–10. We don't ask for a name, photo or date of birth."],
    ["A parent area", "Progress, sound, language and the list of games. You can hide any game and lock the area with a PIN."],
    ["Progress stays on the device", "Levels, stars and play time are not sent to our server."],
    ["Screen Time", "You set the time for the day. Your child sees a reminder 5 minutes before the end, then a calm screen with the sleeping mascot."]
  ],
  plansH: "Plans", free: "Free",
  plans: [
    ["Games", "All games, the first 15 levels of each, the whole Alphabet", "Every level of every game"],
    ["Drawing", "20 pictures in each mode", "Every picture"],
    ["Devices, your phone included", "Up to 5", "Up to 10"],
    ["Age and games for each child", "Included", "Included"],
    ["Screen Time", "—", "A daily limit for each child"],
    ["Closing the app from your phone", "—", "Included"],
    ["Ads", "May be shown", "None"],
    ["PIN and deleting data", "Included", "Included"]
  ],
  plansNote: "You can get Pro for Mitti Games only, or for both apps at once, Mitti Games and Mitti GO. Buying opens after the Google Play launch.",
  pricesH: "Pro prices", oneH: "Mitti Games only",
  faqH: "FAQ",
  faq: [
    ["Is it the same as Mitti GO?", "No, these are two separate apps. In Mitti GO your child watches the videos you allowed. In Mitti Games they play learning games."],
    ["Do I need an account?", "No. The free levels work without signing in. A parent needs a Google account for Pro, for PIN recovery and to manage children's devices, and one account works for both apps."],
    ["I have Pro in Mitti GO. Does it work in Mitti Games?", "Yes, if you got Pro for both apps. The 7-day trial opens both too, and a promo code opens both or one of them."],
    ["Are there ads?", "The free version may show them. They are non-personalised and suitable for children. Pro has no ads."],
    ["Does it need the internet?", "Not for the games themselves."],
    ["What do you know about my child?", "The app doesn't ask for a name, photo or date of birth, and it keeps progress on the device only. More in the {{PRIVACY}}."],
    ["Which languages is the app in?", "Uzbek, Russian and English."]
  ],
  privacyIn: "Mitti Games Privacy Policy",
  footer: { docs: "Legal", privacy: "Privacy Policy", terms: "Terms of Use", other: "Our other app", go: "Videos you choose", soon: "Coming soon" },
  deleteLink: "Delete account",
  home: { eyebrow: "Another app by Mitti", h: "Meet Mitti Games", p: "A separate app with learning games for ages 2–10. From the same team.", b: "See the games" }
}
};

/* /{lang}/delete-account/ — one account for both apps. Google Play needs a way to ask for deletion without the app.
   What stays: the Mitti GO server keeps a record of the deleted account for 5 years (owner's decision C74, 2026-11-13;
   backend V38 `deleted_account`, `pro_history`), so the page must say so. The path in Mitti Games: add when it gets sign-in. */
const PLAY_SUBS = "https://play.google.com/store/account/subscriptions";
const subs = text => `<a href="${PLAY_SUBS}" target="_blank" rel="noopener">${text}</a>`;
const deleteAccount = {
ru: {
  title: "Удаление аккаунта Mitti — Mitti GO и Mitti Games",
  desc: "Как удалить аккаунт Mitti, общий для Mitti GO и Mitti Games: в приложении или письмом, без установки. Что удалится и что останется.",
  crumb: "Удаление аккаунта", eyebrow: "Аккаунт", h1: "Удаление аккаунта Mitti",
  lede: "Аккаунт один на два приложения: Mitti GO и Mitti Games. Если вы его удалите, он удалится в обоих.",
  way1: "Способ 1. В приложении Mitti GO", way1P: "Откройте «Профиль» → «Аккаунт» → «Удалить аккаунт».",
  way2: "Способ 2. Без приложения", way2P: "Напишите на {{EMAIL}} с той почты Google, на которую открыт аккаунт. Тема письма: «Удалить аккаунт».",
  subject: "Удалить аккаунт", button: "Написать письмо",
  goneH: "Что удалится", gone: ["аккаунт;", "вход на всех устройствах;", "настройки семьи и связанные устройства;", "Pro в обоих приложениях."],
  staysH: "Что останется", stays: [
    "запись об удалённом аккаунте и история Pro: почта, имя, даты и срок оставшегося Pro. Хранится 5 лет, чтобы вернуть оставшийся Pro, если вы снова войдёте с тем же аккаунтом Google, и чтобы разбирать обращения. Потом сервер удалит её сам;",
    "отметка о пробном периоде в виде хешей;",
    "обращения в поддержку — удалим по вашей просьбе;",
    "документы по платежам — столько, сколько требует закон."
  ],
  noteH: "Подписку в магазине это не отменяет", noteP: "Сначала отмените её: " + subs("Google Play → Подписки") + "."
},
uz: {
  title: "Mitti akkauntini o‘chirish — Mitti GO va Mitti Games",
  desc: "Mitti GO va Mitti Games uchun umumiy Mitti akkauntini qanday o‘chirish mumkin: ilovada yoki xat orqali, ilovani o‘rnatmasdan. Nima o‘chadi va nima qoladi.",
  crumb: "Akkauntni o‘chirish", eyebrow: "Akkaunt", h1: "Mitti akkauntini o‘chirish",
  lede: "Akkaunt ikkala ilova uchun bitta: Mitti GO va Mitti Games. Uni o‘chirsangiz, ikkalasida ham o‘chadi.",
  way1: "1-usul. Mitti GO ilovasida", way1P: "«Profil» → «Akkaunt» → «Akkauntni o‘chirish» bo‘limini oching.",
  way2: "2-usul. Ilovasiz", way2P: "Akkaunt ochilgan Google pochtasidan {{EMAIL}} manziliga yozing. Xat mavzusi: «Akkauntni o‘chirish».",
  subject: "Akkauntni o‘chirish", button: "Xat yozish",
  goneH: "Nima o‘chadi", gone: ["akkaunt;", "barcha qurilmalardagi kirish;", "oila sozlamalari va bog‘langan qurilmalar;", "ikkala ilovadagi Pro."],
  staysH: "Nima qoladi", stays: [
    "o‘chirilgan akkaunt haqidagi yozuv va Pro tarixi: pochta, ism, sanalar va qolgan Pro muddati. Xuddi shu Google akkaunti bilan qayta kirsangiz, qolgan Pro’ni qaytarish va murojaatlarni ko‘rib chiqish uchun 5 yil saqlanadi. Keyin server uni o‘zi o‘chiradi;",
    "sinov muddati haqidagi belgi, xesh ko‘rinishida;",
    "qo‘llab-quvvatlashga murojaatlar — so‘rovingiz bo‘yicha o‘chiramiz;",
    "to‘lov hujjatlari — qonun talab qilgan muddat davomida."
  ],
  noteH: "Bu do‘kondagi obunani bekor qilmaydi", noteP: "Avval uni bekor qiling: " + subs("Google Play → Obunalar") + "."
},
en: {
  title: "Delete your Mitti account — Mitti GO and Mitti Games",
  desc: "How to delete your Mitti account, shared by Mitti GO and Mitti Games: in the app or by e-mail, without installing anything. What is deleted and what stays.",
  crumb: "Delete account", eyebrow: "Account", h1: "Delete your Mitti account",
  lede: "One account works for two apps: Mitti GO and Mitti Games. If you delete it, it is deleted in both.",
  way1: "Option 1. In the Mitti GO app", way1P: "Open Profile → Account → Delete account.",
  way2: "Option 2. Without the app", way2P: "Write to {{EMAIL}} from the Google e-mail address the account belongs to. Subject: “Delete account”.",
  subject: "Delete account", button: "Write an e-mail",
  goneH: "What is deleted", gone: ["the account;", "sign-in on all devices;", "family settings and linked devices;", "Pro in both apps."],
  staysH: "What stays", stays: [
    "a record of the deleted account and its Pro history: e-mail address, name, dates and how much Pro was left. We keep it for 5 years to bring back the remaining Pro if you sign in again with the same Google account, and to handle support requests. Then the server deletes it;",
    "the trial mark, as hashes;",
    "support requests — we delete them on request;",
    "payment records — as long as the law requires."
  ],
  noteH: "This doesn't cancel a store subscription", noteP: "Cancel it first: " + subs("Google Play → Subscriptions") + "."
}
};

module.exports = { GAME_LOOKS, AGES, games, deleteAccount };
