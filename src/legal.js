/* Legal pages: /{lang}/privacy/ (Privacy Policy) and /{lang}/terms/ (Terms of Use), UZ / RU / EN.
   Written from what the Mitti GO app really does (app repo docs/APP_AND_BUSINESS_LOGIC.md §18, docs/BACKEND_MVP.md §1.3, §5)
   and the YouTube API Services / Google Play requirements (app repo docs/PROGRESS.md B4).
   Russian is the master copy. A section is { id, h, body }: a string in body is a paragraph, an array is a bullet list.
   {{PRIVACY}} {{TERMS}} {{FAQ}} {{PRICING}} {{HOME}} → the page in the same language; {{CONTACTS}} → the contact list below. */

/* The owner of the service. Fill in the real details; an empty field is left out of the pages (never invent them).
   Until name / inn / address are filled, the pages say the details are given on request. */
const OPERATOR = {
  name: "",     // e.g. the full legal name of the company or the individual entrepreneur
  inn: "",      // tax ID (ИНН / STIR)
  address: "",  // legal address
  email: "support@mitti-go.uz"  // privacy and support e-mail — a mailbox at ahost.uz (owner, 2026-11-07)
};

/* Public contacts the app already shows (app repo core/data/support/SupportConfig.kt). */
const CONTACTS = { telegram: "mitti_go", instagram: "mitti_go", website: "mitti-go.uz" };

const UPDATED = "2026-11-08";

const YT_TERMS = "https://www.youtube.com/t/terms";
const G_PRIVACY = "https://policies.google.com/privacy";
const G_PERMISSIONS = "https://myaccount.google.com/permissions";
const PLAY_SUBS = "https://play.google.com/store/account/subscriptions";
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

