"use strict";
const fifthOrder=["cover","about","stats","site","services","reportage","linkIntro","backlinks","adPlaces","banners","banners2","contact","push","packages"];
const fifthEls={};
fifthOrder.forEach(name=>{
  const el=document.createElement("div");
  el.className=`fifth-page fifth-${name}`;
  fifthEls[name]=el;
});

function fifthLogo(){
  return cfg.cover.logo?`<img src="${cfg.cover.logo}" alt="logo">`:`<span>ن</span>`;
}
function fifthFoot(n,key){
  const page=cfg[key]||{};
  if(page.showFooter===false)return "";
  return `<footer class="f5-foot"><span>${escapeHtml(page.fl||"پروپوزال نمناک")}</span><span>صفحه ${toFa(n)} از ${toFa(14)}</span></footer>`;
}
function fifthHead(label,title){
  return `<header class="f5-head"><div><span>${escapeHtml(label||"")}</span><h1>${escapeHtml(title||"")}</h1></div><div class="f5-logo mini">${fifthLogo()}</div></header>`;
}
function fifthList(items){
  return (items||[]).map(x=>`<li>${escapeHtml(x)}</li>`).join("");
}
function fifthMetric(label,value,note){
  return `<section class="f5-metric"><span>${escapeHtml(label||"")}</span><b>${escapeHtml(value||"")}</b>${note?`<em>${escapeHtml(note)}</em>`:""}</section>`;
}
function fifthRows(rows){
  return (rows||[]).map(r=>`<section class="f5-row ${/صفحه\s*اصلی/.test(String(r.place||""))?"trusted-link":""}">${/صفحه\s*اصلی/.test(String(r.place||""))?'<em class="trust-stamp">پراعتبار</em>':""}<b>${escapeHtml(r.code||r.name||"-")}</b><p>${escapeHtml(r.place||r.desktop||"")}</p>${r.place?`<div class="bl-badges"><span>${escapeHtml(r.follow||"")}</span><small class="monthly-badge">ماهانه</small></div>`:`<span>${escapeHtml(r.mobile||"")}</span>`}<strong>${escapeHtml(r.price||"")}</strong></section>`).join("");
}
function fifthBannerRows(rows){
  return (rows||[]).map(r=>`<section class="f5-banner-card ${hasHighClickStamp(r.name)?"hot-click":""}">
    ${hasHighClickStamp(r.name)?'<em class="click-stamp">کلیک بسیار بالا</em>':""}
    <header><b>${escapeHtml(r.name||"-")}</b><strong>${escapeHtml(r.price||"")}</strong></header>
    <div><span>دسکتاپ</span><p>${escapeHtml(r.desktop||"")}</p></div>
    <div><span>موبایل</span><p>${escapeHtml(r.mobile||"")}</p></div>
  </section>`).join("");
}

