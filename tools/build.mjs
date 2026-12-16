/* Mitti GO static site build.
   Run from the project root:   node tools/build.mjs
   Sources:  src/templates/*.html, src/i18n.js (landing UZ/EN), src/posts.js (blog), src/pages.js (pricing, FAQ, how-it-works pages),
             src/blog-lib.js (shared pieces), src/legal.js (documents of both apps), src/games.js + src/games-lib.js (Mitti Games),
             src/fonts.css (tools/fonts.py)
   Output:   /index.html (x-default language chooser), /{uz,ru,en}/index.html, /{lang}/pricing/, /{lang}/faq/, /{lang}/how-it-works/, /{lang}/mission/, /{lang}/blog/index.html,
             /{lang}/blog/<slug>/index.html, /{lang}/games/ (+ privacy/, terms/), /{lang}/delete-account/, /404.html, legacy /blog.html + /post.html redirects,
             /sitemap.xml, /robots.txt, /site.webmanifest
   Every generated page has its own title, description, canonical, hreflang, Open Graph, Twitter card and JSON-LD. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const lib = require(path.join(ROOT, "src/blog-lib.js"));
const T = require(path.join(ROOT, "src/i18n.js"));
const { SITE, LANGS, LANG_NAMES, L, pick, esc, fmtDate, readMin, homePath, blogPath, pricingPath, faqPath, howPath, missionPath, privacyPath, termsPath, gamesPath, gamesPrivacyPath, gamesTermsPath, deletePath, postPath, abs, card, asidePost, cover, footerHTML, navHTML } = lib;
const PAGES = require(path.join(ROOT, "src/pages.js"));
const GL = require(path.join(ROOT, "src/games-lib.js"));

const read = p => fs.readFileSync(path.join(ROOT, p), "utf8");
// headings always use the logo spelling "Mitti-GO"
const logoHeadings = s => s.replace(/<h([1-6])\b[\s\S]*?<\/h\1>/g, h => h.replace(/Mitti GO/g, "Mitti-GO"));
// the brand name is always painted with the Mitti GO gradient in visible page text
// (only text between tags inside <body>; attributes, <title>, meta, scripts and styles are left alone)
function brandText(html) {
  const at = html.indexOf("<body");
  if (at < 0) return html;
  let prevTag = "";
  const body = html.slice(at).split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<[^>]+>)/).map(part => {
    if (part.startsWith("<")) { prevTag = part; return part; }
    if (/class="go-text"/.test(prevTag)) return part;
    return part.replace(/Mitti[ -]GO/g, m => `<em class="go-text">${m}</em>`);
  }).join("");
  return html.slice(0, at) + body;
}
const write = (p, s) => {
  if (p.endsWith(".html")) {
    s = brandText(logoHeadings(s));
    // Metrika <noscript> pixel: first thing inside <body> on pages that load the counter
    if (s.includes("mc.yandex.ru/metrika/tag.js")) s = s.replace(/<body\b[^>]*>/, m => `${m}\n${METRIKA_NOSCRIPT}`);
  }
  const f = path.join(ROOT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); written.push(p); };
const written = [];
const TODAY = new Date().toISOString().slice(0, 10);
// page <title>: add the brand at the end only when the title doesn't name it already (no "… Mitti GO … | Mitti GO")
const brandTitle = s => /Mitti[ -]GO/.test(s) ? s : `${s} | Mitti GO`;
const OG_LOCALE = { uz: "uz_UZ", ru: "ru_RU", en: "en_US" };
const fill = (tpl, map) => {
  const out = tpl.replace(/\{\{([A-Z0-9_]+)\}\}/g, (m, k) => { if (!(k in map)) throw new Error("no value for " + k); return map[k]; });
  const left = tpl.match(/\{\{[^}]*\}\}/g)?.filter(t => !/^\{\{[A-Z0-9_]+\}\}$/.test(t));
  if (left && left.length) throw new Error("bad template tokens: " + left.join(", "));
  return out;
};

/* ---------- posts ---------- */
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(read("src/posts.js"), ctx, { filename: "src/posts.js" });
const POSTS = ctx.window.MG_POSTS.slice().sort((a, b) => b.date.localeCompare(a.date));
const seenSlugs = new Set();
for (const p of POSTS) {
  for (const l of LANGS) {
    const s = p.slugs && p.slugs[l];
    if (!s || !/^[a-z0-9-]+$/.test(s)) throw new Error(`post ${p.slug}: bad slugs.${l}`);
    if (seenSlugs.has(l + s)) throw new Error("duplicate slug " + l + "/" + s);
    seenSlugs.add(l + s);
    for (const f of ["title", "excerpt", "body"]) if (!pick(p[f], l)) throw new Error(`post ${p.slug}: missing ${f}.${l}`);
  }
}