/* ================================================================ privacy */
const privacy = {
ru: {
  title: "Политика конфиденциальности Mitti GO",
  desc: "Какие данные собирает и не собирает Mitti GO: история просмотров ребёнка остаётся на телефоне, аккаунт Google необязателен, без рекламы и сторонней аналитики. Плеер YouTube, оплата, удаление данных.",
  crumb: "Политика конфиденциальности", eyebrow: "Документы", h1: "Политика конфиденциальности",
  lede: "Mitti GO сделан так, чтобы о ребёнке не собиралось ничего. Здесь честно и по пунктам: что остаётся на телефоне, что получает наш сервер и зачем.",
  updated: "Действует с", toc: "Содержание",
  sections: [
    { id: "about", h: "1. О чём этот документ", body: [
      "Mitti GO — приложение для родителей (Android, iOS, Android TV). Родитель выбирает каналы и плейлисты YouTube, а ребёнок смотрит только их в простом детском интерфейсе. Политика описывает, как обрабатываются данные в приложении Mitti GO и на сайте mitti-go.uz.",
      "Пользуясь приложением, вы соглашаетесь с этой политикой и с {{TERMS}}. Политика составлена в соответствии с Законом Республики Узбекистан «О персональных данных», а также с правилами Google Play, App Store и YouTube API Services."
    ]},
    { id: "short", h: "2. Коротко о главном", body: [[
      "О ребёнке мы ничего не собираем: у ребёнка нет профиля — ни имени, ни фото, ни возраста.",
      "Что смотрел ребёнок, его прогресс, поиск и экранное время хранятся только на устройстве и никуда не отправляются.",
      "PIN не покидает устройство и надёжно защищён.",
      "Аккаунт Google необязателен. Он нужен только для восстановления PIN, Pro и связанных устройств.",
      "В приложении нет рекламы Mitti GO, сторонней аналитики и рекламных идентификаторов. Мы не продаём данные."
    ]]},
    { id: "device", h: "3. Что хранится только на устройстве", body: [
      "Эти данные создаются и хранятся на вашем телефоне, планшете или телевизоре. Наш сервер их не получает:",
      [
        "разрешённые каналы и плейлисты, скрытые плейлисты, «Избранное» и настройки (язык, тема, Shorts, автовоспроизведение);",
        "история просмотров, прогресс видео и «Досмотреть», поиск ребёнка;",
        "экранное время: сколько ребёнок смотрел сегодня, лимит и время сна;",
        "PIN и счётчик неверных попыток — в защищённом хранилище устройства."
      ],
      "Удаление приложения удаляет эти данные. Из резервной копии устройства PIN и данные защиты не восстанавливаются."
    ]},
    { id: "server", h: "4. Что получает наш сервер", body: [
      "Сервер Mitti GO нужен, чтобы получать общедоступные данные YouTube, проверять тариф и (по желанию) подключать аккаунт. Он получает:",
      [
        "<b>Анонимный идентификатор установки</b> — случайный ключ, по которому сервер ограничивает частоту запросов. Он не связан с вашим аккаунтом и не содержит данных об устройстве.",
        "<b>Запросы к YouTube</b> — идентификаторы общедоступных каналов, плейлистов и видео, а также текст поиска, когда родитель ищет канал. Эти запросы не связаны с аккаунтом.",
        "<b>Аккаунт Google (если вы его подключили)</b> — идентификатор Google, адрес почты и имя, когда аккаунт создан и когда был последний вход, а также какую редакцию Условий использования и Политики конфиденциальности вы приняли и когда.",
        "<b>Тариф и промокоды</b> — статус Pro и срок его действия, активации промокодов и пробного периода. Чтобы один промокод или пробный период нельзя было использовать повторно, хранится отметка о его использовании для аккаунта и устройства. Отметка о пробном периоде хранится в виде хешей и остаётся после удаления аккаунта, чтобы пробный период нельзя было получить снова.",
        "<b>Обращения в поддержку (если вы пишете нам из приложения)</b> — номер обращения, адрес почты вашего аккаунта Google (на него придёт ответ), тема и текст, ваш тариф и активированные промокоды, а если вы оставили галочку — версия приложения, платформа и режим работы, и о каком устройстве речь (название, модель, телефон родителя или детское). Письма, которые вы пишете на наши адреса почты, хранятся в почтовом ящике Mitti GO.",
        "<b>IP-адрес</b> — сервер видит его при каждом запросе и использует только в оперативной памяти, чтобы ограничить частоту входа, привязки устройств, промокодов и регистраций. В базе данных IP-адрес не сохраняется.",
        "<b>Устройства аккаунта (если вы подключили аккаунт)</b> — каждый телефон родителя, на котором выполнен вход в аккаунт, и каждое подключённое детское устройство записываются как отдельное устройство: роль (телефон родителя или детское устройство), название, модель и версия системы (например, «Samsung Galaxy A15 · Android 14»), платформа, когда устройство подключили и когда оно последний раз обращалось к серверу, а также случайный ключ устройства — только в виде хеша. По этим записям считаются устройства в тарифе и строится список «Устройства» в приложении. Ключ создаётся самим приложением, не связан с рекламными и системными идентификаторами и ничего не говорит о том, что смотрит ребёнок.",
        "<b>Связанные устройства (если вы их используете)</b> — настройки семьи, которые нужно передать на детское устройство (разрешённые каналы и плейлисты, скрытые плейлисты, «Избранное», настройки Shorts и воспроизведения, экранное время каждого устройства), ключ доступа детского устройства и одноразовый код привязки, который действует 10 минут."
      ],
      "Сервер никогда не получает историю просмотров, прогресс, поиск ребёнка, использование экранного времени, PIN и что-либо введённое ребёнком."
    ]},
    { id: "youtube", h: "5. YouTube и сервисы Google", body: [
      "Mitti GO использует YouTube API Services. Видео воспроизводятся в официальном плеере YouTube (домен youtube-nocookie.com) без изменений: YouTube сам показывает в плеере свой логотип, субтитры и рекламу.",
      "Плеер YouTube и Google могут сохранять на устройстве файлы cookie и похожие данные и обрабатывать сведения о воспроизведении по своим правилам. Подробнее — в " + a(G_PRIVACY, "Политике конфиденциальности Google") + ". Пользуясь Mitti GO, вы также соглашаетесь с " + a(YT_TERMS, "Условиями использования YouTube") + ".",
      "Вход через Google обрабатывается Google. Отозвать у Mitti GO доступ к аккаунту можно на странице " + a(G_PERMISSIONS, "«Сторонние приложения» в аккаунте Google") + ". Mitti GO не получает доступ к вашему каналу, подпискам и истории YouTube.",
      "Ссылки из плеера на другие сайты ребёнок открыть не может: сначала нужен PIN родителя."
    ]},
    { id: "payments", h: "6. Оплата", body: [
      "Подписку Pro оформляют через Google Play (и App Store, когда приложение там появится). Оплату принимает магазин. Mitti GO получает только сведения о покупке и сроке подписки. Данные карты мы не видим и не храним.",
      "Промокоды можно приобрести у Mitti GO по договору. Для такой покупки мы обрабатываем данные, которые нужны по договору и для бухгалтерского и налогового учёта: название и реквизиты покупателя, контактное лицо, сведения об оплате. Эти документы хранятся столько, сколько требует законодательство Республики Узбекистан."
    ]},
    { id: "children", h: "7. Дети", body: [
      "Mitti GO — приложение для родителей. Его устанавливает и настраивает взрослый, а ребёнок только смотрит то, что разрешил родитель. Ребёнок не создаёт аккаунт и не вводит личные данные. Поиск в детской части работает на устройстве и не отправляется в сеть.",
      "Покупки, вход в аккаунт, внешние ссылки и раздел для родителей защищены PIN. Если вы считаете, что мы получили данные ребёнка по ошибке, напишите нам — мы удалим их."
    ]},
    { id: "purposes", h: "8. Зачем мы обрабатываем данные", body: [[
      "чтобы приложение работало: показывало разрешённые видео и обновляло каналы;",
      "чтобы восстановить PIN и подключить Pro к аккаунту;",
      "чтобы передавать настройки на связанные детские устройства;",
      "чтобы считать устройства в тарифе и показывать вам, где выполнен вход и какие детские устройства подключены;",
      "чтобы отвечать на обращения в поддержку;",
      "чтобы защищать сервис от злоупотреблений: ограничивать частоту запросов и повторное использование кодов и пробного периода;",
      "чтобы хранить подтверждение того, что вы приняли Условия использования и Политику конфиденциальности;",
      "чтобы выполнять требования закона: учёт платежей по договорам и налоги."
    ]]},
    { id: "share", h: "9. Кому передаются данные", body: [
      "Мы не продаём и не сдаём данные в аренду. Данные получают только те, без кого сервис не работает:",
      [
        "Google — вход через Google, YouTube API Services, Google Play;",
        "Apple — App Store, когда приложение там появится;",
        "хостинг-провайдер в Республике Узбекистан, на серверах которого работает Mitti GO и находятся наши почтовые ящики;",
        "государственные органы — только когда этого требует закон."
      ],
      "Сервер Mitti GO и его резервные копии находятся в Республике Узбекистан: персональные данные хранятся на территории Узбекистана, как требует статья 27¹ Закона «О персональных данных». За границу их передают только Google и Apple — в той мере, в какой это нужно для входа через Google, YouTube и магазинов приложений."
    ]},
    { id: "retention", h: "10. Сколько хранятся данные", body: [[
      "аккаунт — пока вы его не удалите;",
      "токены входа — не дольше 60 дней после последнего использования;",
      "общедоступные данные YouTube — удаляются, если их не обновляли 30 дней;",
      "запись о телефоне родителя — пока вы не выйдете из аккаунта на этом телефоне (или в списке «Устройства»); телефон, которым не пользовались 60 дней, перестаёт занимать место в тарифе;",
      "запись о детском устройстве — пока вы его не отключите или не удалите аккаунт;",
      "сведения о промокоде — до конца срока его действия;",
      "отметка о пробном периоде (хеши) — бессрочно, чтобы его нельзя было получить повторно;",
      "обращения в поддержку — пока они нужны, чтобы ответить и решить вопрос; по вашей просьбе удаляем раньше;",
      "документы по договорам и платежам — столько, сколько требует законодательство Республики Узбекистан."
    ]]},
    { id: "rights", h: "11. Ваши права и удаление данных", body: [
      "Вы можете узнать, какие данные о вас мы храним, исправить или удалить их и отозвать согласие. Для этого напишите нам — контакты ниже.",
      "<b>Как удалить данные:</b>",
      [
        "аккаунт: в приложении «Профиль» → «Аккаунт» → «Удалить аккаунт» — аккаунт, токены, устройства аккаунта и настройки семьи удаляются с сервера, связанные устройства отключаются. Остаются отметка о пробном периоде (в виде хешей) и обращения в поддержку — их удалим по вашей просьбе;",
        "данные на устройстве: удалите приложение;",
        "подписку отменяют в магазине: " + a(PLAY_SUBS, "Google Play → Подписки") + ". Удаление аккаунта не отменяет подписку в магазине."
      ]
    ]},
    { id: "security", h: "12. Безопасность", body: [
      "Мы защищаем данные организационными и техническими мерами: соединение с сервером зашифровано, ключи доступа и коды защищены, PIN не покидает устройство. Экраны для родителей не попадают в снимки переключателя приложений. Если мы узнаем об утечке, которая касается вас, мы сообщим об этом."
    ]},
    { id: "changes", h: "13. Изменения", body: [
      "Мы обновляем политику, когда меняется приложение. Дата вверху страницы показывает, с какого дня действует текущая редакция. О существенных изменениях сообщим в приложении или на сайте."
    ]},
    { id: "contacts", h: "14. Контакты", body: ["{{CONTACTS}}"] }
  ]
},

uz: {
  title: "Mitti GO maxfiylik siyosati",
  desc: "Mitti GO qanday ma’lumotlarni to‘playdi va to‘plamaydi: bolaning tomosha tarixi telefonda qoladi, Google akkaunti majburiy emas, reklama va uchinchi tomon analitikasi yo‘q. YouTube pleyeri, to‘lov, ma’lumotlarni o‘chirish.",
  crumb: "Maxfiylik siyosati", eyebrow: "Hujjatlar", h1: "Maxfiylik siyosati",
  lede: "Mitti GO bola haqida hech narsa to‘planmaydigan qilib yaratilgan. Bu yerda bandma-band: telefonda nima qoladi, serverimiz nimani oladi va nima uchun.",
  updated: "Amal qiladi", toc: "Mundarija",
  sections: [
    { id: "about", h: "1. Hujjat nima haqida", body: [
      "Mitti GO — ota-onalar uchun ilova (Android, iOS, Android TV). Ota-ona YouTube kanallari va pleylistlarini tanlaydi, bola esa oddiy bolalar interfeysida faqat ularni tomosha qiladi. Siyosat Mitti GO ilovasi va mitti-go.uz saytida ma’lumotlar qanday qayta ishlanishini tushuntiradi.",
      "Ilovadan foydalanib, siz ushbu siyosat va {{TERMS}} bilan rozilik bildirasiz. Siyosat O‘zbekiston Respublikasining «Shaxsga doir ma’lumotlar to‘g‘risida»gi Qonuni hamda Google Play, App Store va YouTube API Services qoidalariga muvofiq tuzilgan."
    ]},
    { id: "short", h: "2. Qisqacha", body: [[
      "Bola haqida hech narsa to‘plamaymiz: bolaning profili yo‘q — na ismi, na surati, na yoshi.",
      "Bola nimani ko‘rgani, tomosha davomi, qidiruvi va ekran vaqti faqat qurilmada saqlanadi va hech qayerga yuborilmaydi.",
      "PIN qurilmadan chiqmaydi va ishonchli himoyalangan.",
      "Google akkaunti majburiy emas. U faqat PINni tiklash, Pro va bog‘langan qurilmalar uchun kerak.",
      "Ilovada Mitti GO reklamasi, uchinchi tomon analitikasi va reklama identifikatorlari yo‘q. Biz ma’lumotlarni sotmaymiz."
    ]]},
    { id: "device", h: "3. Faqat qurilmada saqlanadigan ma’lumotlar", body: [
      "Bu ma’lumotlar telefon, planshet yoki televizoringizda yaratiladi va saqlanadi. Serverimiz ularni olmaydi:",
      [
        "ruxsat berilgan kanal va pleylistlar, yashirilgan pleylistlar, «Sevimlilar» va sozlamalar (til, mavzu, Shorts, avtomatik ijro);",
        "tomosha tarixi, video davomi va «Davom ettirish», bolaning qidiruvi;",
        "ekran vaqti: bola bugun qancha ko‘rgani, limit va uyqu vaqti;",
        "PIN va noto‘g‘ri urinishlar hisoblagichi — qurilmaning himoyalangan xotirasida."
      ],
      "Ilovani o‘chirish bu ma’lumotlarni o‘chiradi. PIN va himoya ma’lumotlari qurilmaning zaxira nusxasidan tiklanmaydi."
    ]},
    { id: "server", h: "4. Serverimiz nimani oladi", body: [
      "Mitti GO serveri YouTube’ning ochiq ma’lumotlarini olish, tarifni tekshirish va (xohlasangiz) akkauntni ulash uchun kerak. U quyidagilarni oladi:",
      [
        "<b>O‘rnatishning anonim identifikatori</b> — server so‘rovlar tezligini cheklaydigan tasodifiy kalit. U akkauntingizga bog‘lanmagan va qurilma haqida ma’lumotga ega emas.",
        "<b>YouTube so‘rovlari</b> — ochiq kanallar, pleylistlar va videolar identifikatorlari hamda ota-ona kanal qidirganda qidiruv matni. Bu so‘rovlar akkauntga bog‘lanmagan.",
        "<b>Google akkaunti (agar ulagan bo‘lsangiz)</b> — Google identifikatori, elektron pochta manzili va ism, akkaunt qachon yaratilgani va oxirgi marta qachon kirilgani, shuningdek Foydalanish shartlari va Maxfiylik siyosatining qaysi tahririni va qachon qabul qilganingiz.",
        "<b>Tarif va promokodlar</b> — Pro holati va amal qilish muddati, promokod va sinov muddati faollashtirilishi. Bitta promokod yoki sinov muddatidan qayta foydalanib bo‘lmasligi uchun akkaunt va qurilma uchun undan foydalanilgani haqidagi belgi saqlanadi. Sinov muddati haqidagi belgi xesh ko‘rinishida saqlanadi va sinov muddatini qayta olib bo‘lmasligi uchun akkaunt o‘chirilgandan keyin ham qoladi.",
        "<b>Qo‘llab-quvvatlashga murojaatlar (agar ilovadan bizga yozsangiz)</b> — murojaat raqami, Google akkauntingizning elektron pochta manzili (javob shunga keladi), mavzu va matn, tarifingiz va faollashtirilgan promokodlar, belgini qoldirgan bo‘lsangiz — ilova versiyasi, platforma va ish rejimi, hamda gap qaysi qurilma haqida ekani (nomi, modeli, ota-ona telefoni yoki bola qurilmasi). Bizning pochta manzillarimizga yozgan xatlaringiz Mitti GO pochta qutisida saqlanadi.",
        "<b>IP-manzil</b> — server uni har bir so‘rovda ko‘radi va faqat tezkor xotirada kirish, qurilmalarni bog‘lash, promokodlar va ro‘yxatdan o‘tish tezligini cheklash uchun ishlatadi. IP-manzil ma’lumotlar bazasida saqlanmaydi.",
        "<b>Akkaunt qurilmalari (agar akkaunt ulagan bo‘lsangiz)</b> — akkauntga kirilgan har bir ota-ona telefoni va ulangan har bir bola qurilmasi alohida qurilma sifatida yoziladi: roli (ota-ona telefoni yoki bola qurilmasi), nomi, modeli va tizim versiyasi (masalan, «Samsung Galaxy A15 · Android 14»), platformasi, qurilma qachon ulangani va serverga oxirgi marta qachon murojaat qilgani, shuningdek qurilmaning tasodifiy kaliti — faqat xesh ko‘rinishida. Bu yozuvlar bo‘yicha tarifdagi qurilmalar hisoblanadi va ilovadagi «Qurilmalar» ro‘yxati tuziladi. Kalitni ilovaning o‘zi yaratadi, u reklama va tizim identifikatorlariga bog‘lanmagan va bola nimani ko‘rishi haqida hech narsa aytmaydi.",
        "<b>Bog‘langan qurilmalar (agar foydalansangiz)</b> — bola qurilmasiga yetkazilishi kerak bo‘lgan oila sozlamalari (ruxsat berilgan kanal va pleylistlar, yashirilgan pleylistlar, «Sevimlilar», Shorts va ijro sozlamalari, har bir qurilmaning ekran vaqti), bola qurilmasining kirish kaliti va 10 daqiqa amal qiladigan bir martalik bog‘lash kodi."
      ],
      "Server hech qachon tomosha tarixi, davomi, bolaning qidiruvi, ekran vaqtidan foydalanish, PIN va bola kiritgan biror narsani olmaydi."
    ]},
    { id: "youtube", h: "5. YouTube va Google xizmatlari", body: [
      "Mitti GO YouTube API Services’dan foydalanadi. Videolar YouTube’ning rasmiy pleyerida (youtube-nocookie.com domeni) o‘zgarishsiz ijro etiladi: pleyerda YouTube o‘z logotipi, subtitrlari va reklamasini o‘zi ko‘rsatadi.",
      "YouTube pleyeri va Google qurilmada cookie fayllari va shunga o‘xshash ma’lumotlarni saqlashi hamda ijro haqidagi ma’lumotlarni o‘z qoidalari bo‘yicha qayta ishlashi mumkin — batafsil " + a(G_PRIVACY, "Google maxfiylik siyosatida") + ". Mitti GO’dan foydalanib, siz " + a(YT_TERMS, "YouTube foydalanish shartlariga") + " ham rozilik bildirasiz.",
      "Google orqali kirishni Google qayta ishlaydi. Mitti GO’ning akkauntingizga kirish huquqini " + a(G_PERMISSIONS, "Google akkauntidagi «Uchinchi tomon ilovalari»") + " sahifasida bekor qilish mumkin. Mitti GO YouTube kanalingiz, obunalaringiz va tarixingizga kira olmaydi.",
      "Bola pleyerdan boshqa saytlarga havolalarni ocha olmaydi: avval ota-onaning PIN kodi kerak."
    ]},
    { id: "payments", h: "6. To‘lov", body: [
      "Pro obunasi Google Play orqali (ilova App Store’da paydo bo‘lganda — u yerda ham) rasmiylashtiriladi. To‘lovni do‘kon qabul qiladi, Mitti GO faqat xarid va obuna muddati haqidagi ma’lumotni oladi. Karta ma’lumotlarini biz ko‘rmaymiz va saqlamaymiz.",
      "Promokodlarni Mitti GO’dan shartnoma asosida sotib olish mumkin. Bunday xarid uchun shartnoma, buxgalteriya va soliq hisobi talab qiladigan ma’lumotlarni qayta ishlaymiz: xaridorning nomi va rekvizitlari, aloqa uchun shaxs, to‘lov haqidagi ma’lumotlar. Bu hujjatlar O‘zbekiston Respublikasi qonunchiligi talab qilgan muddat davomida saqlanadi."
    ]},
    { id: "children", h: "7. Bolalar", body: [
      "Mitti GO — ota-onalar uchun ilova. Uni kattalar o‘rnatadi va sozlaydi, bola esa faqat ota-ona ruxsat bergan narsani ko‘radi. Bola akkaunt yaratmaydi va shaxsiy ma’lumot kiritmaydi. Bolalar qismidagi qidiruv qurilmada ishlaydi va tarmoqqa yuborilmaydi.",
      "Xaridlar, akkauntga kirish, tashqi havolalar va ota-onalar bo‘limi PIN bilan himoyalangan. Agar bola ma’lumotlarini xato bilan olgan deb hisoblasangiz, bizga yozing — o‘chirib tashlaymiz."
    ]},
    { id: "purposes", h: "8. Ma’lumotlarni nima uchun qayta ishlaymiz", body: [[
      "ilova ishlashi uchun: ruxsat berilgan videolarni ko‘rsatish va kanallarni yangilash;",
      "PINni tiklash va Pro’ni akkauntga ulash uchun;",
      "sozlamalarni bog‘langan bola qurilmalariga yetkazish uchun;",
      "tarifdagi qurilmalarni hisoblash va sizga qayerda akkauntga kirilgani hamda qaysi bola qurilmalari ulanganini ko‘rsatish uchun;",
      "qo‘llab-quvvatlashga murojaatlarga javob berish uchun;",
      "xizmatni suiiste’moldan himoya qilish uchun: so‘rovlar tezligini, kodlar va sinov muddatidan qayta foydalanishni cheklash;",
      "Foydalanish shartlari va Maxfiylik siyosatini qabul qilganingiz tasdig‘ini saqlash uchun;",
      "qonun talablarini bajarish uchun: shartnomalar bo‘yicha to‘lovlar hisobi va soliqlar."
    ]]},
    { id: "share", h: "9. Ma’lumotlar kimga beriladi", body: [
      "Biz ma’lumotlarni sotmaymiz va ijaraga bermaymiz. Ma’lumotlarni faqat xizmat ularsiz ishlay olmaydiganlar oladi:",
      [
        "Google — Google orqali kirish, YouTube API Services, Google Play;",
        "Apple — ilova App Store’da paydo bo‘lganda;",
        "Mitti GO serverlari ishlaydigan va pochta qutilarimiz joylashgan O‘zbekiston Respublikasidagi xosting provayderi;",
        "davlat organlari — faqat qonun talab qilganda."
      ],
      "Mitti GO serveri va uning zaxira nusxalari O‘zbekiston Respublikasida joylashgan: shaxsga doir ma’lumotlar «Shaxsga doir ma’lumotlar to‘g‘risida»gi Qonunning 27¹-moddasi talabiga ko‘ra O‘zbekiston hududida saqlanadi. Ular chet elga faqat Google va Apple’ga — Google orqali kirish, YouTube va ilova do‘konlari uchun zarur bo‘lgan darajada beriladi."
    ]},
    { id: "retention", h: "10. Ma’lumotlar qancha saqlanadi", body: [[
      "akkaunt — uni o‘chirguningizcha;",
      "kirish tokenlari — oxirgi foydalanishdan keyin 60 kundan ko‘p emas;",
      "YouTube’ning ochiq ma’lumotlari — 30 kun yangilanmasa o‘chiriladi;",
      "ota-ona telefoni haqidagi yozuv — shu telefonda (yoki «Qurilmalar» ro‘yxatida) akkauntdan chiqquningizcha; 60 kun foydalanilmagan telefon tarifdagi o‘rinni egallashni to‘xtatadi;",
      "bola qurilmasi haqidagi yozuv — uni uzguningizcha yoki akkauntni o‘chirguningizcha;",
      "promokod haqidagi ma’lumot — uning amal qilish muddati tugaguncha;",
      "sinov muddati haqidagi belgi (xeshlar) — muddatsiz, uni qayta olib bo‘lmasligi uchun;",
      "qo‘llab-quvvatlashga murojaatlar — javob berish va masalani hal qilish uchun kerak bo‘lguncha; so‘rovingiz bo‘yicha oldinroq o‘chiramiz;",
      "shartnoma va to‘lov hujjatlari — O‘zbekiston Respublikasi qonunchiligi talab qilgan muddat davomida."
    ]]},
    { id: "rights", h: "11. Huquqlaringiz va ma’lumotlarni o‘chirish", body: [
      "Siz haqingizda qanday ma’lumotlar saqlanayotganini bilish, ularni tuzatish yoki o‘chirish va roziligingizni qaytarib olish huquqiga egasiz. Buning uchun bizga yozing — aloqa ma’lumotlari quyida.",
      "<b>Ma’lumotlarni qanday o‘chirish mumkin:</b>",
      [
        "akkaunt: ilovada «Profil» → «Akkaunt» → «Akkauntni o‘chirish» — akkaunt, tokenlar, akkaunt qurilmalari va oila sozlamalari serverdan o‘chiriladi, bog‘langan qurilmalar uziladi. Sinov muddati haqidagi belgi (xesh ko‘rinishida) va qo‘llab-quvvatlashga murojaatlar qoladi — so‘rovingiz bo‘yicha ularni o‘chiramiz;",
        "qurilmadagi ma’lumotlar: ilovani o‘chiring;",
        "obuna do‘konda bekor qilinadi: " + a(PLAY_SUBS, "Google Play → Obunalar") + ". Akkauntni o‘chirish do‘kondagi obunani bekor qilmaydi."
      ]
    ]},
    { id: "security", h: "12. Xavfsizlik", body: [
      "Ma’lumotlarni tashkiliy va texnik choralar bilan himoya qilamiz: server bilan aloqa shifrlangan, kirish kalitlari va kodlar himoyalangan, PIN qurilmadan chiqmaydi. Ota-onalar ekranlari ilovalar almashtirgichi suratlariga tushmaydi. Agar sizga tegishli ma’lumotlar sizib chiqqanini bilsak, sizga xabar beramiz."
    ]},
    { id: "changes", h: "13. O‘zgarishlar", body: [
      "Ilova o‘zgarganda siyosatni yangilaymiz. Sahifa tepasidagi sana amaldagi tahrir qaysi kundan kuchga kirganini ko‘rsatadi. Muhim o‘zgarishlar haqida ilovada yoki saytda xabar beramiz."
    ]},
    { id: "contacts", h: "14. Aloqa", body: ["{{CONTACTS}}"] }
  ]
},

en: {
  title: "Mitti GO Privacy Policy",
  desc: "What Mitti GO does and doesn't collect: your child's watch history stays on the phone, a Google account is optional, no ads and no third-party analytics. The YouTube player, payments, data deletion.",
  crumb: "Privacy Policy", eyebrow: "Legal", h1: "Privacy Policy",
  lede: "Mitti GO is built so that nothing is collected about your child. Here it is, point by point: what stays on the phone, what our server receives and why.",
  updated: "Effective from", toc: "Contents",
  sections: [
    { id: "about", h: "1. What this document covers", body: [
      "Mitti GO is an app for parents (Android, iOS, Android TV). The parent chooses YouTube channels and playlists, and the child watches only those in a simple kids' interface. This policy explains how data is handled in the Mitti GO app and on the mitti-go.uz website.",
      "By using the app you agree to this policy and to the {{TERMS}}. The policy follows the Law of the Republic of Uzbekistan “On Personal Data” and the rules of Google Play, the App Store and the YouTube API Services."
    ]},
    { id: "short", h: "2. In short", body: [[
      "We collect nothing about your child: the child has no profile — no name, photo or age.",
      "What the child watched, their progress, searches and screen time stay on the device and are never sent anywhere.",
      "The PIN never leaves the device and is well protected.",
      "A Google account is optional. It is needed only for PIN recovery, Pro and linked devices.",
      "The app has no ads of its own, no third-party analytics and no advertising IDs. We don't sell data."
    ]]},
    { id: "device", h: "3. What stays on the device only", body: [
      "This data is created and kept on your phone, tablet or TV. Our server never receives it:",
      [
        "allowed channels and playlists, hidden playlists, Favorites and settings (language, theme, Shorts, autoplay);",
        "watch history, video progress and “Keep watching”, the child's searches;",
        "screen time: how long the child watched today, the limit and bedtime;",
        "the PIN and the wrong-attempt counter — in the device's secure storage."
      ],
      "Uninstalling the app deletes this data. The PIN and security data are not restored from a device backup."
    ]},
    { id: "server", h: "4. What our server receives", body: [
      "The Mitti GO server fetches public YouTube data, checks your plan and, if you want, connects an account. It receives:",
      [
        "<b>An anonymous install ID</b> — a random key the server uses to limit how often requests are made. It is not linked to your account and contains no device data.",
        "<b>YouTube requests</b> — IDs of public channels, playlists and videos, and the search text when a parent looks for a channel. These requests are not linked to an account.",
        "<b>Your Google account (if you connect it)</b> — your Google ID, e-mail address and name, when the account was created and when you last signed in, and which edition of the Terms of Use and Privacy Policy you accepted and when.",
        "<b>Plan and promo codes</b> — your Pro status and its end date, promo-code and trial activations. So that a code or the trial can't be used twice, a mark that it was used is kept for the account and the device. The trial mark is kept as hashes and stays after the account is deleted, so the trial can't be taken again.",
        "<b>Support requests (if you write to us from the app)</b> — the request number, your Google account's e-mail address (the reply goes there), the topic and text, your plan and activated promo codes, and, if you leave the box ticked, the app version, platform and mode and which device it is about (name, model, parent phone or child device). Letters you send to our e-mail addresses are kept in the Mitti GO mailbox.",
        "<b>IP address</b> — the server sees it with every request and uses it only in memory to limit how often sign-ins, device linking, promo codes and registrations can be tried. The IP address is not stored in the database.",
        "<b>Your account's devices (if you connect an account)</b> — every parent phone signed in with the account and every linked child device is recorded as a separate device: its role (parent phone or child device), name, model and system version (for example, “Samsung Galaxy A15 · Android 14”), platform, when it was added and when it last contacted the server, and a random device key — stored only as a hash. These records are used to count the devices in your plan and to build the Devices list in the app. The key is made by the app itself, is not linked to advertising or system identifiers and says nothing about what the child watches.",
        "<b>Linked devices (if you use them)</b> — the family settings that have to reach the child's device (allowed channels and playlists, hidden playlists, Favorites, Shorts and playback settings, each device's screen time), the child device's access key and a one-time linking code valid for 10 minutes."
      ],
      "The server never receives watch history, progress, the child's searches, screen-time usage, the PIN or anything the child types."
    ]},
    { id: "youtube", h: "5. YouTube and Google services", body: [
      "Mitti GO uses the YouTube API Services. Videos play in YouTube's official player (youtube-nocookie.com), unchanged: YouTube itself shows its logo, captions and ads in the player.",
      "The YouTube player and Google may store cookies and similar data on the device and process playback information under their own rules — see the " + a(G_PRIVACY, "Google Privacy Policy") + ". By using Mitti GO you also agree to the " + a(YT_TERMS, "YouTube Terms of Service") + ".",
      "Sign-in with Google is handled by Google. You can remove Mitti GO's access to your account on the " + a(G_PERMISSIONS, "Google account “Third-party apps” page") + ". Mitti GO gets no access to your YouTube channel, subscriptions or history.",
      "The child can't open links from the player to other sites: the parent's PIN is needed first."
    ]},
    { id: "payments", h: "6. Payments", body: [
      "Pro is purchased through Google Play (and the App Store once the app is there). The store takes the payment. Mitti GO receives only the purchase and subscription period; we never see or store card details.",
      "Promo codes can be bought from Mitti GO under an agreement. For such a purchase we process what the agreement and accounting and tax records require: the buyer's name and details, a contact person and payment information. These records are kept as long as the law of the Republic of Uzbekistan requires."
    ]},
    { id: "children", h: "7. Children", body: [
      "Mitti GO is an app for parents. An adult installs and sets it up; the child only watches what the parent allowed. The child creates no account and enters no personal data. Search in the kids' area runs on the device and is not sent over the network.",
      "Purchases, sign-in, external links and the parent area are protected by the PIN. If you believe we received a child's data by mistake, write to us and we will delete it."
    ]},
    { id: "purposes", h: "8. Why we process data", body: [[
      "to make the app work: show allowed videos and refresh channels;",
      "to recover the PIN and link Pro to an account;",
      "to pass settings to linked child devices;",
      "to count the devices in your plan and show you where you are signed in and which child devices are linked;",
      "to answer support requests;",
      "to protect the service from abuse: rate limits and one-time use of codes and the trial;",
      "to keep a record that you accepted the Terms of Use and Privacy Policy;",
      "to meet legal duties: records of payments under agreements and taxes."
    ]]},
    { id: "share", h: "9. Who receives data", body: [
      "We don't sell or rent data. Data goes only to those the service can't run without:",
      [
        "Google — Sign-in with Google, the YouTube API Services, Google Play;",
        "Apple — the App Store, once the app is there;",
        "the hosting provider in the Republic of Uzbekistan whose servers run Mitti GO and hold our mailboxes;",
        "public authorities — only when the law requires it."
      ],
      "The Mitti GO server and its backups are in the Republic of Uzbekistan: personal data is stored on the territory of Uzbekistan, as Article 27¹ of the Law “On Personal Data” requires. It goes abroad only to Google and Apple, as far as Sign-in with Google, YouTube and the app stores need it."
    ]},
    { id: "retention", h: "10. How long data is kept", body: [[
      "your account — until you delete it;",
      "sign-in tokens — no longer than 60 days after last use;",
      "public YouTube data — deleted if not refreshed for 30 days;",
      "a parent phone's record — until you sign out on that phone (or from the Devices list); a phone unused for 60 days stops taking a place in the plan;",
      "a child device's record — until you unlink it or delete the account;",
      "promo-code records — until the code's validity ends;",
      "the trial mark (hashes) — without a time limit, so the trial can't be taken again;",
      "support requests — as long as they are needed to answer and solve the issue; we delete them earlier on request;",
      "agreement and payment records — as long as the law of the Republic of Uzbekistan requires."
    ]]},
    { id: "rights", h: "11. Your rights and deleting data", body: [
      "You can ask what data we hold about you, correct or delete it, and withdraw your consent. Write to us — the contacts are below.",
      "<b>How to delete data:</b>",
      [
        "your account: in the app, Profile → Account → Delete account — the account, tokens, the account's devices and the family settings are deleted from the server and linked devices are disconnected. The trial mark (as hashes) and support requests stay — we delete them on request;",
        "data on the device: uninstall the app;",
        "a subscription is cancelled in the store: " + a(PLAY_SUBS, "Google Play → Subscriptions") + ". Deleting the account doesn't cancel a store subscription."
      ]
    ]},
    { id: "security", h: "12. Security", body: [
      "We protect data with organisational and technical measures: the connection to the server is encrypted, access keys and codes are protected, and the PIN never leaves the device. Parent screens are kept out of the app-switcher snapshots. If we learn of a breach that affects you, we will tell you."
    ]},
    { id: "changes", h: "13. Changes", body: [
      "We update this policy when the app changes. The date at the top shows when the current version took effect. We'll tell you about significant changes in the app or on the website."
    ]},
    { id: "contacts", h: "14. Contacts", body: ["{{CONTACTS}}"] }
  ]
}
};

