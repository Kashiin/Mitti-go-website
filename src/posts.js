/*
  Mitti GO blog posts.
  To add a post, copy one object below, give it a new unique `slug` and fill in the fields.
  Newest posts are shown first (sorted by `date`, format YYYY-MM-DD).

  slug    — internal id of the post (also used by the old post.html?p=<slug> links)
  slugs   — public URL per language: /ru/blog/<slugs.ru>/ … (latin letters, digits, dashes)
  seo     — optional { title:{ru,uz,en}, description:{ru,uz,en} }; defaults: "<title> | Mitti GO" and the excerpt
  updated — optional YYYY-MM-DD, used as dateModified (defaults to date)
  imageAlt— optional {ru,uz,en} alt text for the cover (defaults to the title)
  After editing run:  node tools/build.mjs   — it writes the pages, sitemap.xml and the redirects.
  date    — publication date
  icon    — Material Symbols icon name for the cover (https://fonts.google.com/icons)
  color   — cover colour: blue | green | yellow | purple | pink | cyan
  cover   — optional image instead of the icon cover, e.g. "/assets/images/blog/my-post.webp"
  tag, title, excerpt — short texts, one per language (ru / uz / en)
  body    — post text in HTML: <p>, <h2>, <ul><li>, <b>… one per language
  If a language is missing, the Russian version is shown.
*/
/* Building blocks you can use inside `body`:
   <div class="note"><span class="ms">lightbulb</span><p>…</p></div>   — tip box
   <ul class="checklist">…</ul>                                          — list with check marks
   <ol class="steps">…</ol>                                              — numbered steps
   mgChannels(labels, items)                                             — channel cards (see the 3-year-olds post)
   mgFacts([[icon, title, subtitle], …])                                  — row of short facts
   mgIconList([[icon, color, title, text], …], image?)                    — list with icons, optional picture on the right
   mgQ(number, color, title, text, extraHtml?)                            — numbered question card
   mgCompare([badImg, caption], [goodImg, caption])                       — "bad vs good" pictures
   mgPlaylists(title, [[name, count, shown], …], hiddenLabel)             — mini list of a channel's playlists
   mgAges([[age, rule, subtitle, isAllowed], …])                          — age recommendation cards
   mgVs({title, img, items}, {title, img, items})                         — good vs bad, photo + list each
   mgCards([[icon, color, title, text], …])                                — grid of cards with an icon
   mgAlert(title, [[iconImg, label], …], kidImg?)                         — pink "what it can lead to" panel
   mgTodo(title, [[iconImg, title, text], …])                             — green "what you can do" panel
   mgTips(title, [[iconImg, title, text], …])                             — yellow "tips" panel
   mgTags(label, [tag, …])                                                — "good for:" chips
   mgSay([phrase, …])                                                     — English example phrases as speech bubbles
   mgDevices([{cls, icon, title, img, sticker, items:[[isPro, text]], tip:[icon, text]}, …]) — phone / tablet / TV cards
   mgDistance(title, [[icon, label, value, img], …])                      — "recommended distance" row
   mgRow(cls, title, [[iconImg, title, text], …])                         — titled row of small cards (cls: effects | rules)
   mgCallout({title, text, pill, link, href, img?})                      — Mitti GO promo box (img replaces the mascot)
   mgFlow([{title, icon, c, bg, steps:[[icon, text], …]}, …])             — side-by-side "step → step" schemes
   mgToggle({icon, c, title, sub, on, img?})                              — settings switch mock, optional picture
   mgTopChannels([{n, img, age, d, pros:[…]}, …])                         — channel cards: picture, name, age, text, ticks */
function mgChannels(l, items){
  return `<div class="channels">${items.map((c,i)=>`<div class="channel" style="--c:${c.c};--bgc:${c.bg}"><div class="ch-h"><span class="ch-n">${i+1}</span><div><b>${c.n}</b><small>${c.s}</small></div></div><p>${c.d}</p><div class="ch-meta"><span><span class="ms">cake</span>${l.age}: <b>${c.a}</b></span><span><span class="ms">translate</span>${l.lang}: <b>${c.l}</b></span></div></div>`).join("")}</div>`;
}
function mgFacts(items){
  return `<div class="facts">${items.map(([ic,t,s])=>`<div><span class="ms">${ic}</span><b>${t}</b><small>${s}</small></div>`).join("")}</div>`;
}
function mgIconList(items, img){
  const list=`<ul class="iconlist">${items.map(([ic,c,t,s])=>`<li style="--c:${c}"><span class="ms">${ic}</span><div><b>${t}</b>${s}</div></li>`).join("")}</ul>`;
  return img?`<div class="split">${list}<img src="${img}" alt="" loading="lazy"></div>`:list;
}
function mgQ(n, color, title, text, extra){
  return `<div class="qcard" style="--c:${color}"><div class="q-h"><span class="q-n">${n}</span><h2>${title}</h2></div><p>${text}</p>${extra||""}</div>`;
}
function mgCompare(bad, good){
  return `<div class="compare"><figure class="bad"><img src="${bad[0]}" alt="" loading="lazy"><figcaption>${bad[1]}</figcaption></figure><figure class="good"><img src="${good[0]}" alt="" loading="lazy"><figcaption>${good[1]}</figcaption></figure></div>`;
}
function mgPlaylists(title, rows, hiddenLabel){
  return `<div class="pl-mock"><b>${title}</b>${rows.map(([name,count,on])=>`<div class="pl-row${on?"":" off"}"><span class="ms">${on?"check_box":"check_box_outline_blank"}</span><span>${name}<small>${count}</small></span>${on?"":`<em><span class="ms">visibility_off</span>${hiddenLabel}</em>`}</div>`).join("")}</div>`;
}
function mgAges(items){
  return `<div class="ages">${items.map(([age,rule,sub,ok])=>`<div class="age ${ok?"ok":"no"}"><span class="ms">${ok?"schedule":"tv_off"}</span><b>${age}</b><span>${rule}</span>${sub?`<small>${sub}</small>`:""}</div>`).join("")}</div>`;
}
function mgVs(good, bad){
  const col=(o,cls,ic)=>`<div class="vs-col ${cls}"><div class="vs-h"><span class="ms">${ic}</span>${o.title}</div><img src="${o.img}" alt="" loading="lazy"><ul>${o.items.map(t=>`<li>${t}</li>`).join("")}</ul></div>`;
  return `<div class="vs">${col(good,"good","check_circle")}${col(bad,"bad","cancel")}</div>`;
}
function mgCards(items){
  return `<div class="icards">${items.map(([ic,c,t,s])=>`<div class="icard" style="--c:${c}"><span class="ms">${ic}</span><div><b>${t}</b><p>${s}</p></div></div>`).join("")}</div>`;
}
function mgAlert(title, items, kid){
  return `<div class="panel-box alert"><div class="pb-h"><span class="pb-ic">!</span><h2>${title}</h2></div><div class="pb-row">${items.map(([img,t])=>`<div class="pb-card"><img src="${img}" alt=""><b>${t}</b></div>`).join("")}</div>${kid?`<img class="pb-kid" src="${kid}" alt="">`:""}</div>`;
}
function mgTodo(title, items){
  return `<div class="panel-box todo"><div class="pb-h"><span class="pb-ic ms">check</span><h2>${title}</h2></div><div class="pb-row">${items.map(([img,t,s])=>`<div class="pb-card"><img src="${img}" alt=""><div><b>${t}</b><p>${s}</p></div></div>`).join("")}</div></div>`;
}
function mgTips(title, items){
  return `<div class="panel-box tips"><div class="pb-h"><span class="pb-ic ms">lightbulb</span><h2>${title}</h2></div><div class="pb-row">${items.map(([img,t,s])=>`<div class="pb-card"><img src="${img}" alt=""><div><b>${t}</b><p>${s}</p></div></div>`).join("")}</div></div>`;
}
function mgTags(label, tags){
  return `<div class="tags"><span class="tags-l">${label}</span>${tags.map(t=>`<span class="tg">${t}</span>`).join("")}</div>`;
}
function mgSay(lines){
  return `<div class="say">${lines.map(l=>`<span lang="en">${l}</span>`).join("")}</div>`;
}
function mgDevices(cards){
  return `<div class="devices">${cards.map(c=>`<div class="dev ${c.cls}"><div class="dev-h"><span class="ms">${c.icon}</span>${c.title}</div><div class="dev-ph"><img src="${c.img}" alt="" loading="lazy"><span class="dev-st">${c.sticker}</span></div><ul>${c.items.map(([ok,t])=>`<li class="${ok?"pro":"con"}">${t}</li>`).join("")}</ul><div class="dev-tip"><span class="ms">${c.tip[0]}</span>${c.tip[1]}</div></div>`).join("")}</div>`;
}
function mgDistance(title, items){
  return `<div class="dist"><b class="dist-t">${title}</b>${items.map(([ic,label,val,img])=>`<div class="dist-i"><span class="ms">${ic}</span><span class="dist-v">${label}<b>${val}</b></span><img src="${img}" alt="" loading="lazy"></div>`).join("")}</div>`;
}
function mgRow(cls, title, items){
  return `<div class="row-box ${cls}"><h2>${title}</h2><div class="rb-row">${items.map(([img,t,s])=>`<div class="rb-card"><div class="rb-h"><img src="${img}" alt=""><b>${t}</b></div><p>${s}</p></div>`).join("")}</div></div>`;
}
function mgCallout(o){
  return `<div class="mg-callout${o.img?" photo":""}"><img src="${o.img||"/assets/images/mascot-pointing.webp"}" alt=""><div><b>${o.title}</b><p>${o.text}</p><span class="pill"><span class="ms">verified_user</span>${o.pill}</span>${o.link?`<a href="${o.href||"index.html"}">${o.link} →</a>`:""}</div></div>`;
}
function mgFlow(cols){
  return `<div class="mgflow">${cols.map(c=>`<div class="mgflow-col" style="--c:${c.c};--bgc:${c.bg}"><div class="mgflow-h"><span class="ms">${c.icon}</span>${c.title}</div><ol>${c.steps.map(([ic,t])=>`<li><span class="ms">${ic}</span>${t}</li>`).join("")}</ol></div>`).join("")}</div>`;
}
function mgToggle(o){
  return `<div class="mgt${o.img?" with-img":""}"><div class="mgt-row"><span class="mgt-ic ms" style="--c:${o.c}">${o.icon}</span><div><b>${o.title}</b><small>${o.sub}</small></div><span class="mgt-sw${o.on?" on":""}" aria-hidden="true"></span></div>${o.img?`<img src="${o.img}" alt="" loading="lazy">`:""}</div>`;
}
function mgTopChannels(items){
  return `<div class="topch">${items.map(c=>`<div class="tc"><img src="${c.img}" alt="${c.n}" loading="lazy"><div class="tc-b"><div class="tc-h"><b>${c.n}</b><span class="tc-age">${c.age}</span></div><p>${c.d}</p><ul>${c.pros.map(p=>`<li>${p}</li>`).join("")}</ul></div></div>`).join("")}</div>`;
}
const MG_CH = [
  {n:"Super Simple Songs", c:"#E0457B", bg:"var(--ppink)"},
  {n:"Ms Rachel",          c:"#0A8C4B", bg:"var(--pgreen)"},
  {n:"Sesame Street",      c:"var(--blue)", bg:"var(--pblue)"},
  {n:"PBS KIDS",           c:"var(--purple)", bg:"var(--ppurple)"}
];
const mgCh = (texts) => MG_CH.map((c,i)=>({...c, ...texts[i]}));

