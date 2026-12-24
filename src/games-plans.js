/* Mitti Games: the page /{lang}/games/pricing/ — Free and Pro in detail, UZ / RU / EN. Russian is the master copy.
   Facts: the Mitti Games app repo, docs/PRODUCT.md §4–6.1 and docs/GAMES.md §6. The two short lists are freeList / proList of src/games.js.
   Prices are never written here: the server gives them (src/prices.js).
   details: [icon, colour, name, Free, Pro, explanation]; cmp: [feature, Free, Pro] where 1 = yes, 0 = no. */
module.exports = {
ru: {
  title: "Тарифы Mitti Games: что бесплатно и что даёт Pro",
  desc: "Бесплатно: все игры, первые 15 уровней каждой, весь «Алфавит» и до 5 устройств. Pro открывает все уровни и рисунки, лимит времени и убирает рекламу.",
  crumb: "Тарифы", h1: "Тарифы Mitti Games",
  lede: "Играть можно бесплатно и без аккаунта. Pro нужен, когда ребёнок прошёл первые уровни или вы хотите управлять временем игры.",
  button: "Подробнее о тарифах и ценах", freeL: "Бесплатно", proL: "Pro",
  detailsH: "Что входит в тарифы", detailsSub: "Разбираем каждый пункт: что есть бесплатно и что добавляет Pro.",
  details: [
    ["layers", "blue", "Уровни в играх", "Первые 15 уровней каждой игры", "Все 45 уровней", "В игре 45 уровней на возраст, это три ступени по 15. Бесплатно ребёнок проходит всю первую ступень и получает за неё награду. Вторая и третья ступени, более трудные, открываются с Pro."],
    ["sort_by_alpha", "purple", "Алфавит", "Все буквы", "Все буквы", "Узбекский, русский и английский алфавит открыты полностью в обоих тарифах. Уровней и замков здесь нет."],
    ["palette", "pink", "Рисование", "20 картинок в каждом режиме", "Все 50 картинок в каждом режиме", "Режимов три: раскраска, раскраска по номерам и рисование по контуру. Картинки подобраны под возраст, от простых к сложным."],
    ["devices", "cyan", "Устройства детей", "До 5 вместе с вашим телефоном", "До 10 вместе с вашим телефоном", "Телефон или планшет ребёнка подключается по коду из 6 цифр. После этого вы со своего телефона выбираете для него возраст и игры. На каждом устройстве свои настройки."],
    ["schedule", "yellow", "Экранное время", "Нет", "Лимит на день для каждого ребёнка", "За 5 минут до конца ребёнок видит напоминание. Начатый уровень можно закончить, потом появится спокойный экран со спящей пандой. Добавить время можно по PIN-коду."],
    ["lock", "green", "Закрыть приложение", "Нет", "Со своего телефона", "Нажмите кнопку, и на устройстве ребёнка появится экран «Сейчас перерыв!». Обычно это занимает до минуты, нужен интернет. Открыть игры снова можете только вы."],
    ["block", "pink", "Реклама", "Может показываться", "Нет", "Реклама неперсонализированная и подходит для детей. С Pro её нет совсем."],
    ["verified_user", "green", "Безопасность", "Полностью", "Полностью", "PIN-код, раздел для родителей и удаление данных бесплатны всегда. За безопасность мы денег не берём."]
  ],
  cmpH: "Сравнение тарифов", cmpFeature: "Возможность",
  cmp: [
    ["Игры под возраст ребёнка", "Все", "Все"], ["Уровни в каждой игре", "15", "45"], ["«Алфавит» на трёх языках", 1, 1], ["Картинки в каждом режиме рисования", "20", "50"],
    ["Устройства вместе с вашим телефоном", "до 5", "до 10"], ["Возраст и игры для каждого ребёнка с вашего телефона", 1, 1], ["Скрыть игру или включить игру другого возраста", 1, 1],
    ["Лимит времени на день", 0, 1], ["Дополнительное время по PIN-коду", 0, 1], ["Закрыть приложение со своего телефона", 0, 1], ["Без рекламы", 0, 1],
    ["Игра без интернета", 1, 1], ["Узбекский, русский и английский", 1, 1], ["PIN-код и удаление данных", 1, 1]
  ],
  pickH: "Какой тариф выбрать",
  picks: [
    ["sports_esports", "blue", "Бесплатный", "Вы только знакомитесь с приложением, ребёнок играет понемногу, а время вы контролируете сами."],
    ["workspace_premium", "purple", "Pro для Mitti Games", "Ребёнок прошёл первые уровни, нужен лимит времени или не хочется рекламы."],
    ["extension", "green", "Pro для двух приложений", "Ребёнок и играет, и смотрит видео в Mitti GO. Вместе выходит дешевле, чем два Pro отдельно."]
  ],
  startH: "Как подключить Pro",
  start: [["Откройте раздел для родителей", "Нажмите «Профиль» и введите PIN-код"], ["Войдите через Google", "Pro привязан к аккаунту и вернётся на новом телефоне"], ["Попробуйте 7 дней", "Бесплатно, без оплаты и автопродления"], ["Выберите срок", "1, 3, 6 или 12 месяцев, для одного приложения или двух"]],
  endedH: "Что будет, если Pro закончится",
  ended: ["Прогресс, звёзды и рисунки останутся на устройстве", "Первые 15 уровней каждой игры и весь «Алфавит» продолжат работать", "Уровни с 16-го и остальные картинки закроются до продления", "Лимит времени перестанет действовать, а закрытые приложения откроются", "Если устройств больше 5, последние подключённые перестанут получать новые настройки, но старые сохранятся"],
  faq: [
    ["Нужно ли платить, чтобы играть?", "Нет. Все игры для возраста ребёнка доступны бесплатно: первые 15 уровней каждой и весь «Алфавит». Аккаунт для этого не нужен."],
    ["Как работают 7 бесплатных дней?", "Pro включается на 7 дней сразу в Mitti Games и Mitti GO. Нужен вход через Google. Попробовать можно один раз на аккаунт и телефон. Ничего не списывается, потом вернётся бесплатный тариф."],
    ["У меня уже есть Pro в Mitti GO. Платить ещё раз?", "Если у вас Pro для двух приложений, он уже работает и здесь. Если только для Mitti GO, смените там подписку на «Оба приложения». Вторая подписка не нужна."],
    ["Действуют ли промокоды?", "Да. Введите код в разделе для родителей. Он может открыть Pro в двух приложениях или в одном, приложение сразу покажет, что именно он даёт."],
    ["Увидит ли ребёнок цены?", "Нет. Цены и покупка находятся в разделе для родителей за PIN-кодом. Единственное место, где ребёнок может встретить слово Pro, — закрытая картинка в рисовании, цены там нет."],
    ["Как отменить подписку?", "В Google Play, в разделе подписок. Удаление приложения или аккаунта подписку не отменяет."],
    ["Когда можно будет купить Pro?", "После выхода Mitti Games в Google Play."]
  ],
  allGames: "Посмотреть все игры"
},
uz: {
  title: "Mitti Games tariflari: nima bepul va Pro nima beradi",
  desc: "Bepul: barcha o‘yinlar, har birining dastlabki 15 darajasi, “Alifbo” to‘liq va 5 tagacha qurilma. Pro barcha daraja va rasmlarni, vaqt limitini ochadi, reklamani olib tashlaydi.",
  crumb: "Tariflar", h1: "Mitti Games tariflari",
  lede: "Bepul va akkauntsiz o‘ynash mumkin. Bola dastlabki darajalardan o‘tganda yoki o‘yin vaqtini boshqarmoqchi bo‘lsangiz, Pro kerak bo‘ladi.",
  button: "Tariflar va narxlar haqida batafsil", freeL: "Bepul", proL: "Pro",
  detailsH: "Tariflarga nimalar kiradi", detailsSub: "Har bir bandni ko‘rib chiqamiz: nima bepul va Pro nima qo‘shadi.",
  details: [
    ["layers", "blue", "O‘yinlardagi darajalar", "Har bir o‘yinning dastlabki 15 ta darajasi", "45 ta darajaning hammasi", "O‘yinda har bir yosh uchun 45 ta daraja bor, bu 15 tadan uch bosqich. Bola birinchi bosqichni to‘liq bepul o‘tadi va mukofot oladi. Qiyinroq ikkinchi va uchinchi bosqichlar Pro bilan ochiladi."],
    ["sort_by_alpha", "purple", "Alifbo", "Barcha harflar", "Barcha harflar", "O‘zbek, rus va ingliz alifbolari ikkala tarifda ham to‘liq ochiq. Bu yerda daraja va qulflar yo‘q."],
    ["palette", "pink", "Rasm chizish", "Har bir rejimda 20 ta rasm", "Har bir rejimda 50 ta rasmning hammasi", "Uchta rejim bor: bo‘yash, raqamlar bo‘yicha bo‘yash va kontur bo‘ylab chizish. Rasmlar yoshga qarab, oddiydan murakkabga tanlangan."],
    ["devices", "cyan", "Bolalar qurilmalari", "Telefoningiz bilan birga 5 tagacha", "Telefoningiz bilan birga 10 tagacha", "Bolaning telefoni yoki plansheti 6 raqamli kod bilan ulanadi. Keyin uning yoshi va o‘yinlarini o‘z telefoningizdan tanlaysiz. Har bir qurilmaning o‘z sozlamalari bor."],
    ["schedule", "yellow", "Ekran vaqti", "Yo‘q", "Har bir bola uchun kunlik limit", "Tugashiga 5 daqiqa qolganda bola eslatmani ko‘radi. Boshlangan darajani tugatish mumkin, keyin uxlayotgan pandali sokin ekran chiqadi. PIN-kod bilan vaqt qo‘shsa bo‘ladi."],
    ["lock", "green", "Ilovani yopish", "Yo‘q", "O‘z telefoningizdan", "Tugmani bosasiz va bola qurilmasida “Hozir tanaffus!” ekrani chiqadi. Odatda bu bir daqiqagacha vaqt oladi, internet kerak. O‘yinlarni faqat siz qayta ocha olasiz."],
    ["block", "pink", "Reklama", "Ko‘rsatilishi mumkin", "Yo‘q", "Reklama shaxsga moslashtirilmagan va bolalarga mos. Pro’da u umuman yo‘q."],
    ["verified_user", "green", "Xavfsizlik", "To‘liq", "To‘liq", "PIN-kod, ota-onalar bo‘limi va ma’lumotlarni o‘chirish doim bepul. Xavfsizlik uchun pul olmaymiz."]
  ],
  cmpH: "Tariflarni solishtirish", cmpFeature: "Imkoniyat",
  cmp: [
    ["Bolaning yoshiga mos o‘yinlar", "Hammasi", "Hammasi"], ["Har bir o‘yindagi darajalar", "15", "45"], ["Uch tildagi “Alifbo”", 1, 1], ["Rasm chizishning har bir rejimidagi rasmlar", "20", "50"],
    ["Telefoningiz bilan birga qurilmalar", "5 tagacha", "10 tagacha"], ["Har bir bolaning yoshi va o‘yinlari telefoningizdan", 1, 1], ["O‘yinni yashirish yoki boshqa yoshdagi o‘yinni yoqish", 1, 1],
    ["Kunlik vaqt limiti", 0, 1], ["PIN-kod bilan qo‘shimcha vaqt", 0, 1], ["Ilovani telefoningizdan yopish", 0, 1], ["Reklamasiz", 0, 1],
    ["Internetsiz o‘ynash", 1, 1], ["O‘zbek, rus va ingliz tillari", 1, 1], ["PIN-kod va ma’lumotlarni o‘chirish", 1, 1]
  ],
  pickH: "Qaysi tarifni tanlash kerak",
  picks: [
    ["sports_esports", "blue", "Bepul", "Ilova bilan endi tanishyapsiz, bola oz-ozdan o‘ynaydi, vaqtni esa o‘zingiz nazorat qilasiz."],
    ["workspace_premium", "purple", "Mitti Games uchun Pro", "Bola dastlabki darajalardan o‘tgan, vaqt limiti kerak yoki reklama bo‘lmasin desangiz."],
    ["extension", "green", "Ikkala ilova uchun Pro", "Bola ham o‘ynaydi, ham Mitti GO’da video ko‘radi. Ikkalasi birga ikkita alohida Pro’dan arzonroq."]
  ],
  startH: "Pro’ni qanday ulash mumkin",
  start: [["Ota-onalar bo‘limini oching", "“Profil”ni bosing va PIN-kodni kiriting"], ["Google orqali kiring", "Pro akkauntga bog‘lanadi va yangi telefonda ham tiklanadi"], ["7 kun sinab ko‘ring", "Bepul, to‘lovsiz va avtomatik uzaytirishsiz"], ["Muddatni tanlang", "1, 3, 6 yoki 12 oy, bitta yoki ikkala ilova uchun"]],
  endedH: "Pro tugasa nima bo‘ladi",
  ended: ["Natijalar, yulduzlar va rasmlar qurilmada qoladi", "Har bir o‘yinning dastlabki 15 ta darajasi va “Alifbo” to‘liq ishlayveradi", "16-darajadan boshlab va qolgan rasmlar tarif uzaytirilguncha yopiladi", "Vaqt limiti ishlamay qoladi, yopilgan ilovalar esa ochiladi", "Qurilmalar 5 tadan ko‘p bo‘lsa, oxirgi ulanganlari yangi sozlamalarni olmaydi, eskilari saqlanadi"],
  faq: [
    ["O‘ynash uchun pul to‘lash kerakmi?", "Yo‘q. Bolaning yoshiga mos barcha o‘yinlar bepul: har birining dastlabki 15 ta darajasi va “Alifbo” to‘liq. Buning uchun akkaunt kerak emas."],
    ["7 kunlik bepul muddat qanday ishlaydi?", "Pro 7 kunga birdaniga Mitti Games va Mitti GO’da yoqiladi. Google orqali kirish kerak. Bitta akkaunt va telefonda bir marta sinash mumkin. Hech narsa yechilmaydi, keyin bepul tarif qaytadi."],
    ["Mitti GO’da Pro bor. Yana to‘lash kerakmi?", "Pro ikkala ilova uchun bo‘lsa, u bu yerda ham ishlaydi. Faqat Mitti GO uchun bo‘lsa, o‘sha yerda obunani “Ikkala ilova”ga almashtiring. Ikkinchi obuna kerak emas."],
    ["Promokodlar ishlaydimi?", "Ha. Kodni ota-onalar bo‘limida kiriting. U Pro’ni ikkala ilovada yoki bittasida ochishi mumkin, ilova nima berishini darrov ko‘rsatadi."],
    ["Bola narxlarni ko‘radimi?", "Yo‘q. Narxlar va xarid PIN-kod bilan yopilgan ota-onalar bo‘limida. Bola Pro so‘zini faqat rasm chizishdagi yopiq rasmda uchratishi mumkin, u yerda narx yo‘q."],
    ["Obunani qanday bekor qilish mumkin?", "Google Play’ning obunalar bo‘limida. Ilova yoki akkauntni o‘chirish obunani bekor qilmaydi."],
    ["Pro’ni qachon sotib olish mumkin bo‘ladi?", "Mitti Games Google Play’da chiqqandan keyin."]
  ],
  allGames: "Barcha o‘yinlarni ko‘rish"
},
en: {
  title: "Mitti Games plans: what is free and what Pro adds",
  desc: "Free: all games, the first 15 levels of each, the whole Alphabet and up to 5 devices. Pro opens every level and picture, adds a daily time limit and removes ads.",
  crumb: "Plans", h1: "Mitti Games plans",
  lede: "Playing is free and needs no account. Pro is for when your child has finished the first levels or you want to manage play time.",
  button: "Plans and prices in detail", freeL: "Free", proL: "Pro",
  detailsH: "What the plans include", detailsSub: "Point by point: what is free and what Pro adds.",
  details: [
    ["layers", "blue", "Levels in the games", "The first 15 levels of each game", "All 45 levels", "A game has 45 levels for each age: three steps of 15. Your child plays the whole first step for free and gets its reward. The harder second and third steps open with Pro."],
    ["sort_by_alpha", "purple", "Alphabet", "Every letter", "Every letter", "The Uzbek, Russian and English alphabets are fully open on both plans. There are no levels and no locks here."],
    ["palette", "pink", "Drawing", "20 pictures in each mode", "All 50 pictures in each mode", "There are three modes: colouring, colour by number and tracing an outline. The pictures are chosen by age, from simple to harder."],
    ["devices", "cyan", "Children's devices", "Up to 5, your phone included", "Up to 10, your phone included", "A child's phone or tablet is linked with a 6-digit code. Then you choose its age group and games from your own phone. Each device has its own settings."],
    ["schedule", "yellow", "Screen Time", "No", "A daily limit for each child", "Your child sees a reminder 5 minutes before the end. The current level can be finished, then a calm screen with the sleeping panda appears. You can add time with the PIN."],
    ["lock", "green", "Closing the app", "No", "From your own phone", "Tap a button and your child's device shows the “Time for a break!” screen. It usually takes up to a minute and needs the internet. Only you can open the games again."],
    ["block", "pink", "Ads", "May be shown", "None", "The ads are non-personalised and suitable for children. With Pro there are none at all."],
    ["verified_user", "green", "Safety", "Everything", "Everything", "The PIN, the parent area and deleting data are always free. We don't charge for safety."]
  ],
  cmpH: "Compare the plans", cmpFeature: "Feature",
  cmp: [
    ["Games for your child's age", "All", "All"], ["Levels in each game", "15", "45"], ["Alphabet in three languages", 1, 1], ["Pictures in each drawing mode", "20", "50"],
    ["Devices, your phone included", "up to 5", "up to 10"], ["Age and games for each child from your phone", 1, 1], ["Hide a game or turn on one for another age", 1, 1],
    ["Daily time limit", 0, 1], ["More time with the PIN", 0, 1], ["Close the app from your phone", 0, 1], ["No ads", 0, 1],
    ["Playing without the internet", 1, 1], ["Uzbek, Russian and English", 1, 1], ["PIN and deleting data", 1, 1]
  ],
  pickH: "Which plan to choose",
  picks: [
    ["sports_esports", "blue", "Free", "You are just getting to know the app, your child plays a little, and you keep an eye on the time yourself."],
    ["workspace_premium", "purple", "Pro for Mitti Games", "Your child has finished the first levels, you need a time limit or you don't want ads."],
    ["extension", "green", "Pro for both apps", "Your child plays and also watches videos in Mitti GO. Together it costs less than two separate Pro plans."]
  ],
  startH: "How to get Pro",
  start: [["Open the parent area", "Tap Profile and enter the PIN"], ["Sign in with Google", "Pro belongs to the account and comes back on a new phone"], ["Try it for 7 days", "Free, with no payment and no auto-renewal"], ["Choose a period", "1, 3, 6 or 12 months, for one app or both"]],
  endedH: "What happens when Pro ends",
  ended: ["Progress, stars and drawings stay on the device", "The first 15 levels of each game and the whole Alphabet keep working", "Levels from 16 on and the other pictures close until you renew", "The time limit stops, and apps you closed open again", "With more than 5 devices, the ones linked last get no new settings but keep the old ones"],
  faq: [
    ["Do I have to pay to play?", "No. All games for your child's age are free: the first 15 levels of each and the whole Alphabet. You don't need an account for that."],
    ["How do the 7 free days work?", "Pro turns on for 7 days in both Mitti Games and Mitti GO. You need to sign in with Google. You can try it once per account and phone. Nothing is charged, and afterwards you are back on the free plan."],
    ["I already have Pro in Mitti GO. Do I pay again?", "If your Pro covers both apps, it already works here. If it is for Mitti GO only, change the subscription there to “Both apps”. You don't need a second one."],
    ["Do promo codes work?", "Yes. Enter the code in the parent area. It can open Pro in both apps or in one, and the app shows at once what it gives."],
    ["Will my child see the prices?", "No. Prices and buying are in the parent area behind the PIN. The only place your child may meet the word Pro is a locked picture in Drawing, and there is no price there."],
    ["How do I cancel a subscription?", "In Google Play, in the subscriptions section. Deleting the app or the account does not cancel it."],
    ["When will I be able to buy Pro?", "After Mitti Games comes out on Google Play."]
  ],
  allGames: "See all games"
}
};