/* ================================================================ terms */
const terms = {
ru: {
  title: "Условия использования Mitti GO",
  desc: "Условия использования Mitti GO: как работает приложение, обязанности родителя, тарифы Free и Pro, оплата через Google Play, промокоды по договору, налоги и ответственность.",
  crumb: "Условия использования", eyebrow: "Документы", h1: "Условия использования",
  lede: "Правила, по которым работает Mitti GO: что делает приложение, за что отвечает родитель и как устроены Pro, оплата и промокоды.",
  updated: "Действует с", toc: "Содержание",
  sections: [
    { id: "accept", h: "1. Принятие условий", body: [
      "Эти условия — соглашение между вами и Mitti GO об использовании приложения Mitti GO и сайта mitti-go.uz. Устанавливая или используя приложение, вы принимаете эти условия и {{PRIVACY}}. Если вы не согласны, не пользуйтесь приложением.",
      "Пользоваться Mitti GO и принимать условия может только взрослый (18 лет и старше) — родитель, законный представитель или другой взрослый, который настраивает приложение для ребёнка."
    ]},
    { id: "service", h: "2. Что такое Mitti GO", body: [
      "Mitti GO — приложение для родителей. Оно показывает ребёнку видео YouTube только с тех каналов и плейлистов, которые разрешил родитель: целый канал или отдельные плейлисты. Отдельные видео не добавляются. Раздел для родителей защищён PIN, а в детской части нет комментариев, лайков, подписок и выходов на YouTube.",
      "Mitti GO — не YouTube и не сервис Google. Приложение не связано с Google LLC и не одобрено ею. YouTube — товарный знак Google LLC."
    ]},
    { id: "youtube", h: "3. Видео YouTube", body: [
      "Видео принадлежат их авторам и показываются через YouTube API Services в официальном плеере YouTube. Mitti GO не хранит и не изменяет видео. Пользуясь Mitti GO, вы соглашаетесь с " + a(YT_TERMS, "Условиями использования YouTube") + " и " + a(G_PRIVACY, "Политикой конфиденциальности Google") + ".",
      "YouTube может показывать в плеере свою рекламу. Mitti GO её не скрывает и не меняет. Видео может стать недоступным по решению автора или YouTube, например если автор запретил показ в других приложениях. Тогда Mitti GO его просто не показывает.",
      "Mitti GO не проверяет каждое видео и не отвечает за его содержание. Вы сами решаете, какие каналы и плейлисты разрешить ребёнку."
    ]},
    { id: "parent", h: "4. Что делает родитель", body: [[
      "выбирает источники и следит, подходят ли они ребёнку;",
      "держит PIN в секрете и нажимает «Готово», прежде чем отдать устройство ребёнку: открытый раздел для родителей сам не блокируется;",
      "понимает, что экранное время и другие инструменты помогают, но не заменяют присмотр взрослого;",
      "использует приложение только для своей семьи."
    ]]},
    { id: "pin", h: "5. PIN и аккаунт", body: [
      "PIN хранится только на устройстве. Если аккаунт не подключён, забытый PIN можно сбросить только переустановкой приложения — при этом удаляются все настройки на устройстве. С подключённым аккаунтом Google PIN восстанавливается после повторного входа в аккаунт.",
      "Аккаунт Google необязателен для бесплатного тарифа и обязателен для Pro и связанных устройств. Удалить аккаунт можно в приложении: «Профиль» → «Аккаунт»."
    ]},
    { id: "plans", h: "6. Тарифы", body: [
      "<b>Free</b> — бесплатно: до 5 каналов, до 10 отдельных плейлистов и до 3 устройств вместе с телефоном родителя. Защита ребёнка, PIN и все функции безопасности бесплатны всегда.",
      "<b>Pro</b> добавляет больше каналов, плейлистов и устройств, экранное время (дневной лимит, время сна) и раздел «Обучение». Точные значения и цены показаны в приложении и в магазине в момент покупки. Pro привязан к аккаунту Google и сохраняется после переустановки.",
      "<b>Пробный период</b> — 7 дней Pro бесплатно, один раз на аккаунт Google и одно устройство. Он ничего не списывает и не продлевается сам: потом вы просто остаётесь на Free.",
      "<b>Когда Pro заканчивается</b>, ничего не удаляется. В течение 3 дней можно убрать лишнее. После этого всё сверх бесплатных лимитов приостанавливается и снова становится доступным, когда Pro вернётся."
    ]},
    { id: "payments", h: "7. Оплата через магазин", body: [
      "Подписку Pro покупают в приложении через Google Play (и App Store, когда приложение там появится). Оплату принимает магазин: он же продлевает подписку, обрабатывает отмену и возврат денег по своим правилам. Подписка продлевается автоматически, пока вы её не отмените. Отменить её можно в любой момент в " + a(PLAY_SUBS, "Google Play → Подписки") + ": доступ сохраняется до конца оплаченного периода.",
      "Цена показывается в магазине до оплаты в валюте магазина и с налогами, которые магазин применяет в вашей стране. Mitti GO получает выручку от магазина за вычетом его комиссии и сам платит налоги с этого дохода по законодательству Республики Узбекистан."
    ]},
    { id: "promo", h: "8. Промокоды", body: [
      "Промокоды выпускает Mitti GO. Код начинается с «MITTI-» и даёт Pro на срок, указанный при выпуске (например, 1, 3, 6 или 12 месяцев либо бессрочно). Код вводят в приложении — в разделе для родителей, после входа в аккаунт Google.",
      "<b>Покупка по договору.</b> Промокоды можно купить у Mitti GO по договорным ценам — организациям (школам, детским садам, компаниям, партнёрам) и частным лицам. Цена, количество кодов, срок их действия и порядок оплаты указываются в договоре или счёте. Оплата — безналичным переводом на счёт Mitti GO в сумах или другим способом, указанным в договоре. Покупатель получает документы, предусмотренные договором и законодательством (договор, счёт, акт). Mitti GO отражает эти продажи в учёте и уплачивает налоги по Налоговому кодексу Республики Узбекистан. Входит ли НДС в цену — указывается в договоре.",
      "Промокоды не продаются внутри приложения, и приложение не ведёт на сторонние способы оплаты.",
      [
        "один код можно активировать на устройстве один раз; несколько кодов складываются, а бессрочный перекрывает остальные;",
        "у кода может быть последний день активации и лимит активаций;",
        "код нельзя обменять на деньги, кроме случаев, предусмотренных договором или законом;",
        "перепродавать коды без согласия Mitti GO нельзя;",
        "код, полученный обманным путём, может быть отключён."
      ]
    ]},
    { id: "rules", h: "9. Что нельзя делать", body: [[
      "обходить лимиты тарифа, PIN или другие ограничения приложения;",
      "разбирать, изменять и копировать приложение, кроме случаев, которые прямо разрешает закон;",
      "делать автоматические запросы к серверу Mitti GO, перегружать его или пытаться получить чужие данные;",
      "использовать Mitti GO так, что это нарушает закон или правила YouTube."
    ]]},
    { id: "ip", h: "10. Интеллектуальная собственность", body: [
      "Приложение, его дизайн, логотип и маскот Mitti GO принадлежат Mitti GO. Мы даём вам личное неисключительное право пользоваться приложением для своей семьи. Видео и названия каналов принадлежат их владельцам."
    ]},
    { id: "liability", h: "11. Ответственность", body: [
      "Приложение предоставляется «как есть». Мы делаем всё, чтобы Mitti GO работал надёжно, но не гарантируем, что он будет работать без перерывов: многое зависит от YouTube, интернета и магазинов приложений.",
      "В пределах, которые допускает законодательство Республики Узбекистан, Mitti GO не отвечает за содержание видео YouTube, за решения YouTube и Google и за косвенный ущерб. Права потребителя, которые нельзя ограничить по закону, сохраняются."
    ]},
    { id: "end", h: "12. Прекращение", body: [
      "Вы можете в любой момент перестать пользоваться приложением, удалить аккаунт и само приложение. Мы можем ограничить доступ к серверу, если условия нарушаются, например при злоупотреблении промокодами или атаке на сервис."
    ]},
    { id: "law", h: "13. Применимое право и споры", body: [
      "К этим условиям применяется законодательство Республики Узбекистан. Сначала мы стараемся решить спор переговорами — напишите нам. Если договориться не удалось, спор рассматривается в суде по законодательству Республики Узбекистан."
    ]},
    { id: "changes", h: "14. Изменения", body: [
      "Мы можем обновлять условия, когда меняется приложение. Дата вверху страницы показывает, с какого дня действует текущая редакция. О существенных изменениях сообщим в приложении или на сайте. Если вы продолжаете пользоваться приложением, значит, вы согласны с новой редакцией."
    ]},
    { id: "contacts", h: "15. Контакты", body: ["{{CONTACTS}}"] }
  ]
},

uz: {
  title: "Mitti GO foydalanish shartlari",
  desc: "Mitti GO foydalanish shartlari: ilova qanday ishlaydi, ota-onaning vazifalari, Free va Pro tariflari, Google Play orqali to‘lov, shartnoma bo‘yicha promokodlar, soliqlar va javobgarlik.",
  crumb: "Foydalanish shartlari", eyebrow: "Hujjatlar", h1: "Foydalanish shartlari",
  lede: "Mitti GO qaysi qoidalar asosida ishlaydi: ilova nima qiladi, ota-ona nimaga javob beradi, Pro, to‘lov va promokodlar qanday ishlaydi.",
  updated: "Amal qiladi", toc: "Mundarija",
  sections: [
    { id: "accept", h: "1. Shartlarni qabul qilish", body: [
      "Ushbu shartlar — Mitti GO ilovasi va mitti-go.uz saytidan foydalanish bo‘yicha siz bilan Mitti GO o‘rtasidagi kelishuv. Ilovani o‘rnatib yoki undan foydalanib, siz ushbu shartlar va {{PRIVACY}}ni qabul qilasiz. Rozi bo‘lmasangiz, ilovadan foydalanmang.",
      "Mitti GO’dan foydalanish va shartlarni qabul qilish faqat kattalarga (18 yosh va undan katta) ruxsat etiladi — ota-ona, qonuniy vakil yoki ilovani bola uchun sozlayotgan boshqa katta yoshli shaxs."
    ]},
    { id: "service", h: "2. Mitti GO nima", body: [
      "Mitti GO — ota-onalar uchun ilova. U bolaga YouTube videolarini faqat ota-ona ruxsat bergan kanal va pleylistlardan ko‘rsatadi: butun kanal yoki alohida pleylistlar; alohida videolar qo‘shilmaydi. Ota-onalar bo‘limi PIN bilan himoyalangan, bolalar qismida esa izohlar, layklar, obunalar va YouTube’ga chiqish yo‘q.",
      "Mitti GO — YouTube emas va Google xizmati emas. Ilova Google LLC bilan bog‘liq emas va u tomonidan ma’qullanmagan. YouTube — Google LLC’ning savdo belgisi."
    ]},
    { id: "youtube", h: "3. YouTube videolari", body: [
      "Videolar mualliflariga tegishli va YouTube API Services orqali YouTube’ning rasmiy pleyerida ko‘rsatiladi. Mitti GO videolarni saqlamaydi va o‘zgartirmaydi. Mitti GO’dan foydalanib, siz " + a(YT_TERMS, "YouTube foydalanish shartlari") + " va " + a(G_PRIVACY, "Google maxfiylik siyosatiga") + " rozilik bildirasiz.",
      "YouTube pleyerda o‘z reklamasini ko‘rsatishi mumkin, Mitti GO uni yashirmaydi va o‘zgartirmaydi. Video muallif yoki YouTube qarori bilan mavjud bo‘lmay qolishi mumkin (masalan, muallif boshqa ilovalarda ko‘rsatishni taqiqlagan bo‘lsa) — bunda Mitti GO uni shunchaki ko‘rsatmaydi.",
      "Mitti GO har bir videoni tekshirmaydi va uning mazmuni uchun javob bermaydi. Bolaga qaysi kanal va pleylistlarga ruxsat berishni o‘zingiz hal qilasiz."
    ]},
    { id: "parent", h: "4. Ota-onaning vazifalari", body: [[
      "manbalarni tanlaydi va ular bolaga mosligini kuzatadi;",
      "PINni sir saqlaydi va qurilmani bolaga berishdan oldin «Tayyor» tugmasini bosadi — ochiq qolgan ota-onalar bo‘limi o‘zi qulflanmaydi;",
      "ekran vaqti va boshqa vositalar yordam berishini, lekin kattalar nazoratini almashtirmasligini tushunadi;",
      "ilovadan faqat o‘z oilasi uchun foydalanadi."
    ]]},
    { id: "pin", h: "5. PIN va akkaunt", body: [
      "PIN faqat qurilmada saqlanadi. Akkaunt ulanmagan bo‘lsa, unutilgan PINni faqat ilovani qayta o‘rnatib tiklash mumkin — bunda qurilmadagi barcha sozlamalar o‘chadi. Google akkaunti ulangan bo‘lsa, PIN akkauntga qayta kirgandan so‘ng tiklanadi.",
      "Google akkaunti bepul tarifda majburiy emas, Pro va bog‘langan qurilmalar uchun esa majburiy. Akkauntni ilovada o‘chirish mumkin: «Profil» → «Akkaunt»."
    ]},
    { id: "plans", h: "6. Tariflar", body: [
      "<b>Free</b> — bepul: 5 tagacha kanal, 10 tagacha alohida pleylist va ota-ona telefoni bilan birga 3 tagacha qurilma. Bolani himoya qilish, PIN va barcha xavfsizlik funksiyalari doim bepul.",
      "<b>Pro</b> ko‘proq kanal, pleylist va qurilma, ekran vaqti (kunlik limit, uyqu vaqti) va «Ta’lim» bo‘limini qo‘shadi. Aniq qiymatlar va narxlar xarid paytida ilovada va do‘konda ko‘rsatiladi. Pro Google akkauntiga bog‘lanadi va qayta o‘rnatishdan keyin ham saqlanadi.",
      "<b>Sinov muddati</b> — 7 kunlik bepul Pro, Google akkaunti va qurilma uchun bir marta. Hech narsa yechilmaydi va o‘zi uzaytirilmaydi: keyin shunchaki Free’da qolasiz.",
      "<b>Pro tugaganda</b> hech narsa o‘chirilmaydi. 3 kun ichida keraksizini olib tashlash mumkin, shundan so‘ng bepul limitlardan ortiqcha hamma narsa to‘xtatiladi va Pro qaytganda yana ochiladi."
    ]},
    { id: "payments", h: "7. Do‘kon orqali to‘lov", body: [
      "Pro obunasi ilovada Google Play orqali (ilova App Store’da paydo bo‘lganda — u yerda ham) sotib olinadi. To‘lovni do‘kon qabul qiladi, obunani uzaytiradi, bekor qilish va pulni qaytarishni o‘z qoidalari bo‘yicha amalga oshiradi. Obuna bekor qilinmaguncha avtomatik uzaytiriladi. Uni istalgan vaqtda " + a(PLAY_SUBS, "Google Play → Obunalar") + " bo‘limida bekor qilish mumkin — kirish to‘langan davr oxirigacha saqlanadi.",
      "Narx to‘lovdan oldin do‘konda, do‘kon valyutasida va do‘kon mamlakatingizda qo‘llaydigan soliqlar bilan ko‘rsatiladi. Mitti GO do‘kondan uning komissiyasi chegirilgan tushumni oladi va bu daromaddan O‘zbekiston Respublikasi qonunchiligiga muvofiq soliq to‘laydi."
    ]},
    { id: "promo", h: "8. Promokodlar", body: [
      "Promokodlarni Mitti GO chiqaradi. Kod «MITTI-» bilan boshlanadi va chiqarilganda belgilangan muddatga (masalan, 1, 3, 6 yoki 12 oyga yoki muddatsiz) Pro beradi. Kod ilovada, ota-onalar bo‘limida, Google akkauntiga kirgandan keyin kiritiladi.",
      "<b>Shartnoma bo‘yicha xarid.</b> Promokodlarni Mitti GO’dan kelishilgan narxlarda sotib olish mumkin — tashkilotlar (maktablar, bog‘chalar, kompaniyalar, hamkorlar) va jismoniy shaxslar uchun. Narx, kodlar soni, amal qilish muddati va to‘lov tartibi shartnoma yoki hisob-fakturada ko‘rsatiladi. To‘lov Mitti GO hisobiga so‘mda pul o‘tkazish yo‘li bilan yoki shartnomada ko‘rsatilgan boshqa usulda amalga oshiriladi. Xaridor shartnoma va qonunchilikda nazarda tutilgan hujjatlarni (shartnoma, hisob-faktura, dalolatnoma) oladi. Mitti GO bu savdolarni hisobda aks ettiradi va O‘zbekiston Respublikasi Soliq kodeksiga muvofiq soliqlarni to‘laydi; QQS narxga kiritilgan-kiritilmagani shartnomada ko‘rsatiladi.",
      "Promokodlar ilova ichida sotilmaydi va ilova boshqa to‘lov usullariga yo‘naltirmaydi.",
      [
        "bitta kodni qurilmada bir marta faollashtirish mumkin; bir nechta kod qo‘shiladi, muddatsiz kod esa qolganlarini qoplaydi;",
        "kodning oxirgi faollashtirish kuni va faollashtirishlar limiti bo‘lishi mumkin;",
        "shartnoma yoki qonunda nazarda tutilgan hollardan tashqari kodni pulga almashtirib bo‘lmaydi;",
        "Mitti GO roziligisiz kodlarni qayta sotish mumkin emas;",
        "aldov yo‘li bilan olingan kod o‘chirib qo‘yilishi mumkin."
      ]
    ]},
    { id: "rules", h: "9. Nima qilish mumkin emas", body: [[
      "tarif limitlari, PIN yoki ilovaning boshqa cheklovlarini chetlab o‘tish;",
      "qonun bevosita ruxsat bergan hollardan tashqari ilovani qismlarga ajratish, o‘zgartirish va nusxalash;",
      "Mitti GO serveriga avtomatik so‘rovlar yuborish, uni haddan tashqari yuklash yoki boshqalarning ma’lumotlarini olishga urinish;",
      "Mitti GO’dan qonun yoki YouTube qoidalarini buzadigan tarzda foydalanish."
    ]]},
    { id: "ip", h: "10. Intellektual mulk", body: [
      "Ilova, uning dizayni, Mitti GO logotipi va maskoti Mitti GO’ga tegishli. Biz sizga ilovadan oilangiz uchun foydalanish bo‘yicha shaxsiy, mutlaq bo‘lmagan huquq beramiz. Videolar va kanal nomlari ularning egalariga tegishli."
    ]},
    { id: "liability", h: "11. Javobgarlik", body: [
      "Ilova «boricha» taqdim etiladi. Mitti GO ishonchli ishlashi uchun hamma narsani qilamiz, lekin uzilishsiz ishlashini kafolatlay olmaymiz: ko‘p narsa YouTube, internet va ilovalar do‘konlariga bog‘liq.",
      "O‘zbekiston Respublikasi qonunchiligi yo‘l qo‘ygan doirada Mitti GO YouTube videolari mazmuni, YouTube va Google qarorlari hamda bilvosita zarar uchun javob bermaydi. Qonunga ko‘ra cheklab bo‘lmaydigan iste’molchi huquqlari saqlanib qoladi."
    ]},
    { id: "end", h: "12. Foydalanishni to‘xtatish", body: [
      "Istalgan vaqtda ilovadan foydalanishni to‘xtatishingiz, akkaunt va ilovaning o‘zini o‘chirishingiz mumkin. Shartlar buzilganda, masalan promokodlar suiiste’mol qilinganda yoki xizmatga hujum bo‘lganda, biz serverga kirishni cheklashimiz mumkin."
    ]},
    { id: "law", h: "13. Qo‘llaniladigan huquq va nizolar", body: [
      "Ushbu shartlarga O‘zbekiston Respublikasi qonunchiligi qo‘llaniladi. Avval nizoni muzokaralar yo‘li bilan hal qilishga harakat qilamiz — bizga yozing. Kelishib bo‘lmasa, nizo O‘zbekiston Respublikasi qonunchiligiga muvofiq sudda ko‘riladi."
    ]},
    { id: "changes", h: "14. O‘zgarishlar", body: [
      "Ilova o‘zgarganda shartlarni yangilashimiz mumkin. Sahifa tepasidagi sana amaldagi tahrir qaysi kundan kuchga kirganini ko‘rsatadi. Muhim o‘zgarishlar haqida ilovada yoki saytda xabar beramiz. Ilovadan foydalanishda davom etsangiz, yangi tahrirga rozi bo‘lasiz."
    ]},
    { id: "contacts", h: "15. Aloqa", body: ["{{CONTACTS}}"] }
  ]
},

en: {
  title: "Mitti GO Terms of Use",
  desc: "Mitti GO Terms of Use: how the app works, the parent's part, the Free and Pro plans, payment through Google Play, promo codes under an agreement, taxes and liability.",
  crumb: "Terms of Use", eyebrow: "Legal", h1: "Terms of Use",
  lede: "The rules Mitti GO works by: what the app does, what the parent is responsible for, and how Pro, payments and promo codes work.",
  updated: "Effective from", toc: "Contents",
  sections: [
    { id: "accept", h: "1. Accepting these terms", body: [
      "These terms are an agreement between you and Mitti GO on using the Mitti GO app and the mitti-go.uz website. By installing or using the app you accept these terms and the {{PRIVACY}}. If you don't agree, don't use the app.",
      "Only an adult (18 or older) may use Mitti GO and accept these terms — a parent, legal guardian or another adult who sets the app up for a child."
    ]},
    { id: "service", h: "2. What Mitti GO is", body: [
      "Mitti GO is an app for parents. It shows the child YouTube videos only from the channels and playlists the parent allowed — a whole channel or single playlists; single videos can't be added. The parent area is protected by a PIN, and the kids' area has no comments, likes, subscriptions or ways out to YouTube.",
      "Mitti GO is not YouTube and not a Google service. It is not affiliated with or endorsed by Google LLC. YouTube is a trademark of Google LLC."
    ]},
    { id: "youtube", h: "3. YouTube videos", body: [
      "Videos belong to their creators and are shown through the YouTube API Services in YouTube's official player. Mitti GO doesn't store or change videos. By using Mitti GO you agree to the " + a(YT_TERMS, "YouTube Terms of Service") + " and the " + a(G_PRIVACY, "Google Privacy Policy") + ".",
      "YouTube may show its own ads in the player; Mitti GO doesn't hide or change them. A video may become unavailable by the creator's or YouTube's decision (for example, if the creator turned off playback in other apps) — Mitti GO then simply doesn't show it.",
      "Mitti GO doesn't review every video and isn't responsible for its content. You decide which channels and playlists to allow."
    ]},
    { id: "parent", h: "4. The parent's part", body: [[
      "choose the sources and check that they suit your child;",
      "keep the PIN secret and press Done before handing the device to the child — an open parent area doesn't lock by itself;",
      "remember that screen time and other tools help but don't replace adult supervision;",
      "use the app only for your own family."
    ]]},
    { id: "pin", h: "5. PIN and account", body: [
      "The PIN is stored only on the device. Without a connected account, a forgotten PIN can only be reset by reinstalling the app, which deletes all settings on the device. With a connected Google account the PIN is recovered after signing in again.",
      "A Google account is optional on Free and required for Pro and linked devices. You can delete the account in the app: Profile → Account."
    ]},
    { id: "plans", h: "6. Plans", body: [
      "<b>Free</b> costs nothing: up to 5 channels, up to 10 separate playlists and up to 3 devices including the parent's phone. Child protection, the PIN and every security feature are always free.",
      "<b>Pro</b> adds more channels, playlists and devices, Screen Time (daily limit, bedtime) and Learning. The exact numbers and prices are shown in the app and in the store at the time of purchase. Pro belongs to the Google account and survives a reinstall.",
      "<b>The trial</b> — 7 days of Pro for free, once per Google account and per device. Nothing is charged and nothing renews: afterwards you simply stay on Free.",
      "<b>When Pro ends</b>, nothing is deleted. For 3 days you can remove what you don't need; after that, everything above the Free limits is paused and comes back when Pro returns."
    ]},
    { id: "payments", h: "7. Paying through the store", body: [
      "Pro is bought in the app through Google Play (and the App Store once the app is there). The store takes the payment, renews the subscription and handles cancellations and refunds under its own rules. The subscription renews automatically until you cancel it. You can cancel any time in " + a(PLAY_SUBS, "Google Play → Subscriptions") + "; access stays until the end of the paid period.",
      "The price is shown in the store before you pay, in the store's currency and with the taxes the store applies in your country. Mitti GO receives the proceeds from the store minus its fee and pays tax on that income under the law of the Republic of Uzbekistan."
    ]},
    { id: "promo", h: "8. Promo codes", body: [
      "Promo codes are issued by Mitti GO. A code starts with “MITTI-” and gives Pro for the period set when it was issued (for example 1, 3, 6 or 12 months, or for good). It is entered in the app, in the parent area, after signing in with Google.",
      "<b>Buying under an agreement.</b> Promo codes can be bought from Mitti GO at agreed prices — by organisations (schools, kindergartens, companies, partners) and by individuals. The price, number of codes, their validity and how to pay are set out in the agreement or invoice. Payment is by bank transfer to Mitti GO's account in Uzbek soums, or another way stated in the agreement. The buyer receives the documents the agreement and the law provide for (agreement, invoice, act of acceptance). Mitti GO records these sales and pays taxes under the Tax Code of the Republic of Uzbekistan; whether VAT is included in the price is stated in the agreement.",
      "Promo codes are not sold inside the app, and the app doesn't send you to other ways of paying.",
      [
        "a code can be activated once per device; several codes add up, and a code “for good” covers the rest;",
        "a code may have a last activation day and an activation limit;",
        "a code can't be exchanged for money except where the agreement or the law provides for it;",
        "codes may not be resold without Mitti GO's consent;",
        "a code obtained by fraud may be switched off."
      ]
    ]},
    { id: "rules", h: "9. What you may not do", body: [[
      "get around plan limits, the PIN or other restrictions of the app;",
      "decompile, modify or copy the app, except where the law expressly allows it;",
      "send automated requests to the Mitti GO server, overload it or try to get other people's data;",
      "use Mitti GO in a way that breaks the law or YouTube's rules."
    ]]},
    { id: "ip", h: "10. Intellectual property", body: [
      "The app, its design, the Mitti GO logo and mascot belong to Mitti GO. We give you a personal, non-exclusive right to use the app for your family. Videos and channel names belong to their owners."
    ]},
    { id: "liability", h: "11. Liability", body: [
      "The app is provided “as is”. We do our best to keep Mitti GO reliable, but we can't promise it will work without interruption: a lot depends on YouTube, the internet and the app stores.",
      "To the extent the law of the Republic of Uzbekistan allows, Mitti GO is not liable for the content of YouTube videos, for decisions of YouTube and Google, or for indirect loss. Consumer rights that the law doesn't allow to be limited stay in force."
    ]},
    { id: "end", h: "12. Ending use", body: [
      "You can stop using the app, delete your account and the app at any time. We may limit access to the server if these terms are broken, for example when promo codes are abused or the service is attacked."
    ]},
    { id: "law", h: "13. Governing law and disputes", body: [
      "These terms are governed by the law of the Republic of Uzbekistan. We first try to settle a dispute by talking — write to us. If that doesn't work, the dispute goes to court under the law of the Republic of Uzbekistan."
    ]},
    { id: "changes", h: "14. Changes", body: [
      "We may update these terms when the app changes. The date at the top shows when the current version took effect. We'll tell you about significant changes in the app or on the website. If you keep using the app, you accept the new version."
    ]},
    { id: "contacts", h: "15. Contacts", body: ["{{CONTACTS}}"] }
  ]
}
};

