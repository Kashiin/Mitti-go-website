/* Mitti Games: the page /{lang}/games/all/ — what is inside each of the 22 games and what it trains, UZ / RU / EN.
   Russian is the master copy. Facts come from the Mitti Games app repo (docs/GAMES.md §2, §4); names of the games: `games` in src/games.js.
   `skills`: [index in `skills` of src/games.js, how much the game uses it: 3 = the main thing, 2 = a lot, 1 = a little].
   The marks are our own estimate from what the child does in the game, not a measurement, and the page says so. Never promise a result.
   Pictures: the app's pic_game_*.webp in assets/images/games/play/ (shop = pic_basket, as on the app's Home; alphabet = letter blocks Ö Я A made for the site; a missing file shows the icon tile). */

/* in the order of `games`; bands: indices in AGES of src/games.js */
const DETAILS = [
  { id: "pairs", pic: "pairs", bands: [0, 1, 2, 3, 4], skills: [[1, 3], [0, 1]] },
  { id: "puzzle", pic: "puzzle", bands: [0, 1, 2, 3, 4], skills: [[0, 3], [5, 2], [4, 2]] },
  { id: "shadow", pic: "shadow", bands: [0, 1, 2, 3], skills: [[1, 3], [4, 2]] },
  { id: "maze", pic: "maze", bands: [1, 2, 3, 4], skills: [[0, 3], [5, 2], [1, 2]] },
  { id: "spot", pic: "spot", bands: [2, 3, 4], skills: [[1, 3]] },
  { id: "think", pic: "think", bands: [1, 2, 3, 4], skills: [[0, 3], [1, 2], [2, 1]] },
  { id: "numbers", pic: "numbers", bands: [0, 1, 2, 3, 4], skills: [[2, 3], [0, 1]] },
  { id: "colours-shapes", pic: "colors_shapes", bands: [0, 1, 2], skills: [[4, 3], [0, 1]] },
  { id: "letters", pic: "letters", bands: [1, 2, 3, 4], skills: [[3, 3], [1, 1]] },
  { id: "animals", pic: "animals", bands: [0, 1, 2, 3], skills: [[6, 3], [0, 1]] },
  { id: "animal-sounds", pic: "sounds", bands: [0, 1, 2, 3], skills: [[6, 3], [1, 2]] },
  { id: "who-eats-what", pic: "eats", bands: [0, 1, 2, 3], skills: [[6, 3], [0, 2]] },
  { id: "piano", pic: "piano", bands: [0, 1, 2, 3, 4], skills: [[7, 3], [1, 2], [5, 1]] },
  { id: "first-then", pic: "first_then", bands: [2, 3], skills: [[0, 3], [6, 2]] },
  { id: "time", pic: "time", bands: [2, 3, 4], skills: [[2, 3], [6, 2]] },
  { id: "trace", pic: "trace", bands: [2, 3], skills: [[5, 3], [3, 1], [2, 1]] },
  { id: "times-table", pic: "multiply", bands: [4], skills: [[2, 3], [1, 1]] },
  { id: "english-words", pic: "english", bands: [4], skills: [[3, 3], [1, 1]] },
  { id: "alphabet", pic: "alphabet", bands: [3, 4], skills: [[3, 3]] },
  { id: "shop", pic: "shop", bands: [4], skills: [[2, 3], [1, 1]] },
  { id: "geometry", pic: "geometry", bands: [3, 4], skills: [[4, 3], [5, 2], [2, 1]] },
  { id: "geography", pic: "geography", bands: [3, 4], skills: [[6, 3], [1, 2]] }
];
/* the games shown on /{lang}/games/ */
const FEATURED = [21, 0, 1, 3, 6, 8, 9, 17];

