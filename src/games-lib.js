/* HTML of the Mitti Games section for tools/build.mjs: its own header, menu and footer, the pages /{lang}/games/, /{lang}/games/all/ and /{lang}/games/pricing/, the card on the
   Mitti GO home page and the shared /{lang}/delete-account/ page. Texts: src/games.js. Styles: "Mitti Games" in assets/css/styles.css. */
const lib = require("./blog-lib.js");
const { pricesBlocks } = require("./prices.js");
const { GAME_LOOKS, AGES, games: G, deleteAccount: DEL } = require("./games.js");
const { DETAILS, FEATURED, all: ALL, soon: SOON, SOON_PICS } = require("./games-all.js");
const fs = require("fs"), path = require("path");
const PLANS = require("./games-plans.js");
const { COLORS, LANGS, LANG_NAMES, L, esc, homePath, gamesPath, gamesAllPath, gamesPlansPath, gamesPrivacyPath, gamesTermsPath, deletePath } = lib;

const tone = name => `--c:${COLORS[name][0]};--bgc:${COLORS[name][1]}`;
const mascot = (pose, attrs = "") => `<img src="/assets/images/games/mascot-${pose}.webp" alt=""${attrs}>`;
const brand = (l, loading = "eager") => `<a class="g-brand" href="${gamesPath(l)}" aria-label="Mitti Games">${[["l", "light"], ["d", "dark"]].map(([cls, file]) => `<img class="logo ${cls}" src="/assets/images/games/logo-${file}.webp" width="600" height="200" alt="Mitti Games" loading="${loading}">`).join("")}</a>`;
const badge = (top, name) => `<span class="soon store-badge"><img class="store-logo" src="/assets/images/google-play.svg" alt="" width="32" height="32" decoding="async"><span class="store-copy"><span>${top}</span><b>${name}</b></span></span>`;

const NAV = [["games", "extension"], ["skills", "psychology"], ["parents", "family_restroom"], ["plans", "workspace_premium"], ["faq", "help"]];
const navHref = (l, k) => k === "plans" ? gamesPlansPath(l) : `${gamesPath(l)}#${k}`; // the plans have a page of their own
function navHTML(l, mobile) {
  const t = G[l], go = homePath(l);
  return mobile
    ? NAV.map(([k, icon]) => `<a href="${navHref(l, k)}"><span class="ms mnav-ic">${icon}</span><span>${t.nav[k]}</span><span class="ms mnav-go">chevron_right</span></a>`).join("")
      + `<a class="mnav-back" href="${go}" aria-label="${t.back}"><span class="ms mnav-ic">arrow_back</span><span>Mitti GO</span></a>`
    : NAV.map(([k]) => `<a href="${navHref(l, k)}">${t.nav[k]}</a>`).join("")
      + `<span class="nav-sep" aria-hidden="true"></span><a href="${go}" aria-label="${t.back}">← Mitti GO</a>`;
}

/* langNav: the language switch from tools/build.mjs, the same as on the Mitti GO pages */
function headerHTML(l, langNav) {
  return `<header class="top">
  <div class="wrap">
    ${brand(l)}
    <nav class="nav" aria-label="${G[l].navLabel}">${navHTML(l)}</nav>
    <button class="tbtn" id="themeBtn" type="button" aria-label="${L[l].theme}"><span class="ms" id="themeIc">dark_mode</span></button>
    ${langNav}
    <button class="burger" id="burger" type="button" aria-label="${L[l].menu}" aria-expanded="false"><span class="ms" id="burgerIc">menu</span></button>
  </div>
  <nav class="mnav" id="mnav" aria-label="${G[l].navLabel}">${navHTML(l, true)}</nav>
</header>`;
}