/* ================================================================ Mitti Games: privacy and terms
   Documents of their own (owner's brief, 2026-12-16) at /{lang}/games/privacy/ and /{lang}/games/terms/, with their own edition
   date, so a change here never asks Mitti GO parents to accept again. OPERATOR, CONTACTS and the section format are shared.
   Ads: the app has none yet. When it gets them, rewrite the "ads" section (network, what it receives, link to its policy),
   add the network to "share" and raise GAMES_UPDATED. Analytics in the app: describe it in "server" before the release.
   {{DELETE}} → /{lang}/delete-account/ */
const GAMES_UPDATED = "2026-12-24";

/* A section that reads the same in both apps, taken from the Mitti GO document: the company there is "Mitti". */
const named = x => Array.isArray(x) ? x.map(named) : x.replace(/Mitti GO/g, "Mitti");
const shared = (doc, l, id, edit = b => b) => {
  const s = doc[l].sections.find(x => x.id === id);
  return { id, h: s.h, body: edit(named(s.body)) };
};
/* the rules without the last line, which is about YouTube */
const noYouTubeRule = ([list]) => [list.slice(0, -1).map((s, i, all) => i === all.length - 1 ? s.replace(/;$/, ".") : s)];

const gamesPrivacy = {
ru: {
  title: "Политика конфиденциальности Mitti Games",
  desc: "Какие данные обрабатывает Mitti Games: прогресс и время игры остаются на устройстве, профиля у ребёнка нет, аккаунт Google необязателен. Реклама, оплата, удаление данных.",
  crumb: "Политика конфиденциальности", eyebrow: "Документы", h1: "Политика конфиденциальности Mitti Games",
  lede: "Mitti Games — игры для детей, поэтому данных мы берём как можно меньше. Здесь по пунктам: что остаётся на устройстве, что получает наш сервер и зачем.",
  updated: "Действует с", toc: "Содержание",
  sections: [
    { id: "about", h: "1. О чём этот документ", body: [
      "Политика описывает, как обрабатываются данные в приложении Mitti Games и в разделе Mitti Games на сайте mitti-go.uz. У приложения Mitti GO своя политика. Документ составлен в соответствии с Законом Республики Узбекистан «О персональных данных» и правилами Google Play."
    ]},
    { id: "short", h: "2. Коротко о главном", body: [[
      "У ребёнка нет профиля: мы не спрашиваем имя, фото и дату рождения.",
      "Прогресс в играх и время игры хранятся только на устройстве.",
      "Аккаунт Google необязателен, его подключает родитель.",
      "Приложение не запрашивает микрофон, камеру, геолокацию и контакты.",
      "Мы не продаём данные."
    ]]},
    { id: "device", h: "3. Что хранится только на устройстве", body: [
      [
        "выбранный возраст (например, 4–6 лет), язык, звук, скрытые игры, настройки экранного времени — если вы не управляете этим устройством со своего телефона (об этом в пункте 4);",
        "уровни, звёзды и время игры;",
        "PIN, если вы его включили, и счётчик неверных попыток — в защищённом хранилище."
      ],
      "Удаление приложения удаляет эти данные."
    ]},
    { id: "server", h: "4. Что получает наш сервер", body: [
      [
        "<b>Запрос цен.</b> Приложение запрашивает общий список цен Pro. Сведений о семье в этом запросе нет.",
        "<b>Аккаунт Google, если вы его подключили:</b> идентификатор Google, адрес почты, имя, даты создания и последнего входа, принятая редакция документов. Аккаунт общий с Mitti GO.",
        "<b>Устройства детей, если вы управляете ими со своего телефона:</b> модель и платформа устройства, название, которое вы ему дали, выбранная возрастная группа, включённые и скрытые игры, лимит времени на день, закрыто ли приложение, дата подключения и последнего обращения к серверу. О вашем телефоне хранятся модель, платформа, название и эти даты. Если вы не подключаете устройства, этих данных у нас нет.",
        "<b>Тариф:</b> статус Pro, для каких он приложений и до какого числа, активации промокодов и пробного периода, история изменений Pro. Отметка о пробном периоде хранится в виде хешей и остаётся после удаления аккаунта, чтобы период нельзя было получить повторно.",
        "<b>Обращения в поддержку, если вы нам пишете:</b> ваш адрес и текст обращения.",
        "<b>IP-адрес:</b> сервер видит его при каждом запросе и использует, чтобы ограничить частоту запросов. В базе данных он не сохраняется."
      ],
      "Прогресс, время игры, рисунки и PIN сервер не получает никогда. Возрастную группу он получает, только если вы подключили устройство ребёнка."
    ]},
    { id: "ads", h: "5. Реклама", body: [
      "В текущей версии рекламы нет, рекламных библиотек в приложении тоже нет. Если в бесплатной версии появится реклама, мы заранее обновим этот раздел и назовём рекламную сеть."
    ]},
    { id: "children", h: "6. Дети", body: [
      "Игры рассчитаны на детей 2–10 лет, а устанавливает и настраивает приложение взрослый. Ребёнок не создаёт аккаунт и не вводит личные данные. В детской части нет чатов, покупок, входа в аккаунт и внешних ссылок, размещённых нами. Если вы считаете, что мы по ошибке получили данные ребёнка, напишите нам, и мы их удалим."
    ]},
    { id: "payments", h: "7. Оплата", body: [
      "Pro покупает взрослый через Google Play. Оплату принимает магазин. Мы получаем только сведения о покупке и сроке. Данные карты мы не видим и не храним."
    ]},
    { id: "purposes", h: "8. Зачем мы обрабатываем данные", body: [
      "Чтобы подключить Pro и восстановить PIN, передавать ваши настройки на устройства детей и считать устройства в тарифе, отвечать на обращения, защищать сервис от злоупотреблений, хранить подтверждение принятых документов и выполнять требования закона."
    ]},
    { id: "share", h: "9. Кому передаются данные", body: [[
      "Google — для входа и оплаты через Google Play;",
      "хостинг-провайдеру в Республике Узбекистан, где работает наш сервер;",
      "государственным органам — только по требованию закона."
    ]]},
    { id: "retention", h: "10. Сколько хранятся данные", body: [[
      "аккаунт — пока вы его не удалите;",
      "данные об устройстве ребёнка — пока вы его не отключите или не удалите аккаунт;",
      "запись об удалённом аккаунте и история Pro (почта, имя, даты, срок оставшегося Pro) — 5 лет после удаления, чтобы вернуть оставшийся Pro при повторном входе и разбирать обращения;",
      "обращения — пока нужны для ответа, по вашей просьбе удалим раньше;",
      "отметка о пробном периоде — бессрочно, в виде хешей;",
      "документы по платежам — сколько требует закон."
    ]]},
    { id: "rights", h: "11. Ваши права и удаление данных", body: [
      "Вы можете узнать, какие данные о вас мы храним, исправить их, удалить или отозвать согласие. Как удалить аккаунт, написано на странице {{DELETE}}. Данные на устройстве удаляются вместе с приложением."
    ]},
    { id: "security", h: "12. Безопасность", body: [
      "Мы защищаем данные организационными и техническими мерами: соединение с сервером зашифровано, ключи доступа и коды защищены, PIN не покидает устройство. Если мы узнаем об утечке, которая касается вас, мы сообщим об этом."
    ]},
    shared(privacy, "ru", "changes"), shared(privacy, "ru", "contacts")
  ]
},

uz: {
  title: "Mitti Games maxfiylik siyosati",
  desc: "Mitti Games qanday ma’lumotlarni qayta ishlaydi: natijalar va o‘yin vaqti qurilmada qoladi, bolaning profili yo‘q, Google akkaunti majburiy emas. Reklama, to‘lov, ma’lumotlarni o‘chirish.",
  crumb: "Maxfiylik siyosati", eyebrow: "Hujjatlar", h1: "Mitti Games maxfiylik siyosati",
  lede: "Mitti Games — bolalar uchun o‘yinlar, shuning uchun imkon qadar kam ma’lumot olamiz. Bu yerda bandma-band: qurilmada nima qoladi, serverimiz nimani oladi va nima uchun.",
  updated: "Amal qiladi", toc: "Mundarija",
  sections: [
    { id: "about", h: "1. Hujjat nima haqida", body: [
      "Siyosat Mitti Games ilovasida va mitti-go.uz saytining Mitti Games bo‘limida ma’lumotlar qanday qayta ishlanishini tushuntiradi. Mitti GO ilovasining o‘z siyosati bor. Hujjat O‘zbekiston Respublikasining «Shaxsga doir ma’lumotlar to‘g‘risida»gi Qonuni va Google Play qoidalariga muvofiq tuzilgan."
    ]},
    { id: "short", h: "2. Qisqacha", body: [[
      "Bolaning profili yo‘q: ism, surat va tug‘ilgan sanani so‘ramaymiz.",
      "O‘yinlardagi natijalar va o‘yin vaqti faqat qurilmada saqlanadi.",
      "Google akkaunti majburiy emas, uni ota-ona ulaydi.",
      "Ilova mikrofon, kamera, joylashuv va kontaktlarga ruxsat so‘ramaydi.",
      "Biz ma’lumotlarni sotmaymiz."
    ]]},
    { id: "device", h: "3. Faqat qurilmada saqlanadigan ma’lumotlar", body: [
      [
        "tanlangan yosh (masalan, 4–6 yosh), til, ovoz, yashirilgan o‘yinlar, ekran vaqti sozlamalari — agar bu qurilmani telefoningizdan boshqarmasangiz (bu haqda 4-bandda);",
        "darajalar, yulduzlar va o‘yin vaqti;",
        "PIN (yoqqan bo‘lsangiz) va noto‘g‘ri urinishlar hisoblagichi — himoyalangan xotirada."
      ],
      "Ilovani o‘chirish bu ma’lumotlarni o‘chiradi."
    ]},
    { id: "server", h: "4. Serverimiz nimani oladi", body: [
      [
        "<b>Narxlar so‘rovi.</b> Ilova Pro narxlarining umumiy ro‘yxatini so‘raydi. Bu so‘rovda oila haqida ma’lumot yo‘q.",
        "<b>Google akkaunti, agar ulagan bo‘lsangiz:</b> Google identifikatori, elektron pochta manzili, ism, akkaunt yaratilgan va oxirgi marta kirilgan sana, hujjatlarning qabul qilingan tahriri. Akkaunt Mitti GO bilan umumiy.",
        "<b>Bolalar qurilmalari, agar ularni telefoningizdan boshqarsangiz:</b> qurilma modeli va platformasi, siz bergan nom, tanlangan yosh guruhi, yoqilgan va yashirilgan o‘yinlar, kunlik vaqt limiti, ilova yopilgan-yopilmagani, ulangan va serverga oxirgi murojaat qilingan sana. Telefoningiz haqida model, platforma, nom va shu sanalar saqlanadi. Qurilma ulamasangiz, bizda bu ma’lumotlar bo‘lmaydi.",
        "<b>Tarif:</b> Pro holati, u qaysi ilovalar uchun va qaysi sanagacha amal qilishi, promokod va sinov muddati faollashtirilishi, Pro o‘zgarishlari tarixi. Sinov muddati haqidagi belgi xesh ko‘rinishida saqlanadi va uni qayta olib bo‘lmasligi uchun akkaunt o‘chirilgandan keyin ham qoladi.",
        "<b>Qo‘llab-quvvatlashga murojaatlar, agar bizga yozsangiz:</b> manzilingiz va murojaat matni.",
        "<b>IP-manzil:</b> server uni har bir so‘rovda ko‘radi va so‘rovlar tezligini cheklash uchun ishlatadi. U ma’lumotlar bazasida saqlanmaydi."
      ],
      "Server natijalar, o‘yin vaqti, rasmlar va PINni hech qachon olmaydi. Yosh guruhini esa faqat bola qurilmasini ulagan bo‘lsangiz oladi."
    ]},
    { id: "ads", h: "5. Reklama", body: [
      "Joriy versiyada reklama yo‘q, ilovada reklama kutubxonalari ham yo‘q. Bepul versiyada reklama paydo bo‘ladigan bo‘lsa, bu bo‘limni oldindan yangilaymiz va reklama tarmog‘ini aytamiz."
    ]},
    { id: "children", h: "6. Bolalar", body: [
      "O‘yinlar 2–10 yoshli bolalarga mo‘ljallangan, ilovani esa kattalar o‘rnatadi va sozlaydi. Bola akkaunt yaratmaydi va shaxsiy ma’lumot kiritmaydi. Bolalar qismida chatlar, xaridlar, akkauntga kirish va biz joylashtirgan tashqi havolalar yo‘q. Agar bola ma’lumotlarini xato bilan olgan deb hisoblasangiz, bizga yozing — o‘chirib tashlaymiz."
    ]},
    { id: "payments", h: "7. To‘lov", body: [
      "Pro’ni katta yoshli shaxs Google Play orqali sotib oladi. To‘lovni do‘kon qabul qiladi. Biz faqat xarid va muddat haqidagi ma’lumotni olamiz. Karta ma’lumotlarini ko‘rmaymiz va saqlamaymiz."
    ]},
    { id: "purposes", h: "8. Ma’lumotlarni nima uchun qayta ishlaymiz", body: [
      "Pro’ni ulash va PINni tiklash, sozlamalaringizni bolalar qurilmalariga yetkazish va tarifdagi qurilmalarni hisoblash, murojaatlarga javob berish, xizmatni suiiste’moldan himoya qilish, hujjatlar qabul qilingani tasdig‘ini saqlash va qonun talablarini bajarish uchun."
    ]},
    { id: "share", h: "9. Ma’lumotlar kimga beriladi", body: [[
      "Google — akkauntga kirish va Google Play orqali to‘lov uchun;",
      "serverimiz ishlaydigan O‘zbekiston Respublikasidagi xosting provayderi;",
      "davlat organlari — faqat qonun talab qilganda."
    ]]},
    { id: "retention", h: "10. Ma’lumotlar qancha saqlanadi", body: [[
      "akkaunt — uni o‘chirguningizcha;",
      "bola qurilmasi haqidagi ma’lumotlar — uni uzguningizcha yoki akkauntni o‘chirguningizcha;",
      "o‘chirilgan akkaunt haqidagi yozuv va Pro tarixi (pochta, ism, sanalar, qolgan Pro muddati) — o‘chirilgandan keyin 5 yil: qayta kirganda qolgan Pro’ni qaytarish va murojaatlarni ko‘rib chiqish uchun;",
      "murojaatlar — javob berish uchun kerak bo‘lguncha, so‘rovingiz bo‘yicha oldinroq o‘chiramiz;",
      "sinov muddati haqidagi belgi — muddatsiz, xesh ko‘rinishida;",
      "to‘lov hujjatlari — qonun talab qilgan muddat davomida."
    ]]},
    { id: "rights", h: "11. Huquqlaringiz va ma’lumotlarni o‘chirish", body: [
      "Siz haqingizda qanday ma’lumotlar saqlanayotganini bilish, ularni tuzatish yoki o‘chirish va roziligingizni qaytarib olish huquqiga egasiz. Akkauntni qanday o‘chirish {{DELETE}} sahifasida yozilgan. Qurilmadagi ma’lumotlar ilova bilan birga o‘chadi."
    ]},
    { id: "security", h: "12. Xavfsizlik", body: [
      "Ma’lumotlarni tashkiliy va texnik choralar bilan himoya qilamiz: server bilan aloqa shifrlangan, kirish kalitlari va kodlar himoyalangan, PIN qurilmadan chiqmaydi. Agar sizga tegishli ma’lumotlar sizib chiqqanini bilsak, sizga xabar beramiz."
    ]},
    shared(privacy, "uz", "changes"), shared(privacy, "uz", "contacts")
  ]
},

en: {
  title: "Mitti Games Privacy Policy",
  desc: "What data Mitti Games handles: progress and play time stay on the device, the child has no profile, a Google account is optional. Ads, payments, deleting data.",
  crumb: "Privacy Policy", eyebrow: "Legal", h1: "Mitti Games Privacy Policy",
  lede: "Mitti Games is made for children, so we take as little data as possible. Here it is, point by point: what stays on the device, what our server receives and why.",
  updated: "Effective from", toc: "Contents",
  sections: [
    { id: "about", h: "1. What this document covers", body: [
      "This policy explains how data is handled in the Mitti Games app and in the Mitti Games section of the mitti-go.uz website. The Mitti GO app has its own policy. The document follows the Law of the Republic of Uzbekistan “On Personal Data” and the rules of Google Play."
    ]},
    { id: "short", h: "2. In short", body: [[
      "The child has no profile: we don't ask for a name, photo or date of birth.",
      "Game progress and play time are kept on the device only.",
      "A Google account is optional, and it is the parent who connects it.",
      "The app doesn't ask for the microphone, camera, location or contacts.",
      "We don't sell data."
    ]]},
    { id: "device", h: "3. What stays on the device only", body: [
      [
        "the chosen age (for example, 4–6), language, sound, hidden games and Screen Time settings — unless you manage this device from your own phone (see section 4);",
        "levels, stars and play time;",
        "the PIN, if you turned it on, and the wrong-attempt counter — in secure storage."
      ],
      "Uninstalling the app deletes this data."
    ]},
    { id: "server", h: "4. What our server receives", body: [
      [
        "<b>A price request.</b> The app asks for the general list of Pro prices. This request contains nothing about your family.",
        "<b>Your Google account, if you connected it:</b> your Google ID, e-mail address, name, the dates the account was created and last signed in, and the edition of the documents you accepted. The account is shared with Mitti GO.",
        "<b>Your children's devices, if you manage them from your phone:</b> the device's model and platform, the name you gave it, the chosen age group, the games turned on and hidden, the daily time limit, whether the app is closed, and the dates it was linked and last contacted the server. For your own phone we keep the model, platform, name and these dates. If you don't link devices, we don't have this data.",
        "<b>Your plan:</b> Pro status, which apps it covers and until when, promo-code and trial activations, and the history of Pro changes. The trial mark is kept as hashes and stays after the account is deleted, so the trial can't be taken again.",
        "<b>Support requests, if you write to us:</b> your address and the text of the request.",
        "<b>IP address:</b> the server sees it with every request and uses it to limit how often requests are made. It is not stored in the database."
      ],
      "The server never receives progress, play time, drawings or the PIN. It receives the age group only if you linked a child's device."
    ]},
    { id: "ads", h: "5. Ads", body: [
      "The current version has no ads, and the app contains no advertising libraries. If ads come to the free version, we will update this section beforehand and name the ad network."
    ]},
    { id: "children", h: "6. Children", body: [
      "The games are made for children aged 2–10, while an adult installs and sets up the app. The child creates no account and enters no personal data. The children's part has no chats, purchases, sign-in or external links placed by us. If you believe we received a child's data by mistake, write to us and we will delete it."
    ]},
    { id: "payments", h: "7. Payments", body: [
      "Pro is bought by an adult through Google Play. The store takes the payment. We receive only the purchase and its period. We never see or store card details."
    ]},
    { id: "purposes", h: "8. Why we process data", body: [
      "To connect Pro and recover the PIN, send your settings to your children's devices and count the devices in your plan, answer requests, protect the service from abuse, keep a record of the documents you accepted and meet legal duties."
    ]},
    { id: "share", h: "9. Who receives data", body: [[
      "Google — for sign-in and payment through Google Play;",
      "the hosting provider in the Republic of Uzbekistan where our server runs;",
      "public authorities — only when the law requires it."
    ]]},
    { id: "retention", h: "10. How long data is kept", body: [[
      "your account — until you delete it;",
      "data about a child's device — until you unlink it or delete the account;",
      "a record of the deleted account and its Pro history (e-mail address, name, dates, how much Pro was left) — 5 years after the deletion, to bring back the remaining Pro if you sign in again and to handle support requests;",
      "support requests — as long as they are needed for a reply; we delete them earlier on request;",
      "the trial mark — without a time limit, as hashes;",
      "payment records — as long as the law requires."
    ]]},
    { id: "rights", h: "11. Your rights and deleting data", body: [
      "You can ask what data we hold about you, correct or delete it, and withdraw your consent. How to delete the account is explained on the {{DELETE}} page. Data on the device is deleted together with the app."
    ]},
    { id: "security", h: "12. Security", body: [
      "We protect data with organisational and technical measures: the connection to the server is encrypted, access keys and codes are protected, and the PIN never leaves the device. If we learn of a breach that affects you, we will tell you."
    ]},
    shared(privacy, "en", "changes"), shared(privacy, "en", "contacts")
  ]
}
};