/* info: [what is inside, how it gets harder, what it gives the child] */
const all = {
ru: {
  title: "Все игры Mitti Games: что внутри и что они развивают",
  desc: "Все игры Mitti Games для детей 2–10 лет: что делает ребёнок, как растёт сложность и какие навыки тренирует каждая игра. Удобный выбор по возрасту.",
  crumb: "Все игры", h1: "Все игры Mitti Games",
  lede: "Здесь описана каждая из 22 игр: что делает ребёнок, как она усложняется и что тренирует.",
  button: "Все игры с описанием", more: "Подробнее", filter: "Возраст ребёнка", any: "Все",
  inside: "Что внутри", harder: "Как усложняется", gives: "Что это даёт ребёнку", trains: "Что тренирует",
  marks: ["немного", "заметно", "больше всего"],
  noteH: "Как читать отметки", note: "Три точки — главный навык игры, две — заметно помогает, одна — немного. Это наша оценка по заданиям, а не результат исследования. Каждый ребёнок развивается в своём темпе, и игры не заменяют общение, прогулки и занятия.",
  info: [
    ["На поле лежат карточки, среди них нужно найти одинаковые. Малыши видят картинки сразу, старшие открывают карточки по очереди и запоминают.", "От 2 пар у малышей до 12 пар у школьников. В 7–10 лет к примеру подбирают ответ.", "Ребёнок учится удерживать в памяти, где что лежит, и не отвлекаться."],
    ["Картинку нужно собрать из кусочков. Старшие ещё складывают фигуры из танграма: домик, кота, ракету.", "От 2 крупных деталей до 25. В танграме подсказок со временем меньше, а детали нужно поворачивать.", "Ребёнок видит, как части складываются в целое, и точнее двигает пальцами."],
    ["Есть предмет и несколько силуэтов. Нужно найти тот, что подходит.", "От 2 вариантов до 6, и тени становятся всё более похожими.", "Ребёнок учится замечать форму и мелкие отличия. Такая внимательность нужна и при знакомстве с буквами."],
    ["Нужно провести героя к цели. Ещё есть запутанные линии, круглые лабиринты, ворота и несколько героев на старте.", "От одной дорожки без развилок до больших лабиринтов с тупиками, предметами, ключом и дверью.", "Ребёнок думает на шаг вперёд, проверяет путь и ведёт пальцем аккуратно."],
    ["Две похожие картинки. Нужно найти, чем они отличаются.", "От 2 отличий до 10.", "Ребёнок учится рассматривать не спеша и сравнивать детали."],
    ["Разные задачки: найти лишнее, продолжить ряд, понять, где лево и право, решить судоку с картинками.", "От «найди лишнее» из трёх предметов до судоку 6×6 и числовых рядов с правилом.", "Ребёнок ищет закономерности и привыкает объяснять себе, почему ответ такой."],
    ["Малыши считают предметы и узнают цифры. Старшие сравнивают, складывают и вычитают.", "От счёта до 5 до примеров в пределах 1000 и действий со скобками.", "Ребёнок понимает, что за цифрой стоит количество, и увереннее считает."],
    ["Ребёнок находит нужный цвет и форму, а потом раскладывает предметы по группам.", "От 4 цветов и 3 фигур к 8 цветам и 5 фигурам, дальше сортировка по цвету и форме.", "Ребёнок запоминает названия цветов и фигур и учится объединять предметы по признаку."],
    ["Знакомство с буквами и звуками, чтение слогов и коротких слов, сборка слова из букв.", "От одной буквы и её звука до пропущенных букв, длинных слов и целого предложения.", "Ребёнок связывает букву со звуком и постепенно переходит от букв к чтению."],
    ["Ребёнок узнаёт зверей и находит, где они живут: на ферме, в лесу, в океане или в саванне.", "Малыши выбирают из 2 зверей, старшие расселяют их по большим картинкам.", "Ребёнок узнаёт новых животных и то, где они живут."],
    ["Звучит настоящий голос животного, и нужно угадать, чей он. Звук можно включить ещё раз. Всего в игре 33 зверя и птицы.", "От 2 вариантов ответа до 6.", "Ребёнок учится вслушиваться и запоминает, кто как говорит."],
    ["Нужно накормить зверя или угадать, кто любит эту еду: кролику морковку, мишке мёд.", "От 2 вариантов ответа до 6.", "Ребёнок узнаёт, чем питаются животные, и учится связывать одно с другим."],
    ["Большие цветные клавиши. Можно сыграть мелодию по огонькам или повторить её по памяти.", "От 3 нот у малышей до 9 у школьников и более длинные песенки.", "Ребёнок слышит, как звуки складываются в мелодию, и тренирует слуховую память."],
    ["Картинки перепутаны, их нужно поставить по порядку: семечко, росток, цветок.", "От 3 картинок до 5: распорядок дня и короткие истории.", "Ребёнок понимает, что было раньше и что позже. Это помогает и рассказывать истории."],
    ["Времена года, части дня, дни недели, месяцы и часы со стрелками.", "От «что надеть зимой» и целых часов до точных минут и вопроса «сколько прошло времени».", "Ребёнок начинает понимать распорядок дня и учится узнавать время по часам."],
    ["Ребёнок ведёт пальцем по точкам: линии, фигуры, цифры и буквы. Из точек получаются рисунки.", "От прямых линий к волнам и спиралям, потом цифры, буквы и рисунки до 20 точек.", "Движения пальца становятся точнее. Это хорошая подготовка к письму."],
    ["Примеры на умножение и деление и поле, где к примеру нужно найти ответ.", "Сначала умножение на 2, 5 и 10, потом вся таблица, неизвестное число и десятки, например 70 × 9.", "Ребёнок повторяет таблицу небольшими порциями и видит, как связаны умножение и деление."],
    ["Нужно прочитать английское слово и найти картинку или назвать то, что нарисовано.", "От простых слов к похожим, потом пропущенная буква и сборка слова целиком.", "Ребёнок запоминает английские слова вместе с картинкой и тем, как они пишутся."],
    ["Узбекский, русский или английский алфавит на выбор. Нажмите на букву, и прозвучат её название и слово с ней.", "Уровней нет: все буквы открыты сразу и бесплатно.", "Ребёнок знакомится с буквами в своём темпе и может повторять их сколько угодно раз."],
    ["Панда покупает, а ребёнок продаёт. Нужно сложить цены и дать правильную сдачу игрушечными деньгами.", "От 1–2 товаров и купюры до 20 000 до 3–6 товаров и 100 000.", "Ребёнок считает в уме на понятном примере и учится обращаться с деньгами."],
    ["Фигуры от круга и квадрата до куба и пирамиды. Объёмные можно крутить пальцем. Ребёнок ставит фигуры на их контуры и рисует сам, соединяя точки.", "В 5–7 лет от 3 простых фигур до 6, а затем появляются куб, шар и пирамида. В 7–10 лет добавляются трапеция, восьмиугольник, цилиндр и конус, до 7 фигур сразу.", "Ребёнок запоминает названия фигур, видит, сколько у них сторон и углов, и знакомится с геометрией ещё до уроков."],
    ["Большой глобус, который можно крутить и приближать: 195 стран, океаны и моря, 18 знаменитых мест, от пирамид до Регистана. Нажми на страну, и панда расскажет о ней. В заданиях ребёнок узнаёт флаги, столицы и части света и ищет страны на глобусе.", "В 5–7 лет от 16 самых известных стран до 44, в 7–10 лет до 80. Вариантов ответа становится больше, а найти страну на глобусе труднее.", "Ребёнок запоминает страны, флаги и столицы и начинает понимать, где что находится на Земле."]
  ]
},
uz: {
  title: "Mitti Games’ning barcha o‘yinlari: ichida nima bor, nimani rivojlantiradi",
  desc: "2–10 yoshli bolalar uchun Mitti Games’ning 22 ta o‘yini: bola nima qiladi, murakkablik qanday oshadi va har bir o‘yin qaysi ko‘nikmani mashq qildiradi.",
  crumb: "Barcha o‘yinlar", h1: "Mitti Games’ning barcha o‘yinlari",
  lede: "Bu yerda 22 ta o‘yinning har biri haqida yozilgan: bola nima qiladi, o‘yin qanday murakkablashadi va nimani mashq qildiradi.",
  button: "22 ta o‘yin tavsifi bilan", more: "Batafsil", filter: "Bolaning yoshi", any: "Hammasi",
  inside: "Ichida nima bor", harder: "Qanday murakkablashadi", gives: "Bolaga nima beradi", trains: "Nimani mashq qildiradi",
  marks: ["biroz", "sezilarli", "eng ko‘p"],
  noteH: "Belgilarni qanday o‘qish kerak", note: "Uchta nuqta — o‘yinning asosiy ko‘nikmasi, ikkita — sezilarli yordam beradi, bitta — biroz. Bu tadqiqot natijasi emas, topshiriqlarga qarab bergan bahomiz. Har bir bola o‘z sur’atida rivojlanadi, o‘yinlar esa muloqot, sayr va mashg‘ulotlar o‘rnini bosmaydi.",
  info: [
    ["Maydonda kartochkalar bor, ular orasidan bir xillarini topish kerak. Kichkintoylar rasmlarni darrov ko‘radi, kattaroqlar kartochkalarni navbat bilan ochib, eslab qoladi.", "Kichkintoylarda 2 juftdan maktab yoshida 12 juftgacha. 7–10 yoshda misolga javobi topiladi.", "Bola nima qayerda turganini eslab qolishni va chalg‘imaslikni o‘rganadi."],
    ["Rasmni bo‘laklardan yig‘ish kerak. Kattaroqlar tangramdan shakllar ham yig‘adi: uycha, mushuk, raketa.", "2 ta yirik bo‘lakdan 25 tagacha. Tangramda maslahatlar kamayib boradi, bo‘laklarni esa burish kerak bo‘ladi.", "Bola qismlardan butun narsa hosil bo‘lishini ko‘radi va barmoqlarini aniqroq harakatlantiradi."],
    ["Bitta narsa va bir nechta soya bor. Mos keladiganini topish kerak.", "2 ta variantdan 6 tagacha, soyalar esa tobora o‘xshash bo‘ladi.", "Bola shaklni va mayda farqlarni payqashni o‘rganadi. Bunday e’tibor harflar bilan tanishganda ham kerak."],
    ["Qahramonni manzilga olib borish kerak. Chalkash chiziqlar, dumaloq labirintlar, darvozalar va bir nechta qahramon ham bor.", "Ayrilishsiz bitta yo‘ldan boshi berk yo‘laklari, buyumlari, kaliti va eshigi bor katta labirintlargacha.", "Bola bir qadam oldinni o‘ylaydi, yo‘lni tekshiradi va barmog‘ini ehtiyotkorlik bilan yurgizadi."],
    ["Ikkita o‘xshash rasm. Ularning farqini topish kerak.", "2 ta farqdan 10 tagacha.", "Bola shoshilmasdan qarashni va mayda qismlarni solishtirishni o‘rganadi."],
    ["Turli topshiriqlar: ortiqchasini topish, qatorni davom ettirish, chap va o‘ngni ajratish, rasmli sudokuni yechish.", "Uchta narsadan ortiqchasini topishdan 6×6 sudoku va qoidali sonlar qatorigacha.", "Bola qonuniyatlarni izlaydi va javob nega shunday ekanini o‘ziga tushuntirishga o‘rganadi."],
    ["Kichkintoylar narsalarni sanaydi va raqamlarni taniydi. Kattaroqlar solishtiradi, qo‘shadi va ayiradi.", "5 gacha sanashdan 1000 ichidagi misollar va qavsli amallargacha.", "Bola raqam miqdorni bildirishini tushunadi va ishonchliroq sanaydi."],
    ["Bola kerakli rang va shaklni topadi, keyin narsalarni guruhlarga ajratadi.", "4 ta rang va 3 ta shakldan 8 ta rang va 5 ta shaklgacha, keyin rang va shakl bo‘yicha saralash.", "Bola rang va shakllarning nomini eslab qoladi va narsalarni belgisiga qarab guruhlashni o‘rganadi."],
    ["Harflar va tovushlar bilan tanishuv, bo‘g‘in va qisqa so‘zlarni o‘qish, harflardan so‘z yig‘ish.", "Bitta harf va uning tovushidan tushib qolgan harflar, uzun so‘zlar va butun gapgacha.", "Bola harfni tovush bilan bog‘laydi va asta-sekin harflardan o‘qishga o‘tadi."],
    ["Bola hayvonlarni taniydi va ular qayerda yashashini topadi: fermada, o‘rmonda, okeanda yoki savannada.", "Kichkintoylar 2 ta hayvondan tanlaydi, kattaroqlar ularni katta rasmlarga joylashtiradi.", "Bola yangi hayvonlarni va ular qayerda yashashini bilib oladi."],
    ["Hayvonning haqiqiy ovozi yangraydi, bu qaysi hayvon ekanini topish kerak. Ovozni qayta eshitish mumkin. O‘yinda 33 ta hayvon va qush bor.", "2 ta javob variantidan 6 tagacha.", "Bola diqqat bilan tinglashni o‘rganadi va hayvonlarning ovozini eslab qoladi."],
    ["Hayvonni ovqatlantirish yoki bu taomni qaysi hayvon yaxshi ko‘rishini topish kerak: quyonga sabzi, ayiqqa asal.", "2 ta javob variantidan 6 tagacha.", "Bola hayvonlar nima yeyishini bilib oladi va narsalarni bir-biriga bog‘lashni o‘rganadi."],
    ["Katta rangli tugmalar. Kuyni chiroqchalarga qarab chalish yoki eslab qolib takrorlash mumkin.", "Kichkintoylarda 3 ta notadan maktab yoshida 9 tagacha va uzunroq qo‘shiqlar.", "Bola tovushlardan kuy hosil bo‘lishini eshitadi va eshitish xotirasini mashq qildiradi."],
    ["Rasmlar aralashib ketgan, ularni tartib bilan qo‘yish kerak: urug‘, nihol, gul.", "3 ta rasmdan 5 tagacha: kun tartibi va qisqa hikoyalar.", "Bola nima oldin, nima keyin bo‘lganini tushunadi. Bu hikoya qilib berishga ham yordam beradi."],
    ["Yil fasllari, kun qismlari, hafta kunlari, oylar va milli soat.", "“Qishda nima kiyamiz” va butun soatlardan aniq daqiqalar va “qancha vaqt o‘tdi” degan savolgacha.", "Bola kun tartibini tushuna boshlaydi va soatga qarab vaqtni aytishni o‘rganadi."],
    ["Bola barmog‘ini nuqtalar bo‘ylab yurgizadi: chiziqlar, shakllar, raqamlar va harflar. Nuqtalardan rasmlar chiqadi.", "To‘g‘ri chiziqlardan to‘lqin va spirallargacha, keyin raqamlar, harflar va 20 nuqtagacha bo‘lgan rasmlar.", "Barmoq harakatlari aniqroq bo‘ladi. Bu yozuvga yaxshi tayyorgarlik."],
    ["Ko‘paytirish va bo‘lishga misollar hamda misolga javobi topiladigan maydon.", "Avval 2, 5 va 10 ga ko‘paytirish, keyin butun jadval, noma’lum son va o‘nliklar, masalan 70 × 9.", "Bola jadvalni oz-ozdan takrorlaydi va ko‘paytirish bilan bo‘lish qanday bog‘liqligini ko‘radi."],
    ["Inglizcha so‘zni o‘qib, rasmini topish yoki rasmdagi narsaning nomini topish kerak.", "Oddiy so‘zlardan o‘xshash so‘zlarga, keyin tushib qolgan harf va so‘zni to‘liq yig‘ish.", "Bola inglizcha so‘zlarni rasmi va yozilishi bilan birga eslab qoladi."],
    ["O‘zbek, rus yoki ingliz alifbosi tanlanadi. Harfni bossangiz, uning nomi va shu harfli so‘z yangraydi.", "Darajalar yo‘q: barcha harflar birdan va bepul ochiq.", "Bola harflar bilan o‘z sur’atida tanishadi va ularni istagancha takrorlay oladi."],
    ["Panda sotib oladi, bola esa sotadi. Narxlarni qo‘shib, o‘yinchoq pulda to‘g‘ri qaytim berish kerak.", "1–2 ta narsa va 20 000 gacha puldan 3–6 ta narsa va 100 000 gacha.", "Bola tushunarli misolda xayolan hisoblaydi va pul bilan muomala qilishni o‘rganadi."],
    ["Doira va kvadratdan kub va piramidagacha bo‘lgan shakllar. Hajmli shakllarni barmoq bilan aylantirish mumkin. Bola shakllarni o‘z konturiga qo‘yadi va nuqtalarni birlashtirib, o‘zi chizadi.", "5–7 yoshda 3 ta oddiy shakldan 6 tagacha, keyin kub, shar va piramida qo‘shiladi. 7–10 yoshda trapetsiya, sakkizburchak, silindr va konus ham bor, bir vaqtda 7 tagacha shakl.", "Bola shakllarning nomini eslab qoladi, nechta tomoni va burchagi borligini ko‘radi va geometriya bilan darslardan oldin tanishadi."],
    ["Aylantirish va yaqinlashtirish mumkin bo‘lgan katta globus: 195 ta davlat, okean va dengizlar, piramidalardan Registongacha 18 ta mashhur joy. Davlatni bossangiz, panda u haqida aytib beradi. Topshiriqlarda bola bayroqlar, poytaxtlar va dunyo qismlarini bilib oladi, davlatlarni globusdan topadi.", "5–7 yoshda eng mashhur 16 ta davlatdan 44 tagacha, 7–10 yoshda 80 tagacha. Javob variantlari ko‘payadi, davlatni globusdan topish esa qiyinlashadi.", "Bola davlatlar, bayroqlar va poytaxtlarni eslab qoladi va Yer yuzida nima qayerda ekanini tushuna boshlaydi."]
  ]
},
en: {
  title: "All Mitti Games: what is inside and what each game trains",
  desc: "All 22 Mitti Games for ages 2–10: what your child does, how each game gets harder and which skills it trains. Pick games by age.",
  crumb: "All games", h1: "All Mitti Games",
  lede: "Here is each of the 22 games: what your child does, how it gets harder and what it trains.",
  button: "All 22 games in detail", more: "Read more", filter: "Your child's age", any: "All",
  inside: "What's inside", harder: "How it gets harder", gives: "What your child gets", trains: "What it trains",
  marks: ["a little", "a lot", "the most"],
  noteH: "How to read the marks", note: "Three dots mark the game's main skill, two mean it helps a lot, one means a little. This is our own estimate based on the tasks, not the result of a study. Every child develops at their own pace, and games don't replace talking, walks and lessons.",
  info: [
    ["There are cards on the board, and the matching ones have to be found. Little ones see the pictures at once, older children flip the cards and remember.", "From 2 pairs for the youngest to 12 for schoolchildren. At 7–10, sums are matched with their answers.", "Your child learns to keep in mind what lies where and to stay focused."],
    ["Put a picture together from pieces. Older children also build tangram figures: a house, a cat, a rocket.", "From 2 big pieces to 25. The tangram gives fewer hints over time, and its pieces need turning.", "Your child sees how parts make a whole and moves their fingers more precisely."],
    ["There is one thing and several silhouettes. Find the one that fits.", "From 2 options to 6, and the shadows look more and more alike.", "Your child learns to notice shape and small differences. The same attention helps when meeting letters."],
    ["Lead the hero to the goal. There are also tangled lines, round mazes, gates and several heroes at the start.", "From a single path with no forks to big mazes with dead ends, things to pick up, a key and a door.", "Your child thinks a step ahead, checks the way and guides a finger carefully."],
    ["Two pictures that look alike. Find what is different.", "From 2 differences to 10.", "Your child learns to look without hurrying and to compare details."],
    ["All kinds of puzzles: find the odd one out, continue a row, tell left from right, solve a picture sudoku.", "From the odd one out of three things to a 6×6 sudoku and rows of numbers with a rule.", "Your child looks for patterns and gets used to working out why an answer is right."],
    ["Little ones count things and learn the digits. Older children compare, add and subtract.", "From counting to 5 to sums within 1000 and brackets.", "Your child understands that a number stands for an amount and counts with more confidence."],
    ["Your child finds the right colour and shape, then sorts things into groups.", "From 4 colours and 3 shapes to 8 colours and 5 shapes, then sorting by colour and shape.", "Your child remembers the names of colours and shapes and learns to group things by what they share."],
    ["Meeting letters and sounds, reading syllables and short words, building a word from its letters.", "From one letter and its sound to missing letters, long words and a whole sentence.", "Your child links a letter to its sound and moves step by step from letters to reading."],
    ["Your child gets to know the animals and finds where they live: on the farm, in the forest, in the ocean or in the savanna.", "Little ones choose from 2 animals, older children settle them in big scenes.", "Your child learns new animals and where they live."],
    ["A real animal voice plays, and your child guesses whose it is. The sound can be played again. There are 33 animals and birds.", "From 2 answers to choose from to 6.", "Your child learns to listen closely and remembers what each animal sounds like."],
    ["Feed the animal, or guess who likes this food: a carrot for the rabbit, honey for the bear.", "From 2 answers to choose from to 6.", "Your child learns what animals eat and how to connect one thing with another."],
    ["Big coloured keys. Play a tune by following the lights or repeat it from memory.", "From 3 notes for the youngest to 9 for schoolchildren, and longer songs.", "Your child hears how sounds make a tune and trains memory for sounds."],
    ["The pictures are mixed up and need to go in order: a seed, a sprout, a flower.", "From 3 pictures to 5: a daily routine and short stories.", "Your child understands what came earlier and what came later. This helps with telling stories too."],
    ["Seasons, parts of the day, days of the week, months and a clock with hands.", "From “what do we wear in winter” and full hours to exact minutes and “how much time has passed”.", "Your child starts to understand the daily routine and learns to tell the time."],
    ["Your child follows the dots with a finger: lines, shapes, digits and letters. The dots turn into pictures.", "From straight lines to waves and spirals, then digits, letters and pictures of up to 20 dots.", "Finger movements get more precise. It is good preparation for writing."],
    ["Multiplication and division problems, and a board where each problem is matched with its answer.", "First times 2, 5 and 10, then the whole table, a missing number and tens, such as 70 × 9.", "Your child goes over the table in small portions and sees how multiplying and dividing are linked."],
    ["Read an English word and find its picture, or name what is drawn.", "From simple words to similar ones, then a missing letter and building the whole word.", "Your child remembers English words together with a picture and their spelling."],
    ["The Uzbek, Russian or English alphabet to choose from. Tap a letter to hear its name and a word with it.", "No levels: every letter is open from the start and free.", "Your child meets the letters at their own pace and can repeat them as often as they like."],
    ["The panda buys and your child sells. Add up the prices and give the right change in play money.", "From 1–2 things and up to 20,000 to 3–6 things and up to 100,000.", "Your child does mental arithmetic on a clear example and learns to handle money."],
    ["Shapes from a circle and a square to a cube and a pyramid. The solid ones can be turned with a finger. Your child puts shapes onto their outlines and draws them by joining the dots.", "At 5–7, from 3 simple shapes to 6, and then a cube, a ball and a pyramid appear. At 7–10 there are also a trapezoid, an octagon, a cylinder and a cone, with up to 7 shapes at once.", "Your child remembers the names of shapes, sees how many sides and corners they have and meets geometry before it comes up in lessons."],
    ["A big globe to turn and zoom: 195 countries, oceans and seas, and 18 famous places, from the pyramids to Registan. Tap a country and the panda tells about it. In the tasks your child learns flags, capitals and parts of the world and finds countries on the globe.", "At 5–7, from the 16 best-known countries to 44; at 7–10, up to 80. There are more answers to choose from, and the country is further away on the globe.", "Your child remembers countries, flags and capitals and starts to see where things are on Earth."]
  ]
}
};

