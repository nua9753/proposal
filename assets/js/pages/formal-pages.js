"use strict";
const formalOrder=["cover","about","stats","site","services","reportage","linkIntro","backlinks","adPlaces","banners","banners2","contact","push","packages"];
const formalEls={};
formalOrder.forEach(name=>{
  const el=document.createElement("div");
  el.className=`formal-page formal-${name}`;
  formalEls[name]=el;
});

function formalLogo(){
  return cfg.cover.logo?`<img src="${cfg.cover.logo}" alt="logo">`:`<span>ن</span>`;
}
function formalFooter(n,key){
  const page=cfg[key]||{};
  if(page.showFooter===false)return "";
  return `<footer class="f4-foot"><span>${escapeHtml(page.fl||"پرپوزال نمناک")}</span><span>صفحه ${toFa(n)} از ${toFa(14)}</span></footer>`;
}
function formalHead(label,title){
  return `<header class="f4-head"><div><span>${escapeHtml(label||"")}</span><h1>${escapeHtml(title||"")}</h1></div></header>`;
}
function formalList(items){
  return (items||[]).map(x=>`<li>${escapeHtml(x)}</li>`).join("");
}
function renderFormalAll(){
  formalEls.cover.innerHTML=`
    <section class="f4-coverbox">
      <div class="f4-logo">${formalLogo()}</div>
      <span>${escapeHtml(cfg.cover.eyebrow)}</span>
      <h1>${escapeHtml(cfg.cover.title)}</h1>
      <p>${escapeHtml(cfg.cover.subtitle)}</p>
      ${cfg.cover.showFooter===false?"":`<div class="f4-cover-meta"><b>${escapeHtml(cfg.cover.date)}</b><b>${escapeHtml(cfg.cover.version)}</b></div>`}
    </section>${formalFooter(1,"cover")}`;

  formalEls.about.innerHTML=`
    ${formalHead(cfg.about.eyebrow,cfg.about.title)}
    <div class="f4-editorial">
      <div class="f4-copy">${String(cfg.about.body||"").split(/\n+/).filter(Boolean).map(p=>`<p>${escapeHtml(p)}</p>`).join("")}</div>
      <div class="f4-ribbon">${(cfg.about.facts||[]).map(f=>`<div><strong>${escapeHtml(f.n)}</strong><span>${escapeHtml(f.d)}</span></div>`).join("")}</div>
    </div>${formalFooter(2,"about")}`;

  formalEls.stats.innerHTML=`
    ${formalHead(cfg.stats.eyebrow,cfg.stats.title)}
    <div class="f4-metrics combined">
      <div class="f4-hero-metric"><span>${escapeHtml(cfg.stats.flabel)}</span><b>${toFa(cfg.stats.female)}%</b><em>${escapeHtml(cfg.stats.mlabel)} ${toFa(100-cfg.stats.female)}%</em></div>
      <div class="f4-hero-metric"><span>${escapeHtml(cfg.site.usersLabel)}</span><b>${escapeHtml(cfg.site.users)}</b><em>${escapeHtml(cfg.site.pvLabel)} ${escapeHtml(cfg.site.pv)}</em></div>
      <div class="f4-hero-metric"><span>${escapeHtml(cfg.site.drLabel)} / ${escapeHtml(cfg.site.daLabel)}</span><b>${toFa(cfg.site.dr)} / ${toFa(cfg.site.da)}</b><em>${escapeHtml(cfg.site.mobileLabel)} ${toFa(cfg.site.mobile)}%</em></div>
      <div class="f4-strip"><h2>${escapeHtml(cfg.stats.ageTitle||"توزیع سنی کاربران")}</h2>${(cfg.stats.ages||[]).map(a=>`<p><span>${escapeHtml(a.l)}</span><i style="--w:${Math.min(100,+a.v||0)}%"></i><b>${toFa(a.v)}%</b></p>`).join("")}</div>
      <div class="f4-strip"><h2>${escapeHtml(cfg.stats.cityTitle||"پراکندگی شهری")}</h2>${(cfg.stats.cities||[]).slice(0,5).map(c=>`<p><span>${escapeHtml(c.l)}</span><i style="--w:${Math.min(100,+c.v||0)}%"></i><b>${toFa(c.v)}%</b></p>`).join("")}</div>
      <div class="f4-strip"><h2>دسته‌بندی محتوا</h2>${(cfg.site.cats||[]).slice(0,5).map(c=>`<p><span>${escapeHtml(c.l)}</span><i style="--w:${Math.min(100,+c.v||0)}%"></i><b>${toFa(c.v)}%</b></p>`).join("")}</div>
    </div>${formalFooter(3,"stats")}`;

  formalEls.site.innerHTML=`
    ${formalHead(cfg.site.eyebrow,cfg.site.title)}
    <div class="f4-statgrid">
      ${[[cfg.site.usersLabel,cfg.site.users],[cfg.site.pvLabel,cfg.site.pv],[cfg.site.articlesLabel,cfg.site.articles],[cfg.site.drLabel,toFa(cfg.site.dr)],[cfg.site.daLabel,toFa(cfg.site.da)],[cfg.site.mobileLabel,toFa(cfg.site.mobile)+"%"]].map(([l,v])=>`<div><span>${escapeHtml(l)}</span><b>${escapeHtml(v)}</b></div>`).join("")}
    </div>
    <div class="f4-tags">${(cfg.site.cats||[]).map(c=>`<span>${escapeHtml(c.l)} <b>${toFa(c.v)}%</b></span>`).join("")}</div>${formalFooter(4,"site")}`;

  formalEls.services.innerHTML=`
    ${formalHead(cfg.services.eyebrow,cfg.services.title)}
    <div class="f4-columns">${(cfg.services.groups||[]).map(g=>`<section><h2>${escapeHtml(g.t)}</h2><ol>${formalList(g.items)}</ol></section>`).join("")}</div>
    <div class="f4-note">${escapeHtml(cfg.services.note)}</div>${formalFooter(5,"services")}`;

  formalEls.reportage.innerHTML=`
    ${formalHead(cfg.reportage.eyebrow,cfg.reportage.title)}
    <div class="f4-price-list">${(cfg.reportage.plans||[]).map(p=>`<section><div><del>${escapeHtml(p.oldPrice)}</del><b>${escapeHtml(p.price)}</b><span>${escapeHtml(p.discount)}</span></div><p>${escapeHtml(p.title)}</p></section>`).join("")}</div>
    <div class="f4-tags">${(cfg.reportage.specs||[]).map(x=>`<span>${escapeHtml(x)}</span>`).join("")}</div>${formalFooter(6,"reportage")}`;

  formalEls.linkIntro.innerHTML=`
    ${formalHead(cfg.linkIntro.eyebrow,cfg.linkIntro.title)}
    <div class="f4-columns three f4-linkintro">${(cfg.linkIntro.sections||[]).map(s=>`<section><h2>${escapeHtml(s.title)}</h2><p>${escapeHtml(s.lead)}</p><ol>${formalList(s.items)}</ol></section>`).join("")}</div>${formalFooter(7,"linkIntro")}`;

  formalEls.backlinks.innerHTML=`
    ${formalHead(cfg.backlinks.eyebrow,cfg.backlinks.title)}
    <div class="f4-tablecards">${(cfg.backlinks.rows||[]).map(r=>`<section class="${/صفحه\s*اصلی/.test(String(r.place||""))?"trusted-link":""}">${/صفحه\s*اصلی/.test(String(r.place||""))?'<em class="trust-stamp">پراعتبار</em>':""}<b>${escapeHtml(r.code||"-")}</b><p>${escapeHtml(r.place)}</p><div class="bl-badges"><span>${escapeHtml(r.follow)}</span><small class="monthly-badge">ماهانه</small></div><strong>${escapeHtml(r.price)}</strong></section>`).join("")}</div>${formalFooter(8,"backlinks")}`;

  formalEls.adPlaces.innerHTML=`
    <section class="f4-action">
      <span>${escapeHtml(cfg.adPlaces.eyebrow)}</span>
      <h1>${escapeHtml(cfg.adPlaces.title)}</h1>
      <p>${escapeHtml(cfg.adPlaces.hint)} &darr;</p>
      <a href="${escapeHtml(cfg.adPlaces.url)}" target="_blank" rel="noopener">${escapeHtml(cfg.adPlaces.text)}</a>
    </section>${formalFooter(9,"adPlaces")}`;

  const bannerCard=r=>`<section class="${hasHighClickStamp(r.name)?"hot-click":""}">${hasHighClickStamp(r.name)?'<em class="click-stamp">کلیک بسیار بالا</em>':""}<b>${escapeHtml(r.name)}</b><p><span>دسکتاپ</span>${escapeHtml(r.desktop)}</p><p><span>موبایل</span>${escapeHtml(r.mobile)}</p><strong>${escapeHtml(r.price)}</strong></section>`;
  formalEls.banners.innerHTML=`${formalHead(cfg.banners.eyebrow,cfg.banners.title)}<div class="f4-tablecards banners">${(cfg.banners.rows||[]).slice(0,4).map(bannerCard).join("")}</div><div class="f4-note banner-note-formal">${escapeHtml(cfg.banners.note||"برای جزئیات جایگاه‌ها، ابعاد بنر و نوع نمایش، در تلگرام پیام بدهید.")}</div>${formalFooter(10,"banners")}`;
  formalEls.banners2.innerHTML=`${formalHead(cfg.banners.eyebrow,cfg.banners.title2)}<div class="f4-tablecards banners">${(cfg.banners.rows||[]).slice(4).map(bannerCard).join("")}</div><div class="f4-note banner-note-formal">${escapeHtml(cfg.banners.note||"برای جزئیات جایگاه‌ها، ابعاد بنر و نوع نمایش، در تلگرام پیام بدهید.")}</div>${formalFooter(11,"banners")}`;

  formalEls.contact.innerHTML=`
    ${formalHead(cfg.contact.eyebrow,cfg.contact.title)}
    <div class="f4-logo small">${formalLogo()}</div>
    <div class="f4-contact">
      <a href="mailto:${escapeHtml(cfg.contact.email)}"><span>ایمیل</span><b>${escapeHtml(cfg.contact.email)}</b></a>
      <a href="https://t.me/${escapeHtml(String(cfg.contact.telegram).replace(/^.*t\.me\//i,"").replace(/^@/,""))}" target="_blank" rel="noopener"><span>تلگرام</span><b>${escapeHtml(cfg.contact.telegram)}</b></a>
      <a href="tel:${escapeHtml(String(cfg.contact.phone).replace(/[^\d+]/g,""))}"><span>تماس</span><b>${escapeHtml(cfg.contact.phone)}</b></a>
      <a href="https://eitaa.com/${escapeHtml(String(cfg.contact.eitaa).replace(/^@/,""))}" target="_blank" rel="noopener"><span>ایتا</span><b>${escapeHtml(cfg.contact.eitaa)}</b></a>
    </div>${formalFooter(12,"contact")}`;

  formalEls.push.innerHTML=`
    ${formalHead(cfg.push.eyebrow,cfg.push.title)}
    <div class="quality-stamp">ارزان و بسیار باکیفیت</div>
    <div class="f4-push">
      <section><p>${escapeHtml(cfg.push.lead)}</p><ol>${formalList(cfg.push.items)}</ol></section>
      <div><span>${escapeHtml(cfg.push.priceLabel)}</span><b>${escapeHtml(cfg.push.price)}</b></div>
    </div>${formalFooter(13,"push")}`;

  formalEls.packages.innerHTML=`
    ${formalHead(cfg.packages.eyebrow,cfg.packages.title)}
    <div class="f4-package-grid">
      ${(cfg.packages.rows||[]).map(packageCard).join("")}
    </div><div class="f4-note package-note package-note-formal">${escapeHtml(cfg.packages.note||"برای دریافت پکیج اختصاصی متناسب با هدف کمپین، در تلگرام پیام بدهید.")}</div>${formalFooter(14,"packages")}`;
}