/* "Phone, tablet or TV?" post: one layout, texts per language */
const DEV_TXT = {
ru: {
 intro: `<p>Если выбирать именно для мультфильмов и детских видео, для глаз обычно лучше <b>большой экран на большем расстоянии</b>. Телевизор при правильной дистанции — более удачный вариант для длительного просмотра, планшет — компромисс, а телефон лучше оставлять для коротких ситуаций.</p>
<p>Но дело не в том, что один экран «безопасный», а другой «портит зрение». Для детских глаз важнее расстояние до экрана, продолжительность непрерывного просмотра, время на улице и перерывы.</p>
<p>Американская ассоциация детской офтальмологии и косоглазия (AAPOS) советует по возможности смотреть фильмы и передачи на телевизоре с дивана, а не на смартфоне или планшете: при близком экране глазам приходится больше работать, чтобы сфокусироваться.</p>`,
 cards: [
  {title:"Телефон", sticker:"Самая большая нагрузка", items:[[0,"Маленький экран — ребёнок держит его очень близко"],[0,"Сильная нагрузка на глаза"],[0,"Чаще вызывает усталость и сухость глаз"]], tip:"Лучше только для короткого просмотра (до 10–15 минут)"},
  {title:"Планшет", sticker:"Хороший компромисс", items:[[1,"Экран больше, чем у телефона"],[1,"Меньшая нагрузка при правильном расстоянии"],[1,"Удобно использовать на подставке"],[0,"Всё равно считается просмотром на близком расстоянии"]], tip:"Подходит для умеренного просмотра с перерывами"},
  {title:"Телевизор", sticker:"Лучший вариант для глаз", items:[[1,"Большой экран и большее расстояние"],[1,"Меньше нагрузка на фокусировку"],[1,"Подходит для семейного просмотра"],[0,"При длительном просмотре всё равно нужны перерывы"]], tip:"Хороший выбор для длинного мультфильма при правильной дистанции (2–3 метра)"}
 ],
 distT: "Рекомендуемое расстояние до экрана", dist: [["Телефон","30–40 см"],["Планшет","40–60 см"],["Телевизор","2–3 метра"]],
 nearH: "Почему близкий экран сильнее нагружает глаза?",
 near: `<p>Когда ребёнок смотрит вдаль, глаза находятся в более расслабленном состоянии. А когда экран совсем близко, глаз постоянно фокусируется на небольшом расстоянии. Это относится не только к телефону — то же происходит при долгом чтении, рисовании и другой работе вблизи.</p>
<p>Исследования связывают большое количество такой работы вблизи (near work) с более высокой вероятностью близорукости у детей. Метаанализ 33 исследований тоже нашёл эту связь, хотя результаты отдельных работ заметно различались.</p>`,
 nearNote: "Проблема телефона не столько в самом телефоне, сколько в типичном способе его использования: маленький экран → ребёнок подносит его ближе → долго смотрит в одну точку.",
 phoneH: "Телефон",
 phone: `<p>Самый удобный вариант для взрослого: дал ребёнку устройство в машине, очереди или кафе — и готово. Но для длительного просмотра это наименее удачный вариант: смартфон обычно держат намного ближе к лицу, а мелкие детали заставляют приближать экран ещё сильнее.</p>
<p>Долгое использование цифровых устройств может вызывать так называемое цифровое зрительное напряжение:</p>`,
 strain: ["усталость глаз","сухость и жжение","головная боль","временное затуманивание зрения","трудно переключать взгляд с близкого на дальнее"],
 phoneTip: "Телефон лучше оставить для короткого видео, видеозвонка или ситуации, когда другого экрана действительно нет. Несколько серий подряд лучше смотреть на экране побольше.",
 tabletH: "Планшет",
 tablet: `<p>Средний вариант. Экран заметно больше, поэтому держать устройство прямо перед глазами не нужно. Но это всё равно просмотр вблизи.</p>
<p>AAPOS советует не приближать экран слишком сильно и по возможности держать его примерно на расстоянии вытянутой руки; рекомендации по профилактике миопии также советуют не подносить книги и экраны ближе 30 см.</p>`,
 tabletTip: "Особенно полезна подставка: в руках ребёнок постепенно подносит планшет к лицу, а на столе расстояние контролировать намного легче. Планшет хорош для обучающих приложений и умеренного просмотра с перерывами.",
 tvH: "Телевизор",
 tv: `<p>Для мультфильма или длинного видео телевизор обычно самый удобный вариант для глаз — экран просто находится значительно дальше, и глазам не приходится долго фокусироваться на 20–30 сантиметрах.</p>
<p>Но и тут есть условие: не нужно смотреть с метра только потому, что экран большой. В исследовании китайских школьников просмотр телевизора с 3 метров и ближе был связан с более высокой вероятностью миопии. Это наблюдательное исследование — оно не доказывает, что причина именно в расстоянии, но подчёркивает важность привычек.</p>`,
 tvNote: "Значит, телевизор можно смотреть сколько угодно? Нет. Большой экран решает только часть проблемы — расстояние. Несколько часов подряд перед телевизором всё равно вытесняют движение, прогулки, игры и сон. ВОЗ рекомендует детям 2–4 лет не больше часа экранного времени в день (меньше — лучше), а для годовалых сидячее экранное время не рекомендует.",
 fxT: "Как экраны могут влиять на ребёнка?",
 fx: [["Усталость и сухость глаз","Во время просмотра ребёнок реже моргает."],["Более высокий риск близорукости","Частая работа на близком расстоянии связана с повышенным риском миопии (по данным научных исследований)."],["Нагрузка на осанку","Долгое сидение в одной позе может вызывать напряжение в шее и спине."],["Проблемы со сном","Яркие экраны вечером могут мешать выработке мелатонина и ухудшать сон."]],
 myoH: "А экраны действительно вызывают близорукость?",
 myo: `<p>Здесь важно не запугивать. Наука пока не позволяет сказать: «посмотрел телефон два часа → испортил зрение». Связь намного сложнее.</p>
<p>Крупный метаанализ 45 исследований (более 335 000 участников) показал: каждый дополнительный час экранного времени в день был связан с большей вероятностью миопии, заметнее всего — примерно между 1 и 4 часами в день. Но авторы подчёркивают, что уверенность в доказательствах низкая: исследования в основном наблюдательные, и прямую причинно-следственную связь они не доказывают.</p>
<p>К тому же ребёнок, который много сидит с телефоном, часто одновременно меньше бывает на улице и больше работает глазами вблизи — разделить вклад каждого фактора сложно. Поэтому современные рекомендации делают упор не на борьбу с конкретным устройством, а на перерывы, расстояние и время на улице.</p>`,
 outH: "Прогулки действительно важны для зрения",
 out: `<p>Это один из самых убедительно подтверждённых факторов. Метаанализ семи рандомизированных исследований (более 9 400 детей) показал, что программы с увеличением времени на улице снижали частоту появления миопии. И другие крупные исследования говорят о том же: дети, которые больше гуляют, в среднем реже становятся близорукими.</p>`,
 outNote: "Иногда лучший способ «защитить глаза от телефона» — не специальный фильтр, а просто закончить мультфильм и пойти гулять.",
 eyesH: "Почему после экрана ребёнок трёт глаза?",
 eyes: `<p>При внимательном просмотре мы реже моргаем, и слёзная плёнка быстрее высыхает. Отсюда цепочка: сухость → жжение → ощущение песка → покраснение → временное затуманивание. Это ещё одна причина не смотреть экран подолгу без остановки.</p>`,
 r20H: "Правило 20–20–20",
 r20: `<p>AAPOS рекомендует: <b>каждые 20 минут — смотреть примерно на 6 метров вдаль — минимум 20 секунд</b>. Так глаза ненадолго перестают фокусироваться вблизи. С малышом не нужен строгий таймер: мультфильм закончился → встали → посмотрели в окно → попили воды → подвигались.</p>`,
 blueH: "А что насчёт синего света?",
 blue: `<p>Здесь много мифов. Не доказано, что синий свет обычных экранов повреждает сетчатку. Американская академия офтальмологии пишет, что нет научных доказательств необходимости специальных очков от света экранов, а Кокрейновский обзор 17 рандомизированных исследований не нашёл убедительной пользы очков, блокирующих синий свет, против цифрового зрительного напряжения.</p>
<p>Гораздо полезнее отодвинуть экран, сделать перерыв и выйти на улицу, чем покупать ребёнку «очки от телефона».</p>`,
 rulesT: "4 простых правила для безопасного просмотра",
 rules: [["Ограничивайте время","Для детей 2–4 лет ВОЗ рекомендует не более 1 часа в день."],["Делайте перерывы","Правило 20–20–20: каждые 20 минут — 20 секунд смотрим на 6 метров вдаль."],["Больше гуляйте","Ежедневное время на улице снижает риск близорукости."],["Следите за светом","Смотрите при хорошем освещении, без бликов и не в полной темноте."]],
 pickH: "Что же выбрать?",
 pick: [["Телевизор","Лучший вариант для длинного мультфильма: большой экран и большое расстояние."],["Планшет","Хороший компромисс — особенно на подставке и на нормальном расстоянии."],["Телефон","Для короткого использования: маленький экран чаще держат ближе всего к глазам."]],
 pickNote: "Но это не значит, что 10 минут телефона опаснее двух часов телевизора. Продолжительность и привычки просмотра важнее названия устройства.",
 mainH: "Главное правило для родителей",
 main: `<p>Не нужно бояться экранов. Следите за четырьмя вещами: <b>расстояние, перерывы, время на улице и продолжительность просмотра</b>. Телефон не «посадит зрение» за один мультфильм, а телевизор не становится полезным только потому, что он большой.</p>`,
 call: {title:"Главное — баланс", text:"Хороший экранный режим — когда ребёнок посмотрел качественный контент, отложил устройство и без проблем вернулся к игре, прогулке и обычной жизни. Именно так мы делаем Mitti GO: технология должна помогать выбирать хороший контент, а не удерживать ребёнка у экрана.", pill:"Родитель выбирает. Ребёнок смотрит.", link:"Как это работает"},
 src: "Рекомендации ВОЗ для детей до 5 лет (2019)"
},
uz: {
 intro: `<p>Aynan multfilm va bolalar videolari uchun tanlansa, ko‘zlar uchun odatda <b>kattaroq masofadagi katta ekran</b> yaxshiroq. To‘g‘ri masofadagi televizor uzoq tomosha uchun qulayroq variant, planshet — murosa, telefonni esa qisqa vaziyatlarga qoldirgan ma’qul.</p>
<p>Lekin gap bitta ekran «xavfsiz», boshqasi «ko‘zni buzadi» degani emas. Bolaning ko‘zlari uchun ekrangacha masofa, uzluksiz tomosha davomiyligi, ochiq havoda o‘tkazilgan vaqt va tanaffuslar muhimroq.</p>
<p>Amerika bolalar oftalmologiyasi va g‘ilaylik assotsiatsiyasi (AAPOS) imkon qadar film va ko‘rsatuvlarni smartfon yoki planshetda emas, divandan turib televizorda ko‘rishni maslahat beradi: ekran yaqin bo‘lsa, ko‘zlar fokuslash uchun ko‘proq ishlashga majbur.</p>`,
 cards: [
  {title:"Telefon", sticker:"Eng katta yuklama", items:[[0,"Ekran kichik — bola uni juda yaqin tutadi"],[0,"Ko‘zga kuchli yuklama"],[0,"Ko‘zlarning charchashi va qurishiga ko‘proq sabab bo‘ladi"]], tip:"Faqat qisqa tomosha uchun yaxshi (10–15 daqiqagacha)"},
  {title:"Planshet", sticker:"Yaxshi murosa", items:[[1,"Ekran telefonnikidan katta"],[1,"To‘g‘ri masofada yuklama kamroq"],[1,"Tagliq bilan ishlatish qulay"],[0,"Baribir yaqin masofadan tomosha hisoblanadi"]], tip:"Tanaffuslar bilan me’yorida tomosha qilish uchun mos"},
  {title:"Televizor", sticker:"Ko‘zlar uchun eng yaxshisi", items:[[1,"Katta ekran va kattaroq masofa"],[1,"Fokuslashga yuklama kamroq"],[1,"Oila bilan birga ko‘rish uchun mos"],[0,"Uzoq tomoshada baribir tanaffus kerak"]], tip:"To‘g‘ri masofada (2–3 metr) uzun multfilm uchun yaxshi tanlov"}
 ],
 distT: "Ekrangacha tavsiya etilgan masofa", dist: [["Telefon","30–40 sm"],["Planshet","40–60 sm"],["Televizor","2–3 metr"]],
 nearH: "Nega yaqin ekran ko‘zni ko‘proq charchatadi?",
 near: `<p>Bola uzoqqa qaraganda ko‘zlar bo‘shashgan holatda bo‘ladi. Ekran juda yaqin bo‘lsa, ko‘z doimo yaqin masofaga fokuslanadi. Bu faqat telefonga emas — uzoq o‘qish, rasm chizish va yaqindagi boshqa ishlarda ham shunday bo‘ladi.</p>
<p>Tadqiqotlar yaqin masofadagi bunday ishning (near work) ko‘pligini bolalarda yaqinni ko‘rishning (miopiya) yuqoriroq ehtimoli bilan bog‘laydi. 33 ta tadqiqot meta-tahlili ham bu bog‘liqlikni topgan, garchi alohida ishlarning natijalari ancha farq qilsa-da.</p>`,
 nearNote: "Telefonning muammosi telefonning o‘zida emas, uni odatda qanday ishlatishda: kichik ekran → bola uni yaqinroq tutadi → uzoq vaqt bir nuqtaga qaraydi.",
 phoneH: "Telefon",
 phone: `<p>Kattalar uchun eng qulay variant: mashinada, navbatda yoki kafeda bolaga berdingiz — tamom. Lekin uzoq tomosha uchun bu eng omadsiz variant: smartfonni odatda yuzga ancha yaqin tutishadi, mayda detallar esa ekranni yanada yaqinlashtirishga majbur qiladi.</p>
<p>Raqamli qurilmalardan uzoq foydalanish raqamli ko‘z charchog‘ini keltirib chiqarishi mumkin:</p>`,
 strain: ["ko‘z charchashi","qurish va achishish","bosh og‘rig‘i","vaqtincha xira ko‘rish","nigohni yaqindan uzoqqa o‘tkazish qiyinligi"],
 phoneTip: "Telefonni qisqa video, video qo‘ng‘iroq yoki boshqa ekran haqiqatan bo‘lmagan vaziyat uchun qoldiring. Ketma-ket bir nechta qismni kattaroq ekranda ko‘rgan ma’qul.",
 tabletH: "Planshet",
 tablet: `<p>O‘rtacha variant. Ekran ancha katta, shuning uchun qurilmani ko‘z oldida tutish shart emas. Lekin bu baribir yaqindan tomosha.</p>
<p>AAPOS ekranni haddan tashqari yaqinlashtirmaslikni va imkon qadar uni taxminan cho‘zilgan qo‘l masofasida tutishni maslahat beradi; miopiyaning oldini olish bo‘yicha tavsiyalar ham kitob va ekranlarni 30 sm dan yaqin keltirmaslikni maslahat beradi.</p>`,
 tabletTip: "Tagliq ayniqsa foydali: qo‘lda bola planshetni asta-sekin yuziga yaqinlashtiradi, stolda esa masofani nazorat qilish ancha oson. Planshet o‘quv ilovalari va tanaffuslar bilan me’yorida tomosha uchun yaxshi.",
 tvH: "Televizor",
 tv: `<p>Multfilm yoki uzun video uchun televizor odatda ko‘zlar uchun eng qulay variant — ekran shunchaki ancha uzoqda, ko‘zlar 20–30 santimetrda uzoq fokuslanishi shart emas.</p>
<p>Lekin bu yerda ham shart bor: ekran katta deb bir metrdan ko‘rish kerak emas. Xitoylik o‘quvchilar ishtirokidagi tadqiqotda televizorni 3 metr va undan yaqindan ko‘rish miopiyaning yuqoriroq ehtimoli bilan bog‘langan. Bu kuzatuv tadqiqoti — u sabab aynan masofada ekanini isbotlamaydi, lekin odatlar muhimligini ko‘rsatadi.</p>`,
 tvNote: "Demak, televizorni xohlagancha ko‘rish mumkinmi? Yo‘q. Katta ekran muammoning faqat bir qismini — masofani hal qiladi. Televizor oldida ketma-ket bir necha soat baribir harakat, sayr, o‘yin va uyquni siqib chiqaradi. JSST 2–4 yoshli bolalarga kuniga 1 soatdan ko‘p ekran vaqtini tavsiya etmaydi (qancha kam, shuncha yaxshi), bir yoshlilarga esa o‘tirib ekran ko‘rish tavsiya etilmaydi.",
 fxT: "Ekranlar bolaga qanday ta’sir qilishi mumkin?",
 fx: [["Ko‘z charchashi va qurishi","Tomosha paytida bola kamroq ko‘z qisadi."],["Yaqinni ko‘rish xavfi yuqoriroq","Yaqin masofada tez-tez ishlash miopiya xavfining ortishi bilan bog‘liq (ilmiy tadqiqotlarga ko‘ra)."],["Qomatga yuklama","Bir holatda uzoq o‘tirish bo‘yin va belda zo‘riqish keltirib chiqarishi mumkin."],["Uyqu muammolari","Kechqurun yorqin ekranlar melatonin ishlab chiqarilishiga xalaqit berib, uyquni yomonlashtirishi mumkin."]],
 myoH: "Ekranlar haqiqatan yaqinni ko‘rishga sabab bo‘ladimi?",
 myo: `<p>Bu yerda qo‘rqitmaslik muhim. Fan hozircha «telefonni ikki soat ko‘rdi → ko‘zini buzdi» deya olmaydi. Bog‘liqlik ancha murakkab.</p>
<p>45 ta tadqiqotning yirik meta-tahlili (335 000 dan ortiq ishtirokchi) kuniga har bir qo‘shimcha soat ekran vaqti miopiyaning yuqoriroq ehtimoli bilan bog‘liqligini ko‘rsatdi, eng sezilarlisi — kuniga taxminan 1 dan 4 soatgacha. Lekin mualliflar dalillarga ishonch past ekanini ta’kidlaydi: tadqiqotlar asosan kuzatuv xarakterida va to‘g‘ridan-to‘g‘ri sabab-oqibat bog‘liqligini isbotlamaydi.</p>
<p>Bundan tashqari, telefon bilan ko‘p o‘tiradigan bola ko‘pincha bir vaqtning o‘zida ochiq havoda kamroq bo‘ladi va ko‘zlari bilan yaqinda ko‘proq ishlaydi — har bir omilning hissasini ajratish qiyin. Shuning uchun zamonaviy tavsiyalar muayyan qurilmaga qarshi kurashga emas, tanaffuslar, masofa va ochiq havodagi vaqtga urg‘u beradi.</p>`,
 outH: "Sayr ko‘rish uchun haqiqatan muhim",
 out: `<p>Bu eng ishonchli tasdiqlangan omillardan biri. Yettita randomizatsiyalangan tadqiqot meta-tahlili (9 400 dan ortiq bola) ochiq havodagi vaqtni oshiruvchi dasturlar miopiya paydo bo‘lishini kamaytirganini ko‘rsatdi. Boshqa yirik tadqiqotlar ham shuni aytadi: ko‘proq sayr qiladigan bolalar o‘rtacha kamroq yaqinni ko‘radigan bo‘lib qoladi.</p>`,
 outNote: "Ba’zan «ko‘zni telefondan himoya qilish»ning eng yaxshi usuli — maxsus filtr emas, shunchaki multfilmni tugatib, sayrga chiqish.",
 eyesH: "Nega ekrandan keyin bola ko‘zini ishqalaydi?",
 eyes: `<p>Diqqat bilan tomosha qilganda biz kamroq ko‘z qisamiz va ko‘z yosh pardasi tezroq quriydi. Shundan zanjir: qurish → achishish → ko‘zga qum tushgandek his → qizarish → vaqtincha xira ko‘rish. Bu ekranni to‘xtovsiz uzoq ko‘rmaslik uchun yana bir sabab.</p>`,
 r20H: "20–20–20 qoidasi",
 r20: `<p>AAPOS tavsiya qiladi: <b>har 20 daqiqada — taxminan 6 metr uzoqqa — kamida 20 soniya qarang</b>. Shunda ko‘zlar qisqa vaqtga yaqinga fokuslanishdan to‘xtaydi. Kichkintoy bilan qat’iy taymer shart emas: multfilm tugadi → turdik → derazaga qaradik → suv ichdik → biroz harakat qildik.</p>`,
 blueH: "Ko‘k yorug‘lik-chi?",
 blue: `<p>Bu yerda afsonalar ko‘p. Oddiy ekranlarning ko‘k yorug‘ligi to‘r pardaga zarar yetkazishi isbotlanmagan. Amerika oftalmologiya akademiyasi ekran yorug‘ligidan maxsus ko‘zoynak kerakligiga ilmiy dalil yo‘qligini yozadi, 17 ta randomizatsiyalangan tadqiqotning Cochrane sharhi esa ko‘k yorug‘likni to‘suvchi ko‘zoynaklarning raqamli ko‘z charchog‘iga qarshi ishonchli foydasini topmagan.</p>
<p>Bolaga «telefon ko‘zoynagi» sotib olishdan ko‘ra ekranni uzoqlashtirish, tanaffus qilish va ochiq havoga chiqish ancha foydaliroq.</p>`,
 rulesT: "Xavfsiz tomosha uchun 4 ta oddiy qoida",
 rules: [["Vaqtni cheklang","2–4 yoshli bolalarga JSST kuniga 1 soatdan ko‘p emas deb tavsiya qiladi."],["Tanaffus qiling","20–20–20 qoidasi: har 20 daqiqada 20 soniya 6 metr uzoqqa qarang."],["Ko‘proq sayr qiling","Har kuni ochiq havoda bo‘lish yaqinni ko‘rish xavfini kamaytiradi."],["Yorug‘likka e’tibor bering","Yaxshi yorug‘likda, yaltirashsiz va to‘liq qorong‘ida emas tomosha qiling."]],
 pickH: "Xo‘sh, nimani tanlash kerak?",
 pick: [["Televizor","Uzun multfilm uchun eng yaxshi variant: katta ekran va katta masofa."],["Planshet","Yaxshi murosa — ayniqsa tagliqda va normal masofada."],["Telefon","Qisqa foydalanish uchun: kichik ekranni ko‘pincha ko‘zga eng yaqin tutishadi."]],
 pickNote: "Lekin bu 10 daqiqa telefon ikki soat televizordan xavfliroq degani emas. Davomiylik va tomosha odatlari qurilma nomidan muhimroq.",
 mainH: "Ota-onalar uchun asosiy qoida",
 main: `<p>Ekranlardan qo‘rqish shart emas. To‘rt narsaga e’tibor bering: <b>masofa, tanaffuslar, ochiq havodagi vaqt va tomosha davomiyligi</b>. Telefon bitta multfilmda «ko‘zni buzmaydi», televizor esa katta bo‘lgani uchungina foydali bo‘lib qolmaydi.</p>`,
 call: {title:"Eng muhimi — muvozanat", text:"Yaxshi ekran rejimi — bola sifatli kontentni ko‘rib, qurilmani qo‘yib, o‘yin, sayr va oddiy hayotga bemalol qaytganida. Mitti GO’ni aynan shunday qilyapmiz: texnologiya bolani ekran oldida ushlab turish uchun emas, yaxshi kontent tanlashga yordam berishi kerak.", pill:"Ota-ona tanlaydi. Bola tomosha qiladi.", link:"Qanday ishlaydi"},
 src: "JSSTning 5 yoshgacha bolalar uchun tavsiyalari (2019)"
},
en: {
 intro: `<p>For cartoons and kids' videos specifically, the eyes usually do better with <b>a big screen further away</b>. A TV at the right distance is the better choice for longer watching, a tablet is a compromise, and a phone is best kept for short moments.</p>
<p>But it's not that one screen is "safe" and another "ruins eyesight". For children's eyes, what matters more is the distance to the screen, how long they watch without a break, time outdoors and breaks.</p>
<p>The American Association for Pediatric Ophthalmology and Strabismus (AAPOS) advises watching shows and films on a TV from the couch rather than on a phone or tablet when possible: a close screen makes the eyes work harder to focus.</p>`,
 cards: [
  {title:"Phone", sticker:"Heaviest strain", items:[[0,"Small screen — kids hold it very close"],[0,"Heavy strain on the eyes"],[0,"More often causes tired, dry eyes"]], tip:"Best only for short viewing (up to 10–15 minutes)"},
  {title:"Tablet", sticker:"A good compromise", items:[[1,"Bigger screen than a phone"],[1,"Less strain at the right distance"],[1,"Easy to use on a stand"],[0,"Still counts as close-up viewing"]], tip:"Fine for moderate watching with breaks"},
  {title:"TV", sticker:"Best for the eyes", items:[[1,"Big screen and more distance"],[1,"Less focusing strain"],[1,"Great for watching as a family"],[0,"Long viewing still needs breaks"]], tip:"A good pick for a long cartoon at the right distance (2–3 metres)"}
 ],
 distT: "Recommended distance to the screen", dist: [["Phone","30–40 cm"],["Tablet","40–60 cm"],["TV","2–3 metres"]],
 nearH: "Why does a close screen strain the eyes more?",
 near: `<p>When a child looks into the distance, the eyes are more relaxed. When the screen is very close, the eye keeps focusing at a short distance. This isn't only about phones — the same happens with long reading, drawing and other close work.</p>
<p>Research links lots of such near work with a higher chance of myopia (short-sightedness) in children. A meta-analysis of 33 studies found this link too, although results varied a lot between studies.</p>`,
 nearNote: "The problem with a phone isn't so much the phone itself as how it's typically used: small screen → the child brings it closer → stares at one spot for a long time.",
 phoneH: "Phone",
 phone: `<p>The most convenient option for adults: hand it over in the car, a queue or a café — done. But for longer watching it's the least suitable: phones are usually held much closer to the face, and small details make kids bring the screen closer still.</p>
<p>Long use of digital devices can cause what's called digital eye strain:</p>`,
 strain: ["tired eyes","dryness and burning","headaches","temporarily blurred vision","trouble shifting focus from near to far"],
 phoneTip: "Keep the phone for a short video, a video call or when there's really no other screen. Several episodes in a row are better on a bigger screen.",
 tabletH: "Tablet",
 tablet: `<p>The middle option. The screen is much bigger, so there's no need to hold the device right in front of the eyes. But it's still close-up viewing.</p>
<p>AAPOS advises not holding screens too close and, where possible, keeping them about an arm's length away; myopia-prevention guidance also suggests keeping books and screens no closer than about 30 cm.</p>`,
 tabletTip: "A stand helps a lot: in their hands kids gradually bring the tablet to their face, while on a table the distance is much easier to control. Tablets are good for learning apps and moderate watching with breaks.",
 tvH: "TV",
 tv: `<p>For a cartoon or a long video, a TV is usually the easiest on the eyes — the screen is simply much further away, so the eyes don't have to focus at 20–30 centimetres for long.</p>
<p>There's a condition, though: don't sit a metre away just because the screen is big. In a study of Chinese schoolchildren, watching TV from 3 metres or closer was linked to a higher chance of myopia. It's an observational study, so it doesn't prove distance was the cause, but it underlines the importance of habits.</p>`,
 tvNote: "So a TV can be watched as much as you like? No. A big screen only solves part of the problem — distance. Hours in front of the TV still push out movement, walks, play and sleep. The WHO recommends no more than one hour of screen time a day for children aged 2–4 (less is better), and no sedentary screen time for one-year-olds.",
 fxT: "How can screens affect a child?",
 fx: [["Tired, dry eyes","Children blink less while watching."],["Higher myopia risk","Frequent close-up work is linked to a higher risk of myopia (according to research)."],["Strain on posture","Sitting in one position for long can strain the neck and back."],["Sleep problems","Bright screens in the evening can interfere with melatonin and worsen sleep."]],
 myoH: "Do screens really cause short-sightedness?",
 myo: `<p>It's important not to scare parents. Science can't say "watched a phone for two hours → ruined eyesight". The link is far more complex.</p>
<p>A large meta-analysis of 45 studies (over 335,000 participants) found that each extra daily hour of screen time was linked to a higher chance of myopia, most noticeably between about 1 and 4 hours a day. But the authors stress that confidence in the evidence is low: most studies were observational and can't prove direct cause and effect.</p>
<p>Also, a child who spends a lot of time on a phone often spends less time outdoors and more time doing close work at the same time — it's hard to separate the factors. That's why current guidance focuses not on fighting a particular device but on breaks, distance and time outdoors.</p>`,
 outH: "Time outdoors really matters for eyesight",
 out: `<p>This is one of the most convincingly supported factors. A meta-analysis of seven randomised trials (over 9,400 children) showed that programmes adding time outdoors reduced new cases of myopia. Other large studies agree: children who spend more time outside are, on average, less likely to become short-sighted.</p>`,
 outNote: "Sometimes the best way to \"protect the eyes from the phone\" isn't a special filter — it's finishing the cartoon and going outside.",
 eyesH: "Why does a child rub their eyes after a screen?",
 eyes: `<p>When we watch attentively, we blink less and the tear film dries faster. Hence the chain: dryness → burning → a gritty feeling → redness → temporary blur. One more reason not to watch for long stretches without stopping.</p>`,
 r20H: "The 20–20–20 rule",
 r20: `<p>AAPOS recommends: <b>every 20 minutes, look about 6 metres (20 feet) away for at least 20 seconds</b>. That gives the eyes a short break from focusing up close. With a little one there's no need for a strict timer: the cartoon ends → stand up → look out of the window → have some water → move around.</p>`,
 blueH: "What about blue light?",
 blue: `<p>There are lots of myths here. It hasn't been shown that blue light from ordinary screens damages the retina. The American Academy of Ophthalmology says there's no scientific evidence that special glasses are needed for screen light, and a Cochrane review of 17 randomised trials found no convincing benefit of blue-light-blocking glasses for digital eye strain.</p>
<p>Moving the screen back, taking a break and going outside is far more useful than buying your child "phone glasses".</p>`,
 rulesT: "4 simple rules for safer watching",
 rules: [["Limit time","For children aged 2–4 the WHO recommends no more than 1 hour a day."],["Take breaks","The 20–20–20 rule: every 20 minutes, look 6 metres away for 20 seconds."],["Play outside more","Daily time outdoors lowers the risk of myopia."],["Mind the light","Watch in good light, without glare, and not in complete darkness."]],
 pickH: "So what should you choose?",
 pick: [["TV","Best for a long cartoon: big screen, big distance."],["Tablet","A good compromise — especially on a stand at a normal distance."],["Phone","For short use: its small screen is usually held closest to the eyes."]],
 pickNote: "That doesn't mean 10 minutes on a phone is worse than two hours of TV. How long and how kids watch matters more than the name of the device.",
 mainH: "The key rule for parents",
 main: `<p>There's no need to fear screens. Keep an eye on four things: <b>distance, breaks, time outdoors and how long they watch</b>. A phone won't "ruin eyesight" in one cartoon, and a TV doesn't become good for kids just because it's big.</p>`,
 call: {title:"It's all about balance", text:"A healthy screen routine is when a child watches good content, puts the device down and happily goes back to play, walks and everyday life. That's how we build Mitti GO: technology should help parents choose good content, not keep kids in front of the screen.", pill:"Parents choose. Kids watch.", link:"How it works"},
 src: "WHO guidelines for children under 5 (2019)"
}};
function mgDevBody(l){
  const t = DEV_TXT[l], B = "/assets/images/blog/";
  const meta = [["d-phone","smartphone","dev-phone.webp","timer"],["d-tablet","tablet_mac","dev-tablet.webp","hourglass_top"],["d-tv","tv","dev-tv.webp","weekend"]];
  const cards = t.cards.map((c,i)=>({cls:meta[i][0], icon:meta[i][1], img:B+meta[i][2], title:c.title, sticker:c.sticker, items:c.items, tip:[meta[i][3], c.tip]}));
  const distImg = ["dist-phone.png","dist-tablet.png","dist-tv.png"], distIc = ["smartphone","tablet_mac","tv"];
  const fxImg = ["fx-eyes.png","fx-myopia.png","fx-posture.png","fx-sleep.png"], ruleImg = ["rule-time.png","rule-breaks.png","rule-outside.png","rule-light.png"];
  const medal = ["#E8A800","#8A9BB8","#C07A3A"];
  return `${t.intro}
${mgDevices(cards)}
${mgDistance(t.distT, t.dist.map((d,i)=>[distIc[i], d[0], d[1], B+distImg[i]]))}
<h2>${t.nearH}</h2>
${t.near}
<div class="note"><span class="ms">lightbulb</span><p>${t.nearNote}</p></div>
<h2>${t.phoneH}</h2>
${t.phone}
<ul>${t.strain.map(s=>`<li>${s}</li>`).join("")}</ul>
<div class="note"><span class="ms">smartphone</span><p>${t.phoneTip}</p></div>
<h2>${t.tabletH}</h2>
${t.tablet}
<div class="note"><span class="ms">tablet_mac</span><p>${t.tabletTip}</p></div>
<h2>${t.tvH}</h2>
${t.tv}
<div class="note"><span class="ms">help</span><p>${t.tvNote}</p></div>
<p class="source"><a href="https://www.who.int/publications/i/item/9789241550536" target="_blank" rel="noopener">${t.src}</a></p>
${mgRow("effects", t.fxT, t.fx.map((f,i)=>[B+fxImg[i], f[0], f[1]]))}
<h2>${t.myoH}</h2>
${t.myo}
<h2>${t.outH}</h2>
${t.out}
<div class="note"><span class="ms">park</span><p>${t.outNote}</p></div>
<h2>${t.eyesH}</h2>
${t.eyes}
<h2>${t.r20H}</h2>
${t.r20}
<h2>${t.blueH}</h2>
${t.blue}
${mgRow("rules", t.rulesT, t.rules.map((r,i)=>[B+ruleImg[i], r[0], r[1]]))}
<h2>${t.pickH}</h2>
${mgCards(t.pick.map((p,i)=>["emoji_events", medal[i], (i+1)+". "+p[0], p[1]])).replace('class="icards"','class="icards three"')}
<div class="note"><span class="ms">info</span><p>${t.pickNote}</p></div>
<h2>${t.mainH}</h2>
${t.main}
${mgCallout({img:B+"dev-balance.webp", title:t.call.title, text:t.call.text, pill:t.call.pill, link:t.call.link, href:"index.html#how"})}`;
}

