"use strict";
const classicEls={};
const classicOrder=["cover","about","stats","site","services","reportage","linkIntro","backlinks","adPlaces","banners","banners2","contact","push","packages"];

function classicPage(name){
  const el=document.createElement("div");
  el.className=`classic-page classic-${name}`;
  classicEls[name]=el;
  return el;
}
classicOrder.forEach(classicPage);

function classicLogo(){
  return cfg.cover.logo?`<img src="${cfg.cover.logo}" alt="logo">`:`<span>ن</span>`;
}
function classicLogoCls(){return cfg.cover.logo?" has-img":"";}
function classicList(items){
  return (items||[]).map(x=>`<li>${escapeHtml(x)}</li>`).join("");
}
function classicHeader(label,title,showLogo){
  return `<div class="cl-head ${showLogo?"":"no-logo"}"><div><div class="cl-eyebrow">${escapeHtml(label||"")}</div><h1>${escapeHtml(title||"")}</h1></div>${showLogo?`<div class="cl-logo${classicLogoCls()}">${classicLogo()}</div>`:""}</div>`;
}
function classicLinkBadge(s){
  return s.k==="reportage"?"AD":s.k==="promax"?"PX":"BL";
}
function classicFooter(n,key){
  const page=cfg[key]||{};
  if(page.showFooter===false)return "";
  return `<div class="cl-footer"><span>${escapeHtml(page.fl||"پروپوزال نمناک")}</span><span>صفحه ${toFa(n)} از ${toFa(14)}</span></div>`;
}