const gamesTerms = {
ru: {
  title: "Условия использования Mitti Games",
  desc: "Условия использования Mitti Games: что делает приложение и взрослый, PIN и аккаунт, бесплатная версия и Pro, реклама, оплата через Google Play, промокоды.",
  crumb: "Условия использования", eyebrow: "Документы", h1: "Условия использования Mitti Games",
  lede: "Правила, по которым работает Mitti Games: что делает приложение, за что отвечает взрослый и как устроены Pro, реклама и оплата.",
  updated: "Действует с", toc: "Содержание",
  sections: [
    { id: "accept", h: "1. Принятие условий", body: [
      "Эти условия — соглашение между вами и Mitti об использовании приложения Mitti Games. Принимать их может только взрослый (18 лет и старше): родитель, законный представитель или другой взрослый, который настраивает приложение для ребёнка. У приложения Mitti GO свои условия."
    ]},
    { id: "service", h: "2. Что такое Mitti Games", body: [
      "Приложение с короткими развивающими играми для детей 2–10 лет. Уровни зависят от возраста, который выбрал родитель. Игры помогают заниматься, но не заменяют педагога, врача или обучение и не гарантируют результат."
    ]},
    { id: "parent", h: "3. Что делает взрослый", body: [
      "Выбирает возраст и игры, следит за временем игры, держит PIN в секрете, если включил его, и нажимает «Готово», прежде чем отдать устройство ребёнку."
    ]},
    { id: "pin", h: "4. PIN и аккаунт", body: [
      "PIN необязателен и хранится только на устройстве. Если аккаунт не подключён, забытый PIN сбрасывается только переустановкой приложения, при этом прогресс удаляется. Аккаунт Google общий с Mitti GO, он нужен для Pro."
    ]},
    { id: "plans", h: "5. Бесплатная версия и Pro", body: [[
      "<b>Бесплатно:</b> все игры, первые 15 уровней каждой. В бесплатной версии может показываться реклама.",
      "<b>Pro:</b> все уровни, экранное время, без рекламы.",
      "Pro продаётся для одного приложения или для двух сразу. Что входит в покупку и сколько она стоит, показано до оплаты.",
      "<b>Пробный период</b> — 7 дней, один раз на аккаунт Google. Он открывает Pro в обоих приложениях, ничего не списывает и сам не продлевается.",
      "Когда Pro заканчивается, прогресс не удаляется."
    ]]},
    { id: "ads", h: "6. Реклама", body: [
      "Реклама показывается только в бесплатной версии. Она неперсонализированная и отбирается как подходящая для детей. За товары и сайты рекламодателей отвечают сами рекламодатели. О неподходящей рекламе напишите нам."
    ]},
    shared(terms, "ru", "payments", b => b.concat("Подписку отменяют в том магазине, где её оформили. Удаление приложения или аккаунта подписку не отменяет.")),
    shared(terms, "ru", "promo", b => b.concat("Промокод открывает Pro в Mitti Games и Mitti GO.")),
    shared(terms, "ru", "rules", noYouTubeRule),
    { id: "ip", h: "10. Интеллектуальная собственность", body: [
      "Приложение, игры, дизайн и маскот принадлежат Mitti. Часть картинок и звуков создана другими авторами и используется по их лицензиям. Вы получаете личное неисключительное право пользоваться приложением для своей семьи."
    ]},
    { id: "liability", h: "11. Ответственность", body: [
      "Приложение предоставляется «как есть». Права потребителя, которые нельзя ограничить по закону, сохраняются."
    ]},
    shared(terms, "ru", "end"), shared(terms, "ru", "law"), shared(terms, "ru", "changes"), shared(terms, "ru", "contacts")
  ]
},

uz: {
  title: "Mitti Games foydalanish shartlari",
  desc: "Mitti Games foydalanish shartlari: ilova va kattalar nima qiladi, PIN va akkaunt, bepul versiya va Pro, reklama, Google Play orqali to‘lov, promokodlar.",
  crumb: "Foydalanish shartlari", eyebrow: "Hujjatlar", h1: "Mitti Games foydalanish shartlari",
  lede: "Mitti Games qaysi qoidalar asosida ishlaydi: ilova nima qiladi, kattalar nimaga javob beradi, Pro, reklama va to‘lov qanday ishlaydi.",
  updated: "Amal qiladi", toc: "Mundarija",
  sections: [
    { id: "accept", h: "1. Shartlarni qabul qilish", body: [
      "Ushbu shartlar — Mitti Games ilovasidan foydalanish bo‘yicha siz bilan Mitti o‘rtasidagi kelishuv. Ularni faqat kattalar (18 yosh va undan katta) qabul qilishi mumkin: ota-ona, qonuniy vakil yoki ilovani bola uchun sozlayotgan boshqa katta yoshli shaxs. Mitti GO ilovasining o‘z shartlari bor."
    ]},
    { id: "service", h: "2. Mitti Games nima", body: [
      "2–10 yoshli bolalar uchun qisqa rivojlantiruvchi o‘yinlar ilovasi. Darajalar ota-ona tanlagan yoshga bog‘liq. O‘yinlar shug‘ullanishga yordam beradi, lekin pedagog, shifokor yoki ta’lim o‘rnini bosmaydi va natijani kafolatlamaydi."
    ]},
    { id: "parent", h: "3. Kattalar nima qiladi", body: [
      "Yosh va o‘yinlarni tanlaydi, o‘yin vaqtini kuzatadi, PINni yoqqan bo‘lsa, uni sir saqlaydi va qurilmani bolaga berishdan oldin «Tayyor» tugmasini bosadi."
    ]},
    { id: "pin", h: "4. PIN va akkaunt", body: [
      "PIN majburiy emas va faqat qurilmada saqlanadi. Akkaunt ulanmagan bo‘lsa, unutilgan PINni faqat ilovani qayta o‘rnatib tiklash mumkin, bunda natijalar o‘chadi. Google akkaunti Mitti GO bilan umumiy, u Pro uchun kerak."
    ]},
    { id: "plans", h: "5. Bepul versiya va Pro", body: [[
      "<b>Bepul:</b> barcha o‘yinlar, har birining dastlabki 15 ta darajasi. Bepul versiyada reklama ko‘rsatilishi mumkin.",
      "<b>Pro:</b> barcha darajalar, ekran vaqti, reklamasiz.",
      "Pro bitta ilova yoki birdaniga ikkala ilova uchun sotiladi. Xaridga nima kirishi va narxi to‘lovdan oldin ko‘rsatiladi.",
      "<b>Sinov muddati</b> — 7 kun, Google akkaunti uchun bir marta. U ikkala ilovada Pro’ni ochadi, hech narsa yechilmaydi va o‘zi uzaytirilmaydi.",
      "Pro tugaganda natijalar o‘chirilmaydi."
    ]]},
    { id: "ads", h: "6. Reklama", body: [
      "Reklama faqat bepul versiyada ko‘rsatiladi. U shaxsga moslashtirilmagan va bolalarga mosligi bo‘yicha tanlanadi. Reklama beruvchilarning tovarlari va saytlari uchun ularning o‘zlari javob beradi. Nomaqbul reklama haqida bizga yozing."
    ]},
    shared(terms, "uz", "payments", b => b.concat("Obuna qaysi do‘konda rasmiylashtirilgan bo‘lsa, o‘sha do‘konda bekor qilinadi. Ilova yoki akkauntni o‘chirish obunani bekor qilmaydi.")),
    shared(terms, "uz", "promo", b => b.concat("Promokod Mitti Games va Mitti GO’da Pro’ni ochadi.")),
    shared(terms, "uz", "rules", noYouTubeRule),
    { id: "ip", h: "10. Intellektual mulk", body: [
      "Ilova, o‘yinlar, dizayn va maskot Mitti’ga tegishli. Rasm va tovushlarning bir qismi boshqa mualliflar tomonidan yaratilgan va ularning litsenziyalari asosida ishlatiladi. Siz ilovadan oilangiz uchun foydalanish bo‘yicha shaxsiy, mutlaq bo‘lmagan huquqni olasiz."
    ]},
    { id: "liability", h: "11. Javobgarlik", body: [
      "Ilova «boricha» taqdim etiladi. Qonunga ko‘ra cheklab bo‘lmaydigan iste’molchi huquqlari saqlanib qoladi."
    ]},
    shared(terms, "uz", "end"), shared(terms, "uz", "law"), shared(terms, "uz", "changes"), shared(terms, "uz", "contacts")
  ]
},

en: {
  title: "Mitti Games Terms of Use",
  desc: "Mitti Games Terms of Use: what the app and the adult do, the PIN and account, the free version and Pro, ads, payment through Google Play, promo codes.",
  crumb: "Terms of Use", eyebrow: "Legal", h1: "Mitti Games Terms of Use",
  lede: "The rules Mitti Games works by: what the app does, what the adult is responsible for, and how Pro, ads and payments work.",
  updated: "Effective from", toc: "Contents",
  sections: [
    { id: "accept", h: "1. Accepting these terms", body: [
      "These terms are an agreement between you and Mitti on using the Mitti Games app. Only an adult (18 or older) may accept them: a parent, legal guardian or another adult who sets the app up for a child. The Mitti GO app has its own terms."
    ]},
    { id: "service", h: "2. What Mitti Games is", body: [
      "An app with short learning games for children aged 2–10. The levels depend on the age the parent chose. The games help with learning, but they don't replace a teacher, a doctor or schooling and don't guarantee a result."
    ]},
    { id: "parent", h: "3. The adult's part", body: [
      "The adult chooses the age and the games, keeps an eye on play time, keeps the PIN secret if it is on, and presses Done before handing the device to the child."
    ]},
    { id: "pin", h: "4. PIN and account", body: [
      "The PIN is optional and stored only on the device. Without a connected account, a forgotten PIN can only be reset by reinstalling the app, which deletes the progress. The Google account is shared with Mitti GO and is needed for Pro."
    ]},
    { id: "plans", h: "5. The free version and Pro", body: [[
      "<b>Free:</b> all games, the first 15 levels of each. The free version may show ads.",
      "<b>Pro:</b> all levels, Screen Time, no ads.",
      "Pro is sold for one app or for both at once. What a purchase includes and what it costs is shown before you pay.",
      "<b>The trial</b> — 7 days, once per Google account. It opens Pro in both apps, charges nothing and doesn't renew by itself.",
      "When Pro ends, progress is not deleted."
    ]]},
    { id: "ads", h: "6. Ads", body: [
      "Ads are shown only in the free version. They are non-personalised and selected as suitable for children. Advertisers are responsible for their own goods and websites. If you see an unsuitable ad, write to us."
    ]},
    shared(terms, "en", "payments", b => b.concat("A subscription is cancelled in the store where it was taken out. Deleting the app or the account doesn't cancel it.")),
    shared(terms, "en", "promo", b => b.concat("A promo code opens Pro in Mitti Games and Mitti GO.")),
    shared(terms, "en", "rules", noYouTubeRule),
    { id: "ip", h: "10. Intellectual property", body: [
      "The app, the games, the design and the mascot belong to Mitti. Some pictures and sounds were made by other authors and are used under their licences. You get a personal, non-exclusive right to use the app for your family."
    ]},
    { id: "liability", h: "11. Liability", body: [
      "The app is provided “as is”. Consumer rights that the law doesn't allow to be limited stay in force."
    ]},
    shared(terms, "en", "end"), shared(terms, "en", "law"), shared(terms, "en", "changes"), shared(terms, "en", "contacts")
  ]
}
};