/* "How the Mitti-GO channel whitelist works" post: one layout, texts per language */
const WL_TXT = {
ru: {
 intro: `<p><b>Белый список</b> — это список каналов и плейлистов, которые разрешили вы. В Mitti-GO ребёнок видит только его: никаких рекомендаций со всего YouTube, случайных каналов и «ещё одного видео» от алгоритма.</p>
<p>Звучит просто, но в деталях есть важные мелочи: можно разрешить весь канал или только один плейлист, скрыть лишнее и защитить настройки PIN-кодом. Разбираем всё по шагам.</p>`,
 facts: [["verified_user","Только разрешённое","ребёнок видит ваш список"],["playlist_add_check","Канал или плейлист","вы решаете, насколько широко"],["lock","Под защитой","настройки закрыты PIN-кодом"]],
 vsH: "Белый и чёрный список: в чём разница",
 vs: [["block","#E0457B","Чёрный список","Открыто всё, кроме того, что вы заблокировали. Новое и незнакомое попадает к ребёнку раньше, чем вы успеете это проверить."],["verified_user","#16C869","Белый список","Закрыто всё, кроме того, что вы разрешили. Новый канал не появится сам — только после вашего решения."]],
 vsNote: "Mitti-GO работает только по белому списку: это не дополнительный режим, а основа приложения. Чем такой подход отличается от YouTube Kids — в статье <a href=\"/ru/blog/chem-mitti-go-otlichaetsya-ot-youtube-kids/\">«Чем Mitti-GO отличается от YouTube Kids?»</a>.",
 stepsH: "Как это работает: 6 шагов",
 s: [
  ["Родитель выбирает", "Добавьте канал из подборки Mitti-GO или найдите свой — по названию, @имени или ссылке."],
  ["Весь канал или плейлист", "Разрешите весь канал, если доверяете автору. Или выберите отдельный плейлист — остальной канал останется закрытым, и ребёнок не сможет открыть его страницу."],
  ["Только ваша библиотека", "Ребёнок видит только выбранный вами контент. Поиск работает только внутри разрешённой библиотеки — прямо на устройстве."],
  ["Ненужное можно скрыть", "Не подходит плейлист в добавленном канале? Скройте его — эти видео исчезнут из детской библиотеки отовсюду. Скрытые плейлисты не входят в лимит."],
  ["Настройки под защитой", "Родительский раздел закрыт PIN-кодом, по желанию — отпечатком или Face ID. Shorts выключены по умолчанию, а если их включить — только с разрешённых каналов."],
  ["Важно помнить", "Новые видео разрешённого канала появляются у ребёнка автоматически. Поэтому время от времени проверяйте свой выбор, а для более точного отбора разрешайте отдельные плейлисты."]
 ],
 opts: [["subscriptions","var(--blue)","Весь канал","Все видео автора — и новые тоже."],["playlist_play","var(--purple)","Отдельный плейлист","Только выбранные видео, остальной канал закрыт."]],
 pl: ["Добавленный канал", [["Мультики","12 видео",true],["Машинки","8 видео",false],["Песенки","10 видео",true]], "Скрыт"],
 sh: ["Выключены по умолчанию"],
 tipsH: "Как составить хороший белый список",
 tips: ["<b>Начните с 3–5 каналов.</b> Небольшой список проще проверить, а ребёнку легче выбрать.", "<b>Большой канал — лучше плейлистами.</b> У популярных авторов бывают видео для разного возраста: разрешите только подходящие плейлисты.", "<b>Посмотрите пару видео сами.</b> Как быстро проверить канал — в статье <a href=\"/ru/blog/kak-vybrat-kanal-dlya-rebenka/\">«5 простых вопросов»</a>.", "<b>Отметьте любимые звёздочкой.</b> Избранные каналы встают первыми у ребёнка — доступ звёздочка не открывает и в лимит не входит.", "<b>Проверяйте список раз в неделю.</b> Загляните, что нового появилось, и скройте лишнее."],
 tipsMore: "Не знаете, с чего начать? Вот готовая подборка: <a href=\"/ru/blog/bezopasnye-youtube-kanaly-dlya-doshkolnikov/\">«10 безопасных YouTube-каналов для дошкольников»</a>.",
 faqH: "Частые вопросы",
 faq: [["Можно разрешить или запретить одно видео?", "Нет, только каналы и плейлисты. Так проще следить, а новые видео появляются сами. Если в канале есть лишний плейлист — скройте его."], ["Что, если на разрешённом канале выйдет неподходящее видео?", "Скройте плейлист, в который оно попало, или удалите канал целиком — видео сразу исчезнет у ребёнка. Если хотите больше контроля, разрешайте у этого автора только отдельные плейлисты."], ["Увидит ли ребёнок, что канал скрыт или удалён?", "Нет. Всё, что перестало быть разрешено, просто тихо исчезает — без надписей «Заблокировано родителем»."], ["Сколько каналов можно добавить бесплатно?", "До 5 каналов целиком и до 10 отдельных плейлистов. Плейлисты уже добавленных каналов, скрытие и Избранное — без лимита. Подробнее — на странице <a href=\"/ru/pricing/\">Тарифы</a>."]],
 call: {title:"Спокойная среда из того, что выбрали вы", text:"Белый список — это не набор запретов, а спокойная среда из того, что вы сами считаете хорошим.", pill:"Только разрешённое", link:"Как работает Mitti-GO", href:"/ru/how-it-works/"}
},
uz: {
 intro: `<p><b>Oq ro‘yxat</b> — siz ruxsat bergan kanallar va pleylistlar ro‘yxati. Mitti-GO’da bola faqat uni ko‘radi: butun YouTube’dan tavsiyalar, tasodifiy kanallar va algoritmning «yana bitta videosi» yo‘q.</p>
<p>Oddiy eshitiladi, lekin muhim jihatlari bor: butun kanalga yoki faqat bitta pleylistga ruxsat berish, keraksizini yashirish va sozlamalarni PIN bilan himoyalash mumkin. Hammasini qadamma-qadam ko‘rib chiqamiz.</p>`,
 facts: [["verified_user","Faqat ruxsat berilgan","bola sizning ro‘yxatingizni ko‘radi"],["playlist_add_check","Kanal yoki pleylist","qanchalik keng — o‘zingiz hal qilasiz"],["lock","Himoya ostida","sozlamalar PIN bilan yopilgan"]],
 vsH: "Oq va qora ro‘yxat: farqi nimada",
 vs: [["block","#E0457B","Qora ro‘yxat","Siz bloklagandan tashqari hammasi ochiq. Yangi va notanish narsa siz tekshirib ulgurmasingizdan bolaga yetib boradi."],["verified_user","#16C869","Oq ro‘yxat","Siz ruxsat bergandan tashqari hammasi yopiq. Yangi kanal o‘zi paydo bo‘lmaydi — faqat sizning qaroringizdan keyin."]],
 vsNote: "Mitti-GO faqat oq ro‘yxat asosida ishlaydi: bu qo‘shimcha rejim emas, ilovaning asosi. Bu yondashuv YouTube Kids’dan nimasi bilan farq qilishi — <a href=\"/uz/blog/mitti-go-va-youtube-kids-farqi/\">«Mitti-GO YouTube Kids’dan nimasi bilan farq qiladi?»</a> maqolasida.",
 stepsH: "Qanday ishlaydi: 6 qadam",
 s: [
  ["Ota-ona tanlaydi", "Mitti-GO tanlovidan kanal qo‘shing yoki o‘zingiznikini toping — nomi, @nomi yoki havolasi bo‘yicha."],
  ["Butun kanal yoki pleylist", "Muallifga ishonsangiz, butun kanalga ruxsat bering. Yoki alohida pleylistni tanlang — kanalning qolgan qismi yopiq qoladi va bola uning sahifasini ocha olmaydi."],
  ["Faqat sizning kutubxonangiz", "Bola faqat siz tanlagan kontentni ko‘radi. Qidiruv faqat ruxsat berilgan kutubxona ichida — to‘g‘ridan-to‘g‘ri qurilmada ishlaydi."],
  ["Keraksizini yashirish mumkin", "Qo‘shilgan kanaldagi pleylist mos kelmayaptimi? Uni yashiring — bu videolar bolalar kutubxonasidan hamma joydan yo‘qoladi. Yashirilgan pleylistlar limitga kirmaydi."],
  ["Sozlamalar himoya ostida", "Ota-ona bo‘limi PIN bilan, xohishga ko‘ra barmoq izi yoki Face ID bilan yopilgan. Shorts odatda o‘chiq, yoqilsa — faqat ruxsat berilgan kanallardan."],
  ["Esda tuting", "Ruxsat berilgan kanalning yangi videolari bolada avtomatik paydo bo‘ladi. Shuning uchun tanlovingizni vaqti-vaqti bilan tekshirib turing, aniqroq tanlash uchun esa alohida pleylistlarga ruxsat bering."]
 ],
 opts: [["subscriptions","var(--blue)","Butun kanal","Muallifning barcha videolari — yangilari ham."],["playlist_play","var(--purple)","Alohida pleylist","Faqat tanlangan videolar, kanalning qolgani yopiq."]],
 pl: ["Qo‘shilgan kanal", [["Multfilmlar","12 ta video",true],["Mashinalar","8 ta video",false],["Qo‘shiqlar","10 ta video",true]], "Yashirilgan"],
 sh: ["Odatda o‘chiq"],
 tipsH: "Yaxshi oq ro‘yxatni qanday tuzish kerak",
 tips: ["<b>3–5 ta kanaldan boshlang.</b> Kichik ro‘yxatni tekshirish oson, bolaga esa tanlash osonroq.", "<b>Katta kanal — pleylistlar bilan yaxshiroq.</b> Mashhur mualliflarda turli yosh uchun videolar bo‘ladi: faqat mos pleylistlarga ruxsat bering.", "<b>Bir-ikki videoni o‘zingiz ko‘ring.</b> Kanalni qanday tez tekshirish — <a href=\"/uz/blog/bola-uchun-kanal-tanlash/\">«5 ta oddiy savol»</a> maqolasida.", "<b>Sevimlilarni yulduzcha bilan belgilang.</b> Sevimli kanallar bolada birinchi turadi — yulduzcha ruxsat bermaydi va limitga kirmaydi.", "<b>Ro‘yxatni haftada bir tekshiring.</b> Nima yangi paydo bo‘lganini ko‘ring va keraksizini yashiring."],
 tipsMore: "Nimadan boshlashni bilmaysizmi? Mana tayyor tanlov: <a href=\"/uz/blog/maktabgacha-yoshdagi-bolalar-uchun-xavfsiz-youtube-kanallar/\">«Maktabgacha yoshdagi bolalar uchun 10 ta xavfsiz YouTube kanali»</a>.",
 faqH: "Ko‘p beriladigan savollar",
 faq: [["Bitta videoga ruxsat berish yoki taqiqlash mumkinmi?", "Yo‘q, faqat kanallar va pleylistlar. Shunday kuzatish oson, yangi videolar esa o‘zi paydo bo‘ladi. Kanalda ortiqcha pleylist bo‘lsa — uni yashiring."], ["Ruxsat berilgan kanalda mos kelmaydigan video chiqsa-chi?", "U tushgan pleylistni yashiring yoki kanalni butunlay o‘chiring — video bolada darhol yo‘qoladi. Ko‘proq nazorat xohlasangiz, bu muallifning faqat alohida pleylistlariga ruxsat bering."], ["Bola kanal yashirilgani yoki o‘chirilganini ko‘radimi?", "Yo‘q. Ruxsat bekor qilingan hamma narsa shunchaki jimgina yo‘qoladi — «Ota-ona tomonidan bloklangan» yozuvlarisiz."], ["Bepul nechta kanal qo‘shish mumkin?", "5 tagacha butun kanal va 10 tagacha alohida pleylist. Qo‘shilgan kanallar pleylistlari, yashirish va Sevimlilar — cheklovsiz. Batafsil — <a href=\"/uz/pricing/\">Tariflar</a> sahifasida."]],
 call: {title:"Siz tanlagan narsalardan iborat sokin muhit", text:"Oq ro‘yxat — taqiqlar to‘plami emas, balki o‘zingiz yaxshi deb bilgan narsalardan iborat sokin muhit.", pill:"Faqat ruxsat berilgan", link:"Mitti-GO qanday ishlaydi", href:"/uz/how-it-works/"}
},
en: {
 intro: `<p>A <b>whitelist</b> is a list of channels and playlists you've approved. In Mitti-GO that's all your child sees: no recommendations from across YouTube, no random channels and no “one more video” from the algorithm.</p>
<p>It sounds simple, but the details matter: you can allow a whole channel or just one playlist, hide what you don't want and lock the settings with a PIN. Here's how it works, step by step.</p>`,
 facts: [["verified_user","Only what you approve","your child sees your list"],["playlist_add_check","Channel or playlist","you decide how wide to go"],["lock","Protected","settings locked with a PIN"]],
 vsH: "Whitelist vs blacklist: what's the difference",
 vs: [["block","#E0457B","Blacklist","Everything is open except what you've blocked. New and unfamiliar content reaches your child before you get a chance to check it."],["verified_user","#16C869","Whitelist","Everything is closed except what you've allowed. A new channel never appears on its own — only after you decide."]],
 vsNote: "Mitti-GO works only as a whitelist: it isn't an extra mode, it's the foundation of the app. How that differs from YouTube Kids — see <a href=\"/en/blog/mitti-go-vs-youtube-kids/\">“How is Mitti-GO different from YouTube Kids?”</a>.",
 stepsH: "How it works: 6 steps",
 s: [
  ["The parent chooses", "Add a channel from Mitti-GO's suggestions or find your own — by name, @handle or link."],
  ["Whole channel or a playlist", "Allow the whole channel if you trust the creator. Or pick a single playlist — the rest of the channel stays closed and your child can't open its page."],
  ["Only your library", "Your child sees only the content you chose. Search works only inside the approved library, right on the device."],
  ["Hide what you don't need", "Don't like a playlist in an added channel? Hide it — those videos disappear from your child's library everywhere. Hidden playlists don't count toward limits."],
  ["Settings are protected", "The parent area is locked with a PIN, or a fingerprint or Face ID if you like. Shorts are off by default, and if you turn them on — only from approved channels."],
  ["Worth remembering", "New videos from an approved channel appear for your child automatically. So check your choices from time to time, and for finer control allow separate playlists."]
 ],
 opts: [["subscriptions","var(--blue)","Whole channel","All the creator's videos — new ones too."],["playlist_play","var(--purple)","Single playlist","Only the chosen videos; the rest of the channel stays closed."]],
 pl: ["Added channel", [["Cartoons","12 videos",true],["Cars","8 videos",false],["Songs","10 videos",true]], "Hidden"],
 sh: ["Off by default"],
 tipsH: "How to build a good whitelist",
 tips: ["<b>Start with 3–5 channels.</b> A short list is easier to check and easier for your child to choose from.", "<b>Big channel? Use playlists.</b> Popular creators often have videos for different ages: allow only the playlists that fit.", "<b>Watch a couple of videos yourself.</b> A quick way to check a channel — <a href=\"/en/blog/how-to-choose-a-channel-for-kids/\">“5 simple questions”</a>.", "<b>Star the favourites.</b> Favorite channels come first for your child — a star grants no access and doesn't count toward limits.", "<b>Review the list once a week.</b> See what's new and hide what you don't want."],
 tipsMore: "Not sure where to start? Here's a ready-made list: <a href=\"/en/blog/safe-youtube-channels-for-preschoolers/\">“10 safe YouTube channels for preschoolers”</a>.",
 faqH: "Common questions",
 faq: [["Can I allow or block a single video?", "No — only channels and playlists. It's easier to keep track, and new videos arrive on their own. If a channel has a playlist you don't want, hide it."], ["What if an unsuitable video appears on an approved channel?", "Hide the playlist it's in, or remove the channel entirely — the video disappears for your child right away. For more control, allow only separate playlists from that creator."], ["Will my child see that a channel was hidden or removed?", "No. Anything that's no longer allowed simply disappears — no “Blocked by your parent” messages."], ["How many channels can I add for free?", "Up to 5 whole channels and up to 10 separate playlists. Playlists of added channels, hiding and Favorites are unlimited. More on the <a href=\"/en/pricing/\">Plans</a> page."]],
 call: {title:"A calm space made of what you chose", text:"A whitelist isn't a set of bans — it's a calm space made of what you yourself think is good.", pill:"Only what you approve", link:"How Mitti-GO works", href:"/en/how-it-works/"}
}
};
/* labels inside the illustrated step cards (search text, flow banner) */
const WL_UI = {
  ru: { lead: "Вы выбираете каналы и плейлисты — ребёнок смотрит только разрешённое.", search: "Синий трактор", flow: ["Родитель выбирает", "Mitti-GO показывает", "Ребёнок смотрит"] },
  uz: { lead: "Siz kanal va pleylistlarni tanlaysiz — bola faqat ruxsat berilganini ko‘radi.", search: "Ko‘k traktor", flow: ["Ota-ona tanlaydi", "Mitti-GO ko‘rsatadi", "Bola tomosha qiladi"] },
  en: { lead: "You choose channels and playlists — your child watches only what's approved.", search: "Blue tractor", flow: ["Parents choose", "Mitti-GO shows", "Kids watch"] }
};
/* six illustrated step cards in two columns + the "parent → Mitti-GO → child" banner (styled like the infographic) */
function mgWlSteps(t, u){
  const B = "/assets/images/blog/", im = (f, cls) => `<img class="${cls || ""}" src="${B}${f}.webp" alt="" loading="lazy">`;
  const mini = ["wl-mini-bear", "wl-mini-car", "wl-mini-bunny"];
  const visual = [
    `<div class="wl-search"><span class="ms">search</span><span>${u.search}</span><span class="ms">close</span></div>
     <div class="wl-thumbs">${im("wl-thumb-bear")}${im("wl-thumb-tractor")}${im("wl-thumb-bunny")}<span class="wl-plus ms">add</span></div>`,
    `<div class="wl-two"><div class="wl-opts">
       <div class="wl-opt"><span class="ms ok">check_circle</span><div><b>${t.opts[0][2]}</b><small>${t.opts[0][3]}</small></div></div>
       <div class="wl-opt"><span class="ms play">play_circle</span><div><b>${t.opts[1][2]}</b><small>${t.opts[1][3]}</small></div></div></div>
     <div class="wl-list">${t.pl[1].map(([name], i) => `<div class="wl-row">${im(mini[i])}<span>${name}</span><span class="ms ${i === 0 ? "ok" : "off"}">${i === 0 ? "check_circle" : "radio_button_unchecked"}</span></div>`).join("")}</div></div>`,
    im("whitelist-kids-library", "wl-wide"),
    `<div class="wl-hide"><div class="wl-list">${t.pl[1].map(([name, , on], i) => `<div class="wl-row${on ? "" : " is-hidden"}">${im(mini[i])}<span>${name}</span><span class="ms ${on ? "ok" : "eye"}">${on ? "check_circle" : "visibility_off"}</span></div>`).join("")}</div>
     <span class="ms wl-to">arrow_forward</span>${im("wl-hidden-tile", "wl-ghost")}</div>`,
    `<div class="wl-pin"><span>*</span><span>*</span><span>*</span><span>*</span></div>
     <div class="wl-shorts"><span class="ms">slow_motion_video</span><div><b>Shorts</b><small>${t.sh[0]}</small></div><span class="mgt-sw" aria-hidden="true"></span></div>`,
    ""
  ];
  const art = ["wl-art-mom", "", "", "", "wl-art-lock", "whitelist-check-regularly"];
  const badge = ["", "wl-art-bear", "", "wl-art-bear", "", ""];
  return `<div class="wl-grid">${t.s.map(([title, text], i) => `<div class="wl-card wl-c${i + 1}${art[i] ? " has-art" : ""}">
  <div class="wl-head"><span class="wl-num">${i + 1}.</span><h3>${title}</h3></div>
  <div class="wl-main"><div class="wl-body">${badge[i] ? im(badge[i], "wl-badge") : ""}<p>${text}</p>${visual[i]}</div>${art[i] ? im(art[i], "wl-art") : ""}</div>
</div>`).join("")}</div>
<div class="wl-flow"><div class="wl-fi">${im("wl-av-parent", "wl-av")}<b>${u.flow[0]}</b></div><span class="ms wl-arrow">arrow_forward</span><div class="wl-fi"><img class="wl-av wl-mascot" src="/assets/images/mascot-waving.webp" alt="" loading="lazy"><b>${u.flow[1]}</b></div><span class="ms wl-arrow">arrow_forward</span><div class="wl-fi">${im("wl-av-kid", "wl-av")}<b>${u.flow[2]}</b></div></div>`;
}
function mgWlBody(l){
  const t = WL_TXT[l], u = WL_UI[l], B = "/assets/images/blog/";
  return `${t.intro}
<p class="wl-lead">${u.lead}</p>
<h2>${t.stepsH}</h2>
${mgWlSteps(t, u)}
<h2>${t.vsH}</h2>
${mgCards(t.vs)}
<div class="note"><span class="ms">info</span><p>${t.vsNote}</p></div>
<h2>${t.tipsH}</h2>
<ol class="steps">${t.tips.map(x => `<li><span>${x}</span></li>`).join("")}</ol>
<p>${t.tipsMore}</p>
<h2>${t.faqH}</h2>
<div class="faq faq-list in">${t.faq.map(([q, a]) => `<details><summary><span>${q}</span><span class="ms">add</span></summary><p>${a}</p></details>`).join("")}</div>
${mgCallout({img:B + "whitelist-family.webp", title:t.call.title, text:t.call.text, pill:t.call.pill, link:t.call.link, href:t.call.href})}`;
}