/* no YouTube badge or trademark line here: Mitti Games has no YouTube */
function footerHTML(l, alternates) {
  const t = G[l], f = t.footer;
  const langs = LANGS.map(x => `<a href="${alternates[x]}" hreflang="${x}" lang="${x}"${x === l ? ' aria-current="page"' : ""}>${LANG_NAMES[x]}</a>`).join("");
  return `<div class="wrap">
<div class="ft-top">
 <div class="ft-brand">${brand(l, "lazy")}<p>${t.eyebrow}</p><div class="stores">${badge(f.soon, "Google Play")}</div></div>
 <nav class="ft-col" aria-label="Mitti Games"><h2>Mitti Games</h2><ul>${NAV.map(([k]) => `<li><a href="${navHref(l, k)}">${t.nav[k]}</a></li>${k === "games" ? `<li><a href="${gamesAllPath(l)}">${ALL[l].crumb}</a></li>` : ""}`).join("")}</ul></nav>
 <nav class="ft-col" aria-label="${f.docs}"><h2>${f.docs}</h2><ul><li><a href="${gamesPrivacyPath(l)}">${f.privacy}</a></li><li><a href="${gamesTermsPath(l)}">${f.terms}</a></li><li><a href="${deletePath(l)}">${t.deleteLink}</a></li></ul></nav>
 <nav class="ft-col ft-blog" aria-label="${f.other}"><h2>${f.other}</h2><ul><li><a href="${homePath(l)}">Mitti GO</a></li></ul><p class="ft-hint">${f.go}</p></nav>
</div>
<div class="ft-bottom"><span>© ${new Date().getFullYear()} Mitti Games</span><nav class="ft-langs" aria-label="${L[l].langLabel}">${langs}</nav><a href="#top" class="ft-up">${lib.FT[l].top}<span class="ms">arrow_upward</span></a></div>
</div>`;
}

/* The Pro prices (src/prices.js); hidden when the server doesn't answer. p: the wording of the Mitti GO plans page (src/pages.js). */
function pricesHTML(t, p, api) {
  return `<div class="g-prices" data-g-prices>
<h3 class="g-prices-h">${t.pricesH}</h3>
${pricesBlocks({ p, api, app: "GAMES", oneH: t.oneH, h: 4, quiet: true })}
</div>`;
}

/* the colours of an app-icon tile: light and dark end of the gradient */
const GRAD = { purple: ["#A07BFF", "#6D3FE0"], blue: ["#4FB0FF", "#0066E6"], cyan: ["#3FDDF7", "#0598D0"], green: ["#45DE8A", "#0C9F52"], yellow: ["#FFD54A", "#F29A00"], pink: ["#FF8DBC", "#E2407C"] };
const tile = (icon, look, cls = "g-tile") => `<span class="${cls}" style="--g1:${GRAD[look][0]};--g2:${GRAD[look][1]}"><span class="ms">${icon}</span></span>`;
/* the skills and the games (indices in `games`) that train them */
const SKILLS = [["psychology", "purple", [3, 5, 13]], ["visibility", "pink", [0, 2, 4]], ["calculate", "blue", [6, 14, 16, 19]], ["abc", "green", [8, 18, 17]],
  ["palette", "yellow", [7, 20, 1]], ["gesture", "cyan", [15]], ["eco", "green", [9, 10, 11, 21]], ["music_note", "purple", [12]]];
const AGE_LOOKS = ["yellow", "green", "blue", "purple", "pink"];
const check = items => `<ul class="g-checks">${items.map(x => `<li><span class="ms">check_circle</span><span>${x}</span></li>`).join("")}</ul>`;
const playBadge = (top, cls = "") => `<span class="g-play${cls}"><img src="/assets/images/google-play.svg" alt="" width="32" height="32" decoding="async" loading="lazy"><span><small>${top}</small><b>Google Play</b></span></span>`;

/* a game's picture from the app; its icon tile when there is none */
const hasPic = i => fs.existsSync(path.join(__dirname, "../assets/images/games/play", DETAILS[i].pic + ".webp"));
const gamePic = i => hasPic(i) ? `<img class="g-pic" src="/assets/images/games/play/${DETAILS[i].pic}.webp" alt="" loading="lazy" decoding="async">` : `<span class="g-pic is-tile">${tile(GAME_LOOKS[i][0], GAME_LOOKS[i][1], "g-tile lg")}</span>`;
/* the age groups of the games must give the numbers on the cards */
AGES.forEach(([band, n], i) => { const c = DETAILS.filter(d => d.bands.includes(i)).length; if (c !== n) throw new Error(`games: ${band} has ${c} games, the card says ${n}`); });

