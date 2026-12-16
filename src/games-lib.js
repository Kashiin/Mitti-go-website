/* HTML of the Mitti Games section for tools/build.mjs: its own header, menu and footer, the page /{lang}/games/, the card on the
   Mitti GO home page and the shared /{lang}/delete-account/ page. Texts: src/games.js. Styles: "Mitti Games" in assets/css/styles.css. */
const lib = require("./blog-lib.js");
const { GAME_LOOKS, AGES, games: G, deleteAccount: DEL } = require("./games.js");
const { COLORS, LANGS, LANG_NAMES, L, esc, homePath, gamesPath, gamesPrivacyPath, gamesTermsPath, deletePath } = lib;

const tone = name => `--c:${COLORS[name][0]};--bgc:${COLORS[name][1]}`;
const mascot = (pose, attrs = "") => `<img src="/assets/images/games/mascot-${pose}.webp" alt=""${attrs}>`;
// the owner's logo (tools/games_images.py), with a white "Mitti" on the dark theme
const brand = (l, loading = "eager") => `<a class="g-brand" href="${gamesPath(l)}" aria-label="Mitti Games">${["l main", "d white"].map(x => x.split(" ")).map(([cls, file]) => `<img class="logo ${cls}" src="/assets/images/games/logo-${file}.webp" alt="Mitti Games" loading="${loading}">`).join("")}</a>`;
const badge = (top, name) => `<span class="soon store-badge"><img class="store-logo" src="/assets/images/google-play.svg" alt="" width="32" height="32" decoding="async"><span class="store-copy"><span>${top}</span><b>${name}</b></span></span>`;

const NAV = [["games", "extension"], ["parents", "family_restroom"], ["plans", "workspace_premium"], ["faq", "help"]];
function navHTML(l, mobile) {
  const t = G[l], go = homePath(l);
  return mobile
    ? NAV.map(([k, icon]) => `<a href="${gamesPath(l)}#${k}"><span class="ms mnav-ic">${icon}</span><span>${t.nav[k]}</span><span class="ms mnav-go">chevron_right</span></a>`).join("")
      + `<a class="mnav-back" href="${go}" aria-label="${t.back}"><span class="ms mnav-ic">arrow_back</span><span>Mitti GO</span></a>`
    : NAV.map(([k]) => `<a href="${gamesPath(l)}#${k}">${t.nav[k]}</a>`).join("")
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
 <nav class="ft-col" aria-label="Mitti Games"><h2>Mitti Games</h2><ul>${NAV.map(([k]) => `<li><a href="${gamesPath(l)}#${k}">${t.nav[k]}</a></li>`).join("")}</ul></nav>
 <nav class="ft-col" aria-label="${f.docs}"><h2>${f.docs}</h2><ul><li><a href="${gamesPrivacyPath(l)}">${f.privacy}</a></li><li><a href="${gamesTermsPath(l)}">${f.terms}</a></li><li><a href="${deletePath(l)}">${t.deleteLink}</a></li></ul></nav>
 <nav class="ft-col ft-blog" aria-label="${f.other}"><h2>${f.other}</h2><ul><li><a href="${homePath(l)}">Mitti GO</a></li></ul><p class="ft-hint">${f.go}</p></nav>
</div>
<div class="ft-bottom"><span>© ${new Date().getFullYear()} Mitti Games</span><nav class="ft-langs" aria-label="${L[l].langLabel}">${langs}</nav><a href="#top" class="ft-up">${lib.FT[l].top}<span class="ms">arrow_upward</span></a></div>
</div>`;
}

/* The Pro prices, as on the Mitti GO plans page, from the same server with ?app=GAMES. The block stays hidden until they come.
   A server that doesn't know `app` yet ignores it and answers with the Mitti GO prices; only the version that knows it sends
   `bothPlans`, so without that field nothing is shown. p: the wording of the Mitti GO plans page (src/pages.js). */
function pricesHTML(t, p, api) {
  const cfg = { api: api + "?app=GAMES", currency: p.currency, months: p.months, perMonth: p.perMonth, save: p.save, popular: p.popular };
  return `<div class="g-prices" data-g-prices hidden>
<h3 class="g-prices-h">${t.pricesH}</h3>
<div data-g-one hidden><h4 class="price-h">${t.oneH}</h4><div class="price-cards"></div></div>
<div data-g-both hidden><h4 class="price-h">${p.bothH} <span class="price-pill">${p.bothPill}</span></h4><div class="price-cards"></div></div>
</div>
<script>(function(){var c=${JSON.stringify(cfg).replace(/</g, "\\u003c")};
function sum(n){return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g,"\\u00a0")+"\\u00a0so\\u2018m";}
function usd(v){return "$"+Number(v).toFixed(2);}
function money(p,m){return c.currency==="uzs"&&p.priceUzs!=null?{all:sum(p.priceUzs),month:sum(Math.round(p.priceUzs/m/1000)*1000)}:{all:usd(p.priceUsd),month:usd(Number(p.priceUsd)/m)};}
function cards(list){var best=list.reduce(function(a,p){return (p.discountPercent||0)>(a.discountPercent||0)?p:a;},list[0]);
return list.map(function(p){var m=p.periodMonths,x=money(p,m),top=p===best&&p.discountPercent;
return '<div class="price-card'+(top?' is-best':'')+'">'+(top?'<span class="price-best">'+c.popular+'</span>':'')
+'<span class="price-period">'+(c.months[[1,3,6,12].indexOf(m)]||m)+'</span><b class="price-all">'+x.all+'</b>'
+'<span class="price-month">'+(m>1?c.perMonth.replace("{p}",x.month):"&nbsp;")+'</span>'
+(p.discountPercent?'<span class="price-save">'+c.save.replace("{n}",p.discountPercent)+'</span>':'')+'</div>';}).join("");}
function show(sel,plans){var list=(plans||[]).filter(function(p){return p.priceUsd;});if(!list.length)return;
var box=document.querySelector(sel);box.querySelector(".price-cards").innerHTML=cards(list);box.hidden=false;document.querySelector("[data-g-prices]").hidden=false;}
fetch(c.api,{headers:{Accept:"application/json"}}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){
if(!d.bothPlans)return;show("[data-g-one]",d.plans);show("[data-g-both]",d.bothPlans);}).catch(function(){});})();</script>`;
}

/* qa: the question list from tools/build.mjs */
function pageHTML(l, { qa, prices }) {
  const t = G[l];
  const why = [["grid_view", "purple"], ["favorite", "pink"], ["trending_up", "green"], ["cloud_off", "blue"]];
  const par = [["child_care", "purple"], ["shield_person", "blue"], ["smartphone", "green"]];
  const cards = (items, looks) => items.map(([h, p], i) => `<div class="lim" style="${tone(looks[i][1])}"><span class="ic"><span class="ms">${looks[i][0]}</span></span><div><h3>${h}</h3><p>${p}</p></div></div>`).join("");
  const [time] = t.parents.slice(-1);
  const [ageFirst, ageRest] = t.age.split("|");
  const cell = v => v === "—" ? `<span class="ms no">remove</span>` : v;
  return `<section class="g-hero">
  <div class="wrap g-hero-grid">
    <div class="g-hero-copy">
      <span class="eyebrow"><span class="ms">sports_esports</span><span>${t.eyebrow}</span></span>
      <h1>${t.h1}</h1>
      <p class="lede">${t.lede}</p>
      <div class="hero-cta"><a class="btn primary" href="#games"><span>${t.cta}</span><span class="ms">arrow_downward</span></a>
      <span class="g-soon"><img src="/assets/images/google-play.svg" alt="" width="24" height="24" loading="eager">${t.soon}</span></div>
    </div>
    <div class="g-art">${mascot("waving", ' fetchpriority="high"')}</div>
  </div>