/* "Should parents watch YouTube with their child?" post: one layout, texts per language */
const TW_TXT = {
ru: {
 intro: `<p>Да, особенно в дошкольном возрасте. Совместный просмотр помогает ребёнку не просто смотреть, а учиться: лучше понимать увиденное, развивать речь и мышление. А ещё он делает просмотр безопаснее.</p>
<p>Это не значит, что нужно сидеть рядом каждую минуту. Но первые серии нового канала, новые темы и вечерний мультфильм перед сном лучше смотреть вместе. Рассказываем почему и как сделать такое время полезным.</p>`,
 whyH: "Почему важно смотреть вместе",
 why: [["psychology","#16C869","Ребёнок лучше понимает контент","Можно объяснить, задать вопросы, обсудить, что он увидел. Рядом со взрослым легче разобраться в сюжете."],["forum","var(--blue)","Развивается речь","Вы объясняете новые слова, а ребёнок пересказывает и отвечает на вопросы."],["shield","var(--purple)","Меньше рисков","Вы сразу замечаете, если видео не подходит или вызывает тревогу."],["favorite","#E0457B","Крепнет связь","Совместный просмотр — это время для общения, доверия и приятных моментов."],["star","#E8A800","Появляются полезные привычки","Вместе выбираете каналы, договариваетесь о правилах и лимитах."]],
 givesH: "Что даёт совместный просмотр ребёнку",
 gives: ["Развивает речь и словарный запас", "Учит задавать вопросы и думать", "Помогает различать реальность и вымысел", "Формирует правильное отношение к экранному времени", "Делает просмотр более спокойным и осознанным"],
 risksH: "Риски, если ребёнок смотрит один",
 risksLead: "В обычном YouTube ребёнок может случайно наткнуться на неподходящий контент:",
 risksList: ["слишком быстрые и перегружающие ролики", "пугающие или агрессивные сцены", "рекламу и нежелательные рекомендации", "контент, не соответствующий возрасту"],
 risks: [["help","var(--purple)","Неподходящий контент","Даже в обычном YouTube это всё ещё возможно: алгоритм не знает возраст ребёнка."],["schedule","var(--blue)","Сложнее контролировать время","Ребёнок может смотреть дольше, чем нужно, — одно видео сменяет другое."],["track_changes","#E0457B","Меньше обсуждения и обучения","Просмотр превращается в пассивное время: никто не объяснит и не спросит."],["bolt","#E8A800","Может появиться привычка «ещё и ещё»","Без контроля ребёнок чаще просит добавки и тяжелее отрывается от экрана."]],
 doH: "Что делать во время просмотра",
 do: [["forum","var(--blue)","Обсуждайте","Спрашивайте: «Как ты думаешь, что сейчас произошло?»"],["help","#E8A800","Отвечайте на вопросы","Даже простые вопросы важны для развития."],["mood","#0A8C4B","Следите за эмоциями ребёнка","Если что-то пугает или непонятно — объясните или переключите."],["pause_circle","var(--purple)","Делайте паузы","Можно остановить видео и обсудить интересный момент."],["favorite","#E0457B","Показывайте личный пример","Спокойное и внимательное отношение к экрану помогает ребёнку сформировать здоровые привычки."]],
 talkH: "О чём говорить во время просмотра",
 talkLead: "Простые вопросы превращают мультфильм в разговор:",
 talk: ["Кто герой? Что он делает?", "Какие эмоции он чувствует?", "Почему герой поступил так?", "Чему мы можем научиться?", "Что тебе больше всего понравилось?"],
 timeH: "Сколько времени смотреть вместе",
 timeP: "Строгих правил нет, но важно соблюдать баланс. Для дошкольников ВОЗ рекомендует не больше часа экранного времени в день.",
 ages: [["2–4 года","до 1 часа в день","по рекомендации ВОЗ",true],["5–6 лет","около 1–1,5 часа в день","ориентир, лучше меньше",true]],
 timeNote: "Важно не только время, но и то, <b>что</b> и <b>как</b> смотрит ребёнок. Подробнее — в статье <a href=\"/ru/blog/ekrannoe-vremya-dlya-detej/\">«Сколько экранного времени нужно дошкольнику»</a>.",
 chooseH: "Как выбирать видео и каналы",
 choose: ["Подходят по возрасту", "Развивают и обучают", "Не содержат пугающих или агрессивных сцен"],
 chooseMore: "Готовая подборка — в статье <a href=\"/ru/blog/bezopasnye-youtube-kanaly-dlya-doshkolnikov/\">«10 безопасных YouTube-каналов для дошкольников»</a>, а быстрый способ проверить любой канал — в <a href=\"/ru/blog/kak-vybrat-kanal-dlya-rebenka/\">«5 простых вопросах»</a>.",
 dailyH: "Советы на каждый день",
 daily: ["<b>Выбирайте качественные каналы</b> — и только их.", "<b>Смотрите короткие и понятные видео</b>, особенно с малышами.", "<b>Делайте паузы и обсуждайте</b> — «Что происходит?», «Как ты думаешь?».", "<b>Связывайте увиденное с реальной жизнью</b>: нашли в мультфильме — найдите и дома.", "<b>Предлагайте занятие после просмотра</b>: игру, прогулку или творчество.", "<b>Следите за временем</b> и договоритесь о нём заранее."],
 mgH: "Как помогает Mitti-GO",
 mgP: "Mitti-GO создан специально для детей, чтобы просмотр был безопасным, простым и полезным — даже когда вы не рядом.",
 mg: [["verified_user","var(--blue)","Только проверенные каналы","Ребёнок видит только то, что разрешили вы."],["shield_person","#0A8C4B","Родительский контроль","Настройки закрыты PIN-кодом или Face ID."],["playlist_add_check","var(--purple)","Удобный выбор контента","Целые каналы или только нужные плейлисты."],["block","#E0457B","Shorts выключены по умолчанию","Без бесконечной ленты коротких роликов."],["sentiment_satisfied","#E8A800","Спокойная и понятная среда","Без комментариев, лайков и выхода на YouTube."]],
 call: {title:"Главный вывод", text:"Совместный просмотр YouTube — это не контроль ради запретов, а возможность быть рядом, поддерживать и развиваться вместе с ребёнком.", pill:"Смотрите вместе. Выбирайте лучшее.", link:"Как это работает"}
},
uz: {
 intro: `<p>Ha, ayniqsa maktabgacha yoshda. Birgalikda tomosha qilish bolaga shunchaki ko‘rish emas, balki o‘rganishga yordam beradi: ko‘rganini yaxshiroq tushunish, nutq va fikrlashni rivojlantirish. Bundan tashqari, u tomoshani xavfsizroq qiladi.</p>
<p>Bu har daqiqa yonida o‘tirish kerak degani emas. Lekin yangi kanalning birinchi qismlari, yangi mavzular va uyqudan oldingi multfilmni birga ko‘rgan ma’qul. Nega va bu vaqtni qanday foydali qilish haqida gaplashamiz.</p>`,
 whyH: "Nega birga ko‘rish muhim",
 why: [["psychology","#16C869","Bola kontentni yaxshiroq tushunadi","Tushuntirish, savol berish, ko‘rganini muhokama qilish mumkin. Kattalar yonida syujetni tushunish osonroq."],["forum","var(--blue)","Nutq rivojlanadi","Siz yangi so‘zlarni tushuntirasiz, bola esa qayta hikoya qiladi va savollarga javob beradi."],["shield","var(--purple)","Xavf kamroq","Video mos kelmasa yoki xavotir uyg‘otsa, darhol sezasiz."],["favorite","#E0457B","Rishta mustahkamlanadi","Birgalikda tomosha — muloqot, ishonch va yoqimli lahzalar vaqti."],["star","#E8A800","Foydali odatlar paydo bo‘ladi","Kanallarni birga tanlaysiz, qoidalar va limitlar haqida kelishasiz."]],
 givesH: "Birgalikda tomosha bolaga nima beradi",
 gives: ["Nutq va so‘z boyligini rivojlantiradi", "Savol berishga va o‘ylashga o‘rgatadi", "Haqiqat va xayolni farqlashga yordam beradi", "Ekran vaqtiga to‘g‘ri munosabatni shakllantiradi", "Tomoshani yanada sokin va ongli qiladi"],
 risksH: "Bola yolg‘iz ko‘rsa qanday xavflar bor",
 risksLead: "Oddiy YouTube’da bola tasodifan mos kelmaydigan kontentga duch kelishi mumkin:",
 risksList: ["juda tez va charchatadigan videolar", "qo‘rqinchli yoki tajovuzkor sahnalar", "reklama va keraksiz tavsiyalar", "yoshiga mos kelmaydigan kontent"],
 risks: [["help","var(--purple)","Mos kelmaydigan kontent","Oddiy YouTube’da bu hali ham mumkin: algoritm bolaning yoshini bilmaydi."],["schedule","var(--blue)","Vaqtni nazorat qilish qiyinroq","Bola keragidan uzoqroq ko‘rishi mumkin — bir video ortidan boshqasi keladi."],["track_changes","#E0457B","Muhokama va o‘rganish kamroq","Tomosha passiv vaqtga aylanadi: hech kim tushuntirmaydi va so‘ramaydi."],["bolt","#E8A800","«Yana va yana» odati paydo bo‘lishi mumkin","Nazoratsiz bola tez-tez qo‘shimcha so‘raydi va ekrandan qiyinroq ajraladi."]],
 doH: "Tomosha vaqtida nima qilish kerak",
 do: [["forum","var(--blue)","Muhokama qiling","So‘rang: «Sening fikringcha, hozir nima bo‘ldi?»"],["help","#E8A800","Savollarga javob bering","Oddiy savollar ham rivojlanish uchun muhim."],["mood","#0A8C4B","Bolaning his-tuyg‘ulariga e’tibor bering","Biror narsa qo‘rqitsa yoki tushunarsiz bo‘lsa — tushuntiring yoki almashtiring."],["pause_circle","var(--purple)","To‘xtab turing","Videoni to‘xtatib, qiziq lahzani muhokama qilish mumkin."],["favorite","#E0457B","Shaxsiy namuna ko‘rsating","Ekranga sokin va e’tiborli munosabat bolada sog‘lom odatlarni shakllantiradi."]],
 talkH: "Tomosha vaqtida nima haqida gaplashish mumkin",
 talkLead: "Oddiy savollar multfilmni suhbatga aylantiradi:",
 talk: ["Qahramon kim? U nima qilyapti?", "U qanday his-tuyg‘ularni his qilyapti?", "Qahramon nega shunday qildi?", "Biz bundan nimani o‘rganishimiz mumkin?", "Senga eng ko‘p nima yoqdi?"],
 timeH: "Birga qancha vaqt ko‘rish kerak",
 timeP: "Qat’iy qoidalar yo‘q, lekin muvozanatni saqlash muhim. Maktabgacha yoshdagi bolalar uchun JSST kuniga bir soatdan ko‘p bo‘lmagan ekran vaqtini tavsiya qiladi.",
 ages: [["2–4 yosh","kuniga 1 soatgacha","JSST tavsiyasi bo‘yicha",true],["5–6 yosh","kuniga taxminan 1–1,5 soat","mo‘ljal, kamroq bo‘lsa yaxshi",true]],
 timeNote: "Faqat vaqt emas, bola <b>nimani</b> va <b>qanday</b> ko‘rishi ham muhim. Batafsil — <a href=\"/uz/blog/bolalar-uchun-ekran-vaqti/\">«Maktabgacha yoshdagi bolaga qancha ekran vaqti kerak»</a> maqolasida.",
 chooseH: "Video va kanallarni qanday tanlash kerak",
 choose: ["Yoshiga mos keladi", "Rivojlantiradi va o‘rgatadi", "Qo‘rqinchli yoki tajovuzkor sahnalar yo‘q"],
 chooseMore: "Tayyor tanlov — <a href=\"/uz/blog/maktabgacha-yoshdagi-bolalar-uchun-xavfsiz-youtube-kanallar/\">«Maktabgacha yoshdagi bolalar uchun 10 ta xavfsiz YouTube kanali»</a> maqolasida, istalgan kanalni tez tekshirish usuli esa <a href=\"/uz/blog/bola-uchun-kanal-tanlash/\">«5 ta oddiy savol»</a>da.",
 dailyH: "Har kunlik maslahatlar",
 daily: ["<b>Sifatli kanallarni tanlang</b> — va faqat ularni.", "<b>Qisqa va tushunarli videolarni ko‘ring</b>, ayniqsa kichkintoylar bilan.", "<b>To‘xtab, muhokama qiling</b> — «Nima bo‘lyapti?», «Sen qanday o‘ylaysan?».", "<b>Ko‘rganlarni haqiqiy hayot bilan bog‘lang</b>: multfilmda topdingizmi — uyda ham toping.", "<b>Tomoshadan keyin mashg‘ulot taklif qiling</b>: o‘yin, sayr yoki ijod.", "<b>Vaqtni kuzating</b> va bu haqda oldindan kelishib oling."],
 mgH: "Mitti-GO qanday yordam beradi",
 mgP: "Mitti-GO aynan bolalar uchun yaratilgan — tomosha siz yonida bo‘lmaganingizda ham xavfsiz, oddiy va foydali bo‘lishi uchun.",
 mg: [["verified_user","var(--blue)","Faqat tekshirilgan kanallar","Bola faqat siz ruxsat bergan narsani ko‘radi."],["shield_person","#0A8C4B","Ota-ona nazorati","Sozlamalar PIN yoki Face ID bilan yopilgan."],["playlist_add_check","var(--purple)","Kontentni qulay tanlash","Butun kanallar yoki faqat kerakli pleylistlar."],["block","#E0457B","Shorts odatda o‘chiq","Qisqa videolarning cheksiz lentasisiz."],["sentiment_satisfied","#E8A800","Sokin va tushunarli muhit","Izohlar, layklar va YouTube’ga chiqishlarsiz."]],
 call: {title:"Asosiy xulosa", text:"YouTube’ni birga ko‘rish — taqiqlar uchun nazorat emas, balki bola yonida bo‘lish, uni qo‘llab-quvvatlash va birga rivojlanish imkoniyati.", pill:"Birga ko‘ring. Eng yaxshisini tanlang.", link:"Qanday ishlaydi"}
},
en: {
 intro: `<p>Yes — especially in the preschool years. Watching together helps a child not just watch but learn: understand what they see, build language and thinking skills. It also makes watching safer.</p>
<p>That doesn't mean sitting next to them every minute. But the first episodes of a new channel, new topics and the bedtime cartoon are best watched together. Here's why — and how to make that time worthwhile.</p>`,
 whyH: "Why watching together matters",
 why: [["psychology","#16C869","Your child understands more","You can explain, ask questions and talk about what they saw. With an adult nearby, a story is easier to follow."],["forum","var(--blue)","Language grows","You explain new words; your child retells and answers questions."],["shield","var(--purple)","Fewer risks","You notice right away if a video isn't suitable or makes them anxious."],["favorite","#E0457B","A stronger bond","Watching together is time for talking, trust and nice moments."],["star","#E8A800","Healthy habits take root","You choose channels together and agree on rules and limits."]],
 givesH: "What watching together gives your child",
 gives: ["Builds language and vocabulary", "Teaches them to ask questions and think", "Helps tell reality from fiction", "Shapes a healthy attitude to screen time", "Makes watching calmer and more mindful"],
 risksH: "The risks when a child watches alone",
 risksLead: "On regular YouTube a child can easily stumble on unsuitable content:",
 risksList: ["fast-paced, overstimulating videos", "scary or aggressive scenes", "ads and unwanted recommendations", "content that isn't right for their age"],
 risks: [["help","var(--purple)","Unsuitable content","On regular YouTube it's still possible: the algorithm doesn't know your child's age."],["schedule","var(--blue)","Time is harder to manage","A child can watch longer than they should — one video follows another."],["track_changes","#E0457B","Less talking and learning","Watching turns into passive time: nobody explains or asks."],["bolt","#E8A800","A “one more” habit can form","Without guidance, kids ask for more and find it harder to stop."]],
 doH: "What to do while you watch",
 do: [["forum","var(--blue)","Talk about it","Ask: “What do you think just happened?”"],["help","#E8A800","Answer questions","Even simple questions matter for development."],["mood","#0A8C4B","Watch your child's feelings","If something is scary or confusing, explain it or switch to something else."],["pause_circle","var(--purple)","Take pauses","Stop the video and talk about an interesting moment."],["favorite","#E0457B","Set an example","A calm, mindful attitude to screens helps your child build healthy habits."]],
 talkH: "What to talk about while watching",
 talkLead: "Simple questions turn a cartoon into a conversation:",
 talk: ["Who is the hero? What are they doing?", "How are they feeling?", "Why did they do that?", "What can we learn from this?", "What did you like most?"],
 timeH: "How much to watch together",
 timeP: "There are no strict rules, but balance matters. For preschoolers, the WHO recommends no more than one hour of screen time a day.",
 ages: [["Ages 2–4","up to 1 hour a day","as the WHO recommends",true],["Ages 5–6","about 1–1.5 hours a day","a guideline — less is better",true]],
 timeNote: "It's not only about time but also <b>what</b> and <b>how</b> your child watches. More in <a href=\"/en/blog/screen-time-for-kids/\">“How much screen time does a preschooler need”</a>.",
 chooseH: "How to choose videos and channels",
 choose: ["Right for their age", "Teach and develop", "No scary or aggressive scenes"],
 chooseMore: "For a ready-made list, see <a href=\"/en/blog/safe-youtube-channels-for-preschoolers/\">“10 safe YouTube channels for preschoolers”</a>, and for a quick way to check any channel — <a href=\"/en/blog/how-to-choose-a-channel-for-kids/\">“5 simple questions”</a>.",
 dailyH: "Everyday tips",
 daily: ["<b>Choose quality channels</b> — and only those.", "<b>Watch short, clear videos</b>, especially with little ones.", "<b>Pause and talk</b> — “What's happening?”, “What do you think?”.", "<b>Link what you see to real life</b>: spotted it in a cartoon? Find it at home too.", "<b>Offer an activity afterwards</b>: a game, a walk or something creative.", "<b>Keep an eye on time</b> and agree on it in advance."],
 mgH: "How Mitti-GO helps",
 mgP: "Mitti-GO is made especially for kids, so watching stays safe, simple and useful — even when you're not right there.",
 mg: [["verified_user","var(--blue)","Only approved channels","Your child sees only what you allowed."],["shield_person","#0A8C4B","Parental controls","Settings are locked with a PIN or Face ID."],["playlist_add_check","var(--purple)","Easy content choice","Whole channels or just the playlists you want."],["block","#E0457B","Shorts off by default","No endless feed of short videos."],["sentiment_satisfied","#E8A800","A calm, clear space","No comments, no likes and no way out to YouTube."]],
 call: {title:"The bottom line", text:"Watching YouTube together isn't control for the sake of rules — it's a chance to be there, support your child and grow together.", pill:"Watch together. Choose the best.", link:"How it works"}
}
};
function mgTwBody(l){
  const t = TW_TXT[l], B = "/assets/images/blog/";
  const split = (inner, img) => `<div class="split"><div>${inner}</div><img src="${B}${img}.webp" alt="" loading="lazy"></div>`;
  return `${t.intro}
<h2>${t.whyH}</h2>
${mgIconList(t.why, B + "watch-together-mom-explains.webp")}
<h2>${t.givesH}</h2>
${split(`<ul class="checklist">${t.gives.map(x => `<li>${x}</li>`).join("")}</ul>`, "watch-together-idea")}
<h2>${t.risksH}</h2>
${split(`<p>${t.risksLead}</p><ul>${t.risksList.map(x => `<li>${x}</li>`).join("")}</ul>`, "watch-together-alone-risks")}
${mgCards(t.risks)}
<h2>${t.doH}</h2>
${mgIconList(t.do)}
<h2>${t.talkH}</h2>
${split(`<p>${t.talkLead}</p><div class="say ask">${t.talk.map(x => `<span>${x}</span>`).join("")}</div>`, "watch-together-talk")}
<h2>${t.timeH}</h2>
<p>${t.timeP}</p>
${mgAges(t.ages)}
<div class="note"><span class="ms">lightbulb</span><p>${t.timeNote}</p></div>
<h2>${t.chooseH}</h2>
${split(`<ul class="checklist">${t.choose.map(x => `<li>${x}</li>`).join("")}</ul>`, "watch-together-choose-channels")}
<p>${t.chooseMore}</p>
<h2>${t.dailyH}</h2>
<ol class="steps">${t.daily.map(x => `<li><span>${x}</span></li>`).join("")}</ol>
<h2>${t.mgH}</h2>
<p>${t.mgP}</p>
${mgIconList(t.mg)}
${mgCallout({img:B + "watch-together-family.webp", title:t.call.title, text:t.call.text, pill:t.call.pill, link:t.call.link, href:"index.html#how"})}`;
}

/* "10 safe YouTube channels for preschoolers" post: one layout, texts per language */
const PRE_CH = [
  ["CoComelon – Nursery Rhymes", "cocomelon", "1–5"],
  ["Sesame Street", "sesame-street", "2–6"],
  ["Super Simple Songs", "super-simple-songs", "1–5"],
  ["Numberblocks", "numberblocks", "3–6"],
  ["Peppa Pig – Official Channel", "peppa-pig", "2–6"],
  ["Blippi – Educational Videos", "blippi", "2–6"],
  ["PBS KIDS", "pbs-kids", "2–6"],
  ["Masha and the Bear", "masha-and-the-bear", "2–6"],
  ["Hey Duggee", "hey-duggee", "2–6"],
  ["Khan Academy Kids", "khan-academy-kids", "2–6"]
];
const PRE_TXT = {
ru: {
 years: "лет",
 names: { 7: "Маша и Медведь" },
 intro: `<p>YouTube — огромная библиотека детского видео. Но рядом с хорошими мультфильмами там легко наткнуться на бессмысленные, слишком шумные или просто неподходящие для малыша ролики. А алгоритм рекомендаций не знает, что вашему ребёнку четыре года.</p>
<p>Мы собрали <b>10 каналов, проверенных временем и миллионами родителей</b>. Они развивают речь, учат счёту и пониманию эмоций — и при этом остаются спокойными и понятными для дошкольников.</p>`,
 facts: [["verified_user","Безопасный контент","официальные каналы студий"],["psychology","Развитие и обучение","речь, счёт, эмоции, логика"],["favorite","Подходит малышам","от 1 года до 6 лет"]],
 howH: "Как мы выбирали каналы",
 how: ["Только официальные каналы студий и образовательных организаций", "Понятный возраст — от 1 года до 6 лет", "Спокойный темп, простая речь и понятные сюжеты", "Польза: речь, счёт, эмоции, общение, кругозор", "Без пугающих сцен, грубости и «взрослых» шуток"],
 listH: "10 каналов для дошкольников",
 ch: [
  ["Популярные песенки, детские стишки и простые обучающие истории про малыша Джей-Джея и его семью. Анимация яркая — лучше смотреть короткими сериями.", ["развивает речь и слух", "учит базовым навыкам: цвета, счёт, распорядок дня", "простая и понятная анимация"]],
  ["Легендарный образовательный проект с Элмо, Коржиком и Большой Птицей. Его делает некоммерческая организация Sesame Workshop.", ["развитие социальных навыков", "эмоции и дружба", "азбука, цифры, логика"]],
  ["Простые и запоминающиеся песни на английском. Проект придумали учителя английского языка специально для самых маленьких.", ["развитие речи", "новые слова и фразы", "спокойный темп и простая анимация"]],
  ["Весёлые истории от BBC, в которых цифры — это персонажи. Помогают понять счёт и основы математики.", ["изучение чисел", "логика и счёт", "наглядные примеры"]],
  ["Простые и добрые истории о семье, друзьях и повседневной жизни. Серии короткие — около пяти минут.", ["понятные ситуации из жизни", "развитие речи", "короткие серии"]],
  ["Познаём мир вместе с Блиппи: машины, профессии, животные и многое другое — в настоящих местах, а не только в мультфильме.", ["реальные предметы и ситуации", "расширяет кругозор", "подходит любознательным детям"]],
  ["Официальный канал американского общественного телевидения: познавательные мультфильмы и шоу для малышей, например «Даниэль Тигр».", ["развивает самостоятельность", "учит понимать эмоции", "безопасная и проверенная среда"]],
  ["Добрые и весёлые истории о дружбе и приключениях непоседливой Маши. Мультфильм выходит на многих языках, в том числе на русском.", ["учит доброте и взаимопомощи", "развивает воображение", "понятные и короткие серии"]],
  ["Приключения в «Клубе Дагги» от BBC: зверята получают значки за новые умения и важные жизненные навыки.", ["работа в команде", "уважение и доброта", "простые и понятные уроки"]],
  ["Образовательный канал некоммерческой организации Khan Academy: чтение, счёт и первые шаги в учёбе.", ["чтение, математика, логика", "развитие мышления", "спокойный и качественный контент"]]
 ],
 ageNote: "Возраст указан ориентировочно. Посмотрите пару серий сами — вы лучше всех знаете своего ребёнка. А как быстро проверить новый канал, мы рассказали в статье <a href=\"/ru/blog/kak-vybrat-kanal-dlya-rebenka/\">«5 простых вопросов: стоит ли разрешать канал»</a>.",
 whyH: "Почему именно эти каналы",
 why: [["child_care","var(--blue)","Подходят для дошкольного возраста","Темп, речь и сюжеты рассчитаны на детей от 1 года до 6 лет."],["verified_user","#16C869","Безопасный и качественный контент","Это официальные каналы известных студий и образовательных организаций."],["psychology","var(--purple)","Развивают полезные навыки","Речь, счёт, эмоции, общение и интерес к окружающему миру."],["groups","#E8A800","Проверены миллионами родителей","Эти каналы много лет смотрят семьи по всему миру."]],
 timeH: "Сколько можно смотреть",
 timeP: "Даже самый полезный канал не заменяет игры, прогулки и общение. Всемирная организация здравоохранения советует:",
 ages: [["До 2 лет","лучше без экрана","кроме видеозвонков с близкими",false],["2–5 лет","до 1 часа в день","и чем меньше, тем лучше",true]],
 timeMore: "Подробнее — в статье <a href=\"/ru/blog/ekrannoe-vremya-dlya-detej/\">«Сколько экранного времени нужно дошкольнику»</a>.",
 tipsH: "Как смотреть с пользой",
 tips: [["groups","var(--blue)","Смотрите вместе","Хотя бы первые разы: так вы поймёте, подходит ли канал, и сможете обсудить увиденное."],["forum","var(--purple)","Обсуждайте и задавайте вопросы","Что понравилось? Что сделал герой? Так видео превращается в разговор, а не в фон."],["music_note","#E0457B","Повторяйте песни и слова","Пойте вместе, повторяйте движения — особенно с английскими каналами."],["tv_off","#B07A00","Не включайте фоном","Видео «для шума» мешает играть и концентрироваться. Включили — смотрите, закончили — выключили."]],
 addH: "Как добавить эти каналы в Mitti-GO",
 add: ["<b>Откройте родительский раздел</b> во вкладке «Профиль» — по PIN или Face ID.", "<b>«Управление контентом» → добавить канал.</b> Найдите его по названию, @имени или ссылке — или выберите из подборки Mitti GO.", "<b>Разрешите весь канал или только нужные плейлисты</b> — например, только песни на английском.", "<b>Готово.</b> Ребёнок увидит только добавленные каналы, а Shorts по умолчанию выключены."],
 call: {title:"Хороший контент сегодня — большие возможности завтра", text:"В Mitti-GO ребёнок видит только каналы, которые выбрали вы: без случайных рекомендаций, комментариев и выхода на YouTube.", pill:"Родитель выбирает. Ребёнок смотрит.", link:"Как это работает"}
},
uz: {
 years: "yosh",
 names: { 7: "Masha va Ayiq" },
 intro: `<p>YouTube — bolalar videolarining ulkan kutubxonasi. Lekin yaxshi multfilmlar yonida ma’nosiz, juda shovqinli yoki kichkintoyga mos kelmaydigan videolarga duch kelish oson. Tavsiyalar algoritmi esa farzandingiz to‘rt yoshda ekanini bilmaydi.</p>
<p>Biz <b>vaqt va millionlab ota-onalar sinovidan o‘tgan 10 ta kanal</b>ni to‘pladik. Ular nutqni rivojlantiradi, sanashni va his-tuyg‘ularni tushunishni o‘rgatadi — va shu bilan birga maktabgacha yoshdagi bolalar uchun sokin va tushunarli bo‘lib qoladi.</p>`,
 facts: [["verified_user","Xavfsiz kontent","studiyalarning rasmiy kanallari"],["psychology","Rivojlanish va o‘rganish","nutq, sanash, his-tuyg‘ular, mantiq"],["favorite","Kichkintoylar uchun","1 yoshdan 6 yoshgacha"]],
 howH: "Kanallarni qanday tanladik",
 how: ["Faqat studiyalar va ta’lim tashkilotlarining rasmiy kanallari", "Aniq yosh — 1 yoshdan 6 yoshgacha", "Sokin sur’at, oddiy nutq va tushunarli syujetlar", "Foyda: nutq, sanash, his-tuyg‘ular, muloqot, dunyoqarash", "Qo‘rqinchli sahnalar, qo‘pollik va «kattalar» hazillarisiz"],
 listH: "Maktabgacha yoshdagi bolalar uchun 10 ta kanal",
 ch: [
  ["Mashhur qo‘shiqlar, bolalar she’rlari va kichkintoy JJ hamda uning oilasi haqidagi oddiy ta’limiy hikoyalar. Animatsiya yorqin — qisqa qismlar bilan ko‘rgan ma’qul.", ["nutq va eshitishni rivojlantiradi", "asosiy ko‘nikmalarni o‘rgatadi: ranglar, sanash, kun tartibi", "oddiy va tushunarli animatsiya"]],
  ["Elmo, Cookie Monster va Big Bird bilan afsonaviy ta’limiy loyiha. Uni notijorat tashkilot Sesame Workshop yaratadi.", ["ijtimoiy ko‘nikmalarni rivojlantirish", "his-tuyg‘ular va do‘stlik", "alifbo, raqamlar, mantiq"]],
  ["Ingliz tilidagi oddiy va esda qoladigan qo‘shiqlar. Loyihani ingliz tili o‘qituvchilari aynan eng kichiklar uchun o‘ylab topgan.", ["nutqni rivojlantirish", "yangi so‘z va iboralar", "sokin sur’at va oddiy animatsiya"]],
  ["BBC’ning raqamlar qahramonga aylangan quvnoq hikoyalari. Sanash va matematika asoslarini tushunishga yordam beradi.", ["raqamlarni o‘rganish", "mantiq va sanash", "ko‘rgazmali misollar"]],
  ["Oila, do‘stlar va kundalik hayot haqida oddiy va mehribon hikoyalar. Qismlar qisqa — taxminan besh daqiqa.", ["hayotdan tushunarli vaziyatlar", "nutqni rivojlantirish", "qisqa qismlar"]],
  ["Blippi bilan dunyoni o‘rganamiz: mashinalar, kasblar, hayvonlar va boshqalar — faqat multfilmda emas, haqiqiy joylarda.", ["haqiqiy narsalar va vaziyatlar", "dunyoqarashni kengaytiradi", "qiziquvchan bolalar uchun"]],
  ["Amerika jamoat televideniyesining rasmiy kanali: kichkintoylar uchun ma’rifiy multfilmlar va shoular, masalan «Daniel Tiger».", ["mustaqillikni rivojlantiradi", "his-tuyg‘ularni tushunishga o‘rgatadi", "xavfsiz va tekshirilgan muhit"]],
  ["Sho‘x Masha haqida do‘stlik va sarguzashtlar to‘g‘risidagi mehribon va quvnoq hikoyalar. Multfilm ko‘plab tillarda chiqadi.", ["mehribonlik va o‘zaro yordamga o‘rgatadi", "tasavvurni rivojlantiradi", "tushunarli va qisqa qismlar"]],
  ["BBC’ning «Duggee klubi»dagi sarguzashtlar: hayvonchalar yangi ko‘nikmalar va muhim hayotiy malakalar uchun nishonlar oladi.", ["jamoada ishlash", "hurmat va mehribonlik", "oddiy va tushunarli darslar"]],
  ["Notijorat tashkilot Khan Academy’ning ta’limiy kanali: o‘qish, sanash va o‘qishdagi ilk qadamlar.", ["o‘qish, matematika, mantiq", "fikrlashni rivojlantirish", "sokin va sifatli kontent"]]
 ],
 ageNote: "Yosh taxminiy ko‘rsatilgan. Bir-ikki qismni o‘zingiz ko‘ring — farzandingizni siz hammadan yaxshi bilasiz. Yangi kanalni qanday tez tekshirish haqida <a href=\"/uz/blog/bola-uchun-kanal-tanlash/\">«5 ta oddiy savol: kanalga ruxsat berish kerakmi»</a> maqolasida yozganmiz.",
 whyH: "Nega aynan shu kanallar",
 why: [["child_care","var(--blue)","Maktabgacha yoshga mos","Sur’at, nutq va syujetlar 1 yoshdan 6 yoshgacha bo‘lgan bolalar uchun mo‘ljallangan."],["verified_user","#16C869","Xavfsiz va sifatli kontent","Bular taniqli studiyalar va ta’lim tashkilotlarining rasmiy kanallari."],["psychology","var(--purple)","Foydali ko‘nikmalarni rivojlantiradi","Nutq, sanash, his-tuyg‘ular, muloqot va atrof-olamga qiziqish."],["groups","#E8A800","Millionlab ota-onalar sinovidan o‘tgan","Bu kanallarni ko‘p yillardan beri butun dunyodagi oilalar tomosha qiladi."]],
 timeH: "Qancha ko‘rish mumkin",
 timeP: "Eng foydali kanal ham o‘yin, sayr va muloqotning o‘rnini bosa olmaydi. Jahon sog‘liqni saqlash tashkiloti quyidagilarni tavsiya qiladi:",
 ages: [["2 yoshgacha","ekransiz yaxshiroq","yaqinlar bilan videoqo‘ng‘iroqlardan tashqari",false],["2–5 yosh","kuniga 1 soatgacha","qancha kam bo‘lsa, shuncha yaxshi",true]],
 timeMore: "Batafsil — <a href=\"/uz/blog/bolalar-uchun-ekran-vaqti/\">«Maktabgacha yoshdagi bolaga qancha ekran vaqti kerak»</a> maqolasida.",
 tipsH: "Qanday qilib foydali tomosha qilish mumkin",
 tips: [["groups","var(--blue)","Birga ko‘ring","Hech bo‘lmaganda birinchi marta: shunda kanal mos keladimi, tushunasiz va ko‘rganlaringizni muhokama qila olasiz."],["forum","var(--purple)","Muhokama qiling va savol bering","Nima yoqdi? Qahramon nima qildi? Shunda video fon emas, suhbatga aylanadi."],["music_note","#E0457B","Qo‘shiq va so‘zlarni takrorlang","Birga kuylang, harakatlarni takrorlang — ayniqsa ingliz tilidagi kanallar bilan."],["tv_off","#B07A00","Fon sifatida qo‘ymang","«Shovqin uchun» qo‘yilgan video o‘ynashga va diqqatni jamlashga xalaqit beradi. Qo‘ydingiz — ko‘ring, tugadi — o‘chiring."]],
 addH: "Bu kanallarni Mitti-GO’ga qanday qo‘shish mumkin",
 add: ["<b>Ota-ona bo‘limini oching</b> — «Profil» yorlig‘ida, PIN yoki Face ID orqali.", "<b>«Kontentni boshqarish» → kanal qo‘shish.</b> Uni nomi, @nomi yoki havolasi bo‘yicha toping — yoki Mitti GO tanlovidan tanlang.", "<b>Butun kanalga yoki faqat kerakli pleylistlarga ruxsat bering</b> — masalan, faqat ingliz tilidagi qo‘shiqlarga.", "<b>Tayyor.</b> Bola faqat qo‘shilgan kanallarni ko‘radi, Shorts esa odatda o‘chiq."],
 call: {title:"Bugungi yaxshi kontent — ertangi katta imkoniyatlar", text:"Mitti-GO’da bola faqat siz tanlagan kanallarni ko‘radi: tasodifiy tavsiyalar, izohlar va YouTube’ga chiqishlarsiz.", pill:"Ota-ona tanlaydi. Bola tomosha qiladi.", link:"Qanday ishlaydi"}
},
en: {
 years: "years",
 names: {},
 intro: `<p>YouTube is a huge library of kids' videos. But next to good cartoons it's easy to stumble on pointless, overly loud or simply unsuitable clips — and the recommendation algorithm has no idea your child is four.</p>
<p>We've picked <b>10 channels trusted by millions of parents over the years</b>. They build language, teach counting and understanding emotions — and stay calm and easy to follow for preschoolers.</p>`,
 facts: [["verified_user","Safe content","official studio channels"],["psychology","Learning & growth","language, numbers, emotions, logic"],["favorite","Made for little ones","ages 1 to 6"]],
 howH: "How we chose the channels",
 how: ["Only official channels of studios and educational organisations", "A clear age range — from 1 to 6", "Calm pace, simple language and easy-to-follow stories", "Real value: language, numbers, emotions, social skills, curiosity", "No scary scenes, rudeness or grown-up jokes"],
 listH: "10 channels for preschoolers",
 ch: [
  ["Popular songs, nursery rhymes and simple learning stories about baby JJ and his family. The animation is bright, so short sessions work best.", ["builds language and listening", "teaches basics: colours, counting, daily routines", "simple, clear animation"]],
  ["The legendary educational show with Elmo, Cookie Monster and Big Bird, made by the non-profit Sesame Workshop.", ["social skills", "emotions and friendship", "letters, numbers, logic"]],
  ["Simple, catchy songs in English, created by English teachers especially for the youngest learners.", ["language development", "new words and phrases", "calm pace and simple animation"]],
  ["Cheerful BBC stories where numbers are the characters. They make counting and early maths easy to grasp.", ["learning numbers", "logic and counting", "visual examples"]],
  ["Simple, kind stories about family, friends and everyday life. Episodes are short — about five minutes.", ["relatable everyday situations", "language development", "short episodes"]],
  ["Explore the world with Blippi: vehicles, jobs, animals and more — in real places, not just in animation.", ["real objects and situations", "broadens horizons", "great for curious kids"]],
  ["The official channel of America's public broadcaster: educational cartoons and shows for little ones, such as Daniel Tiger.", ["builds independence", "helps understand emotions", "a safe, trusted environment"]],
  ["Kind, funny stories about friendship and the adventures of mischievous Masha. The cartoon comes in many languages.", ["teaches kindness and helping others", "sparks imagination", "clear, short episodes"]],
  ["Adventures at the Squirrel Club from the BBC: the animals earn badges for new skills and important life lessons.", ["teamwork", "respect and kindness", "simple, clear lessons"]],
  ["The educational channel of the non-profit Khan Academy: reading, counting and first steps in learning.", ["reading, maths, logic", "thinking skills", "calm, high-quality content"]]
 ],
 ageNote: "Ages are a rough guide. Watch a couple of episodes yourself — you know your child best. For a quick way to check any new channel, see <a href=\"/en/blog/how-to-choose-a-channel-for-kids/\">“5 simple questions: should you allow this channel?”</a>.",
 whyH: "Why these channels",
 why: [["child_care","var(--blue)","Right for preschoolers","Pace, language and stories are made for children aged 1 to 6."],["verified_user","#16C869","Safe, high-quality content","These are official channels of well-known studios and educational organisations."],["psychology","var(--purple)","They build useful skills","Language, counting, emotions, social skills and curiosity about the world."],["groups","#E8A800","Trusted by millions of parents","Families around the world have watched these channels for years."]],
 timeH: "How much is enough",
 timeP: "Even the best channel can't replace play, time outdoors and talking together. The World Health Organization recommends:",
 ages: [["Under 2","better without screens","apart from video calls with family",false],["Ages 2–5","up to 1 hour a day","and less is better",true]],
 timeMore: "More in <a href=\"/en/blog/screen-time-for-kids/\">“How much screen time does a preschooler need”</a>.",
 tipsH: "How to make watching worthwhile",
 tips: [["groups","var(--blue)","Watch together","At least the first few times: you'll see whether the channel fits and can talk about what you watched."],["forum","var(--purple)","Talk and ask questions","What did you like? What did the character do? That turns a video into a conversation, not background noise."],["music_note","#E0457B","Repeat songs and words","Sing along and copy the moves — especially with English-language channels."],["tv_off","#B07A00","Don't leave it on in the background","Background video gets in the way of play and focus. Put it on to watch, switch it off when you're done."]],
 addH: "How to add these channels to Mitti-GO",
 add: ["<b>Open the parent area</b> from the Profile tab — with your PIN or Face ID.", "<b>Manage Content → add a channel.</b> Find it by name, @handle or link — or pick it from Mitti GO's suggestions.", "<b>Allow the whole channel or only the playlists you want</b> — for example, just the English songs.", "<b>Done.</b> Your child sees only the channels you added, and Shorts are off by default."],
 call: {title:"Good content today — bigger opportunities tomorrow", text:"In Mitti-GO your child sees only the channels you chose: no random recommendations, no comments and no way out to YouTube.", pill:"Parents choose. Kids watch.", link:"How it works"}
}
};
function mgPreBody(l){
  const t = PRE_TXT[l], B = "/assets/images/blog/";
  const items = PRE_CH.map(([n, img, age], i) => ({ n: t.names[i] || n, img: B + "preschool-" + img + ".webp", age: `${age} ${t.years}`, d: t.ch[i][0], pros: t.ch[i][1] }));
  return `${t.intro}
${mgFacts(t.facts)}
<h2>${t.howH}</h2>
<ul class="checklist">${t.how.map(x => `<li>${x}</li>`).join("")}</ul>
<h2>${t.listH}</h2>
${mgTopChannels(items)}
<div class="note"><span class="ms">info</span><p>${t.ageNote}</p></div>
<h2>${t.whyH}</h2>
${mgIconList(t.why)}
<h2>${t.timeH}</h2>
<p>${t.timeP}</p>
${mgAges(t.ages)}
<p>${t.timeMore}</p>
<h2>${t.tipsH}</h2>
${mgCards(t.tips)}
<h2>${t.addH}</h2>
<ol class="steps">${t.add.map(x => `<li><span>${x}</span></li>`).join("")}</ol>
${mgCallout({title:t.call.title, text:t.call.text, pill:t.call.pill, link:t.call.link, href:"index.html#how"})}`;
}