/* ---------- image sizes (width/height on every <img> to avoid layout shift) ---------- */
const sizeCache = {};
function imgSize(src) {
  if (sizeCache[src] !== undefined) return sizeCache[src];
  let r = null;
  try {
    const b = fs.readFileSync(path.join(ROOT, src.replace(/^\//, "")));
    if (b.toString("ascii", 1, 4) === "PNG") r = [b.readUInt32BE(16), b.readUInt32BE(20)];
    else if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
      const kind = b.toString("ascii", 12, 16);
      if (kind === "VP8 ") r = [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
      else if (kind === "VP8L") { const v = b.readUInt32LE(21); r = [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
      else if (kind === "VP8X") r = [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    } else if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length) { const m = b[i + 1], len = b.readUInt16BE(i + 2); if (m >= 0xc0 && m <= 0xc3) { r = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; break; } i += 2 + len; }
    }
  } catch (e) { r = null; }
  return (sizeCache[src] = r);
}
const hashCache = {};
function fileHash(src) {
  if (hashCache[src] !== undefined) return hashCache[src];
  try { return (hashCache[src] = createHash("md5").update(fs.readFileSync(path.join(ROOT, src.replace(/^\//, "")))).digest("hex").slice(0, 8)); }
  catch (e) { return (hashCache[src] = null); }
}
function sizeImages(html) {
  return html.replace(/<img\b([^>]*)>/g, (m, attrs) => {
    let a = attrs;
    const src = (a.match(/\ssrc="([^"]+)"/) || [])[1];
    if (src && src.startsWith("/") && !/\swidth=/.test(a)) { const s = imgSize(src); if (s) a += ` width="${s[0]}" height="${s[1]}"`; }
    // content-hash version, so a replaced picture is never served from the browser cache
    if (src && src.startsWith("/") && !src.includes("?")) { const v = fileHash(src); if (v) a = a.replace(` src="${src}"`, ` src="${src}?v=${v}"`); }
    if (!/\sloading=/.test(a) && !/fetchpriority/.test(a)) a += ' loading="lazy"';
    if (!/\sdecoding=/.test(a)) a += ' decoding="async"';
    if (!/\salt=/.test(a)) a += ' alt=""';
    return `<img${a}>`;
  });
}

/* ---------- <head> ---------- */
const ORG = { "@type": "Organization", "@id": SITE + "/#organization", name: "Mitti GO", url: SITE + "/", logo: { "@type": "ImageObject", url: SITE + "/assets/images/logo-main.png" } };
function head(o) {
  const alt = o.alternates ? LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${abs(o.alternates[l])}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${abs(o.xdefault)}">` : "";
  const img = o.image || "/assets/og/mitti-go.jpg";
  const tags = [
    `<meta charset="utf-8">`,
    `<meta name="viewport" content="width=device-width, initial-scale=1">`,
    `<title>${esc(o.title)}</title>`,
    `<meta name="description" content="${esc(o.desc)}">`,
    `<meta name="robots" content="${o.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">`,
    o.canonical ? `<link rel="canonical" href="${abs(o.canonical)}">` : "",
    alt,
    `<meta name="theme-color" content="${o.themeColor || "#0078FF"}">`,
    `<meta name="google-site-verification" content="rJNAsnwTCOdMKbBCNrRhRH9m7SymnOPFsV2at637qJI">`,
    `<meta name="yandex-verification" content="eb716e5b70ac3ca6">`,
    `<link rel="icon" href="/favicon.ico" sizes="any">`,
    `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">`,
    `<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`,
    `<link rel="manifest" href="/site.webmanifest">`,
    `<meta property="og:site_name" content="${o.siteName || "Mitti GO"}">`,
    `<meta property="og:type" content="${o.ogType || "website"}">`,
    `<meta property="og:title" content="${esc(o.ogTitle || o.title)}">`,
    `<meta property="og:description" content="${esc(o.desc)}">`,
    o.canonical ? `<meta property="og:url" content="${abs(o.canonical)}">` : "",
    `<meta property="og:image" content="${abs(img)}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(o.imageAlt || "Mitti GO")}">`,
    o.lang ? `<meta property="og:locale" content="${OG_LOCALE[o.lang]}">` + LANGS.filter(l => l !== o.lang).map(l => `\n<meta property="og:locale:alternate" content="${OG_LOCALE[l]}">`).join("") : "",
    o.published ? `<meta property="article:published_time" content="${o.published}">\n<meta property="article:modified_time" content="${o.modified}">\n<meta property="article:publisher" content="${SITE}/">` : "",
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(o.ogTitle || o.title)}">`,
    `<meta name="twitter:description" content="${esc(o.desc)}">`,
    `<meta name="twitter:image" content="${abs(img)}">`,
    `<meta name="twitter:image:alt" content="${esc(o.imageAlt || "Mitti GO")}">`,
    // apply the saved theme before first paint (no light/dark flash)
    `<script>try{var t=localStorage.getItem("mg-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}</script>`,
    // self-hosted fonts (tools/fonts.py): no third-party requests before the first paint
    ...fontPreloads(o.lang).map(f => `<link rel="preload" href="${fontURL(f)}" as="font" type="font/woff2" crossorigin>`),
    `<link rel="stylesheet" href="/assets/css/styles.css?v=${BUILD_ID}">`,
    o.noMetrika ? "" : GTAG,
    o.noMetrika ? "" : METRIKA,
    `<style>${FONTS_CSS}</style>`,
    ...(o.jsonld || []).map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`)
  ];
  return tags.filter(Boolean).join("\n");
}
const BUILD_ID = Date.now().toString(36);
/* Yandex.Metrika (counter 113131100): the script goes into <head>, the <noscript> pixel right after <body> (see write()).
   Not on the root language chooser — it redirects at once, so a visit would be counted twice. */
const METRIKA_ID = 113131100;
const METRIKA = `<!-- Yandex.Metrika counter -->
<script type="text/javascript">
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${METRIKA_ID}', 'ym');

    ym(${METRIKA_ID}, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
</script>
<!-- /Yandex.Metrika counter -->`;
/* Google Analytics 4 (G-R2BKTV7M09): same pages as Metrika (not on the root chooser) */
const GA_ID = "G-R2BKTV7M09";
const GTAG = `<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', '${GA_ID}');
</script>`;
const METRIKA_NOSCRIPT =`<noscript><div><img src="https://mc.yandex.ru/watch/${METRIKA_ID}" style="position:absolute; left:-9999px;" alt="" /></div></noscript>`;
// @font-face rules from tools/fonts.py, inlined into every page (compact: one line per rule)
// font URLs carry a content hash (?v=…), so an updated icon set is never taken from the browser cache
const fontURL = f => `/assets/fonts/${f}?v=${fileHash("/assets/fonts/" + f)}`;
const FONTS_CSS = read("src/fonts.css").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*\n\s*/g, "").replace(/:\s+/g, ":").replace(/;\}/g, "}").trim()
  .replace(/\/assets\/fonts\/([\w.-]+\.woff2)/g, (m, f) => fontURL(f));
// fonts needed for the first screen: icons + Nunito (latin for every language, cyrillic for Russian)
const fontPreloads = l => ["material-symbols-icons.woff2", "nunito-latin.woff2"].concat(l === "ru" ? ["nunito-cyrillic.woff2"] : []);

/* ---------- shared header for blog / article pages ---------- */
function langNav(l, alternates) {
  return `<nav class="lang" aria-label="${L[l].langLabel}">` + LANGS.map(x => `<a href="${alternates[x]}" hreflang="${x}" lang="${x}"${x === l ? ' aria-current="page"' : ""} title="${LANG_NAMES[x]}">${x.toUpperCase()}</a>`).join("") + `</nav>`;
}
/* current: "home" | "how" | "mission" | "pricing" | "faq" | "blog" (highlighted in the menu) */
function siteHeader(l, alternates, current) {
  return `<header class="top">
  <div class="wrap">
    <a href="${homePath(l)}" aria-label="Mitti GO"><img class="logo l" src="/assets/images/logo-main.webp" alt="Mitti GO" width="311" height="104" loading="eager" fetchpriority="high"><img class="logo d" src="/assets/images/logo-white.webp" alt="Mitti GO" width="304" height="104" loading="eager"></a>
    <nav class="nav" aria-label="Main">${navHTML(l, current)}</nav>
    <button class="tbtn" id="themeBtn" type="button" aria-label="${L[l].theme}"><span class="ms" id="themeIc">dark_mode</span></button>
    ${langNav(l, alternates)}
    <button class="burger" id="burger" type="button" aria-label="${L[l].menu}" aria-expanded="false"><span class="ms" id="burgerIc">menu</span></button>
  </div>
  <nav class="mnav" id="mnav" aria-label="Mobile">${navHTML(l, current, true)}</nav>
</header>`;
}
function crumbs(l, items) {
  return `<nav class="crumbs" aria-label="${L[l].crumbs}"><ol>` + items.map((it, i) => i < items.length - 1 ? `<li><a href="${it.href}">${esc(it.name)}</a></li>` : `<li aria-current="page">${esc(it.name)}</li>`).join("") + `</ol></nav>`;
}
const breadcrumbLD = items => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.href) })) });

/* ---------- landing pages ---------- */
const HOME_SEO = {
  ru: { title: "Безопасное видео для детей и родительский контроль | Mitti GO", desc: "Mitti GO — приложение для безопасного просмотра детских видео. Родители выбирают разрешённый контент, управляют просмотром и экранным временем ребёнка.", appDesc: "Приложение для безопасного просмотра детских видео: ребёнок видит только каналы и плейлисты, которые разрешили родители." },
  uz: { title: "Bolalar uchun xavfsiz video va ota-ona nazorati | Mitti GO", desc: "Mitti GO — bolalar uchun xavfsiz video ilovasi. Ota-onalar ruxsat etilgan kontentni tanlaydi, ko‘rishni va ekran vaqtini boshqaradi.", appDesc: "Bolalar uchun xavfsiz video ilovasi: bola faqat ota-onasi ruxsat bergan kanal va pleylistlarni ko‘radi." },
  en: { title: "Safe Videos for Kids with Parental Controls | Mitti GO", desc: "Mitti GO is a safe video app for kids. Parents choose approved content, manage viewing and control screen time on phones, tablets and TV.", appDesc: "A safe video app for kids: children see only the channels and playlists their parents approved." }
};
const HOME_ALT = { uz: "/uz/", ru: "/ru/", en: "/en/" };
const landingTpl = read("src/templates/landing.html");
const missing = {};
function translateLanding(l) {
  let h = landingTpl;
  if (l !== "ru") {
    h = h.replace(/(<([a-z0-9]+)\b[^>]*\sdata-i="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g, (m, open, tag, key, inner, close) => {
      if (T[l][key] === undefined) { (missing[l] ||= []).push(key); return m; }
      return open + T[l][key] + close;
    });
    h = h.replace(/alt="[^"]*" data-ialt="([^"]+)"/g, (m, key) => `alt="${esc(T[l][key] ?? "")}" data-ialt="${key}"`);
  }
  h = h.replace('aria-label="Светлая / тёмная тема"', `aria-label="${L[l].theme}"`).replace('aria-label="Меню"', `aria-label="${L[l].menu}"`);
  return h;
}
for (const l of LANGS) {
  const seo = HOME_SEO[l];
  let h = translateLanding(l);
  const jsonld = [
    { "@context": "https://schema.org", "@graph": [
      ORG,
      { "@type": "WebSite", "@id": SITE + "/#website", name: "Mitti GO", url: SITE + "/", inLanguage: LANGS, publisher: { "@id": ORG["@id"] } },
      { "@type": "WebPage", "@id": abs(homePath(l)) + "#webpage", url: abs(homePath(l)), name: seo.title, description: seo.desc, inLanguage: l, isPartOf: { "@id": SITE + "/#website" }, about: { "@id": SITE + "/#app" } },
      { "@type": "SoftwareApplication", "@id": SITE + "/#app", name: "Mitti GO", applicationCategory: "EducationalApplication", operatingSystem: "Android, iOS, Android TV", description: seo.appDesc, inLanguage: LANGS, url: abs(homePath(l)), image: SITE + "/assets/og/mitti-go.jpg", publisher: { "@id": ORG["@id"] }, offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: l === "ru" ? "Бесплатный тариф" : l === "uz" ? "Bepul tarif" : "Free plan" } }
    ] }
    // the FAQPage markup lives on /{lang}/faq/ (the full list); the home page shows only the top 5
  ];
  h = fill(h, {
    LANG: l,
    HEAD: head({ lang: l, title: seo.title, desc: seo.desc, canonical: homePath(l), alternates: HOME_ALT, xdefault: "/", image: "/assets/og/mitti-go.jpg", imageAlt: "Mitti GO", jsonld }),
    HOME: homePath(l) + "#top",
    PRICING: pricingPath(l),
    FAQ: faqPath(l),
    HOW: howPath(l),
    LANGNAV: langNav(l, HOME_ALT),
    NAV: navHTML(l, "home"),
    MNAV: navHTML(l, "home", true),
    GAMES_CARD: GL.homeCardHTML(l),
    FOOTER: footerHTML(l, POSTS, HOME_ALT)
  });
  write(`${l}/index.html`, sizeImages(h));
}

/* ---------- blog index pages ---------- */
const BLOG_ALT = { uz: "/uz/blog/", ru: "/ru/blog/", en: "/en/blog/" };
const blogTpl = read("src/templates/blog.html");
for (const l of LANGS) {
  const t = L[l];
  const items = [{ name: t.home, href: homePath(l) }, { name: t.blog, href: blogPath(l) }];
  const jsonld = [
    { "@context": "https://schema.org", "@type": "Blog", "@id": abs(blogPath(l)) + "#blog", name: t.blogH1, description: t.blogDesc, url: abs(blogPath(l)), inLanguage: l, publisher: ORG,
      blogPost: POSTS.map(p => ({ "@type": "BlogPosting", headline: pick(p.title, l), url: abs(postPath(p, l)), datePublished: p.date, dateModified: p.updated || p.date, image: p.cover ? abs(p.cover) : undefined })) },
    breadcrumbLD(items)
  ];
  const h = fill(blogTpl, {
    LANG: l,
    HEAD: head({ lang: l, title: t.blogTitle, desc: t.blogDesc, canonical: blogPath(l), alternates: BLOG_ALT, xdefault: "/ru/blog/", image: "/assets/og/blog.jpg", imageAlt: t.blogH1, jsonld }),
    HEADER: siteHeader(l, BLOG_ALT, "blog"),
    CRUMBS: crumbs(l, items),
    EYEBROW: t.blog, H1: esc(t.blogH1), LEDE: esc(t.blogLede),
    POSTS: POSTS.map(p => card(p, l, "h2")).join(""),
    FOOTER: footerHTML(l, POSTS, BLOG_ALT)
  });
  write(`${l}/blog/index.html`, sizeImages(h));
}

/* ---------- article pages ---------- */
const postTpl = read("src/templates/post.html");
const COLORS = lib.COLORS;
function related(p) {
  // explicit relatedPosts first, then the newest others
  const ids = (p.related || []).concat(POSTS.map(x => x.slug)).filter((id, i, a) => id !== p.slug && a.indexOf(id) === i);
  return ids.map(id => POSTS.find(x => x.slug === id)).filter(Boolean);
}
for (const p of POSTS) {
  const alts = Object.fromEntries(LANGS.map(l => [l, postPath(p, l)]));
  for (const l of LANGS) {
    const t = L[l];
    const title = pick(p.title, l);
    const seoTitle = (p.seo && pick(p.seo.title, l)) || brandTitle(title);
    const desc = (p.seo && pick(p.seo.description, l)) || pick(p.excerpt, l);
    const modified = p.updated || p.date;
    const og = `/assets/og/post-${p.slug}.jpg`;
    const imageAlt = pick(p.imageAlt, l) || title;
    const items = [{ name: t.home, href: homePath(l) }, { name: t.blog, href: blogPath(l) }, { name: title, href: postPath(p, l) }];
    let body = pick(p.body, l)
      .replace(/href="index\.html#/g, `href="${homePath(l)}#`)
      .replace(/href="index\.html"/g, `href="${homePath(l)}"`)
      .replace(/href="pricing\.html"/g, `href="${pricingPath(l)}"`);
    const [c, bg] = COLORS[p.color] || COLORS.blue;
    const rel = related(p);
    const jsonld = [
      { "@context": "https://schema.org", "@type": "BlogPosting", "@id": abs(postPath(p, l)) + "#article", headline: title.slice(0, 110), description: desc,
        image: [abs(og)].concat(p.cover ? [abs(p.cover)] : []), datePublished: p.date, dateModified: modified, inLanguage: l,
        articleSection: pick(p.tag, l), wordCount: body.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length,
        author: { "@type": "Organization", name: "Mitti GO", url: SITE + "/" }, publisher: ORG,
        mainEntityOfPage: { "@type": "WebPage", "@id": abs(postPath(p, l)) }, url: abs(postPath(p, l)), isPartOf: { "@id": abs(blogPath(l)) + "#blog" } },
      breadcrumbLD(items)
    ];
    const h = fill(postTpl, {
      LANG: l,
      HEAD: head({ lang: l, title: seoTitle, ogTitle: title, desc, canonical: postPath(p, l), alternates: alts, xdefault: alts.ru, ogType: "article", image: og, imageAlt, published: p.date, modified, jsonld }),
      HEADER: siteHeader(l, alts, "blog"),
      CRUMBS: crumbs(l, items),
      COVER: cover(p, l, true),
      META_STYLE: `--c:${c};--bgc:${bg}`,
      TAG: esc(pick(p.tag, l)), DATE: p.date, DATE_TEXT: fmtDate(p.date, l),
      UPDATED: modified !== p.date ? `<span class="post-upd">${t.updated} <time datetime="${modified}">${fmtDate(modified, l)}</time></span>` : "",
      READ: `${readMin(body)} ${t.min}`,
      H1: esc(title), LEDE: esc(pick(p.excerpt, l)), BODY: body,
      OTHER_T: t.other, OTHER: rel.slice(0, 4).map(o => asidePost(o, l)).join(""),
      PROMO_T: t.promoT, PROMO_S: t.promoS, PROMO_B: t.promoB, HOME: homePath(l), BLOG: blogPath(l), ALL: t.all,
      MORE_T: t.more, MORE: rel.slice(0, 3).map(o => card(o, l, "h3")).join(""),
      FOOTER: footerHTML(l, POSTS, alts)
    });
    write(`${l}/blog/${p.slugs[l]}/index.html`, sizeImages(h));
  }
}

/* ---------- stand-alone pages: /{lang}/pricing/, /{lang}/faq/, /{lang}/how-it-works/ (content in src/pages.js) ---------- */
const pageTpl = read("src/templates/page.html");
const PRICING_ALT = Object.fromEntries(LANGS.map(l => [l, pricingPath(l)]));
const FAQ_ALT = Object.fromEntries(LANGS.map(l => [l, faqPath(l)]));
const HOW_ALT = Object.fromEntries(LANGS.map(l => [l, howPath(l)]));
// {{PRICING}} {{FAQ}} {{HOW}} {{BLOG}} {{HOME}} inside page texts → the page in the same language
const pageLinks = (s, l) => s.replace(/\{\{(PRICING|FAQ|HOW|BLOG|HOME)\}\}/g, (m, k) => ({ PRICING: pricingPath(l), FAQ: faqPath(l), HOW: howPath(l), BLOG: blogPath(l), HOME: homePath(l) }[k]));
const plain = s => s.replace(/<[^>]+>/g, "");
const qaHTML = (items, l) => `<div class="faq faq-list in">${items.map(([q, a]) => `<details><summary><span>${q}</span><span class="ms">add</span></summary><p>${pageLinks(a, l)}</p></details>`).join("")}</div>`;
const qaLD = (items, l) => ({ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: l, mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: plain(q), acceptedAnswer: { "@type": "Answer", text: plain(pageLinks(a, l)) } })) });
const cell = (v, t) => v === 1 ? `<span class="ms yes">check_circle</span>` : v === 0 ? `<span class="ms no">remove</span>` : v === "more" ? `<b class="more">${t.more}</b>` : `<b>${v}</b>`;

/* The Pro prices (owner, 2026-11-08): never written into the page — the server's /public/prices gives each period in dollars (set
   in the admin panel) and in so'm at the Central Bank's rate, so nobody edits the site when a price or the rate changes. The Uzbek
   pages show so'm, the Russian and English ones dollars. Until the answer: shimmering cards; no answer: a calm line.
   Mitti GO alone comes first; "both apps" (Mitti GO + Mitti Games, C77) shows only while the server sends its prices, so the
   owner turns it on in the admin panel when Mitti Games is out. */
const PRICES_API = "https://api.mitti-go.uz/api/v1/public/prices";

function pricesHTML(t) {
  const skeleton = t.months.map(() => `<div class="price-card is-loading"><span class="sk sk-s"></span><span class="sk sk-l"></span><span class="sk sk-m"></span></div>`).join("");
  const cfg = { api: PRICES_API, currency: t.currency, months: t.months, perMonth: t.perMonth, save: t.save, popular: t.popular,
    fromMonth: t.fromMonth, note: t.pricesNote, err: t.pricesErr, times: t.times };

  return `<h2 class="info-h2" id="prices">${t.pricesH}</h2>
<p class="prices-sub">${t.pricesSub}</p>
<h3 class="price-h" data-one-h hidden>${t.oneH}</h3>
<div class="price-cards" data-prices aria-live="polite">${skeleton}</div>
<div data-both hidden>
<h3 class="price-h">${t.bothH} <span class="price-pill">${t.bothPill}</span></h3>
<p class="price-h-sub">${t.bothSub}</p>
<div class="price-cards" data-prices-both></div>
</div>
<p class="prices-note" data-prices-note></p>
<script>(function(){var c=${JSON.stringify(cfg).replace(/</g, "\\u003c")};
var box=document.querySelector("[data-prices]"),note=document.querySelector("[data-prices-note]"),from=document.querySelector("[data-pro-from]");
function sum(n){return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g,"\\u00a0")+"\\u00a0so\\u2018m";}
function usd(v){return "$"+Number(v).toFixed(2);}
function money(p,m){if(c.currency==="uzs"&&p.priceUzs!=null){return {all:sum(p.priceUzs),month:sum(Math.round(p.priceUzs/m/1000)*1000)};}
return {all:usd(p.priceUsd),month:usd(Number(p.priceUsd)/m)};}
function label(m){return c.months[[1,3,6,12].indexOf(m)]||m;}
function fail(){box.innerHTML="";note.textContent=c.err;}
function times(n){var m=n%10,h=n%100;return c.times[(m>=2&&m<=4&&(h<12||h>14))?1:0].replace("{n}",String(n).replace(".",","));}
function limits(L){if(!L)return;var free={channels:5,playlists:10},pro={channels:L.proChannels,playlists:L.proPlaylists};
document.querySelectorAll("[data-limit]").forEach(function(td){var k=td.getAttribute("data-limit"),f=free[k],p=pro[k];if(!f||!p)return;
var n=Math.round(p/f*10)/10;if(n>1)td.innerHTML='<b class="more">'+times(n)+"</b>";});}
fetch(c.api,{headers:{Accept:"application/json"}}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){
limits(d.limits);
var plans=(d.plans||[]).filter(function(p){return p.priceUsd;});if(!plans.length)return fail();
function cards(list){var best=list.reduce(function(a,p){return (p.discountPercent||0)>(a.discountPercent||0)?p:a;},list[0]);
return list.map(function(p){var m=p.periodMonths,x=money(p,m),top=p===best&&p.discountPercent;
return '<div class="price-card'+(top?' is-best':'')+'">'+(top?'<span class="price-best">'+c.popular+'</span>':'')
+'<span class="price-period">'+label(m)+'</span><b class="price-all">'+x.all+'</b>'
+(m>1?'<span class="price-month">'+c.perMonth.replace("{p}",x.month)+'</span>':'<span class="price-month">&nbsp;</span>')
+(p.discountPercent?'<span class="price-save">'+c.save.replace("{n}",p.discountPercent)+'</span>':'')+'</div>';}).join("");}
box.innerHTML=cards(plans);
var both=(d.bothPlans||[]).filter(function(p){return p.priceUsd;});
if(both.length){document.querySelector("[data-prices-both]").innerHTML=cards(both);document.querySelector("[data-both]").hidden=false;document.querySelector("[data-one-h]").hidden=false;}
var cheapest=plans.reduce(function(a,p){return Number(p.priceUsd)/p.periodMonths<Number(a.priceUsd)/a.periodMonths?p:a;},plans[0]);
if(from)from.textContent=c.fromMonth.replace("{p}",money(cheapest,cheapest.periodMonths).month);
var date=d.rateDate?d.rateDate.split("-").reverse().join("."):"";
note.textContent=c.note.replace("{date}",date).replace("{rate}",d.uzsPerUsd?sum(Math.round(Number(d.uzsPerUsd))).replace("\\u00a0so\\u2018m",""):"");
}).catch(fail);})();</script>`;
}

function pricingHTML(t, l) {
  const li = (icon, s) => `<li><span class="ms">${icon}</span><span>${s}</span></li>`;
  return `<div class="plan-grid">
  <div class="plan">
    <div class="plan-h"><b>Free</b><span>${t.free}</span></div>
    <div class="meter"><div><span>${t.ch}</span><span>3 / 5</span></div><div class="bar"><i style="width:60%"></i></div></div>
    <div class="meter"><div><span>${t.pl}</span><span>4 / 10</span></div><div class="bar"><i style="width:40%"></i></div></div>
    <ul>${t.freeList.map(s => li("check_circle", s)).join("")}</ul>
  </div>
  <div class="plan pro">
    <div class="plan-h"><span class="pro-pill"><span class="ms">workspace_premium</span>Pro</span><span data-pro-from>${t.price}</span></div>
    <b class="plan-sub">${t.proAdds}</b>
    <ul>${t.proList.map((s, i) => li(["playlist_add_check", "devices", "schedule", "hourglass_bottom", "bedtime", "timer", "hourglass_top", "auto_stories", "forum"][i], s)).join("")}</ul>
    <small class="note">${t.proNote}</small>
  </div>
</div>
${pricesHTML(t)}
<h2 class="info-h2">${t.cmpH}</h2>
<div class="price-cmp-wrap"><table class="price-cmp">
  <thead><tr><th>${t.cmpFeature}</th><th>Free</th><th class="pro">Pro</th></tr></thead>
  <tbody>${t.cmp.map(([f, a, b], i) => {
    // The first two rows are channels and playlists (same order in every language): the price script writes «в 5 раз больше» from
    // the server's Pro limits; «Больше» stays when the server doesn't answer. Devices keep «до 6» (owner, 2026-11-08).
    const key = ["channels", "playlists"][i];
    return `<tr><td>${f}</td><td>${cell(a, t)}</td><td class="pro"${key ? ` data-limit="${key}"` : ""}>${cell(b, t)}</td></tr>`;
  }).join("")}</tbody>
</table></div>
<h2 class="info-h2">${t.limH}</h2>
<div class="lim-grid four">${t.lims.map(([ic, c, bg, h, p]) => `<div class="lim" style="--c:${c};--bgc:${bg}"><span class="ic"><span class="ms">${ic}</span></span><div><h3>${h}</h3><p>${p}</p></div></div>`).join("")}</div>
<h2 class="info-h2">${t.faqH}</h2>
${qaHTML(t.faq, l)}
<div class="page-end"><div><b>${t.endT}</b><p>${t.endS}</p></div><a class="btn primary" href="${faqPath(l)}"><span>${t.endB}</span><span class="ms">arrow_forward</span></a></div>`;
}

function faqHTML(t, l) {
  return `<nav class="faq-jump" aria-label="${t.jump}">${t.groups.map(g => `<a href="#${g.id}" style="--c:${g.c};--bgc:${g.bg}"><span class="ms">${g.icon}</span>${g.t}</a>`).join("")}</nav>
${t.groups.map(g => `<section class="faq-group" id="${g.id}" style="--c:${g.c};--bgc:${g.bg}">
<h2 class="fg-h"><span class="ms">${g.icon}</span>${g.t}</h2>
${qaHTML(g.items, l)}
</section>`).join("\n")}
<div class="page-end"><div><b>${t.endT}</b><p>${t.endS}</p></div><div class="page-end-btns"><a class="btn primary" href="${howPath(l)}"><span>${t.endB}</span><span class="ms">arrow_forward</span></a><a class="btn ghost" href="${blogPath(l)}"><span class="ms">auto_stories</span><span>${t.endB2}</span></a></div></div>`;
}

/* app screenshots (assets/images/how/<name>.jpg, 540 px wide): one per setup step, and per section id */
const HOW_STEP_SHOTS = ["splash", "language", "pin", "channels", "ready"];
const HOW_SHOTS = { permissions: ["add-channel"], kids: ["home", "search", "library"], player: ["player"], parents: ["parent"] };
function howHTML(t, l) {
  const card = ([ic, c, bg, h, p]) => `<div class="lim" style="--c:${c};--bgc:${bg}"><span class="ic"><span class="ms">${ic}</span></span><div><h3>${h}</h3><p>${pageLinks(p, l)}</p></div></div>`;
  const shot = name => `<span class="shot"><img src="/assets/images/how/${name}.jpg" alt="${esc(t.alt[name])}"></span>`;
  const stepC = [["var(--sky)", "var(--pcyan)"], ["var(--blue)", "var(--pblue)"], ["var(--purple)", "var(--ppurple)"], ["#0A8C4B", "var(--pgreen)"]];
  const last = t.steps.length - 1;
  return `<ol class="how-flow">${t.flow.map(([ic, c, bg, h, p], i) => `<li class="fl" style="--c:${c};--bgc:${bg}"><span class="ic"><span class="ms">${ic}</span></span><h2>${h}</h2><p>${p}</p>${i < t.flow.length - 1 ? `<span class="ms fl-arr" aria-hidden="true">arrow_forward</span>` : ""}</li>`).join("")}</ol>
<section class="how-sec" id="setup">
<h2 class="info-h2">${t.stepsH}</h2>
<ol class="how-steps">${t.steps.map(([h, p], i) => `<li class="hs${i === last ? " done" : ""}"${i < last ? ` style="--c:${stepC[i][0]};--bgc:${stepC[i][1]}"` : ""}>${shot(HOW_STEP_SHOTS[i])}<span class="n">${i === last ? `<span class="ms">check</span>` : i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join("")}</ol>
<p class="shots-note"><span class="ms">info</span>${t.shotsNote}</p>
</section>
${t.sections.map(s => {
    const shots = HOW_SHOTS[s.id] || [];
    const cards = `<div class="lim-grid four">${s.items.map(card).join("")}</div>`;
    return `<section class="how-sec" id="${s.id}">
<h2 class="info-h2">${s.h}</h2>
<p class="how-sub">${pageLinks(s.sub, l)}</p>
${shots.length > 1 ? `<div class="how-shots">${shots.map(shot).join("")}</div>\n${cards}`
    : shots.length ? `<div class="how-split"><div class="how-split-cards">${s.items.map(card).join("")}</div>${shot(shots[0])}</div>`
    : cards}
</section>`;
  }).join("\n")}
<h2 class="info-h2">${t.faqH}</h2>
${qaHTML(t.faq, l)}
<div class="page-end"><div><b>${t.endT}</b><p>${t.endS}</p></div><div class="page-end-btns"><a class="btn primary" href="${pricingPath(l)}"><span>${t.endB}</span><span class="ms">arrow_forward</span></a><a class="btn ghost" href="${faqPath(l)}"><span class="ms">help</span><span>${t.endB2}</span></a></div></div>`;
}

for (const [page, alts, icon, render, faqItems] of [
  ["pricing", PRICING_ALT, "workspace_premium", pricingHTML, t => t.faq],
  ["faq", FAQ_ALT, "help", faqHTML, t => t.groups.flatMap(g => g.items)],
  ["how", HOW_ALT, "play_circle", howHTML, t => t.faq]
]) {
  for (const l of LANGS) {
    const t = PAGES[page][l];
    const items = [{ name: L[l].home, href: homePath(l) }, { name: t.crumb, href: alts[l] }];
    const jsonld = [
      { "@context": "https://schema.org", "@type": "WebPage", "@id": abs(alts[l]) + "#webpage", url: abs(alts[l]), name: t.title, description: t.desc, inLanguage: l, isPartOf: { "@id": SITE + "/#website" }, about: { "@id": SITE + "/#app" }, publisher: ORG },
      breadcrumbLD(items),
      qaLD(faqItems(t), l)
    ];
    const h = fill(pageTpl, {
      LANG: l, PAGE: page, ICON: icon,
      HEAD: head({ lang: l, title: brandTitle(t.title), desc: t.desc, canonical: alts[l], alternates: alts, xdefault: alts.ru, image: "/assets/og/mitti-go.jpg", imageAlt: t.h1, jsonld }),
      HEADER: siteHeader(l, alts, page),
      CRUMBS: crumbs(l, items),
      EYEBROW: esc(t.eyebrow), H1: esc(t.h1), LEDE: esc(t.lede),
      CONTENT: render(t, l),
      FOOTER: footerHTML(l, POSTS, alts)
    });
    write(alts[l].slice(1) + "index.html", sizeImages(h));
  }
}

/* ---------- our mission: /{lang}/mission/ (content in src/pages.js, pictures in assets/images/mission/) ---------- */
const missionTpl = read("src/templates/mission.html");
const MISSION_ALT = Object.fromEntries(LANGS.map(l => [l, missionPath(l)]));
const storeBadge = (logo, name, soon) => `<span class="soon store-badge"><img class="store-logo" src="/assets/images/${logo}" alt="" width="32" height="32" decoding="async"><span class="store-copy"><span>${soon}</span><b>${name}</b></span></span>`;
function missionHTML(t) {
  return `<section class="ms-sec">
  <div class="wrap">
    <h2 class="ms-h">${t.stepsH}</h2>
    <ol class="ms-steps">${t.steps.map(([img, h, p]) => `<li class="ms-step"><img src="/assets/images/mission/${img}.jpg" alt="${esc(t.alt[img])}"><h3>${h}</h3><p>${p}</p></li>`).join(`<li class="ms-arr" aria-hidden="true"><span class="ms">arrow_forward</span></li>`)}</ol>
  </div>
</section>
<section class="ms-story">
  <div class="wrap ms-story-grid">
    <img class="ms-family" src="/assets/images/mission/family.jpg" alt="${esc(t.familyAlt)}">
    <div>
      <h2 class="ms-h">${t.storyH}</h2>
      ${t.story.map(p => `<p>${p}</p>`).join("\n      ")}
    </div>
  </div>
</section>
<section class="ms-sec">
  <div class="wrap">
    <h2 class="ms-h">${t.valuesH}</h2>
    <div class="ms-values">${t.values.map(([img, h, p]) => `<div class="ms-val"><img src="/assets/images/mission/${img}.png" alt=""><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>
  </div>
</section>
<section class="ms-end">
  <div class="wrap">
    <div class="ms-quote">
      <svg class="ms-clouds" viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="msCg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A8F0C6"/><stop offset=".55" stop-color="#5FD6B4"/><stop offset="1" stop-color="#2FB9C9"/></linearGradient>
          <linearGradient id="msCl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9F8FF"/><stop offset="1" stop-color="#B9E6FF"/></linearGradient>
          <linearGradient id="msCb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5CC2FF"/><stop offset="1" stop-color="#2E8CF0"/></linearGradient>
        </defs>
        <path class="c-back" fill="url(#msCb)" d="M-20 170 C-24 136 6 118 34 130 C42 100 86 94 104 120 C120 104 152 110 156 136 C176 132 196 146 194 170 Z"/>
        <path class="c-light" fill="url(#msCl)" d="M752 170 C748 142 774 126 798 136 C806 108 846 100 866 124 C880 106 914 108 922 132 C944 122 972 132 976 156 L976 170 Z"/>
        <path class="c-green" fill="url(#msCg)" d="M824 170 C820 136 852 118 878 130 C890 96 942 88 962 118 C978 100 1012 104 1020 130 L1020 170 Z"/>
        <path class="c-green2" fill="url(#msCg)" d="M690 170 C688 152 706 142 722 148 C728 132 754 130 762 146 C774 140 790 148 788 170 Z"/>
      </svg>
      <span class="ms-dash" aria-hidden="true"><i></i><i></i><i></i></span>
      <img class="ms-quote-art" src="/assets/images/mascot.webp" alt="" width="640" height="378" loading="lazy" decoding="async">
      <p class="ms-quote-t"><span class="q1">${t.quote[0]}</span> <span class="q2">${t.quote[1]}<svg class="ms-swoosh" viewBox="0 0 300 24" aria-hidden="true"><path d="M4 16 C 80 4, 200 2, 296 12"/></svg></span></p>
      <svg class="ms-heart" viewBox="0 0 48 44" aria-hidden="true"><path d="M24 40 C 6 28, 2 18, 6 10 C 10 2, 20 2, 24 11 C 28 2, 38 2, 42 10 C 46 18, 42 28, 24 40 Z"/></svg>
    </div>
    <div class="ms-cta">
      <h2>${t.ctaT}</h2>
      <p>${t.ctaS}</p>
      <div class="stores">${storeBadge("google-play.svg", "Google Play", t.soon)}${storeBadge("app-store.svg", "App Store", t.soon)}</div>
    </div>
  </div>
</section>`;
}
for (const l of LANGS) {
  const t = PAGES.mission[l];
  const items = [{ name: L[l].home, href: homePath(l) }, { name: t.crumb, href: MISSION_ALT[l] }];
  const jsonld = [
    { "@context": "https://schema.org", "@type": "AboutPage", "@id": abs(MISSION_ALT[l]) + "#webpage", url: abs(MISSION_ALT[l]), name: t.title, description: t.desc, inLanguage: l, isPartOf: { "@id": SITE + "/#website" }, about: { "@id": ORG["@id"] }, publisher: ORG },
    breadcrumbLD(items)
  ];
  const h = fill(missionTpl, {
    LANG: l,
    HEAD: head({ lang: l, title: brandTitle(t.title), desc: t.desc, canonical: MISSION_ALT[l], alternates: MISSION_ALT, xdefault: MISSION_ALT.ru, image: "/assets/og/mitti-go.jpg", imageAlt: t.h1, jsonld }),
    HEADER: siteHeader(l, MISSION_ALT, "mission"),
    CRUMBS: crumbs(l, items),
    EYEBROW: esc(t.eyebrow), H1: esc(t.h1), LEDE: esc(t.lede),
    HOW: howPath(l), PRICING: pricingPath(l), BTN1: t.btn1, BTN2: t.btn2,
    CONTENT: missionHTML(t),
    FOOTER: footerHTML(l, POSTS, MISSION_ALT)
  });
  write(`${l}/mission/index.html`, sizeImages(h));
}

/* ---------- legal: /{lang}/privacy/, /{lang}/terms/ (content and owner details in src/legal.js) ---------- */
const LEGAL = require(path.join(ROOT, "src/legal.js"));
const PRIVACY_ALT = Object.fromEntries(LANGS.map(l => [l, privacyPath(l)]));
const TERMS_ALT = Object.fromEntries(LANGS.map(l => [l, termsPath(l)]));

/* owner details (only the filled ones) and the public channels the app shows */
function legalContacts(l, home = homePath(l)) {
  const o = LEGAL.OPERATOR, c = LEGAL.CONTACTS, t = LEGAL.LABELS[l];
  const rows = [];
  if (o.name) rows.push(`<li><b>${t.owner}:</b> ${esc(o.name)}</li>`);
  if (o.inn) rows.push(`<li><b>${t.inn}:</b> ${esc(o.inn)}</li>`);
  if (o.address) rows.push(`<li><b>${t.address}:</b> ${esc(o.address)}</li>`);
  if (o.email) rows.push(`<li><b>${t.email}:</b> <a href="mailto:${esc(o.email)}">${esc(o.email)}</a></li>`);
  rows.push(`<li><b>Telegram:</b> <a href="https://t.me/${c.telegram}" target="_blank" rel="noopener">@${c.telegram}</a></li>`);
  rows.push(`<li><b>Instagram:</b> <a href="https://www.instagram.com/${c.instagram}/" target="_blank" rel="noopener">@${c.instagram}</a></li>`);
  rows.push(`<li><b>Web:</b> <a href="${home}">${c.website}</a></li>`);
  const lead = o.name && o.inn && o.address ? "" : `<p>${t.onRequest}</p>`;
  return `${lead}<ul class="legal-contacts">${rows.join("")}</ul><p>${t.reply}</p>`;
}

function legalText(s, l) {
  const t = LEGAL.LABELS[l];
  return pageLinks(s, l)
    .replace(/\{\{PRIVACY\}\}/g, `<a href="${privacyPath(l)}">${t.PRIVACY}</a>`)
    .replace(/\{\{TERMS\}\}/g, `<a href="${termsPath(l)}">${t.TERMS}</a>`)
    .replace(/\{\{DELETE\}\}/g, `<a href="${deletePath(l)}">${t.DELETE}</a>`);
}

/* games: a Mitti Games document — its own edition date, "Web" leads to its section */
function legalHTML(t, l, games) {
  const date = games ? LEGAL.GAMES_UPDATED : LEGAL.UPDATED;
  const block = x => Array.isArray(x)
    ? `<ul>${x.map(li => `<li>${legalText(li, l)}</li>`).join("")}</ul>`
    : x === "{{CONTACTS}}" ? legalContacts(l, games ? gamesPath(l) : homePath(l)) : `<p>${legalText(x, l)}</p>`;
  return `<div class="legal">
<p class="legal-date">${t.updated}: <time datetime="${date}">${fmtDate(date, l)}</time></p>
<nav class="legal-toc" aria-label="${t.toc}"><b>${t.toc}</b><ol>${t.sections.map(s => `<li><a href="#${s.id}">${s.h.replace(/^\d+\.\s*/, "")}</a></li>`).join("")}</ol></nav>
${t.sections.map(s => `<section class="legal-sec" id="${s.id}"><h2>${s.h}</h2>${s.body.map(block).join("")}</section>`).join("\n")}
</div>`;
}

for (const [page, alts, icon] of [["privacy", PRIVACY_ALT, "lock"], ["terms", TERMS_ALT, "gavel"]]) {
  for (const l of LANGS) {
    const t = LEGAL[page][l];
    const items = [{ name: L[l].home, href: homePath(l) }, { name: t.crumb, href: alts[l] }];
    const jsonld = [
      { "@context": "https://schema.org", "@type": "WebPage", "@id": abs(alts[l]) + "#webpage", url: abs(alts[l]), name: t.title, description: t.desc, inLanguage: l, dateModified: LEGAL.UPDATED, isPartOf: { "@id": SITE + "/#website" }, about: { "@id": SITE + "/#app" }, publisher: ORG },
      breadcrumbLD(items)
    ];
    const h = fill(pageTpl, {
      LANG: l, PAGE: page, ICON: icon,
      HEAD: head({ lang: l, title: brandTitle(t.title), desc: t.desc, canonical: alts[l], alternates: alts, xdefault: alts.ru, image: "/assets/og/mitti-go.jpg", imageAlt: t.h1, jsonld }),
      HEADER: siteHeader(l, alts, page),
      CRUMBS: crumbs(l, items),
      EYEBROW: esc(t.eyebrow), H1: esc(t.h1), LEDE: esc(t.lede),
      CONTENT: legalHTML(t, l),
      FOOTER: footerHTML(l, POSTS, alts)
    });
    write(alts[l].slice(1) + "index.html", sizeImages(h));
    write(alts[l].slice(1) + "app/index.html", legalAppPage(t, l));
  }
}

/*
 * The same text for the app's consent screen (Mitti GO app, C65): /{lang}/terms/app/, /{lang}/privacy/app/ — no header,
 * footer, analytics or tracking (the policy promises none in the app), not indexed. ?theme=light|dark follows the app.
 */
function legalAppPage(t, l, games) {
  return `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(t.title)}</title>
<script>(function(){var m=location.search.match(/[?&]theme=(light|dark)/);if(m)document.documentElement.setAttribute("data-theme",m[1])})()</script>
${fontPreloads(l).map(f => `<link rel="preload" href="${fontURL(f)}" as="font" type="font/woff2" crossorigin>`).join("\n")}
<link rel="stylesheet" href="/assets/css/styles.css?v=${BUILD_ID}">
</head>
<body data-page="legal-app" class="legal-app${games ? " games" : ""}">
<main class="info-page"><div class="wrap">
<h1>${esc(t.h1)}</h1>
${legalHTML(t, l, games)}
</div></main>
</body>
</html>`;
}

/* The documents' edition, read by the app: a new one asks the parent to accept again before the next sign-in (C65). */
write("legal-version.json", JSON.stringify({ version: LEGAL.UPDATED }) + "\n");

/* ---------- Mitti Games: /{lang}/games/ and its documents (texts in src/games.js and src/legal.js, HTML in src/games-lib.js) ---------- */
const gamesTpl = read("src/templates/games.html");
const langAlt = f => Object.fromEntries(LANGS.map(l => [l, f(l)]));
const GAMES_ALT = langAlt(gamesPath);
const GAMES_PRIVACY_ALT = langAlt(gamesPrivacyPath);
const GAMES_TERMS_ALT = langAlt(gamesTermsPath);
const DELETE_ALT = langAlt(deletePath);
const GAMES_APP = { "@type": "MobileApplication", "@id": SITE + "/#mitti-games", name: "Mitti Games" };

/* o: { page, t (title, desc, h1), jsonld, content } */
function gamesPage(l, alts, o) {
  const h = fill(gamesTpl, {
    LANG: l, PAGE: o.page,
    HEAD: head({ lang: l, title: o.t.title, desc: o.t.desc, canonical: alts[l], alternates: alts, xdefault: alts.ru, image: "/assets/og/mitti-games.jpg", imageAlt: "Mitti Games",
      siteName: "Mitti Games", themeColor: "#6D3FE0", jsonld: o.jsonld }),
    HEADER: GL.headerHTML(l, langNav(l, alts)),
    CONTENT: o.content,
    FOOTER: GL.footerHTML(l, alts)
  });
  write(alts[l].slice(1) + "index.html", sizeImages(h));
}

for (const l of LANGS) {
  const t = GL.G[l], url = abs(gamesPath(l));
  const faq = GL.faqItems(l);
  const items = [{ name: L[l].home, href: homePath(l) }, { name: "Mitti Games", href: gamesPath(l) }];
  gamesPage(l, GAMES_ALT, {
    page: "games", t,
    jsonld: [
      { "@context": "https://schema.org", "@graph": [
        ORG,
        { "@type": "WebPage", "@id": url + "#webpage", url, name: t.title, description: t.desc, inLanguage: l, isPartOf: { "@id": SITE + "/#website" }, about: { "@id": GAMES_APP["@id"] } },
        { ...GAMES_APP, applicationCategory: "EducationalApplication", operatingSystem: "Android", description: t.desc, inLanguage: LANGS, url, image: SITE + "/assets/og/mitti-games.jpg", publisher: { "@id": ORG["@id"] } }
      ] },
      breadcrumbLD(items),
      qaLD(faq, l)
    ],
    content: GL.pageHTML(l, { qa: qaHTML(faq, l), prices: GL.pricesHTML(t, PAGES.pricing[l], PRICES_API) })
  });

  for (const [key, alts] of [["gamesPrivacy", GAMES_PRIVACY_ALT], ["gamesTerms", GAMES_TERMS_ALT]]) {
    const d = LEGAL[key][l];
    const trail = items.concat({ name: d.crumb, href: alts[l] });
    gamesPage(l, alts, {
      page: "games-legal", t: d,
      jsonld: [
        { "@context": "https://schema.org", "@type": "WebPage", "@id": abs(alts[l]) + "#webpage", url: abs(alts[l]), name: d.title, description: d.desc, inLanguage: l, dateModified: LEGAL.GAMES_UPDATED, isPartOf: { "@id": SITE + "/#website" }, about: GAMES_APP, publisher: ORG },
        breadcrumbLD(trail)
      ],
      content: `<section class="info-page"><div class="wrap">
${crumbs(l, trail)}
<div class="sec-head info-head"><span class="eyebrow"><span class="ms">${key === "gamesPrivacy" ? "lock" : "gavel"}</span><span>${esc(d.eyebrow)}</span></span><h1>${esc(d.h1)}</h1><p class="lede">${esc(d.lede)}</p></div>
${legalHTML(d, l, true)}
</div></section>`
    });
    write(alts[l].slice(1) + "app/index.html", legalAppPage(d, l, true));
  }
}
/* its own edition: accepting the Mitti Games documents never depends on the Mitti GO ones */
write("games/legal-version.json", JSON.stringify({ version: LEGAL.GAMES_UPDATED }) + "\n");

/* ---------- /{lang}/delete-account/: one account for both apps ---------- */
for (const l of LANGS) {
  const t = GL.DEL[l];
  const items = [{ name: L[l].home, href: homePath(l) }, { name: t.crumb, href: deletePath(l) }];
  const h = fill(pageTpl, {
    LANG: l, PAGE: "delete-account", ICON: "account_circle",
    HEAD: head({ lang: l, title: t.title, desc: t.desc, canonical: deletePath(l), alternates: DELETE_ALT, xdefault: DELETE_ALT.ru, image: "/assets/og/mitti-go.jpg", imageAlt: t.h1,
      jsonld: [{ "@context": "https://schema.org", "@type": "WebPage", "@id": abs(deletePath(l)) + "#webpage", url: abs(deletePath(l)), name: t.title, description: t.desc, inLanguage: l, isPartOf: { "@id": SITE + "/#website" }, publisher: ORG }, breadcrumbLD(items)] }),
    HEADER: siteHeader(l, DELETE_ALT, ""),
    CRUMBS: crumbs(l, items),
    EYEBROW: esc(t.eyebrow), H1: esc(t.h1), LEDE: esc(t.lede),
    CONTENT: GL.deleteHTML(l, LEGAL.OPERATOR.email),
    FOOTER: footerHTML(l, POSTS, DELETE_ALT)
  });
  write(`${l}/delete-account/index.html`, sizeImages(h));
}

/* ---------- root: x-default language chooser ---------- */
const CHOOSER = {
  uz: { name: "O‘zbekcha", line: "Bolalar faqat siz tanlagan videolarni ko‘radi" },
  ru: { name: "Русский", line: "Безопасное видео для детей — только то, что выбрали родители" },
  en: { name: "English", line: "Safe videos for kids — chosen by parents" }
};
write("index.html", `<!doctype html>
<html lang="ru">
<head>
${head({ title: "Безопасное видео для детей · Bolalar uchun xavfsiz video · Safe videos for kids | Mitti GO", desc: "Mitti GO — безопасное видео для детей с родительским контролем. Bolalar uchun xavfsiz video ilovasi. A safe video app for kids with parental controls. Выберите язык · Tilni tanlang · Choose a language.", canonical: "/", alternates: HOME_ALT, xdefault: "/", image: "/assets/og/mitti-go.jpg", noMetrika: true, jsonld: [{ "@context": "https://schema.org", "@graph": [ORG, { "@type": "WebSite", "@id": SITE + "/#website", name: "Mitti GO", url: SITE + "/", inLanguage: LANGS, publisher: { "@id": ORG["@id"] } }] }] })}
<script>
/* send visitors to their language: saved choice → browser language → Russian; keeps #anchors from old links.
   Search bots are not redirected: they index this page as the x-default chooser,
   so Google does not merge the root with one of the language versions. */
(function(){if(/bot|crawl|spider|slurp|lighthouse|inspect/i.test(navigator.userAgent))return;
var ls=["uz","ru","en"],l=null;try{l=localStorage.getItem("mg-lang")}catch(e){}
if(ls.indexOf(l)<0){var n=(navigator.languages||[navigator.language||""]);for(var i=0;i<n.length&&ls.indexOf(l)<0;i++)l=String(n[i]).slice(0,2).toLowerCase()}
if(ls.indexOf(l)<0)l="ru";document.documentElement.style.visibility="hidden";location.replace("/"+l+"/"+location.hash)})();
</script>
</head>
<body class="chooser">
<main class="chooser-main">
  <img class="chooser-logo logo l" src="/assets/images/logo-main.webp" alt="Mitti GO" width="311" height="104" loading="eager"><img class="chooser-logo logo d" src="/assets/images/logo-white.webp" alt="Mitti GO" width="304" height="104" loading="eager">
  <img class="chooser-mascot" src="/assets/images/mascot.webp" alt="" width="640" height="378">
  <h1>Mitti GO</h1>
  <nav class="chooser-langs" aria-label="Language">
${LANGS.map(l => `    <a href="/${l}/" hreflang="${l}" lang="${l}"><b>${CHOOSER[l].name}</b><span>${CHOOSER[l].line}</span></a>`).join("\n")}
  </nav>
  <p class="chooser-blog">${LANGS.map(l => `<a href="${blogPath(l)}" hreflang="${l}" lang="${l}">${L[l].blog} · ${LANG_NAMES[l]}</a>`).join(" ")}</p>
</main>
<script>document.addEventListener("click",function(e){var a=e.target.closest("a[hreflang]");if(a){try{localStorage.setItem("mg-lang",a.getAttribute("hreflang"))}catch(x){}}});</script>
</body>
</html>
`);

/* ---------- 404 ---------- */
/* GitHub Pages serves this file (with HTTP 404) for any unknown URL, so it can't know the language in advance:
   all three language versions are in the HTML and a tiny script keeps the one that matches the URL
   (/uz/… → uz, /en/… → en, otherwise the saved language or Russian). */
const NF = {
  ru: { title: "Страница не найдена — Mitti GO", eyebrow: "Ошибка 404", h1: "Страница не найдена", sub: "Кажется, такой страницы нет или её переместили. Зато у нас много полезного для родителей — загляните на главную или в блог.", home: "На главную", blog: "Открыть блог", more: "Может пригодиться" },
  uz: { title: "Sahifa topilmadi — Mitti GO", eyebrow: "404 xatosi", h1: "Sahifa topilmadi", sub: "Bunday sahifa yo‘q yoki u ko‘chirilgan. Lekin bizda ota-onalar uchun foydali narsalar ko‘p — bosh sahifaga yoki blogga o‘ting.", home: "Bosh sahifaga", blog: "Blogni ochish", more: "Foydali bo‘lishi mumkin" },
  en: { title: "Page not found — Mitti GO", eyebrow: "Error 404", h1: "Page not found", sub: "The page doesn't exist or has moved. But there's plenty for parents here — head to the home page or the blog.", home: "Go home", blog: "Open the blog", more: "You might find useful" }
};
const nfVariant = l => {
  const t = NF[l];
  return `<div class="nf-lang" data-nf="${l}" lang="${l}">
${siteHeader(l, HOME_ALT, "")}
<main id="top" class="nf-page">
<section class="nf-hero">
  <div class="blob b1"></div><div class="blob b2"></div>
  <div class="wrap nf-grid">
    <div class="nf-copy">
      <span class="eyebrow"><span class="ms">explore_off</span>${t.eyebrow}</span>
      <h1>${t.h1}</h1>
      <p class="lede">${t.sub}</p>
      <div class="nf-actions">
        <a class="btn primary" href="${homePath(l)}"><span class="ms">home</span>${t.home}</a>
        <a class="btn ghost" href="${blogPath(l)}"><span class="ms">auto_stories</span>${t.blog}</a>
      </div>
    </div>
    <div class="nf-art" aria-hidden="true">
      <span class="nf-digit">4</span><img src="/assets/images/mascot-sad.webp" alt="" width="640" height="373"><span class="nf-digit">4</span>
      <span class="nf-star s1 ms">star</span><span class="nf-star s2 ms">auto_awesome</span><span class="nf-star s3 ms">star</span>
    </div>
  </div>
</section>
<section class="blog-sec nf-more">
  <div class="wrap">
    <h2>${t.more}</h2>
    <div class="post-grid">${POSTS.slice(0, 3).map(p => card(p, l, "h3")).join("")}</div>
  </div>
</section>
</main>
<footer class="site-foot">${footerHTML(l, POSTS, HOME_ALT)}</footer>
</div>`;
};
write("404.html", sizeImages(`<!doctype html>
<html lang="ru">
<head>
${head({ title: NF.ru.title, desc: "Такой страницы нет. Вернитесь на главную Mitti GO или откройте блог для родителей.", noindex: true })}
</head>
<body class="nf-body">
${LANGS.map(nfVariant).join("\n")}
<script>
(function(){var ls=["uz","ru","en"],m=location.pathname.match(/^\\/(uz|ru|en)(\\/|$)/),l=m?m[1]:null;
try{if(!l){var s=localStorage.getItem("mg-lang");if(ls.indexOf(s)>=0)l=s}}catch(e){}
if(ls.indexOf(l)<0)l="ru";
var T=${JSON.stringify(Object.fromEntries(LANGS.map(x => [x, NF[x].title])))};
/* keep the three versions aside and show one; the language switch swaps them in place (the URL stays the same) */
var stash={},anchor=document.createComment("nf");
[].slice.call(document.querySelectorAll(".nf-lang")).forEach(function(n){stash[n.getAttribute("data-nf")]=n;n.parentNode.insertBefore(anchor,n);n.parentNode.removeChild(n)});
function show(x){var cur=document.querySelector(".nf-lang");if(cur)cur.parentNode.removeChild(cur);anchor.parentNode.insertBefore(stash[x],anchor.nextSibling);
document.documentElement.lang=x;document.title=T[x];if(window.MGSite)MGSite.syncThemeIcon()}
show(l);document.body.classList.add("nf-ready");
document.addEventListener("click",function(e){var a=e.target.closest(".lang a[hreflang], .ft-langs a[hreflang]");if(!a)return;
var x=a.getAttribute("hreflang");if(!stash[x])return;e.preventDefault();try{localStorage.setItem("mg-lang",x)}catch(err){}show(x);scrollTo({top:0,behavior:"instant"})})})();
</script>
<script src="/assets/js/site.js" defer></script>
</body>
</html>
`));

/* ---------- legacy URLs (old blog.html / post.html?p=…) ---------- */
const legacy = (title, target, script) => `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex, follow">
<title>${title}</title>
<link rel="canonical" href="${abs(target)}">
<meta http-equiv="refresh" content="0; url=${target}">
<script>${script}</script>
</head>
<body><p><a href="${target}">${title}</a></p></body>
</html>
`;
write("blog.html", legacy("Блог Mitti GO", "/ru/blog/", `(function(){var l="ru";try{var s=localStorage.getItem("mg-lang");if(["uz","ru","en"].indexOf(s)>=0)l=s}catch(e){}location.replace("/"+l+"/blog/")})();`));
const map = Object.fromEntries(POSTS.map(p => [p.slug, Object.fromEntries(LANGS.map(l => [l, postPath(p, l)]))]));
write("post.html", legacy("Блог Mitti GO", "/ru/blog/", `(function(){var m=${JSON.stringify(map)},id=new URLSearchParams(location.search).get("p"),l="ru";try{var s=localStorage.getItem("mg-lang");if(["uz","ru","en"].indexOf(s)>=0)l=s}catch(e){}location.replace(m[id]?m[id][l]:"/"+l+"/blog/")})();`));

/* ---------- sitemap / robots / manifest ---------- */
const urlEntry = (loc, alternates, xdef, lastmod, prio) => `  <url>
    <loc>${abs(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
${alternates ? LANGS.map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(alternates[l])}"/>`).join("\n") + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(xdef)}"/>\n` : ""}    <priority>${prio}</priority>
  </url>`;
const newest = POSTS.reduce((m, p) => ((p.updated || p.date) > m ? (p.updated || p.date) : m), "0000");
const entries = [urlEntry("/", HOME_ALT, "/", TODAY, "1.0")];
for (const l of LANGS) entries.push(urlEntry(homePath(l), HOME_ALT, "/", TODAY, "1.0"));
for (const l of LANGS) entries.push(urlEntry(pricingPath(l), PRICING_ALT, PRICING_ALT.ru, TODAY, "0.8"));
for (const l of LANGS) entries.push(urlEntry(faqPath(l), FAQ_ALT, FAQ_ALT.ru, TODAY, "0.8"));
for (const l of LANGS) entries.push(urlEntry(howPath(l), HOW_ALT, HOW_ALT.ru, TODAY, "0.8"));
for (const l of LANGS) entries.push(urlEntry(missionPath(l), MISSION_ALT, MISSION_ALT.ru, TODAY, "0.6"));
for (const l of LANGS) entries.push(urlEntry(privacyPath(l), PRIVACY_ALT, PRIVACY_ALT.ru, LEGAL.UPDATED, "0.3"));
for (const l of LANGS) entries.push(urlEntry(termsPath(l), TERMS_ALT, TERMS_ALT.ru, LEGAL.UPDATED, "0.3"));
for (const l of LANGS) entries.push(urlEntry(gamesPath(l), GAMES_ALT, GAMES_ALT.ru, TODAY, "0.9"));
for (const l of LANGS) entries.push(urlEntry(gamesPrivacyPath(l), GAMES_PRIVACY_ALT, GAMES_PRIVACY_ALT.ru, LEGAL.GAMES_UPDATED, "0.3"));
for (const l of LANGS) entries.push(urlEntry(gamesTermsPath(l), GAMES_TERMS_ALT, GAMES_TERMS_ALT.ru, LEGAL.GAMES_UPDATED, "0.3"));
for (const l of LANGS) entries.push(urlEntry(deletePath(l), DELETE_ALT, DELETE_ALT.ru, TODAY, "0.3"));
for (const l of LANGS) entries.push(urlEntry(blogPath(l), BLOG_ALT, "/ru/blog/", newest, "0.8"));
for (const p of POSTS) {
  const alts = Object.fromEntries(LANGS.map(l => [l, postPath(p, l)]));
  for (const l of LANGS) entries.push(urlEntry(postPath(p, l), alts, alts.ru, p.updated || p.date, "0.7"));
}
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);
write("site.webmanifest", JSON.stringify({
  name: "Mitti GO", short_name: "Mitti GO", description: HOME_SEO.en.appDesc, lang: "ru", start_url: "/", scope: "/", display: "standalone",
  background_color: "#FFFFFF", theme_color: "#0078FF",
  icons: [
    { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    { src: "/maskable-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
  ]
}, null, 2) + "\n");

for (const [l, keys] of Object.entries(missing)) console.warn(`! ${l}: no translation for ${[...new Set(keys)].join(", ")} (Russian text kept)`);
console.log(`built ${written.length} files, ${POSTS.length} posts × ${LANGS.length} languages`);