function renderClassicAll(){
  classicEls.cover.innerHTML=`
    <div class="cl-cover">
      <div class="cl-logo big${classicLogoCls()}">${classicLogo()}</div>
      <div class="cl-eyebrow">${escapeHtml(cfg.cover.eyebrow)}</div>
      <h1>${escapeHtml(cfg.cover.title)}</h1>
      <p>${escapeHtml(cfg.cover.subtitle)}</p>
      ${cfg.cover.showFooter===false?"":`<div class="cl-meta"><span>${escapeHtml(cfg.cover.date)}</span><span>${escapeHtml(cfg.cover.version)}</span></div>`}
    </div>${classicFooter(1,"cover")}`;

  if(cfg.about.modern){
    const paras=String(cfg.about.body||"").split(/\n+/).filter(Boolean);
    classicEls.about.innerHTML=`
    ${classicHeader(cfg.about.eyebrow,cfg.about.title)}
    <div class="cl-about2">
      <div class="ab-text">
        <span class="ab-quote">”</span>
        ${paras.map((p,i)=>`<p class="${i===0?"lead":""}">${escapeHtml(p)}</p>`).join("")}
        <i class="ab-line"></i>
      </div>
      <div class="ab-facts">${(cfg.about.facts||[]).map((f,i)=>`<div class="ab-fact${i===2?" hl":""}"><em>${toFa(String(i+1).padStart(2,"0"))}</em><b>${escapeHtml(f.n)}</b><span>${escapeHtml(f.d)}</span></div>`).join("")}</div>
    </div>${classicFooter(2,"about")}`;
  } else
  classicEls.about.innerHTML=`
    ${classicHeader(cfg.about.eyebrow,cfg.about.title)}
    <div class="cl-two">
      <div class="cl-text">${String(cfg.about.body||"").split(/\n+/).filter(Boolean).map(p=>`<p>${escapeHtml(p)}</p>`).join("")}</div>
      <div class="cl-facts">${(cfg.about.facts||[]).map(f=>`<div><b>${escapeHtml(f.n)}</b><span>${escapeHtml(f.d)}</span></div>`).join("")}</div>
    </div>${classicFooter(2,"about")}`;

  if(cfg.stats.simple){
    const f=Math.max(0,Math.min(100,+cfg.stats.female||0)),dr=Math.max(0,Math.min(100,+cfg.site.dr||0)),da=Math.max(0,Math.min(100,+cfg.site.da||0));
    classicEls.stats.innerHTML=`
    ${classicHeader(cfg.stats.eyebrow,cfg.stats.title)}
    <div class="cl-site3">
      <section class="s3 s3-pv"><span class="s3-k">${escapeHtml(cfg.site.pvLabel)}</span><b>${escapeHtml(cfg.site.pv)}</b><em>هر ماه در نمناک</em>${(()=>{const t=(cfg.site.pvTrend||[]).map(Number).filter(x=>x>0),mx=Math.max(...t,1);return t.length?`<i class="s3-spark">${t.map(v=>`<s style="height:${Math.round(v/mx*100)}%"></s>`).join("")}</i>`:"";})()}</section>
      <section class="s3 s3-g"><span class="s3-k">ترکیب جنسیتی مخاطبان</span><div class="s3-donut" style="--p:${f}"><div><b>${toFa(f)}٪</b><em>${escapeHtml(cfg.stats.flabel)}</em></div></div><div class="s3-legend"><span><i class="f"></i>${escapeHtml(cfg.stats.flabel)} ${toFa(f)}٪</span><span><i class="m"></i>${escapeHtml(cfg.stats.mlabel)} ${toFa(100-f)}٪</span></div></section>
      <section class="s3 s3-a"><span class="s3-k">اعتبار دامنه</span><div class="s3-rings"><div class="s3-ring" style="--p:${dr}"><div><b>${toFa(cfg.site.dr)}</b><em>${escapeHtml(cfg.site.drLabel)}</em></div></div><div class="s3-ring alt" style="--p:${da}"><div><b>${toFa(cfg.site.da)}</b><em>${escapeHtml(cfg.site.daLabel)}</em></div></div></div><p>Domain Rating · Domain Authority</p></section>
    </div>${classicFooter(3,"stats")}`;
  } else
  classicEls.stats.innerHTML=`
    ${classicHeader(cfg.stats.eyebrow,cfg.stats.title)}
    <div class="cl-stats-layout">
      <section class="cl-pv-hero"><span>${escapeHtml(cfg.site.pvLabel)}</span><b>${escapeHtml(cfg.site.pv)}</b><em>بازدید صفحه ماهانه سایت</em></section>
      <aside class="cl-stat-stack${cfg.site.showUsers===false?" two":""}">
        <div class="cl-gender"><span>ترکیب جنسیتی</span><div class="g-nums"><p class="g-f"><b>${toFa(cfg.stats.female)}٪</b><em>${escapeHtml(cfg.stats.flabel)}</em></p><p class="g-m"><b>${toFa(100-cfg.stats.female)}٪</b><em>${escapeHtml(cfg.stats.mlabel)}</em></p></div><i class="g-bar"><s style="width:${Math.max(0,Math.min(100,+cfg.stats.female||0))}%"></s></i></div>
        ${cfg.site.showUsers===false?"":`<div><span>${escapeHtml(cfg.site.usersLabel)}</span><b>${escapeHtml(cfg.site.users)}</b><em>${escapeHtml(cfg.site.articlesLabel)}: ${escapeHtml(cfg.site.articles)}</em></div>`}
        <div><span>اعتبار دامنه</span><b>${toFa(cfg.site.dr)} / ${toFa(cfg.site.da)}</b><em>${escapeHtml(cfg.site.drLabel)} / ${escapeHtml(cfg.site.daLabel)}</em></div>
      </aside>
      <section class="cl-age-panel"><h2>${escapeHtml(cfg.stats.ageTitle||"توزیع سنی کاربران")}</h2><div class="cl-bars">${(cfg.stats.ages||[]).map(a=>`<span><strong>${toFa(a.v)}٪</strong><i style="height:${Math.max(5,+a.v||0)}%"></i><em>${escapeHtml(a.l)}</em></span>`).join("")}</div></section>
      <section class="cl-city-panel"><h2>${escapeHtml(cfg.stats.cityTitle||"پراکندگی شهری")}</h2>${(cfg.stats.cities||[]).slice(0,6).map(c=>`<p><span>${escapeHtml(c.l)}</span><i style="--w:${Math.min(100,+c.v||0)}%"></i><b>${toFa(c.v)}٪</b></p>`).join("")}</section>
    </div>${classicFooter(3,"stats")}`;

  classicEls.site.innerHTML=`
    ${classicHeader(cfg.site.eyebrow,cfg.site.title)}
    <div class="cl-grid three">
      <div class="cl-card"><h2>${escapeHtml(cfg.site.usersLabel)}</h2><b>${escapeHtml(cfg.site.users)}</b></div>
      <div class="cl-card"><h2>${escapeHtml(cfg.site.pvLabel)}</h2><b>${escapeHtml(cfg.site.pv)}</b></div>
      <div class="cl-card"><h2>${escapeHtml(cfg.site.articlesLabel)}</h2><b>${escapeHtml(cfg.site.articles)}</b></div>
      <div class="cl-card"><h2>${escapeHtml(cfg.site.drLabel)}</h2><b>${toFa(cfg.site.dr)}</b></div>
      <div class="cl-card"><h2>${escapeHtml(cfg.site.daLabel)}</h2><b>${toFa(cfg.site.da)}</b></div>
      <div class="cl-card"><h2>دستگاه</h2><b>${toFa(cfg.site.mobile)}٪</b><span>${escapeHtml(cfg.site.mobileLabel)} / ${escapeHtml(cfg.site.desktopLabel)}</span></div>
    </div>${classicFooter(4,"site")}`;

  classicEls.services.innerHTML=`
    ${classicHeader(cfg.services.eyebrow,cfg.services.title)}
    ${cfg.services.simple?`<p class="cl-svc-lead">${escapeHtml(cfg.services.note)}</p>
    <div class="cl-svc-simple">${(cfg.services.groups||[]).map(g=>`<section><h2>${escapeHtml(g.t)}</h2><p>${(g.items||[]).map(escapeHtml).join("<i>·</i>")}</p></section>`).join("")}</div>`:`<div class="cl-grid three">${(cfg.services.groups||[]).map(g=>`<div class="cl-card"><h2>${escapeHtml(g.t)}</h2><ul>${classicList(g.items)}</ul></div>`).join("")}</div>
    <div class="cl-note">${escapeHtml(cfg.services.note)}</div>`}${classicFooter(5,"services")}`;

  classicEls.reportage.innerHTML=`
    ${classicHeader(cfg.reportage.eyebrow,cfg.reportage.title)}
    ${(()=>{const t=cfg.reportage.triboon||DEFAULTS.reportage.triboon,k=cfg.reportage.bundle||DEFAULTS.reportage.bundle;
      if(!t||!k)return `<div class="cl-two">
      <div class="cl-plans">${(cfg.reportage.plans||[]).map(p=>`<div class="cl-plan"><del>${escapeHtml(p.oldPrice)}</del><b>${escapeHtml(p.price)}</b><span>${escapeHtml(p.discount)}</span><p>${escapeHtml(p.title)}</p></div>`).join("")}</div>`;
      const tg=String(cfg.contact.telegram||"").replace(/^.*t\.me\//i,"").replace(/^@/,"");return `<div class="cl-two cl-rep">
      <div class="cl-rep-col">
        <a class="cl-rep-card cl-triboon" href="${escapeHtml(t.url)}"><div class="cl-rep-top"><span class="cl-rep-logo tri"><img src="${escapeHtml(t.logo)}" alt="تریبون"></span><div><h2>${escapeHtml(t.title)}</h2><p>${escapeHtml(t.text)}</p></div></div><span class="cl-rep-btn">${escapeHtml(t.cta)} <small>${escapeHtml(t.urlLabel||t.url)}</small></span></a>
        <a class="cl-rep-card cl-bundle" href="https://t.me/${escapeHtml(tg)}"><div class="cl-rep-top"><span class="cl-rep-logo nam">${cfg.cover.logo?`<img src="${escapeHtml(cfg.cover.logo)}" alt="نمناک">`:`<b>ن</b>`}</span><div><h2>${escapeHtml(k.title)}</h2><p>${escapeHtml(k.text)}</p></div></div><span class="cl-rep-btn alt">${escapeHtml(k.cta)} <small>${escapeHtml(cfg.contact.telegram)}</small></span></a>
      </div>`;})()}
      <div class="cl-card"><h2>مشخصات انتشار</h2><ul>${classicList(cfg.reportage.specs)}</ul></div>
    </div>${classicFooter(6,"reportage")}`;

  classicEls.linkIntro.innerHTML=`
    ${classicHeader(cfg.linkIntro.eyebrow,cfg.linkIntro.title)}
    <div class="cl-linkintro">
      ${(cfg.linkIntro.sections||[]).map(s=>`<section class="cl-li-card">
        <div class="cl-li-badge">${classicLinkBadge(s)}</div>
        <h2>${escapeHtml(s.title)}</h2>
        <p>${escapeHtml(s.lead)}</p>
        <ul>${classicList(s.items)}</ul>
      </section>`).join("")}
    </div>${classicFooter(7,"linkIntro")}`;

  classicEls.backlinks.innerHTML=`
    ${classicHeader(cfg.backlinks.eyebrow,cfg.backlinks.title)}
    <div class="cl-backlink-cards">
      ${(cfg.backlinks.rows||[]).map(r=>`<section class="cl-bl-card ${/صفحه\s*اصلی/.test(String(r.place||""))?"trusted-link":""}">
        ${/صفحه\s*اصلی/.test(String(r.place||""))?'<em class="trust-stamp">پراعتبار</em>':""}
        <div class="cl-bl-code"><small>بک لینک</small><b>${escapeHtml(r.code||"-")}</b></div>
        <div class="cl-bl-place"><small>محل نمایش</small><strong>${escapeHtml(r.place)}</strong></div>
        <div class="cl-bl-foot"><div class="bl-badges"><span>${escapeHtml(r.follow)}</span><small>ماهانه</small></div><b>${escapeHtml(r.price)}</b></div>
      </section>`).join("")}
    </div>${classicFooter(8,"backlinks")}`;

  classicEls.adPlaces.innerHTML=`
    <div class="cl-adplaces">
      <div class="cl-li-badge">AD</div>
      <div class="cl-eyebrow">${escapeHtml(cfg.adPlaces.eyebrow)}</div>
      <h1>${escapeHtml(cfg.adPlaces.title)}</h1>
      <p>${escapeHtml(cfg.adPlaces.hint)} <span>↓</span></p>
      <a href="${escapeHtml(cfg.adPlaces.url)}" target="_blank" rel="noopener">${escapeHtml(cfg.adPlaces.text)}</a>
    </div>${classicFooter(9,"adPlaces")}`;

  classicEls.banners.innerHTML=`
    ${classicHeader(cfg.banners.eyebrow,cfg.banners.title)}
    <div class="cl-banner-cards">
      ${(cfg.banners.rows||[]).slice(0,4).map(r=>`<section class="cl-bn-card ${hasHighClickStamp(r.name)?"hot-click":""}">
        ${hasHighClickStamp(r.name)?'<em class="click-stamp">کلیک بسیار بالا</em>':""}
        <div class="cl-bn-name"><small>جایگاه</small><b>${escapeHtml(r.name)}</b></div>
        <div class="cl-bn-copy"><small>دسکتاپ</small><strong>${escapeHtml(r.desktop)}</strong></div>
        <div class="cl-bn-copy"><small>موبایل</small><strong>${escapeHtml(r.mobile)}</strong></div>
        <div class="cl-bn-price"><small>ماهانه</small><b>${escapeHtml(r.price)}</b></div>
      </section>`).join("")}
    </div><div class="cl-note banner-note-classic">${escapeHtml(cfg.banners.note||"برای جزئیات جایگاه‌ها، ابعاد بنر و نوع نمایش، در تلگرام پیام بدهید.")}</div>${classicFooter(10,"banners")}`;

  classicEls.banners2.innerHTML=`
    ${classicHeader(cfg.banners.eyebrow,cfg.banners.title2||"تعرفه همسان‌ها")}
    <div class="cl-banner-cards">
      ${(cfg.banners.rows||[]).slice(4).map(r=>`<section class="cl-bn-card ${hasHighClickStamp(r.name)?"hot-click":""}">
        ${hasHighClickStamp(r.name)?'<em class="click-stamp">کلیک بسیار بالا</em>':""}
        <div class="cl-bn-name"><small>جایگاه</small><b>${escapeHtml(r.name)}</b></div>
        <div class="cl-bn-copy"><small>دسکتاپ</small><strong>${escapeHtml(r.desktop)}</strong></div>
        <div class="cl-bn-copy"><small>موبایل</small><strong>${escapeHtml(r.mobile)}</strong></div>
        <div class="cl-bn-price"><small>ماهانه</small><b>${escapeHtml(r.price)}</b></div>
      </section>`).join("")}
    </div><div class="cl-note banner-note-classic">${escapeHtml(cfg.banners.note||"برای جزئیات جایگاه‌ها، ابعاد بنر و نوع نمایش، در تلگرام پیام بدهید.")}</div>${classicFooter(11,"banners")}`;

  classicEls.contact.innerHTML=`
    ${classicHeader(cfg.contact.eyebrow,cfg.contact.title,true)}
    <div class="cl-contact">
      <a href="mailto:${escapeHtml(cfg.contact.email)}">ایمیل <b>${escapeHtml(cfg.contact.email)}</b></a>
      <a href="https://t.me/${escapeHtml(String(cfg.contact.telegram).replace(/^.*t\.me\//i,"").replace(/^@/,""))}">تلگرام <b>${escapeHtml(cfg.contact.telegram)}</b></a>
      <a href="tel:${escapeHtml(String(cfg.contact.phone).replace(/[^\d+]/g,""))}">تماس <b>${escapeHtml(cfg.contact.phone)}</b></a>
      <a href="https://eitaa.com/${escapeHtml(String(cfg.contact.eitaa).replace(/^@/,""))}">ایتا <b>${escapeHtml(cfg.contact.eitaa)}</b></a>
    </div>${classicFooter(12,"contact")}`;

  classicEls.push.innerHTML=`
    ${classicHeader(cfg.push.eyebrow,cfg.push.title)}
    <div class="quality-stamp">ارزان و بسیار باکیفیت</div>
    <div class="cl-push">
      <section><h2>${escapeHtml(cfg.push.lead)}</h2><ul>${classicList(cfg.push.items)}</ul></section>
      <div><span>${escapeHtml(cfg.push.priceLabel)}</span><b>${escapeHtml(cfg.push.price)}</b></div>
    </div>${classicFooter(13,"push")}`;

  classicEls.packages.innerHTML=`
    ${classicHeader(cfg.packages.eyebrow,cfg.packages.title)}
    <div class="cl-package-grid">
      ${(cfg.packages.rows||[]).map(packageCard).join("")}
    </div><div class="cl-note package-note package-note-classic">${escapeHtml(cfg.packages.note||"برای دریافت پکیج اختصاصی متناسب با هدف کمپین، در تلگرام پیام بدهید.")}</div>${classicFooter(14,"packages")}`;
}