/* "Mitti-GO vs YouTube Kids" post: one layout, texts per language */
const YTK_TXT = {
ru: {
 intro: `<p>YouTube Kids уже создан специально для детей. Тогда зачем нужен Mitti-GO?</p>
<p>Это хороший вопрос. Разница не в том, что одно приложение «безопасное», а другое — нет. Разница прежде всего <b>в подходе к выбору контента</b>.</p>`,
 ytH: "Как работает YouTube Kids?",
 ytP: "YouTube Kids — это отдельная детская версия YouTube с гораздо меньшим количеством доступных видео и каналов.",
 ytList: [["Возрастная категория","Родитель выбирает возрастную категорию ребёнка."],["Подбор видео","Система YouTube определяет, какие видео подходят под неё."],["Рекомендации","На рекомендации также могут влиять история просмотров и поиска ребёнка."],["Фильтрация","Google использует автоматические системы фильтрации и ручную проверку части контента."]],
 schemeLead: "То есть в обычном режиме схема примерно такая:",
 scheme: "YouTube Kids выбирает подходящий контент → ребёнок смотрит его → родитель при необходимости блокирует отдельные видео или каналы.",
 mgH: "А как работает Mitti-GO?",
 mgP: "В Mitti-GO мы решили пойти в другую сторону.",
 mgList: [["Сначала родитель выбирает каналы","И только потом ребёнок получает доступ к видео."],["Лента из разрешённых каналов","Если родитель разрешил 5 каналов, приложение формирует детскую ленту из контента этих каналов."],["Никаких «рекомендованных» каналов","Новый канал не должен просто появиться в ленте потому, что алгоритм решил его порекомендовать."]],
 principle: "<b>Принцип простой:</b> родитель выбирает → Mitti-GO показывает → ребёнок смотрит.",
 manH: "Но в YouTube Kids тоже можно выбирать контент вручную",
 man: `<p>Да. И это важно отметить.</p>
<p>В YouTube Kids есть режим «Только одобренный контент». В нём родители могут вручную разрешить определённые видео, каналы и коллекции. Поиск для ребёнка в таком режиме отключается.</p>`,
 tglYt: ["Только одобренный контент","Поиск отключён"],
 man2: `<p>Поэтому идея родительского whitelist сама по себе не уникальна.</p>
<p>Разница в том, что для Mitti-GO такой подход является <b>основой приложения</b>, а не дополнительным режимом.</p>`,
 flowH: "Как это выглядит на практике?",
 flowYt: ["Возрастная категория","Доступный каталог YouTube Kids","Рекомендации","Дополнительные ограничения родителя"],
 flowMg: ["Родитель","Разрешённые каналы","Только их контент"],
 shH: "А что с Shorts?",
 sh1: `<p>Мы считаем, что решение о коротких видео тоже должен принимать родитель. Поэтому в Mitti-GO <b>Shorts отключены по умолчанию</b>.</p>`,
 tglSh: ["Shorts","Отключены по умолчанию"],
 sh2: `<p>Если семья хочет использовать короткие видео — родитель сможет разрешить их. При этом контент всё равно должен оставаться внутри разрешённых каналов.</p>`,
 shNote: "Наша задача не в том, чтобы решить за родителей, что ребёнку можно или нельзя смотреть. Наша задача — дать родителям инструменты, чтобы они могли решить это сами.",
 shMore: `Подробнее — в статье <a href="/ru/blog/vredny-li-shorts-detyam/">«Почему в Mitti-GO Shorts выключены по умолчанию»</a>.`,
 randH: "Никаких случайных каналов",
 rand1: "Именно это мы хотим сделать главным принципом Mitti-GO.",
 randLead: "Ребёнок открывает приложение и видит знакомую среду:",
 randList: ["его мультфильмы","его образовательные каналы","его любимые авторы — из списка, который сформировали родители"],
 rand2: "Без необходимости постоянно проверять, что алгоритм порекомендует следующим.",
 vsH: "YouTube Kids или Mitti-GO?",
 vsYt: "Большая детская видеоплатформа с возрастными фильтрами, рекомендациями и мощными инструментами родительского контроля.",
 vsMg: "Строится вокруг более простой идеи: «Вы выбираете каналы. Ребёнок смотрит только их».",
 call: {title:"Мы не хотим заменить YouTube", text:"Мы хотим дать родителям более простой способ контролировать, из какого контента состоит видеосреда их ребёнка.", pill:"Контент выбирает не алгоритм. Контент выбираете вы.", link:"Как это работает"}
},
uz: {
 intro: `<p>YouTube Kids allaqachon aynan bolalar uchun yaratilgan. Unda Mitti-GO nima uchun kerak?</p>
<p>Bu yaxshi savol. Farq bitta ilova «xavfsiz», boshqasi esa yo‘qligida emas. Farq, avvalo, <b>kontent tanlashga yondashuvda</b>.</p>`,
 ytH: "YouTube Kids qanday ishlaydi?",
 ytP: "YouTube Kids — YouTube’ning alohida bolalar versiyasi bo‘lib, unda video va kanallar ancha kam.",
 ytList: [["Yosh toifasi","Ota-ona bolaning yosh toifasini tanlaydi."],["Videolarni tanlash","YouTube tizimi qaysi videolar unga mos kelishini aniqlaydi."],["Tavsiyalar","Tavsiyalarga bolaning ko‘rish va qidiruv tarixi ham ta’sir qilishi mumkin."],["Filtrlash","Google avtomatik filtrlash tizimlaridan va kontentning bir qismini qo‘lda tekshirishdan foydalanadi."]],
 schemeLead: "Ya’ni oddiy rejimda sxema taxminan shunday:",
 scheme: "YouTube Kids mos kontentni tanlaydi → bola uni ko‘radi → ota-ona kerak bo‘lsa alohida videolar yoki kanallarni bloklaydi.",
 mgH: "Mitti-GO qanday ishlaydi?",
 mgP: "Mitti-GO’da biz boshqa yo‘ldan borishga qaror qildik.",
 mgList: [["Avval ota-ona kanallarni tanlaydi","Shundan keyingina bola videolarni ko‘ra oladi."],["Ruxsat berilgan kanallardan lenta","Agar ota-ona 5 ta kanalga ruxsat bergan bo‘lsa, ilova bolalar lentasini shu kanallar kontentidan tuzadi."],["«Tavsiya qilingan» kanallar yo‘q","Yangi kanal lentada shunchaki algoritm uni tavsiya qilgani uchun paydo bo‘lmasligi kerak."]],
 principle: "<b>Tamoyil oddiy:</b> ota-ona tanlaydi → Mitti-GO ko‘rsatadi → bola tomosha qiladi.",
 manH: "Lekin YouTube Kids’da ham kontentni qo‘lda tanlash mumkin",
 man: `<p>Ha. Va buni ta’kidlash muhim.</p>
<p>YouTube Kids’da «Faqat tasdiqlangan kontent» rejimi bor. Unda ota-onalar ma’lum videolar, kanallar va to‘plamlarga qo‘lda ruxsat berishi mumkin. Bu rejimda bola uchun qidiruv o‘chiriladi.</p>`,
 tglYt: ["Faqat tasdiqlangan kontent","Qidiruv o‘chirilgan"],
 man2: `<p>Shuning uchun ota-ona tuzadigan ruxsat ro‘yxati (whitelist) g‘oyasining o‘zi noyob emas.</p>
<p>Farq shundaki, Mitti-GO uchun bu yondashuv qo‘shimcha rejim emas, balki <b>ilovaning asosi</b>.</p>`,
 flowH: "Amalda bu qanday ko‘rinadi?",
 flowYt: ["Yosh toifasi","YouTube Kids’dagi mavjud katalog","Tavsiyalar","Ota-onaning qo‘shimcha cheklovlari"],
 flowMg: ["Ota-ona","Ruxsat berilgan kanallar","Faqat ularning kontenti"],
 shH: "Shorts-chi?",
 sh1: `<p>Biz qisqa videolar haqidagi qarorni ham ota-ona qabul qilishi kerak deb hisoblaymiz. Shuning uchun Mitti-GO’da <b>Shorts odatda o‘chiq</b>.</p>`,
 tglSh: ["Shorts","Odatda o‘chiq"],
 sh2: `<p>Agar oila qisqa videolardan foydalanishni istasa, ota-ona ularga ruxsat bera oladi. Bunda kontent baribir ruxsat berilgan kanallar doirasida qolishi kerak.</p>`,
 shNote: "Bizning vazifamiz ota-onalar o‘rniga bola nimani ko‘rishi mumkin yoki mumkin emasligini hal qilish emas. Bizning vazifamiz — ota-onalarga buni o‘zlari hal qilishlari uchun vositalar berish.",
 shMore: `Batafsil — <a href="/uz/blog/shorts-bolalarga-zararlimi/">«Nega Mitti-GO’da Shorts odatda o‘chiq»</a> maqolasida.`,
 randH: "Tasodifiy kanallar yo‘q",
 rand1: "Aynan shuni biz Mitti-GO’ning asosiy tamoyiliga aylantirmoqchimiz.",
 randLead: "Bola ilovani ochadi va tanish muhitni ko‘radi:",
 randList: ["o‘zining multfilmlari","o‘zining ta’limiy kanallari","o‘zining sevimli mualliflari — ota-onalar tuzgan ro‘yxatdan"],
 rand2: "Algoritm keyin nimani tavsiya qilishini doim tekshirib turishga hojat yo‘q.",
 vsH: "YouTube Kids yoki Mitti-GO?",
 vsYt: "Yosh filtrlari, tavsiyalar va kuchli ota-ona nazorati vositalariga ega katta bolalar video platformasi.",
 vsMg: "Oddiyroq g‘oya atrofida quriladi: «Siz kanallarni tanlaysiz. Bola faqat ularni ko‘radi».",
 call: {title:"Biz YouTube’ni almashtirmoqchi emasmiz", text:"Biz ota-onalarga farzandining video muhiti qanday kontentdan iborat bo‘lishini nazorat qilishning oddiyroq usulini bermoqchimiz.", pill:"Kontentni algoritm emas, siz tanlaysiz.", link:"Qanday ishlaydi"}
},
en: {
 intro: `<p>YouTube Kids is already made specifically for children. So why would you need Mitti-GO?</p>
<p>It's a fair question. The difference isn't that one app is "safe" and the other isn't. The difference is, above all, <b>in how content gets chosen</b>.</p>`,
 ytH: "How does YouTube Kids work?",
 ytP: "YouTube Kids is a separate kids' version of YouTube with far fewer videos and channels available.",
 ytList: [["Age category","The parent picks the child's age category."],["Video selection","YouTube's systems decide which videos fit that category."],["Recommendations","Recommendations can also be shaped by the child's watch and search history."],["Filtering","Google uses automated filtering systems and manually reviews part of the content."]],
 schemeLead: "So in the default mode the flow looks roughly like this:",
 scheme: "YouTube Kids picks suitable content → the child watches it → the parent blocks individual videos or channels if needed.",
 mgH: "And how does Mitti-GO work?",
 mgP: "With Mitti-GO we decided to go the other way.",
 mgList: [["The parent picks channels first","Only then does the child get access to videos."],["A feed from allowed channels","If a parent allows 5 channels, the app builds the child's feed from those channels' content."],["No \"recommended\" channels","A new channel shouldn't just show up in the feed because an algorithm decided to recommend it."]],
 principle: "<b>The principle is simple:</b> the parent chooses → Mitti-GO shows → the child watches.",
 manH: "But YouTube Kids also lets you pick content by hand",
 man: `<p>Yes — and that's worth pointing out.</p>
<p>YouTube Kids has an "Approved content only" mode. In it, parents can manually allow specific videos, channels and collections. Search is turned off for the child in this mode.</p>`,
 tglYt: ["Approved content only","Search turned off"],
 man2: `<p>So the idea of a parent-made whitelist isn't unique in itself.</p>
<p>The difference is that for Mitti-GO this approach is <b>the foundation of the app</b>, not an extra mode.</p>`,
 flowH: "What does it look like in practice?",
 flowYt: ["Age category","Available YouTube Kids catalog","Recommendations","Extra limits set by the parent"],
 flowMg: ["Parent","Allowed channels","Only their content"],
 shH: "What about Shorts?",
 sh1: `<p>We believe the decision about short videos should also be the parent's. That's why <b>Shorts are off by default</b> in Mitti-GO.</p>`,
 tglSh: ["Shorts","Off by default"],
 sh2: `<p>If a family wants short videos, the parent can allow them. Even then, the content still has to come from allowed channels.</p>`,
 shNote: "Our job isn't to decide for parents what their child can or can't watch. Our job is to give parents the tools to decide it themselves.",
 shMore: `More on this in <a href="/en/blog/are-shorts-bad-for-kids/">"Why Shorts are off by default in Mitti-GO"</a>.`,
 randH: "No random channels",
 rand1: "This is exactly what we want to make the core principle of Mitti-GO.",
 randLead: "A child opens the app and sees a familiar space:",
 randList: ["their cartoons","their educational channels","their favorite creators — from a list the parents put together"],
 rand2: "No need to keep checking what the algorithm will recommend next.",
 vsH: "YouTube Kids or Mitti-GO?",
 vsYt: "A large kids' video platform with age filters, recommendations and powerful parental control tools.",
 vsMg: "Built around a simpler idea: \"You choose the channels. Your child watches only them.\"",
 call: {title:"We don't want to replace YouTube", text:"We want to give parents a simpler way to control what content makes up their child's video world.", pill:"Not an algorithm — you choose the content.", link:"How it works"}
}
};
function mgYtkBody(l){
  const t = YTK_TXT[l], B = "/assets/images/blog/", YT = "#E62117";
  const ytIc = [["groups","var(--purple)"],["tune","#0A8C4B"],["bar_chart","#E0457B"],["shield","var(--blue)"]];
  const mgIc = [["person","var(--purple)"],["check_circle","#16C869"],["block","#E0457B"]];
  return `${t.intro}
<h2>${t.ytH}</h2>
<p>${t.ytP}</p>
${mgIconList(t.ytList.map((x,i)=>[ytIc[i][0], ytIc[i][1], x[0], x[1]]), B+"youtube-kids-age-categories.webp")}
<p>${t.schemeLead}</p>
<div class="note"><span class="ms">route</span><p>${t.scheme}</p></div>
<h2>${t.mgH}</h2>
<p>${t.mgP}</p>
${mgIconList(t.mgList.map((x,i)=>[mgIc[i][0], mgIc[i][1], x[0], x[1]]), B+"parent-chooses-channels-girl.webp")}
<div class="note"><span class="ms">thumb_up</span><p>${t.principle}</p></div>
<h2>${t.manH}</h2>
${t.man}
${mgToggle({icon:"smart_display", c:YT, title:t.tglYt[0], sub:t.tglYt[1], on:true})}
${t.man2}
<h2>${t.flowH}</h2>
${mgFlow([
  {title:"YouTube Kids", icon:"smart_display", c:YT, bg:"var(--ppink)", steps:[["groups",t.flowYt[0]],["video_library",t.flowYt[1]],["bar_chart",t.flowYt[2]],["tune",t.flowYt[3]]]},
  {title:"Mitti-GO", icon:"verified_user", c:"var(--purple)", bg:"var(--ppurple)", steps:[["person",t.flowMg[0]],["check_circle",t.flowMg[1]],["play_circle",t.flowMg[2]]]}
])}
<h2>${t.shH}</h2>
${t.sh1}
${mgToggle({icon:"slow_motion_video", c:"#E0457B", title:t.tglSh[0], sub:t.tglSh[1], on:false, img:B+"shorts-off-by-default-cards.webp"})}
${t.sh2}
<div class="note"><span class="ms">family_restroom</span><p>${t.shNote}</p></div>
<p>${t.shMore}</p>
<h2>${t.randH}</h2>
<p>${t.rand1}</p>
<div class="split"><div><p>${t.randLead}</p><ul class="checklist">${t.randList.map(x=>`<li>${x}</li>`).join("")}</ul></div><img src="${B}only-your-channels-avatars.webp" alt="" loading="lazy"></div>
<p>${t.rand2}</p>
<h2>${t.vsH}</h2>
${mgCards([["smart_display", YT, "YouTube Kids", t.vsYt],["verified_user","var(--purple)","Mitti-GO", t.vsMg]])}
${mgCallout({title:t.call.title, text:t.call.text, pill:t.call.pill, link:t.call.link, href:"index.html#how"})}`;
}