const endHTML = t => `<section class="g-end">
  <div class="wrap">
    <div class="g-end-card">
      ${mascot("celebrating", ' loading="lazy" class="g-end-m"')}
      <span class="g-end-rays" aria-hidden="true"><i></i><i></i><i></i></span>
      <div class="g-end-copy"><h2>${t.endH}</h2><p>${t.endP}</p></div>
      <div class="g-end-go">${playBadge(t.footer.soon)}<ul>${t.endChecks.map(x => `<li><span class="ms">check</span>${x}</li>`).join("")}</ul></div>
    </div>
  </div>
</section>`;

/* the games to come: not links, nothing to open yet */
const soonHTML = l => `<div class="g-soon"><h2>${SOON[l].h}</h2><p class="g-sub">${SOON[l].sub}</p>
    <ul class="g-games">${SOON[l].games.map(([n, s], i) => `<li><div class="g-soon-card"><em>${SOON[l].mark}</em><img class="g-pic" src="/assets/images/games/play/${SOON_PICS[i]}.webp" alt="" loading="lazy" decoding="async"><b>${n}</b><span>${s}</span></div></li>`).join("")}</ul></div>`;

/* /{lang}/games/all/: every game with what is inside, how it gets harder and what it trains. crumbs: from tools/build.mjs */
function allHTML(l, crumbs) {
  const t = G[l], a = ALL[l];
  const [ageFirst, ageRest] = t.age.split("|");
  if (a.info.length !== t.games.length || DETAILS.length !== t.games.length) throw new Error("games-all: not every game is described in " + l);
  const dots = n => `<span class="g-dots" aria-hidden="true">${[1, 2, 3].map(x => `<i${x <= n ? ' class="on"' : ""}></i>`).join("")}</span>`;
  const game = (name, i) => {
    const d = DETAILS[i], [inside, harder, gives] = a.info[i];
    return `<article class="g-game" id="${d.id}" data-ages="${d.bands.join(" ")}" style="--g1:${GRAD[GAME_LOOKS[i][1]][0]};--g2:${GRAD[GAME_LOOKS[i][1]][1]}">
  <div class="g-game-pic">${gamePic(i)}</div>
  <div class="g-game-txt"><h2>${name}</h2>
    <ul class="g-game-ages" aria-label="${a.filter}">${d.bands.map(b => `<li>${(b ? ageRest : ageFirst).replace("{a}", AGES[b][0])}</li>`).join("")}</ul>
    <h3>${a.inside}</h3><p>${inside}</p>
    <h3>${a.harder}</h3><p>${harder}</p></div>
  <div class="g-game-dev"><h3>${a.gives}</h3><p>${gives}</p>
    <h3>${a.trains}</h3><ul class="g-train">${d.skills.map(([s, n]) => `<li><span>${t.skills[s]}</span>${dots(n)}<span class="g-vh">: ${a.marks[n - 1]}</span></li>`).join("")}</ul></div>
</article>`;
  };
  return `<section class="info-page g-all">
  <div class="wrap">
    ${crumbs}
    <div class="g-head"><div><h1>${a.h1}</h1><p class="lede">${a.lede}</p></div>${mascot("pointing", ' fetchpriority="high"')}</div>
    <div class="g-filter" role="group" aria-label="${a.filter}" hidden><b>${a.filter}</b><button type="button" data-age="" aria-pressed="true">${a.any}</button>${AGES.map(([band], i) => `<button type="button" data-age="${i}" aria-pressed="false">${band}</button>`).join("")}</div>
    <div class="g-note"><span class="ms">info</span><div><b>${a.noteH}</b><p>${a.note}</p></div></div>
    <div class="g-all-list">${t.games.map(game).join("\n")}</div>
    ${soonHTML(l)}
  </div>
</section>
${endHTML(t)}
<script>
(function(){var f=document.querySelector(".g-filter"),b=[].slice.call(f.querySelectorAll("button")),g=[].slice.call(document.querySelectorAll(".g-game"));f.hidden=false;
f.addEventListener("click",function(e){var x=e.target.closest("button");if(!x)return;var a=x.getAttribute("data-age");
b.forEach(function(y){y.setAttribute("aria-pressed",String(y===x))});g.forEach(function(c){c.hidden=a!==""&&c.getAttribute("data-ages").split(" ").indexOf(a)<0})})})();
</script>`;
}