/* The games to come, in the order they will be made (owner, 2026-12-25). No dates and no ages: they are not settled. */
const SOON_PICS = ["soon-space", "soon-dino", "soon-clean", "soon-body", "soon-hygiene"];
const soon = {
  ru: { h: "Скоро новые игры", sub: "Их пока нет в приложении, они появятся в будущих обновлениях.", mark: "Скоро", games: [["Космос", "планеты, звёзды и ракеты"], ["Динозавры", "кто жил на Земле задолго до нас"], ["Чистая планета", "как правильно сортировать мусор"], ["Части тела", "где нос, локоть и колено"], ["Гигиена", "мыть руки, чистить зубы и купаться"]] },
  uz: { h: "Tez kunda yangi o‘yinlar", sub: "Ular hali ilovada yo‘q, keyingi yangilanishlarda paydo bo‘ladi.", mark: "Tez kunda", games: [["Koinot", "sayyoralar, yulduzlar va raketalar"], ["Dinozavrlar", "bizdan ancha oldin Yerda kim yashagan"], ["Toza sayyora", "chiqindini qanday to‘g‘ri ajratish kerak"], ["Tana a’zolari", "burun, tirsak va tizza qayerda"], ["Gigiyena", "qo‘l yuvish, tish tozalash va cho‘milish"]] },
  en: { h: "New games coming soon", sub: "They are not in the app yet. They will come in future updates.", mark: "Soon", games: [["Space", "planets, stars and rockets"], ["Dinosaurs", "who lived on Earth long before us"], ["Clean planet", "how to sort rubbish the right way"], ["Parts of the body", "where the nose, elbow and knee are"], ["Hygiene", "washing hands, brushing teeth and having a bath"]] }
};

module.exports = { DETAILS, FEATURED, all, soon, SOON_PICS };