window.MG_POSTS = [
{
  slug: "whitelist",
  slugs: { ru: "belyj-spisok-kanalov-v-mitti-go", uz: "mitti-go-da-kanallar-oq-royxati", en: "mitti-go-channel-whitelist" },
  date: "2026-10-21",
  icon: "playlist_add_check",
  color: "purple",
  cover: "/assets/images/blog/how-the-mitti-go-channel-whitelist-works.webp",
  imageAlt: {
    ru: "Семья с ребёнком смотрит видео на планшете — белый список разрешённых каналов в Mitti-GO",
    uz: "Bola bilan oila planshetda video ko‘rmoqda — Mitti-GO’dagi ruxsat berilgan kanallar oq ro‘yxati",
    en: "A family watching videos on a tablet with their child — the Mitti-GO whitelist of approved channels"
  },
  related: ["vs-youtube-kids", "first-channels", "preschool-channels"],
  tag: { ru: "Родительский контроль", uz: "Ota-ona nazorati", en: "Parental control" },
  title: {
    ru: "Как работает белый список каналов в Mitti-GO",
    uz: "Mitti-GO’da kanallar oq ro‘yxati qanday ishlaydi",
    en: "How the Mitti-GO channel whitelist works"
  },
  excerpt: {
    ru: "Вы выбираете каналы и плейлисты — ребёнок смотрит только разрешённое. Как добавить канал, разрешить только плейлист, скрыть лишнее и защитить настройки.",
    uz: "Siz kanal va pleylistlarni tanlaysiz — bola faqat ruxsat berilganini ko‘radi. Kanalni qanday qo‘shish, faqat pleylistga ruxsat berish, keraksizini yashirish va sozlamalarni himoyalash.",
    en: "You choose channels and playlists — your child watches only what's approved. How to add a channel, allow just a playlist, hide what you don't want and protect the settings."
  },
  body: { ru: mgWlBody("ru"), uz: mgWlBody("uz"), en: mgWlBody("en") }
},
{
  slug: "watch-together",
  slugs: { ru: "nuzhno-li-smotret-youtube-vmeste-s-rebenkom", uz: "youtubeni-bola-bilan-birga-korish-kerakmi", en: "should-parents-watch-youtube-with-kids" },
  date: "2026-10-06",
  icon: "family_restroom",
  color: "pink",
  cover: "/assets/images/blog/should-parents-watch-youtube-with-their-child.webp",
  imageAlt: {
    ru: "Папа, мама и ребёнок вместе смотрят детские видео на планшете — совместный просмотр YouTube",
    uz: "Ota, ona va bola planshetda bolalar videolarini birga ko‘rmoqda — YouTube’ni birgalikda tomosha qilish",
    en: "Dad, mom and child watching kids' videos together on a tablet — co-viewing YouTube"
  },
  related: ["screen-time-preschool", "preschool-channels", "first-channels"],
  tag: { ru: "Полезно родителям", uz: "Ota-onalar uchun foydali", en: "For parents" },
  title: {
    ru: "Нужно ли родителям смотреть YouTube вместе с ребёнком?",
    uz: "Ota-onalar YouTube’ni bola bilan birga ko‘rishi kerakmi?",
    en: "Should parents watch YouTube with their child?"
  },
  excerpt: {
    ru: "Да, особенно в дошкольном возрасте. Чем полезен совместный просмотр, чем рискует ребёнок, который смотрит один, о чём говорить и сколько времени смотреть вместе.",
    uz: "Ha, ayniqsa maktabgacha yoshda. Birgalikda tomosha nima foyda beradi, yolg‘iz ko‘radigan bola nimadan xavf ostida, nima haqida gaplashish va birga qancha ko‘rish kerak.",
    en: "Yes — especially in the preschool years. Why watching together helps, what kids risk watching alone, what to talk about and how much to watch together."
  },
  body: { ru: mgTwBody("ru"), uz: mgTwBody("uz"), en: mgTwBody("en") }
},
{
  slug: "preschool-channels",
  slugs: { ru: "bezopasnye-youtube-kanaly-dlya-doshkolnikov", uz: "maktabgacha-yoshdagi-bolalar-uchun-xavfsiz-youtube-kanallar", en: "safe-youtube-channels-for-preschoolers" },
  date: "2026-10-01",
  icon: "smart_display",
  color: "green",
  cover: "/assets/images/blog/10-safe-youtube-channels-for-preschoolers.webp",
  imageAlt: {
    ru: "Мальчик с котёнком и планшетом, вокруг — карточки детских YouTube-каналов: безопасные каналы для дошкольников",
    uz: "Mushukcha va planshet bilan bola, atrofida bolalar YouTube kanallari kartochkalari: maktabgacha yoshdagi bolalar uchun xavfsiz kanallar",
    en: "A boy with a kitten and a tablet surrounded by kids' YouTube channel cards — safe channels for preschoolers"
  },
  related: ["youtube-channels-3-years", "first-channels", "screen-time-preschool"],
  tag: { ru: "Полезно родителям", uz: "Ota-onalar uchun foydali", en: "For parents" },
  title: {
    ru: "10 безопасных YouTube-каналов для дошкольников",
    uz: "Maktabgacha yoshdagi bolalar uchun 10 ta xavfsiz YouTube kanali",
    en: "10 safe YouTube channels for preschoolers"
  },
  excerpt: {
    ru: "Проверенные каналы, которые развивают речь, учат счёту и эмоциям: от Super Simple Songs до Numberblocks. Плюс сколько можно смотреть и как добавить их в Mitti-GO.",
    uz: "Nutqni rivojlantiradigan, sanash va his-tuyg‘ularni o‘rgatadigan sinalgan kanallar: Super Simple Songs’dan Numberblocks’gacha. Qancha ko‘rish mumkinligi va ularni Mitti-GO’ga qanday qo‘shish haqida ham.",
    en: "Trusted channels that build language and teach counting and emotions — from Super Simple Songs to Numberblocks. Plus how much to watch and how to add them to Mitti-GO."
  },
  body: { ru: mgPreBody("ru"), uz: mgPreBody("uz"), en: mgPreBody("en") }
},
{
  slug: "vs-youtube-kids",
  slugs: { ru: "chem-mitti-go-otlichaetsya-ot-youtube-kids", uz: "mitti-go-va-youtube-kids-farqi", en: "mitti-go-vs-youtube-kids" },
  date: "2026-09-28",
  icon: "compare",
  color: "purple",
  cover: "/assets/images/blog/how-is-mitti-go-different-from-youtube-kids.webp",
  imageAlt: {
    ru: "Родители сравнивают Mitti GO и YouTube Kids: одобренный контент, Shorts, рекомендации и реклама",
    uz: "Ota-onalar Mitti GO va YouTube Kids’ni solishtirmoqda: tasdiqlangan kontent, Shorts, tavsiyalar va reklama",
    en: "Parents comparing Mitti GO and YouTube Kids: approved content, Shorts, recommendations and ads"
  },
  related: ["why-shorts-off", "first-channels"],
  tag: { ru: "Родительский контроль", uz: "Ota-ona nazorati", en: "Parental control" },
  title: {
    ru: "Чем Mitti-GO отличается от YouTube Kids?",
    uz: "Mitti-GO YouTube Kids’dan nimasi bilan farq qiladi?",
    en: "How is Mitti-GO different from YouTube Kids?"
  },
  excerpt: {
    ru: "YouTube Kids подбирает видео по возрасту и рекомендациям, а в Mitti-GO родитель сначала выбирает каналы — и ребёнок смотрит только их. Разбираем, в чём разница.",
    uz: "YouTube Kids videolarni yosh va tavsiyalar bo‘yicha tanlaydi, Mitti-GO’da esa avval ota-ona kanallarni tanlaydi — bola faqat ularni ko‘radi. Farq nimada, ko‘rib chiqamiz.",
    en: "YouTube Kids picks videos by age and recommendations; in Mitti-GO the parent chooses channels first, and the child watches only them. Here's the difference."
  },
  body: { ru: mgYtkBody("ru"), uz: mgYtkBody("uz"), en: mgYtkBody("en") }
},
{
  slug: "phone-tablet-or-tv",
  slugs: { ru: "telefon-planshet-ili-televizor", uz: "telefon-planshet-yoki-televizor", en: "phone-tablet-or-tv-for-kids" },
  date: "2026-09-24",
  icon: "devices",
  color: "pink",
  cover: "/assets/images/blog/phone-tablet-or-tv-whats-best-for-kids-to-watch-videos-on.webp",
  imageAlt: {
    ru: "Трое детей смотрят видео на телефоне, планшете и телевизоре — на чём ребёнку лучше смотреть видео",
    uz: "Uch bola telefon, planshet va televizorda video ko‘rmoqda — bola videoni nimada ko‘rgani yaxshi",
    en: "Three kids watching videos on a phone, a tablet and a TV — which screen is best for children"
  },
  tag: { ru: "Полезно родителям", uz: "Ota-onalar uchun foydali", en: "For parents" },
  title: {
    ru: "Телефон, планшет или телевизор: на чём ребёнку лучше смотреть видео?",
    uz: "Telefon, planshet yoki televizor: bola videoni nimada ko‘rgani yaxshi?",
    en: "Phone, tablet or TV: what's best for kids to watch videos on?"
  },
  excerpt: {
    ru: "Как разные экраны влияют на глаза, осанку и сон, какое расстояние считается нормальным и почему прогулки важнее «очков от телефона».",
    uz: "Turli ekranlar ko‘z, qomat va uyquga qanday ta’sir qiladi, qanday masofa normal hisoblanadi va nega sayr «telefon ko‘zoynagi»dan muhimroq.",
    en: "How different screens affect eyes, posture and sleep, what distance is right, and why time outdoors beats \"phone glasses\"."
  },
  body: { ru: mgDevBody("ru"), uz: mgDevBody("uz"), en: mgDevBody("en") }
},
{
  slug: "english-channels",
  slugs: { ru: "youtube-kanaly-dlya-izucheniya-anglijskogo", uz: "ingliz-tilini-organish-uchun-youtube-kanallar", en: "youtube-channels-to-learn-english" },
  date: "2026-09-24",
  icon: "translate",
  color: "blue",
  cover: "/assets/images/blog/which-youtube-channels-help-kids-learn-english.webp",
  imageAlt: {
    ru: "Мальчик с котёнком учит английский язык по детским YouTube-каналам на планшете",
    uz: "Bola mushukcha bilan planshetda bolalar YouTube kanallari orqali ingliz tilini o‘rganmoqda",
    en: "Boy and kitten learning English with kids' YouTube channels on a tablet"
  },
  tag: { ru: "Полезно родителям", uz: "Ota-onalar uchun foydali", en: "For parents" },
  title: {
    ru: "Какие YouTube-каналы помогают учить английский детям?",
    uz: "Qaysi YouTube kanallari bolalarga ingliz tilini o‘rganishda yordam beradi?",
    en: "Which YouTube channels help kids learn English?"
  },
  excerpt: {
    ru: "7 каналов, где английский — не просто язык озвучки, а часть обучения. И как сделать так, чтобы просмотр действительно помогал.",
    uz: "Ingliz tili shunchaki ovoz tili emas, balki o‘rganishning bir qismi bo‘lgan 7 ta kanal. Va tomosha haqiqatan foyda berishi uchun nima qilish kerak.",
    en: "7 channels where English isn't just the voice-over language but part of the learning — and how to make watching actually help."
  },
  body: {
    ru: `<p>Английский можно знакомить ребёнку не только через уроки и карточки. Песни, короткие истории, мультфильмы и простые диалоги помогают услышать живую речь и постепенно запоминать слова в контексте.</p>
<p>Но есть важный момент: далеко не любой англоязычный детский канал действительно помогает учить язык. Если ребёнок просто смотрит яркую анимацию и почти не взаимодействует с речью, пользы может быть меньше, чем кажется.</p>
<p>Поэтому мы собрали каналы, где английский — не просто язык озвучки, а часть обучения.</p>
<h2>7 каналов для изучения английского</h2>
${mgQ(1, "#16C869", "Super Simple Songs", "Один из самых понятных вариантов для первого знакомства с английским. Проект создавали преподаватели английского в Японии — они специально делали песни медленнее и проще для маленьких учеников. Сейчас здесь песни про цвета, животных, части тела, счёт, погоду, семью и действия.", mgTags("Подходит для:", ["первых слов","алфавита","цветов и цифр","животных","простых действий"]) + `<p>Полезно не включать песню фоном, а повторять движения и слова вместе: звучит <i lang="en">jump</i> — прыгните, <i lang="en">clap</i> — похлопайте. Так ребёнок связывает слово с действием, а не только с переводом.</p>`)}
${mgQ(2, "var(--blue)", "LearnEnglish Kids от British Council", "Если хочется более системного обучения. Песни, короткие истории, видео и упражнения на лексику, произношение, чтение и грамматику. Ресурс рассчитан в основном на детей 5–12 лет.", mgTags("Подходит для:", ["тех, кто уже знает пару слов","словарного запаса","коротких историй","понимания на слух","первой грамматики"]))}
${mgQ(3, "#E8A800", "Dream English Kids", "Много песен и обучающих видео с повторением слов и выражений: ABC, числа, цвета, животные, еда, погода, транспорт, семья, одежда. На сайте есть карточки и материалы для занятий.", `<p>Ребёнок не просто учит слово <i lang="en">dog</i>, а слышит простые конструкции:</p>` + mgSay(["It’s a dog.","One, two, three…"]) + `<p>Короткие повторяющиеся фразы особенно удобны в начале.</p>`)}
${mgQ(4, "#E0457B", "Maple Leaf Learning", "Материалы именно для обучения английскому как второму или иностранному языку (ESL/EFL): песни, фонетика, карточки, игры и задания. Особенно полезны ролики, где одна конструкция повторяется несколько раз с понятной картинкой.", mgSay(["What color is it?","It’s red."]) + `<p>Ребёнок начинает узнавать всю фразу целиком, а не только слово <i lang="en">red</i>.</p>`)}
${mgQ(5, "var(--purple)", "Fun Kids English", "Для детей, которым нравятся музыка и движение: фонетика, алфавит, простые предложения, глаголы, числа, животные, части тела.", `<p>Используйте видео как маленькую игру: включите песню про части тела, поставьте на паузу и спросите:</p>` + mgSay(["Where is your nose?"]) + `<p>Ребёнок показывает нос — и смотрите дальше. Экран превращается в совместное занятие.</p>`)}
${mgQ(6, "#0A8C4B", "English Singsing", "Не только песни, но и простые диалоги: форматы Nursery Rhymes, Dialogue, Story, Phonics, Rap и Vocabulary. Хорош, когда ребёнок уже знает отдельные слова и пора переходить к предложениям.", mgSay(["What’s your name? — My name is…","How are you? — I’m fine.","What are you doing?"]))}
${mgQ(7, "var(--sky)", "Steve and Maggie", "Английский через мини-истории, игру и живого ведущего — для детей, которые начинают учить язык как иностранный. Это хороший переход от обучающих песен к более живой речи: ребёнок слышит уже не только «Blue. Red. Green.», но и фразы.", mgSay(["Where is it?","Look!","Come here!","What is this?"]))}
<h2>Какой канал выбрать?</h2>
<div class="table-wrap"><table>
<thead><tr><th>Что нужно ребёнку</th><th>Что попробовать</th></tr></thead>
<tbody>
<tr><td>Первые слова и песни</td><td>Super Simple Songs</td></tr>
<tr><td>ABC, цифры и базовые слова</td><td>Dream English Kids</td></tr>
<tr><td>Фонетика и тематические слова</td><td>Fun Kids English</td></tr>
<tr><td>Простые диалоги</td><td>English Singsing</td></tr>
<tr><td>Английский через истории и игру</td><td>Steve and Maggie</td></tr>
<tr><td>Более системные занятия</td><td>British Council LearnEnglish Kids</td></tr>
<tr><td>ESL/EFL-песни и упражнения</td><td>Maple Leaf Learning</td></tr>
</tbody></table></div>
<div class="note"><span class="ms">lightbulb</span><p>Не нужно подписываться сразу на десять каналов. Выберите 2–3 подходящих и какое-то время смотрите именно их.</p></div>
${mgTips("Как сделать просмотр действительно полезным", [
 ["/assets/images/blog/en-tip-together.png","Смотрите вместе","Иногда смотрите видео с ребёнком и обсуждайте, что он увидел."],
 ["/assets/images/blog/en-tip-repeat.png","Повторяйте слова","Просите повторить простые слова и фразы из видео."],
 ["/assets/images/blog/en-tip-use.png","Используйте в жизни","Применяйте новые слова в обычных ситуациях."],
 ["/assets/images/blog/en-tip-level.png","Выбирайте уровень","Начинайте с простых песен и постепенно переходите к диалогам и историям."]
])}
<p>Сам по себе просмотр мультфильмов ещё не гарантирует, что ребёнок заговорит по-английски. Но не превращайте мультфильм в экзамен — достаточно иногда повторять слова и использовать знакомые фразы в жизни. После видео про цвета, животных или еду:</p>
${mgSay(["Give me the red car.","Where is the dog?","Do you like bananas?"])}
<p>Так английский постепенно перестаёт быть просто звуком из телефона.</p>
<h2>А что с обычным YouTube?</h2>
<p>Даже если вы нашли хороший образовательный канал, после видео YouTube может предложить ребёнку совершенно другой контент. Поэтому важно выбирать не только что смотреть, но и куда ребёнок сможет перейти дальше.</p>
${mgCallout({img:"/assets/images/blog/en-girl.webp", title:"Английская подборка в Mitti GO", text:"Добавьте разрешённые каналы заранее — например, Super Simple Songs + British Council + Dream English + English Singsing — и ребёнок будет смотреть только их, а не путешествовать по ленте рекомендаций. Новые каналы можно добавлять по мере взросления.", pill:"Родитель выбирает. Ребёнок смотрит.", link:"Как это работает", href:"index.html#how"})}
<h2>Главное — не количество видео</h2>
<p>Не нужно превращать каждый свободный час в урок языка. Гораздо полезнее регулярно смотреть понятные видео подходящего уровня, повторять несколько слов и использовать их потом в жизни.</p>
<div class="note"><span class="ms">favorite</span><p>Пять хорошо запомнившихся слов лучше, чем час английского видео, после которого ребёнок ничего не может повторить.</p></div>`,
    uz: `<p>Bolani ingliz tili bilan faqat darslar va kartochkalar orqali tanishtirish shart emas. Qo‘shiqlar, qisqa hikoyalar, multfilmlar va oddiy dialoglar jonli nutqni eshitishga va so‘zlarni kontekstda asta-sekin eslab qolishga yordam beradi.</p>
<p>Lekin muhim jihat bor: har qanday inglizcha bolalar kanali ham tilni o‘rganishga yordam beravermaydi. Agar bola shunchaki yorqin animatsiyani ko‘rib, nutq bilan deyarli ishlamasa, foyda o‘ylagandan kamroq bo‘lishi mumkin.</p>
<p>Shuning uchun biz ingliz tili shunchaki ovoz tili emas, balki o‘rganishning bir qismi bo‘lgan kanallarni to‘pladik.</p>
<h2>Ingliz tilini o‘rganish uchun 7 ta kanal</h2>
${mgQ(1, "#16C869", "Super Simple Songs", "Ingliz tili bilan birinchi tanishuv uchun eng tushunarli variantlardan biri. Loyihani Yaponiyadagi ingliz tili o‘qituvchilari yaratgan — ular qo‘shiqlarni kichkintoylar uchun ataylab sekinroq va soddaroq qilishgan. Ranglar, hayvonlar, tana a’zolari, sanash, ob-havo, oila va harakatlar haqida qo‘shiqlar bor.", mgTags("Mos keladi:", ["birinchi so‘zlar","alifbo","ranglar va raqamlar","hayvonlar","oddiy harakatlar"]) + `<p>Qo‘shiqni shunchaki fon qilib qo‘ymang — harakat va so‘zlarni birga takrorlang: <i lang="en">jump</i> eshitilsa — sakrang, <i lang="en">clap</i> — qarsak chaling. Shunda bola so‘zni tarjima bilan emas, harakat bilan bog‘laydi.</p>`)}
${mgQ(2, "var(--blue)", "British Council’dan LearnEnglish Kids", "Tizimliroq o‘rganish uchun. Qo‘shiqlar, qisqa hikoyalar, videolar hamda so‘z boyligi, talaffuz, o‘qish va grammatika bo‘yicha mashqlar. Asosan 5–12 yoshli bolalar uchun mo‘ljallangan.", mgTags("Mos keladi:", ["bir nechta so‘z biladiganlar","so‘z boyligi","qisqa hikoyalar","eshitib tushunish","ilk grammatika"]))}
${mgQ(3, "#E8A800", "Dream English Kids", "So‘z va iboralar takrorlanadigan ko‘plab qo‘shiq va o‘quv videolari: ABC, raqamlar, ranglar, hayvonlar, ovqat, ob-havo, transport, oila, kiyim. Saytda kartochkalar va mashg‘ulot materiallari bor.", `<p>Bola shunchaki <i lang="en">dog</i> so‘zini emas, oddiy tuzilmalarni eshitadi:</p>` + mgSay(["It’s a dog.","One, two, three…"]) + `<p>Qisqa takrorlanuvchi iboralar boshida ayniqsa qulay.</p>`)}
${mgQ(4, "#E0457B", "Maple Leaf Learning", "Aynan ingliz tilini ikkinchi yoki chet tili sifatida (ESL/EFL) o‘rgatish uchun materiallar: qo‘shiqlar, fonetika, kartochkalar, o‘yinlar va topshiriqlar. Bitta tuzilma tushunarli rasm bilan bir necha marta takrorlanadigan videolar ayniqsa foydali.", mgSay(["What color is it?","It’s red."]) + `<p>Bola faqat <i lang="en">red</i> so‘zini emas, butun iborani taniy boshlaydi.</p>`)}
${mgQ(5, "var(--purple)", "Fun Kids English", "Musiqa va harakatni yaxshi ko‘radigan bolalar uchun: fonetika, alifbo, oddiy gaplar, fe’llar, raqamlar, hayvonlar, tana a’zolari.", `<p>Videoni kichik o‘yinga aylantiring: tana a’zolari haqidagi qo‘shiqni qo‘ying, pauza qiling va so‘rang:</p>` + mgSay(["Where is your nose?"]) + `<p>Bola burnini ko‘rsatadi — va tomoshani davom ettiring. Ekran birgalikdagi mashg‘ulotga aylanadi.</p>`)}
${mgQ(6, "#0A8C4B", "English Singsing", "Nafaqat qo‘shiqlar, balki oddiy dialoglar ham: Nursery Rhymes, Dialogue, Story, Phonics, Rap va Vocabulary formatlari. Bola alohida so‘zlarni bilib, gaplarga o‘tish vaqti kelganda juda mos.", mgSay(["What’s your name? — My name is…","How are you? — I’m fine.","What are you doing?"]))}
${mgQ(7, "var(--sky)", "Steve and Maggie", "Mini-hikoyalar, o‘yin va jonli boshlovchi orqali ingliz tili — tilni chet tili sifatida o‘rganishni boshlagan bolalar uchun. O‘quv qo‘shiqlaridan jonliroq nutqqa yaxshi o‘tish: bola endi faqat «Blue. Red. Green.» emas, iboralarni ham eshitadi.", mgSay(["Where is it?","Look!","Come here!","What is this?"]))}
<h2>Qaysi kanalni tanlash kerak?</h2>
<div class="table-wrap"><table>
<thead><tr><th>Bolaga nima kerak</th><th>Nimani sinab ko‘rish</th></tr></thead>
<tbody>
<tr><td>Birinchi so‘zlar va qo‘shiqlar</td><td>Super Simple Songs</td></tr>
<tr><td>ABC, raqamlar va asosiy so‘zlar</td><td>Dream English Kids</td></tr>
<tr><td>Fonetika va mavzuli so‘zlar</td><td>Fun Kids English</td></tr>
<tr><td>Oddiy dialoglar</td><td>English Singsing</td></tr>
<tr><td>Hikoya va o‘yin orqali ingliz tili</td><td>Steve and Maggie</td></tr>
<tr><td>Tizimliroq mashg‘ulotlar</td><td>British Council LearnEnglish Kids</td></tr>
<tr><td>ESL/EFL qo‘shiqlar va mashqlar</td><td>Maple Leaf Learning</td></tr>
</tbody></table></div>
<div class="note"><span class="ms">lightbulb</span><p>Birdaniga o‘nta kanalga obuna bo‘lish shart emas. 2–3 ta mosini tanlang va bir muddat aynan ularni ko‘ring.</p></div>
${mgTips("Tomoshani qanday qilib haqiqatan foydali qilish mumkin", [
 ["/assets/images/blog/en-tip-together.png","Birga ko‘ring","Ba’zan videoni bola bilan ko‘ring va u ko‘rganini muhokama qiling."],
 ["/assets/images/blog/en-tip-repeat.png","So‘zlarni takrorlang","Videodagi oddiy so‘z va iboralarni takrorlashni so‘rang."],
 ["/assets/images/blog/en-tip-use.png","Hayotda qo‘llang","Yangi so‘zlarni kundalik vaziyatlarda ishlating."],
 ["/assets/images/blog/en-tip-level.png","Darajani tanlang","Oddiy qo‘shiqlardan boshlang va asta-sekin dialog va hikoyalarga o‘ting."]
])}
<p>Multfilm ko‘rishning o‘zi bola ingliz tilida gapirishini kafolatlamaydi. Lekin multfilmni imtihonga aylantirmang — ba’zan so‘zlarni takrorlash va tanish iboralarni hayotda ishlatish kifoya. Ranglar, hayvonlar yoki ovqat haqidagi videodan keyin:</p>
${mgSay(["Give me the red car.","Where is the dog?","Do you like bananas?"])}
<p>Shunday qilib ingliz tili asta-sekin telefondagi oddiy tovush bo‘lmay qoladi.</p>
<h2>Oddiy YouTube-chi?</h2>
<p>Yaxshi ta’limiy kanal topgan bo‘lsangiz ham, videodan keyin YouTube bolaga butunlay boshqa kontentni taklif qilishi mumkin. Shuning uchun nimani ko‘rishni emas, bola keyin qayerga o‘tishi mumkinligini ham tanlash muhim.</p>
${mgCallout({img:"/assets/images/blog/en-girl.webp", title:"Mitti GO’da inglizcha to‘plam", text:"Ruxsat berilgan kanallarni oldindan qo‘shing — masalan, Super Simple Songs + British Council + Dream English + English Singsing — va bola tavsiyalar lentasida sayr qilmay, faqat ularni ko‘radi. Bola ulg‘aygan sari yangi kanallar qo‘shish mumkin.", pill:"Ota-ona tanlaydi. Bola tomosha qiladi.", link:"Qanday ishlaydi", href:"index.html#how"})}
<h2>Eng muhimi — videolar soni emas</h2>
<p>Har bir bo‘sh soatni til darsiga aylantirish shart emas. Mos darajadagi tushunarli videolarni muntazam ko‘rish, bir nechta so‘zni takrorlash va keyin ularni hayotda ishlatish ancha foydaliroq.</p>
<div class="note"><span class="ms">favorite</span><p>Yaxshi eslab qolingan beshta so‘z bola hech narsani takrorlay olmaydigan bir soatlik inglizcha videodan yaxshiroq.</p></div>`,
    en: `<p>Children can meet English not only through lessons and flashcards. Songs, short stories, cartoons and simple dialogues let them hear real speech and gradually pick up words in context.</p>
<p>But here's the catch: not every English-language kids' channel actually helps with learning. If a child just watches bright animation and barely engages with the speech, the benefit may be smaller than it seems.</p>
<p>So we've picked channels where English isn't just the voice-over language but part of the learning.</p>
<h2>7 channels for learning English</h2>
${mgQ(1, "#16C869", "Super Simple Songs", "One of the clearest options for a first encounter with English. It was created by English teachers in Japan who deliberately made songs slower and simpler for young learners. There are songs about colours, animals, body parts, counting, weather, family and actions.", mgTags("Good for:", ["first words","the alphabet","colours and numbers","animals","simple actions"]) + `<p>Don't just play songs in the background — do the moves and say the words together: hear <i>jump</i>, jump; hear <i>clap</i>, clap. Your child links the word to an action, not just a translation.</p>`)}
${mgQ(2, "var(--blue)", "LearnEnglish Kids by British Council", "For more structured learning. Songs, short stories, videos and exercises on vocabulary, pronunciation, reading and grammar. Aimed mainly at children aged 5–12.", mgTags("Good for:", ["kids who know a few words","vocabulary","short stories","listening","first grammar"]))}
${mgQ(3, "#E8A800", "Dream English Kids", "Lots of songs and learning videos that repeat words and phrases: ABC, numbers, colours, animals, food, weather, transport, family, clothes. The website has flashcards and class materials.", `<p>Your child doesn't just learn the word <i>dog</i> — they hear simple patterns:</p>` + mgSay(["It’s a dog.","One, two, three…"]) + `<p>Short, repeated phrases are especially handy at the start.</p>`)}
${mgQ(4, "#E0457B", "Maple Leaf Learning", "Materials made specifically for teaching English as a second or foreign language (ESL/EFL): songs, phonics, flashcards, games and worksheets. Videos that repeat one pattern several times with a clear picture are especially useful.", mgSay(["What color is it?","It’s red."]) + `<p>Your child starts recognising the whole phrase, not just the word <i>red</i>.</p>`)}
${mgQ(5, "var(--purple)", "Fun Kids English", "For kids who love music and movement: phonics, the alphabet, simple sentences, verbs, numbers, animals, body parts.", `<p>Turn a video into a mini game: play the body-parts song, pause it and ask:</p>` + mgSay(["Where is your nose?"]) + `<p>Your child points to their nose — then carry on. The screen becomes something you do together.</p>`)}
${mgQ(6, "#0A8C4B", "English Singsing", "Not just songs but simple dialogues too: Nursery Rhymes, Dialogue, Story, Phonics, Rap and Vocabulary. Great once your child knows single words and is ready for sentences.", mgSay(["What’s your name? — My name is…","How are you? — I’m fine.","What are you doing?"]))}
${mgQ(7, "var(--sky)", "Steve and Maggie", "English through mini stories, play and a live host — for children starting English as a foreign language. A good step from learning songs to more natural speech: not only “Blue. Red. Green.” but real phrases.", mgSay(["Where is it?","Look!","Come here!","What is this?"]))}
<h2>Which channel to choose?</h2>
<div class="table-wrap"><table>
<thead><tr><th>What your child needs</th><th>What to try</th></tr></thead>
<tbody>
<tr><td>First words and songs</td><td>Super Simple Songs</td></tr>
<tr><td>ABC, numbers and basic words</td><td>Dream English Kids</td></tr>
<tr><td>Phonics and topic words</td><td>Fun Kids English</td></tr>
<tr><td>Simple dialogues</td><td>English Singsing</td></tr>
<tr><td>English through stories and play</td><td>Steve and Maggie</td></tr>
<tr><td>More structured learning</td><td>British Council LearnEnglish Kids</td></tr>
<tr><td>ESL/EFL songs and exercises</td><td>Maple Leaf Learning</td></tr>
</tbody></table></div>
<div class="note"><span class="ms">lightbulb</span><p>No need to subscribe to ten channels at once. Pick 2–3 that fit and stick with them for a while.</p></div>
${mgTips("How to make watching actually useful", [
 ["/assets/images/blog/en-tip-together.png","Watch together","Sometimes watch with your child and talk about what they saw."],
 ["/assets/images/blog/en-tip-repeat.png","Repeat words","Ask your child to repeat simple words and phrases from the video."],
 ["/assets/images/blog/en-tip-use.png","Use it in real life","Bring new words into everyday situations."],
 ["/assets/images/blog/en-tip-level.png","Pick the right level","Start with simple songs and move on to dialogues and stories."]
])}
<p>Watching cartoons alone doesn't guarantee your child will start speaking English. But don't turn a cartoon into an exam — just repeat words now and then and use familiar phrases in everyday life. After a video about colours, animals or food:</p>
${mgSay(["Give me the red car.","Where is the dog?","Do you like bananas?"])}
<p>Bit by bit, English stops being just a sound coming out of the phone.</p>
<h2>What about regular YouTube?</h2>
<p>Even if you've found a great learning channel, after a video YouTube may suggest something completely different. So it matters not only what your child watches, but where they can go next.</p>
${mgCallout({img:"/assets/images/blog/en-girl.webp", title:"An English set in Mitti GO", text:"Add the allowed channels in advance — for example Super Simple Songs + British Council + Dream English + English Singsing — and your child watches only those instead of wandering through the recommendation feed. Add new channels as they grow.", pill:"Parents choose. Kids watch.", link:"How it works", href:"index.html#how"})}
<h2>It's not about the number of videos</h2>
<p>There's no need to turn every free hour into a language lesson. It's far more useful to regularly watch clear videos at the right level, repeat a few words and then use them in real life.</p>
<div class="note"><span class="ms">favorite</span><p>Five words remembered well beat an hour of English video your child can't repeat a word from.</p></div>`
  }
},
{
  slug: "too-much-screen",
  slugs: { ru: "rebenok-mnogo-smotrit-telefon", uz: "bola-telefonni-kop-koradi", en: "too-much-phone-time-signs" },
  date: "2026-09-24",
  icon: "smartphone",
  color: "pink",
  cover: "/assets/images/blog/how-to-tell-if-your-child-spends-too-much-time-on-the-phone.webp",
  imageAlt: {
    ru: "Родители переживают, что ребёнок слишком много смотрит телефон: признаки — усталость, плохой сон и капризы",
    uz: "Ota-onalar bola telefonni juda ko‘p ko‘rayotganidan xavotirda: belgilar — charchoq, yomon uyqu va injiqlik",
    en: "Worried parents and a child glued to a screen — signs of too much phone time: tiredness, poor sleep, tantrums"
  },
  tag: { ru: "Полезно родителям", uz: "Ota-onalar uchun foydali", en: "For parents" },
  title: {
    ru: "Как понять, что ребёнок слишком много смотрит телефон?",
    uz: "Bola telefonni juda ko‘p ko‘rayotganini qanday bilish mumkin?",
    en: "How to tell if your child spends too much time on the phone"
  },
  excerpt: {
    ru: "Экранное время само по себе не всегда вредно. Важно замечать изменения в поведении и привычках ребёнка — вот на что смотреть.",
    uz: "Ekran vaqti o‘z-o‘zidan har doim ham zararli emas. Bolaning xulqi va odatlaridagi o‘zgarishlarni payqash muhim — nimaga e’tibor berish kerak.",
    en: "Screen time isn't always harmful in itself. What matters is noticing changes in your child's behaviour and habits — here's what to look for."
  },
  body: {
    ru: `<p>Экранное время само по себе не всегда вредно. Важнее другое — как меняются поведение ребёнка и его привычки.</p>
<h2>8 признаков, что экрана стало слишком много</h2>
${mgCards([
 ["bedtime","var(--purple)","Проблемы со сном","Тяжело засыпает, просит «ещё немного посмотреть», устаёт утром."],
 ["bolt","#E0457B","Раздражительность","Капризничает, когда нужно выключить мультфильм или забрать телефон."],
 ["toys","#0A8C4B","Нет интереса к другим занятиям","Раньше с удовольствием играл, рисовал, гулял — а сейчас всё меньше."],
 ["center_focus_strong","var(--blue)","Сложно сосредоточиться","Быстрее отвлекается и хуже слушает, особенно на длинных задачах."],
 ["sentiment_dissatisfied","#E8A800","Перепады настроения","Плачет, злится или замыкается, когда нет доступа к телефону."],
 ["visibility","var(--sky)","Жалобы на здоровье","Чаще жалуется на глаза или головную боль, близко наклоняется к экрану."],
 ["forum","#E0457B","Меньше общения","Избегает семьи и сверстников, предпочитает экран живым играм."],
 ["restaurant","#0A8C4B","Проблемы с едой","Просит телефон за столом или ест только под мультфильмы."]
])}
<div class="note"><span class="ms">lightbulb</span><p>Один признак — ещё не повод для тревоги. Обратите внимание, если замечаете несколько сразу и они держатся неделями. Если беспокоят зрение, сон или головные боли — посоветуйтесь с педиатром.</p></div>
${mgAlert("К чему это может привести?", [["/assets/images/blog/risk-attention.png","Снижение внимания"],["/assets/images/blog/risk-sleep.png","Проблемы со сном"],["/assets/images/blog/risk-movement.png","Меньше движения"],["/assets/images/blog/risk-emotions.png","Сложнее контролировать эмоции"]], "/assets/images/blog/risk-kid.webp")}
${mgTodo("Что можно сделать?", [
 ["/assets/images/blog/todo-rules.png","Договоритесь о правилах заранее","Объясните, сколько времени в день можно смотреть мультфильмы."],
 ["/assets/images/blog/todo-limits.png","Установите чёткие рамки","Выберите конкретное время для просмотра и придерживайтесь его."],
 ["/assets/images/blog/todo-alternatives.png","Предложите альтернативы","Совместные игры, прогулки, книги, творчество."],
 ["/assets/images/blog/todo-example.png","Будьте примером","Дети легче соблюдают правила, когда видят то же самое у взрослых."]
])}
${mgCallout({img:"/assets/images/blog/too-much-balance.webp", title:"Главное — баланс", text:"Телефон может быть полезным и интересным, если использовать его осознанно. Mitti GO помогает родителям создать спокойную и безопасную среду для просмотра.", pill:"Родитель выбирает. Ребёнок смотрит.", link:"Как это работает", href:"index.html#how"})}`,
    uz: `<p>Ekran vaqti o‘z-o‘zidan har doim ham zararli emas. Muhimi boshqa — bolaning xulqi va odatlari qanday o‘zgarmoqda.</p>
<h2>Ekran haddan oshganining 8 belgisi</h2>
${mgCards([
 ["bedtime","var(--purple)","Uyqu muammolari","Qiyin uxlaydi, «yana ozgina ko‘ray» deb so‘raydi, ertalab charchagan bo‘ladi."],
 ["bolt","#E0457B","Asabiylik","Multfilmni o‘chirish yoki telefonni olish kerak bo‘lganda injiqlik qiladi."],
 ["toys","#0A8C4B","Boshqa mashg‘ulotlarga qiziqish yo‘q","Avval zavq bilan o‘ynardi, rasm chizardi, sayr qilardi — endi kamroq."],
 ["center_focus_strong","var(--blue)","Diqqatni jamlash qiyin","Tezroq chalg‘iydi va yomonroq tinglaydi, ayniqsa uzoq vazifalarda."],
 ["sentiment_dissatisfied","#E8A800","Kayfiyat keskin o‘zgaradi","Telefon bo‘lmaganda yig‘laydi, jahli chiqadi yoki o‘ziga yopiladi."],
 ["visibility","var(--sky)","Sog‘liqdan shikoyat","Ko‘z yoki bosh og‘rig‘idan tez-tez shikoyat qiladi, ekranga yaqin engashadi."],
 ["forum","#E0457B","Kamroq muloqot","Oila va tengdoshlaridan qochadi, jonli o‘yinlardan ko‘ra ekranni afzal ko‘radi."],
 ["restaurant","#0A8C4B","Ovqatlanishdagi muammolar","Dasturxonda telefon so‘raydi yoki faqat multfilm bilan ovqatlanadi."]
])}
<div class="note"><span class="ms">lightbulb</span><p>Bitta belgi hali xavotirga sabab emas. Bir nechtasini birdaniga payqasangiz va ular haftalab davom etsa, e’tibor bering. Ko‘rish, uyqu yoki bosh og‘rig‘i bezovta qilsa — pediatr bilan maslahatlashing.</p></div>
${mgAlert("Bu nimaga olib kelishi mumkin?", [["/assets/images/blog/risk-attention.png","Diqqat pasayishi"],["/assets/images/blog/risk-sleep.png","Uyqu muammolari"],["/assets/images/blog/risk-movement.png","Kamroq harakat"],["/assets/images/blog/risk-emotions.png","His-tuyg‘ularni boshqarish qiyinlashadi"]], "/assets/images/blog/risk-kid.webp")}
${mgTodo("Nima qilish mumkin?", [
 ["/assets/images/blog/todo-rules.png","Qoidalarni oldindan kelishib oling","Kuniga qancha vaqt multfilm ko‘rish mumkinligini tushuntiring."],
 ["/assets/images/blog/todo-limits.png","Aniq chegaralar qo‘ying","Tomosha uchun aniq vaqtni tanlang va unga amal qiling."],
 ["/assets/images/blog/todo-alternatives.png","Muqobil mashg‘ulot taklif qiling","Birgalikdagi o‘yinlar, sayr, kitoblar, ijod."],
 ["/assets/images/blog/todo-example.png","O‘rnak bo‘ling","Kattalar ham shunday qilishini ko‘rsa, bolalar qoidalarga osonroq amal qiladi."]
])}
${mgCallout({img:"/assets/images/blog/too-much-balance.webp", title:"Eng muhimi — muvozanat", text:"Telefondan ongli foydalanilsa, u foydali va qiziqarli bo‘lishi mumkin. Mitti GO ota-onalarga tomosha uchun sokin va xavfsiz muhit yaratishda yordam beradi.", pill:"Ota-ona tanlaydi. Bola tomosha qiladi.", link:"Qanday ishlaydi", href:"index.html#how"})}`,
    en: `<p>Screen time isn't always harmful in itself. What matters more is how your child's behaviour and habits change.</p>
<h2>8 signs of too much screen time</h2>
${mgCards([
 ["bedtime","var(--purple)","Sleep problems","Struggles to fall asleep, asks to \"watch a bit more\", tired in the morning."],
 ["bolt","#E0457B","Irritability","Gets upset when it's time to turn off a cartoon or hand back the phone."],
 ["toys","#0A8C4B","Losing interest in other things","Used to love playing, drawing and going out — now less and less."],
 ["center_focus_strong","var(--blue)","Trouble focusing","Gets distracted faster and listens less, especially on longer tasks."],
 ["sentiment_dissatisfied","#E8A800","Mood swings","Cries, gets angry or withdraws when the phone isn't available."],
 ["visibility","var(--sky)","Health complaints","Complains about eyes or headaches more often, leans in close to the screen."],
 ["forum","#E0457B","Less social","Avoids family and friends, prefers the screen to real play."],
 ["restaurant","#0A8C4B","Mealtime trouble","Asks for the phone at the table or only eats with cartoons on."]
])}
<div class="note"><span class="ms">lightbulb</span><p>One sign alone is no reason to worry. Pay attention if you see several at once and they last for weeks. If eyesight, sleep or headaches concern you, talk to your paediatrician.</p></div>
${mgAlert("What can it lead to?", [["/assets/images/blog/risk-attention.png","Lower attention"],["/assets/images/blog/risk-sleep.png","Sleep problems"],["/assets/images/blog/risk-movement.png","Less movement"],["/assets/images/blog/risk-emotions.png","Harder to manage emotions"]], "/assets/images/blog/risk-kid.webp")}
${mgTodo("What can you do?", [
 ["/assets/images/blog/todo-rules.png","Agree on rules in advance","Explain how much cartoon time there is each day."],
 ["/assets/images/blog/todo-limits.png","Set clear limits","Pick a specific time for watching and stick to it."],
 ["/assets/images/blog/todo-alternatives.png","Offer alternatives","Playing together, walks, books, crafts."],
 ["/assets/images/blog/todo-example.png","Lead by example","Kids follow rules more easily when they see adults do the same."]
])}
${mgCallout({img:"/assets/images/blog/too-much-balance.webp", title:"It's all about balance", text:"A phone can be useful and fun when used mindfully. Mitti GO helps parents create a calm, safe space for watching.", pill:"Parents choose. Kids watch.", link:"How it works", href:"index.html#how"})}`
  }
},
{
  slug: "youtube-channels-3-years",
  slugs: { ru: "youtube-kanaly-dlya-rebenka-3-let", uz: "3-yoshli-bola-uchun-youtube-kanallar", en: "youtube-channels-for-3-year-olds" },
  date: "2026-09-22",
  icon: "smart_display",
  color: "green",
  cover: "/assets/images/blog/which-youtube-channels-are-right-for-a-3-year-old.webp",
  imageAlt: {
    ru: "Мама и папа выбирают безопасные YouTube-каналы для ребёнка 3 лет",
    uz: "Ota-ona 3 yoshli bola uchun xavfsiz YouTube kanallarini tanlamoqda",
    en: "Mom and dad choosing safe YouTube channels for a 3-year-old child"
  },
  tag: { ru: "Полезная статья", uz: "Foydali maqola", en: "Guide" },
  title: {
    ru: "Какие YouTube-каналы можно ребёнку 3 лет?",
    uz: "3 yoshli bolaga qaysi YouTube kanallarini ko‘rsatish mumkin?",
    en: "Which YouTube channels are right for a 3-year-old?"
  },
  excerpt: {
    ru: "Четыре проверенных канала для малышей и простой чек-лист: как понять, что канал подходит именно вашему ребёнку.",
    uz: "Kichkintoylar uchun to‘rtta ishonchli kanal va oddiy nazorat ro‘yxati: kanal aynan farzandingizga mosligini qanday bilish mumkin.",
    en: "Four trusted channels for little ones and a simple checklist to tell whether a channel suits your child."
  },
  body: {
    ru: `<p>В 3 года ребёнок активно познаёт мир: повторяет то, что видит, и очень быстро запоминает. Поэтому видео должны быть понятными, добрыми и подходить по возрасту. Надпись «для детей» ещё не значит, что канал подойдёт именно вашему ребёнку.</p>
<div class="note"><span class="ms">lightbulb</span><p>Прежде чем добавить канал, посмотрите 2–3 его видео сами.</p></div>
<h2>4 проверенных канала</h2>
<p>Популярные и качественные каналы для детей около 3 лет. Все они на английском — для малыша это ещё и мягкое знакомство с языком. Если ребёнок пока не понимает английский, начните с тех, где больше музыки и картинок, чем слов.</p>
${mgChannels({age:"Возраст",lang:"Язык"}, mgCh([
  {s:"Песни и обучение", d:"Простые песни про цвета, животных, счёт и части тела.", a:"2–5 лет", l:"английский"},
  {s:"Развитие речи", d:"Спокойный темп: ведущая обращается прямо к ребёнку и предлагает повторять.", a:"1–4 года", l:"английский"},
  {s:"Любимые герои", d:"Добрые истории и песни про буквы, цифры, эмоции и дружбу.", a:"3–5 лет", l:"английский"},
  {s:"Развивающие мультфильмы", d:"Большая библиотека: можно выбрать спокойные сериалы вроде Daniel Tiger’s Neighborhood.", a:"2–8 лет", l:"английский"}
]))}
<h2>Как понять, подходит ли канал</h2>
<ul class="checklist">
<li>Спокойный темп, без быстрой смены кадров</li>
<li>Понятная речь и простой сюжет</li>
<li>Нет пугающих или странных сцен</li>
<li>Контент подходит по возрасту</li>
<li>Вы спокойны, если ребёнок сам откроет следующее видео этого канала</li>
</ul>
<h2>Не нужно десятков каналов</h2>
<p>Для начала хватит нескольких любимых каналов. Ребёнку проще выбирать, а вам — видеть, что именно он смотрит.</p>
<h2>Что происходит после окончания видео</h2>
<p>Даже после хорошего ролика обычный YouTube предлагает другие видео и рекомендации — и ребёнок может случайно уйти совсем не туда.</p>
${mgCallout({title:"Поэтому мы и делаем Mitti GO", text:"Родитель сам выбирает каналы и плейлисты, а ребёнок видит только их: без случайных рекомендаций и без выхода на YouTube.", pill:"Родитель выбирает. Ребёнок смотрит.", link:"Как это работает", href:"index.html#how"})}
<h2>С чего начать</h2>
<ol class="steps">
<li>Выберите 2–3 канала, которые нравятся вам и ребёнку.</li>
<li>Посмотрите несколько видео сами.</li>
<li>Добавьте каналы в Mitti GO.</li>
<li>Понаблюдайте неделю и обновляйте подборку.</li>
</ol>`,
    uz: `<p>3 yoshda bola dunyoni faol o‘rganadi: ko‘rganini takrorlaydi va juda tez eslab qoladi. Shuning uchun videolar tushunarli, mehribon va yoshiga mos bo‘lishi kerak. «Bolalar uchun» yozuvi kanal aynan sizning farzandingizga mos kelishini anglatmaydi.</p>
<div class="note"><span class="ms">lightbulb</span><p>Kanalni qo‘shishdan oldin uning 2–3 ta videosini o‘zingiz ko‘ring.</p></div>
<h2>4 ta ishonchli kanal</h2>
<p>Taxminan 3 yoshli bolalar uchun mashhur va sifatli kanallar. Ularning barchasi ingliz tilida — bu kichkintoy uchun tilga yumshoq kirish hamdir. Agar bola hali inglizchani tushunmasa, so‘zdan ko‘ra musiqa va rasmlar ko‘proq bo‘lganlaridan boshlang.</p>
${mgChannels({age:"Yoshi",lang:"Tili"}, mgCh([
  {s:"Qo‘shiqlar va o‘rganish", d:"Ranglar, hayvonlar, sanash va tana a’zolari haqida oddiy qo‘shiqlar.", a:"2–5 yosh", l:"ingliz"},
  {s:"Nutqni rivojlantirish", d:"Sokin sur’at: boshlovchi to‘g‘ridan-to‘g‘ri bolaga murojaat qiladi va takrorlashni taklif qiladi.", a:"1–4 yosh", l:"ingliz"},
  {s:"Sevimli qahramonlar", d:"Harflar, raqamlar, his-tuyg‘ular va do‘stlik haqida mehribon hikoyalar va qo‘shiqlar.", a:"3–5 yosh", l:"ingliz"},
  {s:"Rivojlantiruvchi multfilmlar", d:"Katta kutubxona: Daniel Tiger’s Neighborhood kabi sokin seriallarni tanlash mumkin.", a:"2–8 yosh", l:"ingliz"}
]))}
<h2>Kanal mosligini qanday bilish mumkin</h2>
<ul class="checklist">
<li>Sokin sur’at, kadrlar tez almashmaydi</li>
<li>Tushunarli nutq va oddiy syujet</li>
<li>Qo‘rqinchli yoki g‘alati sahnalar yo‘q</li>
<li>Kontent bolaning yoshiga mos</li>
<li>Bola shu kanalning keyingi videosini o‘zi ochsa, siz xotirjamsiz</li>
</ul>
<h2>O‘nlab kanal shart emas</h2>
<p>Boshlash uchun bir nechta sevimli kanal yetarli. Bolaga tanlash osonroq, sizga esa u nimani ko‘rayotganini kuzatish qulayroq.</p>
<h2>Video tugagach nima bo‘ladi</h2>
<p>Yaxshi videodan keyin ham oddiy YouTube boshqa videolar va tavsiyalarni taklif qiladi — bola tasodifan umuman boshqa joyga ketib qolishi mumkin.</p>
${mgCallout({title:"Shuning uchun biz Mitti GO’ni yaratyapmiz", text:"Ota-ona kanal va pleylistlarni o‘zi tanlaydi, bola esa faqat ularni ko‘radi: tasodifiy tavsiyalarsiz va YouTube’ga chiqib ketmasdan.", pill:"Ota-ona tanlaydi. Bola tomosha qiladi.", link:"Qanday ishlaydi", href:"index.html#how"})}
<h2>Nimadan boshlash kerak</h2>
<ol class="steps">
<li>Sizga va bolaga yoqadigan 2–3 ta kanalni tanlang.</li>
<li>Bir nechta videoni o‘zingiz ko‘ring.</li>
<li>Kanallarni Mitti GO’ga qo‘shing.</li>
<li>Bir hafta kuzating va tanlovni yangilab boring.</li>
</ol>`,
    en: `<p>At three, children explore the world at full speed: they copy what they see and remember it fast. So videos should be clear, kind and right for their age. A "for kids" label doesn't mean a channel suits your child.</p>
<div class="note"><span class="ms">lightbulb</span><p>Before adding a channel, watch 2–3 of its videos yourself.</p></div>
<h2>4 trusted channels</h2>
<p>Popular, high-quality channels for children around three. All of them are in English — a gentle first step into the language, too. If your child doesn't understand English yet, start with the ones built on music and pictures rather than words.</p>
${mgChannels({age:"Age",lang:"Language"}, mgCh([
  {s:"Songs and learning", d:"Simple songs about colours, animals, counting and body parts.", a:"2–5", l:"English"},
  {s:"Speech development", d:"Calm pace: the host talks straight to your child and invites them to repeat.", a:"1–4", l:"English"},
  {s:"Beloved characters", d:"Kind stories and songs about letters, numbers, feelings and friendship.", a:"3–5", l:"English"},
  {s:"Learning cartoons", d:"A big library — pick calm series such as Daniel Tiger’s Neighborhood.", a:"2–8", l:"English"}
]))}
<h2>How to tell if a channel fits</h2>
<ul class="checklist">
<li>Calm pace, no rapid cuts</li>
<li>Clear speech and a simple story</li>
<li>No scary or strange scenes</li>
<li>Content matches your child's age</li>
<li>You'd be fine with your child opening the next video on this channel</li>
</ul>
<h2>You don't need dozens of channels</h2>
<p>A few favourites are plenty to start. It's easier for your child to choose — and easier for you to see what they watch.</p>
<h2>What happens when a video ends</h2>
<p>Even after a good video, regular YouTube suggests more videos and recommendations — and a child can easily drift somewhere you didn't intend.</p>
${mgCallout({title:"That's why we're building Mitti GO", text:"Parents choose the channels and playlists, and the child sees only those — no random recommendations and no way out to YouTube.", pill:"Parents choose. Kids watch.", link:"How it works", href:"index.html#how"})}
<h2>Where to start</h2>
<ol class="steps">
<li>Pick 2–3 channels that both you and your child like.</li>
<li>Watch a few videos yourself.</li>
<li>Add the channels to Mitti GO.</li>
<li>Watch for a week and keep the list fresh.</li>
</ol>`
  }
},
{
  slug: "first-channels",
  slugs: { ru: "kak-vybrat-kanal-dlya-rebenka", uz: "bola-uchun-kanal-tanlash", en: "how-to-choose-a-channel-for-kids" },
  date: "2026-09-20",
  icon: "subscriptions",
  color: "blue",
  cover: "/assets/images/blog/5-simple-questions-should-you-allow-this-channel.webp",
  imageAlt: {
    ru: "Мама с малышом на планшете решают, стоит ли разрешать детский YouTube-канал",
    uz: "Ona bolasi bilan planshetda bolalar YouTube kanaliga ruxsat berish kerakmi, shuni hal qilmoqda",
    en: "Mom and toddler with a tablet deciding whether to allow a kids' YouTube channel"
  },
  tag: { ru: "Полезная статья", uz: "Foydali maqola", en: "Guide" },
  title: {
    ru: "5 простых вопросов: стоит ли разрешать канал",
    uz: "5 ta oddiy savol: kanalga ruxsat berish kerakmi",
    en: "5 simple questions: should you allow this channel?"
  },
  excerpt: {
    ru: "Бесплатно в Mitti GO можно добавить до 5 каналов целиком — поэтому хочется выбрать их с умом. Вот что проверить перед тем, как разрешить канал.",
    uz: "Mitti GO’da bepul 5 tagacha butun kanal qo‘shish mumkin — shuning uchun ularni oqilona tanlagan ma’qul. Kanalga ruxsat berishdan oldin nimani tekshirish kerak.",
    en: "Mitti GO lets you add up to 5 whole channels for free, so it pays to choose well. Here's what to check before you allow a channel."
  },
  body: {
    ru: `<p>Перед тем как разрешить канал, посмотрите пару его видео сами и задайте себе пять вопросов.</p>
${mgQ(1, "#16C869", "Для какого возраста канал?", "Темп, лексика и темы должны подходить именно вашему ребёнку.", `<ul class="checklist"><li>Простой и понятный язык</li><li>Спокойный темп</li><li>Темы по возрасту: цвета, животные, песни, повседневные ситуации</li></ul>`)}
${mgQ(2, "var(--blue)", "Как часто выходят видео?", "Новые ролики с разрешённого канала появятся у ребёнка сами. Загляните во вкладку «Видео» на канале: как часто и что именно там выходит.")}
${mgQ(3, "#E0457B", "Нет ли «кликбейта»?", "Кричащие обложки и заголовки — плохой знак.", mgCompare(["/assets/images/blog/clickbait-bad.webp", "Слишком ярко и странные темы"], ["/assets/images/blog/clickbait-good.webp", "Спокойная и понятная обложка"]))}
${mgQ(4, "#E8A800", "Все ли плейлисты подходят?", "Если на канале есть плейлисты с разным контентом — проверьте их. Лишние можно скрыть или разрешить только нужные плейлисты.", mgPlaylists("Плейлисты канала", [["Мультики", "25 видео", true], ["Песни для детей", "18 видео", true], ["Игры", "12 видео", false]], "Скрыт"))}
${mgQ(5, "var(--purple)", "Интересно ли это ребёнку?", "Самый полезный канал не сработает, если он скучный. Хорошие знаки:", `<ul class="checklist"><li>Смотрит с интересом</li><li>Просит включить ещё</li><li>Спокойно досматривает до конца</li></ul>`)}
<div class="note"><span class="ms">lightbulb</span><p>Начните с 2–3 каналов и понаблюдайте неделю. Добавить новые можно в любой момент в разделе «Профиль».</p></div>
${mgCallout({title:"Создайте безопасное пространство в Mitti GO", text:"Добавляйте только те каналы, которым доверяете. Ребёнок будет смотреть любимые видео без лишних рекомендаций и нежелательного контента.", pill:"Родитель выбирает. Ребёнок смотрит.", link:"Как это работает", href:"index.html#how"})}`,
    uz: `<p>Kanalga ruxsat berishdan oldin uning bir-ikkita videosini o‘zingiz ko‘ring va o‘zingizga beshta savol bering.</p>
${mgQ(1, "#16C869", "Kanal qaysi yosh uchun?", "Sur’at, so‘zlar va mavzular aynan farzandingizga mos bo‘lishi kerak.", `<ul class="checklist"><li>Oddiy va tushunarli til</li><li>Sokin sur’at</li><li>Yoshga mos mavzular: ranglar, hayvonlar, qo‘shiqlar, kundalik vaziyatlar</li></ul>`)}
${mgQ(2, "var(--blue)", "Videolar qanchalik tez-tez chiqadi?", "Ruxsat berilgan kanalning yangi videolari bolada o‘zi paydo bo‘ladi. Kanaldagi «Videolar» bo‘limiga qarang: qanchalik tez-tez va aynan nima chiqadi.")}
${mgQ(3, "#E0457B", "«Klikbeyt» yo‘qmi?", "Baqiroq muqovalar va sarlavhalar — yomon belgi.", mgCompare(["/assets/images/blog/clickbait-bad.webp", "Juda yorqin va g‘alati mavzular"], ["/assets/images/blog/clickbait-good.webp", "Sokin va tushunarli muqova"]))}
${mgQ(4, "#E8A800", "Barcha pleylistlar mosmi?", "Kanalda turli mazmundagi pleylistlar bo‘lsa — ularni tekshiring. Ortiqchalarini yashirish yoki faqat keraklilariga ruxsat berish mumkin.", mgPlaylists("Kanal pleylistlari", [["Multfilmlar", "25 ta video", true], ["Bolalar qo‘shiqlari", "18 ta video", true], ["O‘yinlar", "12 ta video", false]], "Yashirin"))}
${mgQ(5, "var(--purple)", "Bu bolaga qiziqmi?", "Eng foydali kanal ham zerikarli bo‘lsa, ish bermaydi. Yaxshi belgilar:", `<ul class="checklist"><li>Qiziqish bilan ko‘radi</li><li>Yana qo‘yib berishni so‘raydi</li><li>Oxirigacha xotirjam ko‘radi</li></ul>`)}
<div class="note"><span class="ms">lightbulb</span><p>2–3 ta kanaldan boshlang va bir hafta kuzating. Yangilarini istalgan payt «Profil» bo‘limida qo‘shish mumkin.</p></div>
${mgCallout({title:"Mitti GO’da xavfsiz makon yarating", text:"Faqat o‘zingiz ishonadigan kanallarni qo‘shing. Bola sevimli videolarini ortiqcha tavsiyalar va nomaqbul kontentsiz ko‘radi.", pill:"Ota-ona tanlaydi. Bola tomosha qiladi.", link:"Qanday ishlaydi", href:"index.html#how"})}`,
    en: `<p>Before allowing a channel, watch a couple of its videos yourself and ask five questions.</p>
${mgQ(1, "#16C869", "Which age is it for?", "Pace, vocabulary and topics should suit your child.", `<ul class="checklist"><li>Simple, clear language</li><li>Calm pace</li><li>Age-appropriate topics: colours, animals, songs, everyday situations</li></ul>`)}
${mgQ(2, "var(--blue)", "How often are new videos posted?", "New videos from an allowed channel appear for your child on their own. Check the channel's Videos tab: how often, and what exactly gets posted.")}
${mgQ(3, "#E0457B", "Any clickbait?", "Loud thumbnails and titles are a bad sign.", mgCompare(["/assets/images/blog/clickbait-bad.webp", "Too loud, odd topics"], ["/assets/images/blog/clickbait-good.webp", "Calm, clear thumbnail"]))}
${mgQ(4, "#E8A800", "Do all the playlists fit?", "If a channel mixes different kinds of playlists, check them. Hide the extra ones or allow only the playlists you need.", mgPlaylists("Channel playlists", [["Cartoons", "25 videos", true], ["Songs for kids", "18 videos", true], ["Games", "12 videos", false]], "Hidden"))}
${mgQ(5, "var(--purple)", "Does your child enjoy it?", "Even the most useful channel won't work if it's boring. Good signs:", `<ul class="checklist"><li>Watches with interest</li><li>Asks for more</li><li>Calmly watches to the end</li></ul>`)}
<div class="note"><span class="ms">lightbulb</span><p>Start with 2–3 channels and watch for a week. You can add more any time in Profile.</p></div>
${mgCallout({title:"Build a safe space in Mitti GO", text:"Add only the channels you trust. Your child watches favourite videos without extra recommendations or unwanted content.", pill:"Parents choose. Kids watch.", link:"How it works", href:"index.html#how"})}`
  }
},
{
  slug: "screen-time-preschool",
  slugs: { ru: "ekrannoe-vremya-dlya-detej", uz: "bolalar-uchun-ekran-vaqti", en: "screen-time-for-kids" },
  seo: {
    title: {
      ru: "Экранное время для детей 2–5 лет: нормы и советы | Mitti GO",
      uz: "2–5 yoshli bolalar uchun ekran vaqti: me’yorlar va maslahatlar | Mitti GO",
      en: "Screen Time for Kids Aged 2–5: Guidelines and Tips | Mitti GO"
    },
    description: {
      ru: "Сколько экранного времени можно ребёнку? Разбираем рекомендации для детей 2–5 лет и рассказываем, как спокойно закончить просмотр.",
      uz: "Bolaga qancha ekran vaqti mumkin? 2–5 yoshli bolalar uchun tavsiyalarni ko‘rib chiqamiz va tomoshani qanday xotirjam tugatishni aytamiz.",
      en: "How much screen time is right for a child? We go through the guidelines for ages 2–5 and how to end watching calmly."
    }
  },
  date: "2026-09-12",
  icon: "schedule",
  color: "yellow",
  cover: "/assets/images/blog/how-much-screen-time-does-a-preschooler-need.webp",
  imageAlt: {
    ru: "Дошкольник с котёнком и таймер экранного времени — сколько экранного времени нужно ребёнку 2–5 лет",
    uz: "Maktabgacha yoshdagi bola, mushukcha va ekran vaqti taymeri — 2–5 yoshli bolaga qancha ekran vaqti kerak",
    en: "Preschooler with a kitten and a screen time timer — how much screen time kids aged 2–5 need"
  },
  tag: { ru: "Экранное время", uz: "Ekran vaqti", en: "Screen time" },
  title: {
    ru: "Сколько экранного времени нужно дошкольнику",
    uz: "Maktabgacha yoshdagi bolaga qancha ekran vaqti kerak",
    en: "How much screen time does a preschooler need"
  },
  excerpt: {
    ru: "Что советует ВОЗ, почему не все 30 минут одинаковые и как закончить просмотр без слёз.",
    uz: "JSST nima maslahat beradi, nega hamma 30 daqiqa bir xil emas va tomoshani ko‘z yoshlarisiz qanday tugatish mumkin.",
    en: "What the WHO recommends, why not every 30 minutes is the same, and how to end watching without tears."
  },
  body: {
    ru: `<p>Для детей постарше важна не только точная цифра, но и то, <b>что</b> и <b>как</b> они смотрят. Но начнём с рекомендаций.</p>
<h2>Что советует ВОЗ</h2>
${mgAges([["До 1 года","Экран не рекомендуется","",false],["1 год","Сидячее экранное время не рекомендуется","",false],["2 года","Не больше 1 часа в день","Меньше — лучше",true],["3–4 года","Не больше 1 часа в день","Меньше — лучше",true]])}
<p class="source">Источник: <a href="https://www.who.int/publications/i/item/9789241550536" target="_blank" rel="noopener">рекомендации ВОЗ для детей до 5 лет (2019)</a></p>
<h2>Как закончить просмотр без слёз</h2>
<ol class="steps">
<li><span><b>Договоритесь заранее.</b> Ребёнку легче, когда он знает правило до начала просмотра.</span></li>
<li><span><b>Предупредите за 5 минут.</b> В Mitti GO это делает маскот: «Скоро перерыв!»</span></li>
<li><span><b>Дайте досмотреть текущий ролик.</b> Обрыв на середине мультика — главная причина слёз.</span></li>
<li><span><b>Предложите, что дальше.</b> Прогулка, игра или книжка после экрана.</span></li>
</ol>
<h2>Не все 30 минут одинаковые</h2>
<p>Важно не только сколько, но и что именно смотрит ребёнок.</p>
${mgVs({title:"Спокойный просмотр", img:"/assets/images/blog/screen-calm.webp", items:["Заранее выбранные каналы","Спокойный темп","Понятные сюжеты"]}, {title:"Бесконечная лента коротких роликов", img:"/assets/images/blog/screen-scroll.webp", items:["Очень быстрая смена кадров","Сложно контролировать, что покажут","Труднее остановиться — больше слёз"]})}
<h2>Как это работает в Mitti GO</h2>
<p>Экранное время — часть Pro. На бесплатном тарифе ничего не считается и ничего не блокируется.</p>
<ol class="steps">
<li><span><b>Вы задаёте дневной лимит</b> — от 15 минут до 2 часов или своё значение. Лимит обнуляется в полночь.</span></li>
<li><span><b>За 5 минут до конца</b> маскот говорит «Скоро перерыв!» — без обратного отсчёта и не закрывая видео.</span></li>
<li><span><b>Текущее видео можно досмотреть</b> — не больше 15 минут сверху. Потом появляется мягкий экран «Время вышло».</span></li>
</ol>
${mgCallout({img:"/assets/images/blog/screen-balance.webp", title:"Главное — найти баланс", text:"Экранное время — лишь часть дня. Для гармоничного развития ребёнку также важны игры, общение, прогулки и полноценный сон.", pill:"Здоровые привычки сегодня — счастливое детство завтра", link:"Экранное время в Mitti GO", href:"pricing.html"})}`,
    uz: `<p>Kattaroq bolalar uchun aniq raqamdan tashqari ular <b>nimani</b> va <b>qanday</b> ko‘rishi ham muhim. Lekin avval tavsiyalardan boshlaylik.</p>
<h2>JSST nima maslahat beradi</h2>
${mgAges([["1 yoshgacha","Ekran tavsiya etilmaydi","",false],["1 yosh","O‘tirib ekran ko‘rish tavsiya etilmaydi","",false],["2 yosh","Kuniga 1 soatdan ko‘p emas","Qancha kam bo‘lsa, shuncha yaxshi",true],["3–4 yosh","Kuniga 1 soatdan ko‘p emas","Qancha kam bo‘lsa, shuncha yaxshi",true]])}
<p class="source">Manba: <a href="https://www.who.int/publications/i/item/9789241550536" target="_blank" rel="noopener">JSSTning 5 yoshgacha bolalar uchun tavsiyalari (2019)</a></p>
<h2>Tomoshani ko‘z yoshlarisiz qanday tugatish mumkin</h2>
<ol class="steps">
<li><span><b>Oldindan kelishib oling.</b> Bola qoidani tomosha boshlanishidan oldin bilsa, unga osonroq.</span></li>
<li><span><b>5 daqiqa oldin ogohlantiring.</b> Mitti GO’da buni maskot qiladi: «Tez orada tanaffus!»</span></li>
<li><span><b>Joriy videoni oxirigacha ko‘rishga imkon bering.</b> Multfilmning o‘rtasida uzilish — ko‘z yoshlarining asosiy sababi.</span></li>
<li><span><b>Keyin nima qilishni taklif qiling.</b> Sayr, o‘yin yoki kitob.</span></li>
</ol>
<h2>Hamma 30 daqiqa bir xil emas</h2>
<p>Faqat qancha emas, bola aynan nimani ko‘rayotgani ham muhim.</p>
${mgVs({title:"Sokin tomosha", img:"/assets/images/blog/screen-calm.webp", items:["Oldindan tanlangan kanallar","Sokin sur’at","Tushunarli syujetlar"]}, {title:"Qisqa videolarning cheksiz lentasi", img:"/assets/images/blog/screen-scroll.webp", items:["Kadrlar juda tez almashadi","Nima ko‘rsatilishini nazorat qilish qiyin","To‘xtash qiyinroq — ko‘z yoshlari ko‘proq"]})}
<h2>Mitti GO’da bu qanday ishlaydi</h2>
<p>Ekran vaqti — Pro’ning bir qismi. Bepul tarifda hech narsa hisoblanmaydi va hech narsa bloklanmaydi.</p>
<ol class="steps">
<li><span><b>Siz kunlik limitni belgilaysiz</b> — 15 daqiqadan 2 soatgacha yoki o‘z qiymatingiz. Limit yarim tunda yangilanadi.</span></li>
<li><span><b>Tugashiga 5 daqiqa qolganda</b> maskot «Tez orada tanaffus!» deydi — orqaga sanashsiz va videoni yopmasdan.</span></li>
<li><span><b>Joriy videoni oxirigacha ko‘rish mumkin</b> — ustiga 15 daqiqadan ko‘p emas. Keyin yumshoq «Vaqt tugadi» ekrani chiqadi.</span></li>
</ol>
${mgCallout({img:"/assets/images/blog/screen-balance.webp", title:"Eng muhimi — muvozanat", text:"Ekran vaqti — kunning faqat bir qismi. Bolaning uyg‘un rivojlanishi uchun o‘yinlar, muloqot, sayr va to‘liq uyqu ham muhim.", pill:"Bugungi sog‘lom odatlar — ertangi baxtli bolalik", link:"Mitti GO’da ekran vaqti", href:"pricing.html"})}`,
    en: `<p>For older kids, the exact number matters less than <b>what</b> and <b>how</b> they watch. But let's start with the guidelines.</p>
<h2>What the WHO recommends</h2>
${mgAges([["Under 1","No screen time","",false],["1 year","No sedentary screen time","",false],["2 years","No more than 1 hour a day","Less is better",true],["3–4 years","No more than 1 hour a day","Less is better",true]])}
<p class="source">Source: <a href="https://www.who.int/publications/i/item/9789241550536" target="_blank" rel="noopener">WHO guidelines for children under 5 (2019)</a></p>
<h2>Ending without tears</h2>
<ol class="steps">
<li><span><b>Agree in advance.</b> It's easier when your child knows the rule before watching starts.</span></li>
<li><span><b>Give a 5-minute heads-up.</b> In Mitti GO the mascot does it: "Break soon!"</span></li>
<li><span><b>Let them finish the current video.</b> Stopping mid-cartoon is the main cause of tears.</span></li>
<li><span><b>Offer what's next.</b> A walk, a game or a book after the screen.</span></li>
</ol>
<h2>Not every 30 minutes is the same</h2>
<p>It's not just how long — it's also what your child watches.</p>
${mgVs({title:"Calm watching", img:"/assets/images/blog/screen-calm.webp", items:["Channels chosen in advance","Calm pace","Clear stories"]}, {title:"An endless feed of short clips", img:"/assets/images/blog/screen-scroll.webp", items:["Very rapid cuts","Hard to control what shows up","Harder to stop — more tears"]})}
<h2>How it works in Mitti GO</h2>
<p>Screen Time is part of Pro. On the free plan nothing is counted and nothing is blocked.</p>
<ol class="steps">
<li><span><b>You set a daily limit</b> — from 15 minutes to 2 hours, or your own. It resets at midnight.</span></li>
<li><span><b>5 minutes before the end</b> the mascot says "Break soon!" — no countdown, and the video keeps playing.</span></li>
<li><span><b>The current video can finish</b> — up to 15 extra minutes. Then a gentle Time's Up screen appears.</span></li>
</ol>
${mgCallout({img:"/assets/images/blog/screen-balance.webp", title:"It's all about balance", text:"Screen time is just one part of the day. Play, talking, walks and good sleep matter just as much for healthy development.", pill:"Healthy habits today, a happy childhood tomorrow", link:"Screen Time in Mitti GO", href:"pricing.html"})}`
  }
},
{
  slug: "why-shorts-off",
  slugs: { ru: "vredny-li-shorts-detyam", uz: "shorts-bolalarga-zararlimi", en: "are-shorts-bad-for-kids" },
  date: "2026-09-05",
  icon: "play_circle",
  color: "purple",
  cover: "/assets/images/blog/why-shorts-are-off-by-default-in-mitti-go.webp",
  imageAlt: {
    ru: "Мама с ребёнком и планшет с приложением Mitti GO, где YouTube Shorts выключены по умолчанию",
    uz: "Ona va bola, YouTube Shorts odatda o‘chiq bo‘lgan Mitti GO ilovasi ochilgan planshet",
    en: "Mom and child next to a tablet with the Mitti GO app, where YouTube Shorts are off by default"
  },
  tag: { ru: "Родительский контроль", uz: "Ota-ona nazorati", en: "Parental control" },
  title: {
    ru: "Почему в Mitti GO Shorts выключены по умолчанию",
    uz: "Nega Mitti GO’da Shorts odatda o‘chiq",
    en: "Why Shorts are off by default in Mitti GO"
  },
  excerpt: {
    ru: "Бесконечная лента коротких видео и детское внимание — плохое сочетание. Разбираемся почему и как это устроено в Mitti GO.",
    uz: "Qisqa videolarning cheksiz lentasi va bola diqqati — yomon uyg‘unlik. Nega shundayligini va Mitti GO’da bu qanday ishlashini ko‘rib chiqamiz.",
    en: "An endless feed of short videos and a child's attention don't mix well. Here's why — and how Mitti GO handles it."
  },
  body: {
    ru: `<p>Короткие вертикальные видео сделаны так, чтобы смотреть «ещё одно». Для взрослого это просто потерянные полчаса, а ребёнку остановиться ещё сложнее.</p>
<h2>Что такое Shorts</h2>
<p>Короткие вертикальные ролики, которые сами сменяют друг друга в бесконечной ленте.</p>
${mgFacts([["timer","До 3 минут","очень короткие ролики"],["all_inclusive","Бесконечная лента","новые видео идут без остановки"],["psychology","Сильное вовлечение","держат внимание дольше, чем нужно"]])}
<h2>Чем Shorts могут навредить ребёнку</h2>
${mgIconList([["psychology","#E0457B","Снижают концентрацию","Ребёнку сложнее долго заниматься одним делом."],["bedtime","#B07A00","Сбивают режим","Легко смотреть дольше, чем планировали."],["bolt","#E8A800","Приучают к быстрым стимулам","Обычные длинные видео начинают казаться скучными."],["sms_failed","var(--purple)","Могут показать лишнее","Даже в Shorts бывают сцены, которые вы не хотели бы видеть."]], "/assets/images/blog/shorts-girl.webp")}
<h2>Как это устроено в Mitti GO</h2>
<ol class="steps">
<li><span><b>Shorts выключены с самого начала.</b> У ребёнка нет даже вкладки Shorts.</span></li>
<li><span><b>Если вы их включите</b> — появятся Shorts только с разрешённых каналов, без общей ленты и случайных видео.</span></li>
<li><span><b>Включить и выключить</b> можно в «Профиль» → Shorts, а ещё отдельно для каждого канала.</span></li>
</ol>
${mgCallout({img:"/assets/images/blog/shorts-family.webp", title:"Такие решения должны принимать родители", text:"В Mitti GO вы решаете, что смотрит ваш ребёнок. Никаких навязанных алгоритмов и бесконечной ленты — только осознанный выбор.", pill:"Родитель выбирает. Ребёнок смотрит.", link:"Как это работает", href:"index.html#how"})}`,
    uz: `<p>Qisqa vertikal videolar «yana bittasini» ko‘rish uchun yaratilgan. Kattalar uchun bu shunchaki yo‘qotilgan yarim soat, bolaga esa to‘xtash yanada qiyin.</p>
<h2>Shorts nima</h2>
<p>Cheksiz lentada bir-birini o‘zi almashtiradigan qisqa vertikal videolar.</p>
${mgFacts([["timer","3 daqiqagacha","juda qisqa videolar"],["all_inclusive","Cheksiz lenta","yangi videolar to‘xtovsiz keladi"],["psychology","Kuchli jalb qilish","diqqatni keragidan uzoqroq ushlaydi"]])}
<h2>Shorts bolaga qanday zarar qilishi mumkin</h2>
${mgIconList([["psychology","#E0457B","Diqqatni pasaytiradi","Bolaga bitta ish bilan uzoq shug‘ullanish qiyinlashadi."],["bedtime","#B07A00","Kun tartibini buzadi","Rejalashtirilganidan uzoqroq ko‘rib qo‘yish oson."],["bolt","#E8A800","Tez taassurotlarga o‘rgatadi","Oddiy uzun videolar zerikarli tuyula boshlaydi."],["sms_failed","var(--purple)","Keraksiz narsani ko‘rsatishi mumkin","Shorts’da ham siz ko‘rishni istamagan sahnalar uchraydi."]], "/assets/images/blog/shorts-girl.webp")}
<h2>Mitti GO’da bu qanday ishlaydi</h2>
<ol class="steps">
<li><span><b>Shorts boshidanoq o‘chiq.</b> Bolada hatto Shorts yorlig‘i ham yo‘q.</span></li>
<li><span><b>Agar ularni yoqsangiz</b> — umumiy lenta va tasodifiy videolarsiz, faqat ruxsat berilgan kanallarning Shorts’lari chiqadi.</span></li>
<li><span><b>Yoqish va o‘chirish</b> «Profil» → Shorts bo‘limida, shuningdek har bir kanal uchun alohida mumkin.</span></li>
</ol>
${mgCallout({img:"/assets/images/blog/shorts-family.webp", title:"Bunday qarorlarni ota-onalar qabul qilishi kerak", text:"Mitti GO’da farzandingiz nimani ko‘rishini siz hal qilasiz. Majburiy algoritmlar va cheksiz lenta yo‘q — faqat ongli tanlov.", pill:"Ota-ona tanlaydi. Bola tomosha qiladi.", link:"Qanday ishlaydi", href:"index.html#how"})}`,
    en: `<p>Short vertical videos are built to make you watch "just one more". For an adult that's a lost half hour; for a child, stopping is even harder.</p>
<h2>What Shorts are</h2>
<p>Short vertical videos that replace each other automatically in an endless feed.</p>
${mgFacts([["timer","Up to 3 minutes","very short clips"],["all_inclusive","Endless feed","new videos keep coming"],["psychology","Highly engaging","hold attention longer than needed"]])}
<h2>How Shorts can harm kids</h2>
${mgIconList([["psychology","#E0457B","Weaker focus","It gets harder to stay with one activity for long."],["bedtime","#B07A00","Broken routines","It's easy to watch longer than planned."],["bolt","#E8A800","Hooked on quick thrills","Regular, longer videos start to feel boring."],["sms_failed","var(--purple)","Unwanted content","Even Shorts can include scenes you'd rather your child didn't see."]], "/assets/images/blog/shorts-girl.webp")}
<h2>How it works in Mitti GO</h2>
<ol class="steps">
<li><span><b>Shorts are off from the start.</b> Your child doesn't even see a Shorts tab.</span></li>
<li><span><b>If you turn them on</b>, only Shorts from allowed channels appear — no shared feed, no random videos.</span></li>
<li><span><b>Switch them on or off</b> in Profile → Shorts, and for each channel separately.</span></li>
</ol>
${mgCallout({img:"/assets/images/blog/shorts-family.webp", title:"Parents should make these decisions", text:"In Mitti GO you decide what your child watches. No pushy algorithms, no endless feed — just a conscious choice.", pill:"Parents choose. Kids watch.", link:"How it works", href:"index.html#how"})}`
  }
}
];