/* /{lang}/games/pricing/. crumbs, qa: from tools/build.mjs */
function plansPageHTML(l, { crumbs, qa, prices }) {
  const t = G[l], a = PLANS[l];
  const cell = x => x === 1 ? '<span class="ms yes" aria-hidden="true">check_circle</span><span class="g-vh">+</span>' : x === 0 ? '<span class="no">—</span>' : `<b>${x}</b>`;
  return `<section class="info-page g-all">
  <div class="wrap">
    ${crumbs}
    <div class="g-head"><div><h1>${a.h1}</h1><p class="lede">${a.lede}</p></div>${mascot("celebrating", ' fetchpriority="high"')}</div>
    ${plansCards(t)}
${prices}
    <p class="g-sub g-plans-note">${t.plansNote}</p>
  </div>
</section>
<section class="g-sec" id="details"><div class="wrap">
  <div class="g-title"><h2>${a.detailsH}</h2><p class="g-sub">${a.detailsSub}</p></div>
  <ul class="g-details">${a.details.map(([icon, look, name, free, pro, text]) => `<li>${tile(icon, look)}<h3>${name}</h3><dl><div><dt>${a.freeL}</dt><dd>${free}</dd></div><div class="is-pro"><dt>${a.proL}</dt><dd>${pro}</dd></div></dl><p>${text}</p></li>`).join("")}</ul>
</div></section>
<section class="g-sec" id="compare"><div class="wrap">
  <div class="g-title"><h2>${a.cmpH}</h2></div>
  <div class="price-cmp-wrap"><table class="price-cmp"><thead><tr><th scope="col">${a.cmpFeature}</th><th scope="col">${a.freeL}</th><th scope="col" class="pro">${a.proL}</th></tr></thead>
  <tbody>${a.cmp.map(([f, x, y]) => `<tr><td>${f}</td><td>${cell(x)}</td><td class="pro">${cell(y)}</td></tr>`).join("")}</tbody></table></div>
</div></section>
<section class="g-sec" id="choose"><div class="wrap">
  <div class="g-title"><h2>${a.pickH}</h2></div>
  <ul class="g-details three">${a.picks.map(([icon, look, name, text]) => `<li>${tile(icon, look)}<h3>${name}</h3><p>${text}</p></li>`).join("")}</ul>
</div></section>
<section class="g-sec" id="start"><div class="wrap">
  <div class="g-title"><h2>${a.startH}</h2></div>
  <ol class="g-steps">${a.start.map(([h, p], i) => `<li>${tile(["lock", "account_circle", "schedule", "workspace_premium"][i], ["blue", "green", "yellow", "purple"][i])}<span class="g-step-n">${i + 1}</span><b>${h}</b><span>${p}</span></li>`).join("")}</ol>
</div></section>
<section class="g-sec" id="ended"><div class="wrap">
  <div class="g-panel g-ctrl g-ended"><div><h2>${a.endedH}</h2>${check(a.ended)}</div>${mascot("sleeping")}</div>
</div></section>
<section class="g-sec" id="faq"><div class="wrap g-faq">
  <div><h2>${t.faqH}</h2>${mascot("asking")}</div>
  ${qa}
</div></section>
<div class="wrap g-all-go"><a class="btn ghost" href="${gamesAllPath(l)}"><span>${a.allGames}</span><span class="ms">arrow_forward</span></a></div>
${endHTML(t)}`;
}

/* the two cards; short: only the first items, for the main page */
const plansCards = (t, short) => `<div class="g-plans">
      <div class="g-plan"><div class="g-plan-h"><h3>${t.free}</h3><span class="g-plan-p">0 $</span></div>${check(short ? t.freeList.slice(0, 5) : t.freeList)}<span class="ms g-plan-art">sports_esports</span></div>
      <div class="g-plan is-pro"><div class="g-plan-h"><h3><span class="ms">workspace_premium</span>Mitti Pro</h3><span class="g-plan-p" data-pro-from></span></div>${check(short ? t.proList.slice(0, 5) : t.proList)}<span class="ms g-plan-art">crown</span></div>
    </div>`;