/* {{PRIVACY}} / {{TERMS}} in running text, in the grammatical form the sentences above need; contact list labels. */
const LABELS = {
  ru: { PRIVACY: "Политику конфиденциальности", TERMS: "Условиями использования", owner: "Владелец сервиса", inn: "ИНН", address: "Адрес", email: "Почта",
    onRequest: "Реквизиты владельца сервиса сообщаем по запросу — напишите нам по любому из каналов ниже.", reply: "Отвечаем на обращения по данным в течение 30 дней.", DELETE: "«Удаление аккаунта Mitti»" },
  uz: { PRIVACY: "Maxfiylik siyosati", TERMS: "Foydalanish shartlari", owner: "Xizmat egasi", inn: "STIR", address: "Manzil", email: "Pochta",
    onRequest: "Xizmat egasining rekvizitlarini so‘rov bo‘yicha taqdim etamiz — quyidagi istalgan kanal orqali yozing.", reply: "Ma’lumotlar bo‘yicha murojaatlarga 30 kun ichida javob beramiz.", DELETE: "«Mitti akkauntini o‘chirish»" },
  en: { PRIVACY: "Privacy Policy", TERMS: "Terms of Use", owner: "Service owner", inn: "Tax ID", address: "Address", email: "E-mail",
    onRequest: "The service owner's details are available on request — write to us through any of the channels below.", reply: "We answer data requests within 30 days.", DELETE: "“Delete your Mitti account”" }
};

module.exports = { OPERATOR, CONTACTS, UPDATED, GAMES_UPDATED, LABELS, privacy, terms, gamesPrivacy, gamesTerms };
