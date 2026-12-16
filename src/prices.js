/* The Pro prices: two blocks, one app alone and both apps together, the same on the Mitti GO plans page and the Mitti Games page.
   The server's /public/prices gives each period in dollars (set in the admin panel) and in so'm at the Central Bank's rate, so
   nobody edits the site when a price or the rate changes. The Uzbek pages show so'm, the Russian and English ones dollars.
   The "both" cards also show what two separate subscriptions would cost and how much cheaper they are together. */
"use strict";

/* Both apps together (confirmed by the owner, 2026-12-16), in dollars by months. Used only while the server sends no `bothPlans`
   (an older server, or the prices are switched off in the admin panel); as soon as it sends them, the server's prices are shown. */
const BOTH_USD = { 1: "3.99", 3: "10.99", 6: "19.99", 12: "38.99" };

/* p: the wording (src/pages.js, pricing); app: GO | GAMES, the page's own app; oneH: its block's heading; h: the heading's level;
   quiet: hide everything when the server doesn't answer (otherwise a calm line); note: the line under the prices. */
function pricesBlocks({ p, api, app, oneH, h = 3, quiet = false, note = "" }) {
  const skeleton = p.months.map(() => `<div class="price-card is-loading"><span class="sk sk-s"></span><span class="sk sk-l"></span><span class="sk sk-m"></span></div>`).join("");
  const cfg = { api, app, other: app === "GO" ? "GAMES" : "GO", both: BOTH_USD, currency: p.currency, months: p.months, perMonth: p.perMonth,
    save: p.save, popular: p.popular, apart: p.apart, cheaper: p.cheaper, together: p.together, fromMonth: p.fromMonth, times: p.times, note, err: p.pricesErr, quiet };

  return `<div class="price-blocks" data-price-blocks>
<section class="price-block">
<h${h} class="price-h">${oneH}</h${h}>
<p class="price-h-sub">${p.oneSub}</p>
<div class="price-cards" data-prices aria-live="polite">${skeleton}</div>
</section>
<section class="price-block is-both" data-both>
<h${h} class="price-h">${p.bothH} <span class="price-pill">${p.bothPill}</span></h${h}>
<p class="price-h-sub">${p.bothSub} <b data-together></b></p>
<div class="price-cards" data-prices-both>${skeleton}</div>
</section>
</div>
<p class="prices-note" data-prices-note></p>
<script>(function(){var c=${JSON.stringify(cfg).replace(/</g, "\\u003c")};
function $(s){return document.querySelector(s);}
var blocks=$("[data-price-blocks]"),note=$("[data-prices-note]"),from=$("[data-pro-from]");
function sum(n){return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g,"\\u00a0")+"\\u00a0so\\u2018m";}
function value(p){return c.currency==="uzs"&&p.priceUzs!=null?p.priceUzs:Number(p.priceUsd);}
function show(v,p,round){return c.currency==="uzs"&&p.priceUzs!=null?sum(round?Math.round(v/1000)*1000:v):"$"+v.toFixed(2);}
function month(p){return show(value(p)/p.periodMonths,p,true);}
function list(plans){return (plans||[]).filter(function(p){return p.priceUsd;});}
function find(plans,m){return plans.filter(function(p){return p.periodMonths===m;})[0];}
function cheapest(plans){return plans.reduce(function(a,p){return Number(p.priceUsd)/p.periodMonths<Number(a.priceUsd)/a.periodMonths?p:a;},plans[0]);}
/* two separate subscriptions for the same period, only when they cost more */
function apart(p,one,other){var a=find(one,p.periodMonths),b=find(other,p.periodMonths);if(!a||!b)return null;var v=value(a)+value(b);return v>value(p)?v:null;}
function cards(plans,one,other){var best=cheapest(plans);return plans.map(function(p){var m=p.periodMonths,top=p===best&&m>1,two=one?apart(p,one,other):null;
var save=one?(two?c.cheaper.replace("{n}",Math.round((1-value(p)/two)*100)):""):(p.discountPercent>0?c.save.replace("{n}",p.discountPercent):"");
return '<div class="price-card'+(top?' is-best':'')+'">'+(top?'<span class="price-best">'+c.popular+'</span>':'')
+'<span class="price-period">'+(c.months[[1,3,6,12].indexOf(m)]||m)+'</span>'
+(two?'<span class="price-apart">'+c.apart.replace("{p}","<s>"+show(two,p)+"</s>")+'</span>':'')
+'<b class="price-all">'+show(value(p),p)+'</b><span class="price-month">'+(m>1?c.perMonth.replace("{p}",month(p)):"&nbsp;")+'</span>'
+(save?'<span class="price-save">'+save+'</span>':'')+'</div>';}).join("");}
function times(n){var m=n%10,h=n%100;return c.times[(m>=2&&m<=4&&(h<12||h>14))?1:0].replace("{n}",String(n).replace(".",","));}
function limits(L){if(!L)return;var free={channels:5,playlists:10},pro={channels:L.proChannels,playlists:L.proPlaylists};
document.querySelectorAll("[data-limit]").forEach(function(td){var k=td.getAttribute("data-limit"),f=free[k],p=pro[k];if(!f||!p)return;
var n=Math.round(p/f*10)/10;if(n>1)td.innerHTML='<b class="more">'+times(n)+"</b>";});}
function get(app){return fetch(c.api+"?app="+app,{headers:{Accept:"application/json"}}).then(function(r){if(!r.ok)throw 0;return r.json();});}
Promise.all([get(c.app),get(c.other).catch(function(){return {};})]).then(function(r){var d=r[0],one=list(d.plans),other=list(r[1].plans);
limits(d.limits);if(!one.length)throw 0;
var both=list(d.bothPlans),rate=Number(d.uzsPerUsd);
if(!both.length)both=[1,3,6,12].map(function(m){return {periodMonths:m,priceUsd:c.both[m],priceUzs:rate?Math.round(c.both[m]*rate/1000)*1000:null};});
$("[data-prices]").innerHTML=cards(one);$("[data-prices-both]").innerHTML=cards(both,one,other);
var first=find(both,1),two=first&&apart(first,one,other);
if(two)$("[data-together]").textContent=c.together.replace("{a}",show(value(first),first)).replace("{b}",show(two,first));
if(from)from.textContent=c.fromMonth.replace("{p}",month(cheapest(one)));
note.textContent=c.note.replace("{date}",d.rateDate?d.rateDate.split("-").reverse().join("."):"").replace("{rate}",rate?sum(Math.round(rate)).replace("\\u00a0so\\u2018m",""):"");
}).catch(function(){blocks.hidden=true;if(c.quiet){var w=blocks.closest("[data-g-prices]");if(w)w.hidden=true;}else note.textContent=c.err;});})();</script>`;
}

module.exports = { pricesBlocks };