/* "from … a month" on the main page, without the price cards; stays hidden when the server doesn't answer. p: src/pages.js, pricing */
const fromPrice = (p, api) => `<script>fetch(${JSON.stringify(api + "?app=GAMES")},{headers:{Accept:"application/json"}}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
var uz=${p.currency === "uzs"},v=(d.plans||[]).filter(function(x){return x.priceUsd}).map(function(x){return (uz&&x.priceUzs!=null?x.priceUzs:Number(x.priceUsd))/x.periodMonths});
if(!v.length||uz&&d.plans.some(function(x){return x.priceUzs==null}))return;var m=Math.min.apply(null,v);
document.querySelector("[data-pro-from]").textContent=${JSON.stringify(p.fromMonth)}.replace("{p}",uz?String(Math.round(m/1000)*1000).replace(/\\B(?=(\\d{3})+(?!\\d))/g,"\\u00a0")+"\\u00a0so\\u2018m":"$"+m.toFixed(2))}).catch(function(){})</script>`;

/* qa: the question list from tools/build.mjs; from: the script with the lowest Pro price */
function pageHTML(l, { qa, from }) {
  const t = G[l];
  const [time] = t.parents.slice(-1);
  const [ageFirst, ageRest] = t.age.split("|");
  const stat = [["sports_esports", "purple"], ["layers", "blue"], ["groups", "green"], ["language", "cyan"]];
  return `<section class="g-hero">
  <div class="wrap g-hero-grid">
    <div class="g-hero-copy">
      <span class="g-chip"><span class="ms">sports_esports</span><span>${t.eyebrow}</span></span>
      <h1>${t.h1}</h1>
      <p class="lede">${t.lede}</p>
      <div class="hero-cta"><a class="btn primary" href="#games"><span>${t.cta}</span><span class="ms">arrow_downward</span></a>
      <a class="btn ghost" href="#how"><span class="ms g-play-ic">play_circle</span><span>${t.cta2}</span></a></div>
    </div>
    <div class="g-art" aria-hidden="true">
      <span class="g-blob"></span>
      ${tile("abc", "purple", "g-tile g-fly f1")}${tile("looks_3", "blue", "g-tile g-fly f2")}${tile("extension", "green", "g-tile g-fly f3")}${tile("pets", "yellow", "g-tile g-fly f4")}${tile("palette", "pink", "g-tile g-fly f5")}
      ${mascot("celebrating", ' fetchpriority="high" class="g-hero-m"')}
    </div>
  </div>
  <div class="wrap"><ul class="g-stats">${t.stats.map(([n, s], i) => `<li>${tile(stat[i][0], stat[i][1], "g-tile sm")}<span><b>${n}</b><span>${s}</span></span></li>`).join("")}</ul></div>
</section>
<section class="g-sec" id="games">
  <div class="wrap">
    <div class="g-title"><h2>${t.gamesH}</h2><p class="g-sub">${t.levelsNote}</p></div>
    <ul class="g-games">${FEATURED.map(i => `<li><a href="${gamesAllPath(l)}#${DETAILS[i].id}">${gamePic(i)}<b>${t.games[i]}</b><span>${t.gameInfo[i]}</span></a></li>`).join("")}</ul>
    <div class="g-all-go"><a class="btn primary" href="${gamesAllPath(l)}"><span>${ALL[l].button}</span><span class="ms">arrow_forward</span></a></div>
    ${soonHTML(l)}
  </div>
</section>
<section class="g-sec" id="skills">
  <div class="wrap">
    <div class="g-head"><div><h2>${t.skillsH}</h2><p class="g-sub">${t.skillsSub}</p></div>${mascot("pointing", ' loading="lazy"')}</div>
    <ul class="g-skills">${SKILLS.map(([icon, look, idx], i) => `<li>${tile(icon, look)}<b>${t.skills[i]}</b><span>${idx.map(j => t.games[j]).join(" · ")}</span></li>`).join("")}</ul>
  </div>
</section>
<section class="g-sec" id="ages">
  <div class="wrap">
    <div class="g-title"><h2>${t.agesH}</h2><p class="g-sub">${t.agesSub}</p></div>
    <ul class="g-ages">${AGES.map(([a, n], i) => `<li style="--g1:${GRAD[AGE_LOOKS[i]][0]};--g2:${GRAD[AGE_LOOKS[i]][1]}"><b class="g-age-n">${a}</b><span class="g-age-t">${(i ? ageRest : ageFirst).replace("{a}", "").trim() || ""}</span><span class="g-age-c"><b>${t.count.replace("{n}", n)}</b><span>${t.agesLevels}</span></span></li>`).join("")}</ul>
  </div>
</section>
<section class="g-sec" id="how">
  <div class="wrap">
    <div class="g-title"><h2>${t.stepsH}</h2><p class="g-sub">${t.stepsSub}</p></div>
    <ol class="g-steps">${t.steps.map(([h, p], i) => `<li>${tile(["translate", "child_care", "tune", "sports_esports"][i], ["blue", "yellow", "green", "purple"][i])}<span class="g-step-n">${i + 1}</span><b>${h}</b><span>${p}</span></li>`).join("")}</ol>
  </div>
</section>
<section class="g-sec" id="parents">
  <div class="wrap g-duo">
    <div class="g-panel g-ctrl">
      <div><h2>${t.ctrlH}</h2>${check(t.ctrl)}</div>
      <div class="g-phone" aria-hidden="true"><div class="g-phone-s"><span class="ms g-phone-lock">lock</span><b>${t.ctrlScreen}</b>${t.ctrlMenu.map(([ic, x]) => `<span class="g-phone-row"><span class="ms">${ic}</span><span>${x}</span><span class="ms">chevron_right</span></span>`).join("")}</div></div>
    </div>
    <div class="g-panel g-safe">
      <div><h2><span class="ms g-shield">verified_user</span>${t.safeH}</h2>${check(t.safe)}</div>
      ${mascot("waving", ' loading="lazy"')}
    </div>
  </div>
  <div class="wrap"><div class="g-time"><div><h3>${time[0]} <span class="g-pro">Pro</span></h3><p>${time[1]}</p></div>${mascot("sleeping", ' loading="lazy"')}</div></div>
</section>
<section class="g-sec" id="plans">
  <div class="wrap">
    <div class="g-title"><h2>${t.plansH}</h2><p class="g-sub">${t.plansNote}</p></div>
    ${plansCards(t, true)}
    <div class="g-all-go"><a class="btn primary" href="${gamesPlansPath(l)}"><span>${PLANS[l].button}</span><span class="ms">arrow_forward</span></a></div>
    ${from}
  </div>
</section>
<section class="g-sec" id="faq">
  <div class="wrap g-faq">
    <div><h2>${t.faqH}</h2>${mascot("asking", ' loading="lazy"')}</div>
    ${qa}
  </div>
</section>
${endHTML(t)}`;
}