function renderFifthAll(){
  fifthEls.cover.innerHTML=`
    <section class="f5-cover">
      <div class="f5-logo hero">${fifthLogo()}</div>
      <span>${escapeHtml(cfg.cover.eyebrow)}</span>
      <h1>${escapeHtml(cfg.cover.title)}</h1>
      <p>${escapeHtml(cfg.cover.subtitle)}</p>
      ${cfg.cover.showFooter===false?"":`<div class="f5-cover-meta"><b>${escapeHtml(cfg.cover.date)}</b><b>${escapeHtml(cfg.cover.version)}</b></div>`}
    </section>${fifthFoot(1,"cover")}`;

  fifthEls.about.innerHTML=`
    ${fifthHead(cfg.about.eyebrow,cfg.about.title)}
    <main class="f5-about">
      <article>${String(cfg.about.body||"").split(/\n+/).filter(Boolean).map(p=>`<p>${escapeHtml(p)}</p>`).join("")}</article>
      <aside>${(cfg.about.facts||[]).map(f=>fifthMetric(f.d,f.n)).join("")}</aside>
    </main>${fifthFoot(2,"about")}`;

  fifthEls.stats.innerHTML=`
    ${fifthHead(cfg.stats.eyebrow,cfg.stats.title)}
    <main class="f5-stats-layout">
      <section class="f5-pv-hero"><span>${escapeHtml(cfg.site.pvLabel)}</span><b>${escapeHtml(cfg.site.pv)}</b><em>بازدید صفحه ماهانه سایت</em></section>
      <aside class="f5-stat-stack">
        ${fifthMetric(cfg.stats.flabel,toFa(cfg.stats.female)+"٪",`${cfg.stats.mlabel} ${toFa(100-cfg.stats.female)}٪`)}
        ${fifthMetric(cfg.site.usersLabel,cfg.site.users,cfg.site.articlesLabel+" "+cfg.site.articles)}
        ${fifthMetric("اعتبار دامنه",`${toFa(cfg.site.dr)} / ${toFa(cfg.site.da)}`,`${cfg.site.drLabel} / ${cfg.site.daLabel}`)}
        ${fifthMetric("دستگاه",toFa(cfg.site.mobile)+"٪",cfg.site.mobileLabel)}
      </aside>
      <section class="f5-chart f5-age-chart"><h2>${escapeHtml(cfg.stats.ageTitle||"توزیع سنی کاربران")}</h2>${(cfg.stats.ages||[]).map(a=>`<p><span>${escapeHtml(a.l)}</span><i style="--w:${Math.min(100,+a.v||0)}%"></i><b>${toFa(a.v)}٪</b></p>`).join("")}</section>
      <section class="f5-chart f5-city-chart"><h2>${escapeHtml(cfg.stats.cityTitle||"پراکندگی شهری")}</h2>${(cfg.stats.cities||[]).slice(0,6).map(c=>`<p><span>${escapeHtml(c.l)}</span><i style="--w:${Math.min(100,+c.v||0)}%"></i><b>${toFa(c.v)}٪</b></p>`).join("")}</section>
    </main>${fifthFoot(3,"stats")}`;

  fifthEls.site.innerHTML=`
    ${fifthHead(cfg.site.eyebrow,cfg.site.title)}
    <main class="f5-dashboard">
      ${fifthMetric(cfg.site.usersLabel,cfg.site.users)}
      ${fifthMetric(cfg.site.pvLabel,cfg.site.pv)}
      ${fifthMetric(cfg.site.articlesLabel,cfg.site.articles)}
      ${fifthMetric(cfg.site.drLabel,toFa(cfg.site.dr))}
      ${fifthMetric(cfg.site.daLabel,toFa(cfg.site.da))}
      ${fifthMetric(cfg.site.mobileLabel,toFa(cfg.site.mobile)+"٪",cfg.site.desktopLabel+" "+toFa(100-cfg.site.mobile)+"٪")}
    </main>${fifthFoot(4,"site")}`;

  fifthEls.services.innerHTML=`
    ${fifthHead(cfg.services.eyebrow,cfg.services.title)}
    <main class="f5-columns">${(cfg.services.groups||[]).map(g=>`<section><h2>${escapeHtml(g.t)}</h2><ul>${fifthList(g.items)}</ul></section>`).join("")}</main>
    <div class="f5-note">${escapeHtml(cfg.services.note)}</div>${fifthFoot(5,"services")}`;

  fifthEls.reportage.innerHTML=`
    ${fifthHead(cfg.reportage.eyebrow,cfg.reportage.title)}
    <main class="f5-reportage">
      <div>${(cfg.reportage.plans||[]).map(p=>`<section><del>${escapeHtml(p.oldPrice)}</del><b>${escapeHtml(p.price)}</b><span>${escapeHtml(p.discount)}</span><p>${escapeHtml(p.title)}</p></section>`).join("")}</div>
      <aside><h2>مشخصات انتشار</h2><ul>${fifthList(cfg.reportage.specs)}</ul></aside>
    </main>${fifthFoot(6,"reportage")}`;

  fifthEls.linkIntro.innerHTML=`
    ${fifthHead(cfg.linkIntro.eyebrow,cfg.linkIntro.title)}
    <main class="f5-columns three f5-linkintro">${(cfg.linkIntro.sections||[]).map(s=>`<section><h2>${escapeHtml(s.title)}</h2><p>${escapeHtml(s.lead)}</p><ul>${fifthList(s.items)}</ul></section>`).join("")}</main>${fifthFoot(7,"linkIntro")}`;

  fifthEls.backlinks.innerHTML=`
    ${fifthHead(cfg.backlinks.eyebrow,cfg.backlinks.title)}
    <main class="f5-table">${fifthRows(cfg.backlinks.rows)}</main>${fifthFoot(8,"backlinks")}`;

  fifthEls.adPlaces.innerHTML=`
    <main class="f5-action">
      <section class="f5-action-card">
        <span>${escapeHtml(cfg.adPlaces.eyebrow)}</span>
        <h1>${escapeHtml(cfg.adPlaces.title)}</h1>
        <p>${escapeHtml(cfg.adPlaces.hint)}</p>
        <a href="${escapeHtml(cfg.adPlaces.url)}" target="_blank" rel="noopener">${escapeHtml(cfg.adPlaces.text)}</a>
      </section>
    </main>${fifthFoot(9,"adPlaces")}`;

  fifthEls.banners.innerHTML=`
    ${fifthHead(cfg.banners.eyebrow,cfg.banners.title)}
    <main class="f5-banner-grid">${fifthBannerRows((cfg.banners.rows||[]).slice(0,4))}</main><div class="f5-note banner-note-fifth">${escapeHtml(cfg.banners.note||"برای جزئیات جایگاه‌ها، ابعاد بنر و نوع نمایش، در تلگرام پیام بدهید.")}</div>${fifthFoot(10,"banners")}`;

  fifthEls.banners2.innerHTML=`
    ${fifthHead(cfg.banners.eyebrow,cfg.banners.title2)}
    <main class="f5-banner-grid native">${fifthBannerRows((cfg.banners.rows||[]).slice(4))}</main><div class="f5-note banner-note-fifth">${escapeHtml(cfg.banners.note||"برای جزئیات جایگاه‌ها، ابعاد بنر و نوع نمایش، در تلگرام پیام بدهید.")}</div>${fifthFoot(11,"banners")}`;

  fifthEls.contact.innerHTML=`
    ${fifthHead(cfg.contact.eyebrow,cfg.contact.title)}
    <main class="f5-contact">
      <a href="mailto:${escapeHtml(cfg.contact.email)}"><span>ایمیل</span><b>${escapeHtml(cfg.contact.email)}</b></a>
      <a href="https://t.me/${escapeHtml(String(cfg.contact.telegram).replace(/^.*t\.me\//i,"").replace(/^@/,""))}" target="_blank" rel="noopener"><span>تلگرام</span><b>${escapeHtml(cfg.contact.telegram)}</b></a>
      <a href="tel:${escapeHtml(String(cfg.contact.phone).replace(/[^\d+]/g,""))}"><span>تماس</span><b>${escapeHtml(cfg.contact.phone)}</b></a>
      <a href="https://eitaa.com/${escapeHtml(String(cfg.contact.eitaa).replace(/^@/,""))}" target="_blank" rel="noopener"><span>ایتا</span><b>${escapeHtml(cfg.contact.eitaa)}</b></a>
    </main>${fifthFoot(12,"contact")}`;

  fifthEls.push.innerHTML=`
    ${fifthHead(cfg.push.eyebrow,cfg.push.title)}
    <div class="quality-stamp">ارزان و بسیار باکیفیت</div>
    <main class="f5-push"><section><p>${escapeHtml(cfg.push.lead)}</p><ul>${fifthList(cfg.push.items)}</ul></section><aside><span>${escapeHtml(cfg.push.priceLabel)}</span><b>${escapeHtml(cfg.push.price)}</b></aside></main>${fifthFoot(13,"push")}`;

  fifthEls.packages.innerHTML=`
    ${fifthHead(cfg.packages.eyebrow,cfg.packages.title)}
    <main class="f5-packages">${(cfg.packages.rows||[]).map(packageCard).join("")}</main><div class="f5-note package-note package-note-fifth">${escapeHtml(cfg.packages.note||"برای دریافت پکیج اختصاصی متناسب با هدف کمپین، در تلگرام پیام بدهید.")}</div>${fifthFoot(14,"packages")}`;
}