</section>
<section class="g-sec" id="why">
  <div class="wrap">
    <h2>${t.whyH}</h2>
    <div class="lim-grid">${cards(t.why, why)}</div>
  </div>
</section>
<section class="g-sec g-tint" id="games">
  <div class="wrap">
    <div class="g-head"><div><h2>${t.gamesH}</h2><p class="g-sub">${t.gamesSub}</p></div>${mascot("celebrating")}</div>
    <ul class="g-ages">${AGES.map(([a, n], i) => `<li><span>${(i ? ageRest : ageFirst).replace("{a}", a)}</span><b>${t.count.replace("{n}", n)}</b></li>`).join("")}</ul>
    <ul class="g-games">${t.games.map((name, i) => `<li style="${tone(GAME_LOOKS[i][1])}"><span class="ms">${GAME_LOOKS[i][0]}</span><span>${name}</span></li>`).join("")}</ul>
  </div>
</section>
<section class="g-sec" id="parents">
  <div class="wrap">
    <div class="g-head"><div><h2>${t.parentsH}</h2><p class="g-sub">${t.parentsSub}</p></div>${mascot("pointing")}</div>
    <div class="g-par">${cards(t.parents.slice(0, -1), par)}</div>
    <div class="g-time"><div><h3>${time[0]} <span class="g-pro">Pro</span></h3><p>${time[1]}</p></div>${mascot("sleeping")}</div>
  </div>
</section>
<section class="g-sec g-tint" id="plans">
  <div class="wrap">
    <h2>${t.plansH}</h2>
    <div class="price-cmp-wrap"><table class="price-cmp g-cmp">
      <thead><tr><td></td><th scope="col">${t.free}</th><th scope="col" class="pro">Mitti Pro</th></tr></thead>
      <tbody>${t.plans.map(([f, a, b]) => `<tr><th scope="row">${f}</th><td>${cell(a)}</td><td class="pro">${cell(b)}</td></tr>`).join("")}</tbody>
    </table></div>
    <p class="g-note">${t.plansNote}</p>
${prices}
  </div>
</section>
<section class="g-sec" id="faq">
  <div class="wrap g-faq">
    <div><h2>${t.faqH}</h2>${mascot("asking")}</div>
    ${qa}
  </div>
</section>`;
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

module.exports = { G, DEL, headerHTML, footerHTML, pricesHTML, pageHTML, faqItems, homeCardHTML, deleteHTML };