/* questions with the link to the Mitti Games policy */
const faqItems = l => G[l].faq.map(([q, a]) => [q, a.replace("{{PRIVACY}}", `<a href="${gamesPrivacyPath(l)}">${G[l].privacyIn}</a>`)]);

/* the card on the Mitti GO home page */
function homeCardHTML(l) {
  const t = G[l].home;
  return `<section class="g-home" aria-labelledby="gHome">
  <div class="wrap">
    <div class="g-card">
      <div><span class="eyebrow"><span class="ms">sports_esports</span><span>${t.eyebrow}</span></span><h2 id="gHome">${t.h}</h2><p>${t.p}</p><a class="btn" href="${gamesPath(l)}"><span>${t.b}</span><span class="ms">arrow_forward</span></a></div>
      ${mascot("pointing")}
    </div>
  </div>
</section>`;
}

function deleteHTML(l, email) {
  const t = DEL[l];
  const list = (h, icon, look, items) => `<section class="del-box" style="${tone(look)}"><h2><span class="ms">${icon}</span>${h}</h2><ul>${items.map(x => `<li>${x}</li>`).join("")}</ul></section>`;
  return `<div class="del">
<div class="del-grid">
<section class="del-way"><h2>${t.way1}</h2><p>${t.way1P}</p></section>
<section class="del-way"><h2>${t.way2}</h2><p>${t.way2P.replace("{{EMAIL}}", `<a href="mailto:${email}">${email}</a>`)}</p>
<a class="btn primary" href="mailto:${email}?subject=${encodeURIComponent(t.subject)}"><span class="ms">mail</span><span>${t.button}</span></a></section>
${list(t.goneH, "delete", "pink", t.gone)}
${list(t.staysH, "history", "blue", t.stays)}
</div>
<div class="del-note"><span class="ms">info</span><div><b>${t.noteH}</b><p>${t.noteP}</p></div></div>
</div>`;
}

module.exports = { G, DETAILS, DEL, headerHTML, footerHTML, pricesHTML, pageHTML, allHTML, ALL, plansPageHTML, PLANS, fromPrice, faqItems, homeCardHTML, deleteHTML };
