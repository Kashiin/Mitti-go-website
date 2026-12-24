/* HTML of the Mitti Games section for tools/build.mjs: its own header, menu and footer, the page /{lang}/games/, the card on the
   Mitti GO home page and the shared /{lang}/delete-account/ page. Texts: src/games.js. Styles: "Mitti Games" in assets/css/styles.css. */
const lib = require("./blog-lib.js");
const { pricesBlocks } = require("./prices.js");
const { GAME_LOOKS, AGES, games: G, deleteAccount: DEL } = require("./games.js");
const { COLORS, LANGS, LANG_NAMES, L, esc, homePath, gamesPath, gamesPrivacyPath, gamesTermsPath, deletePath } = lib;

const tone = name => `--c:${COLORS[name][0]};--bgc:${COLORS[name][1]}`;
const mascot = (pose, attrs = "") => `<img src="/assets/images/games/mascot-${pose}.webp" alt=""${attrs}>`;
const brand = (l, loading = "eager") => `<a class="g-brand" href="${gamesPath(l)}" aria-label="Mitti Games">${[["l", "light"], ["d", "dark"]].map(([cls, file]) => `<img class="logo ${cls}" src="/assets/images/games/logo-${file}.webp" width="600" height="200" alt="Mitti Games" loading="${loading}">`).join("")}</a>`;
const badge = (top, name) => `<span class="soon store-badge"><img class="store-logo" src="/assets/images/google-play.svg" alt="" width="32" height="32" decoding="async"><span class="store-copy"><span>${top}</span><b>${name}</b></span></span>`;

const NAV = [["games", "extension"], ["skills", "psychology"], ["parents", "family_restroom"], ["plans", "workspace_premium"], ["faq", "help"]];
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
  ["palette", "yellow", [7, 1]], ["gesture", "cyan", [15]], ["eco", "green", [9, 10, 11]], ["music_note", "purple", [12]]];
const AGE_LOOKS = ["yellow", "green", "blue", "purple", "pink"];
const check = items => `<ul class="g-checks">${items.map(x => `<li><span class="ms">check_circle</span><span>${x}</span></li>`).join("")}</ul>`;
const playBadge = (top, cls = "") => `<span class="g-play${cls}"><img src="/assets/images/google-play.svg" alt="" width="32" height="32" decoding="async" loading="lazy"><span><small>${top}</small><b>Google Play</b></span></span>`;

/* qa: the question list from tools/build.mjs */
function pageHTML(l, { qa, prices }) {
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
    <ul class="g-games">${t.games.map((name, i) => `<li>${tile(GAME_LOOKS[i][0], GAME_LOOKS[i][1], "g-tile lg")}<b>${name}</b><span>${t.gameInfo[i]}</span></li>`).join("")}</ul>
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
    <div class="g-plans">
      <div class="g-plan"><div class="g-plan-h"><h3>${t.free}</h3><span class="g-plan-p">0 $</span></div>${check(t.freeList)}<span class="ms g-plan-art">sports_esports</span></div>
      <div class="g-plan is-pro"><div class="g-plan-h"><h3><span class="ms">workspace_premium</span>Mitti Pro</h3><span class="g-plan-p" data-pro-from></span></div>${check(t.proList)}<span class="ms g-plan-art">crown</span></div>
    </div>
${prices}
  </div>
</section>
<section class="g-sec" id="faq">
  <div class="wrap g-faq">
    <div><h2>${t.faqH}</h2>${mascot("asking", ' loading="lazy"')}</div>
    ${qa}
  </div>
</section>
<section class="g-end">
  <div class="wrap">
    <div class="g-end-card">
      ${mascot("celebrating", ' loading="lazy" class="g-end-m"')}
      <span class="g-end-rays" aria-hidden="true"><i></i><i></i><i></i></span>
      <div class="g-end-copy"><h2>${t.endH}</h2><p>${t.endP}</p></div>
      <div class="g-end-go">${playBadge(t.footer.soon)}<ul>${t.endChecks.map(x => `<li><span class="ms">check</span>${x}</li>`).join("")}</ul></div>
    </div>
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
