"use strict";
function createBannersEl(part){
  const el=document.createElement("div");
  el.className="cover banners-cover";
  el.dataset.part=String(part);
  el.innerHTML=`
  <div class="frame" data-frame><i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i></div>
  <div class="pg">
    <div class="p-eyebrow" data-eyebrow></div>
    <h1 class="ptitle" data-title></h1>
    <div class="hr"></div>
    <div class="banner-list" data-rows></div>
    <div class="banner-note" data-note></div>
    <div class="footer-meta" data-footer><div data-fl></div><div data-fr></div></div>
  </div>`;
  return el;
}

const bannersEl=createBannersEl(1);
const banners2El=createBannersEl(2);

function hasHighClickStamp(name){
  return /(^|\s)(A|E)\b/i.test(String(name||""));
}

function renderBanners(node){
  const b=cfg.banners, Q=s=>node.querySelector(s);
  const part=Number(node.dataset.part||1);
  const rows=part===1?(b.rows||[]).slice(0,4):(b.rows||[]).slice(4);
  Q("[data-eyebrow]").textContent=b.eyebrow;
  Q("[data-title]").textContent=part===1?b.title:(b.title2||"تعرفه همسان‌ها");
  Q("[data-rows]").innerHTML=rows.map(r=>`
    <section class="bn-card ${hasHighClickStamp(r.name)?"hot-click":""}">
      ${hasHighClickStamp(r.name)?'<em class="click-stamp">کلیک بسیار بالا</em>':""}
      <div class="bn-name"><small>جایگاه</small><b>${escapeHtml(r.name)}</b></div>
      <div class="bn-screen desktop"><small>دسکتاپ</small><strong>${escapeHtml(r.desktop)}</strong></div>
      <div class="bn-screen mobile"><small>موبایل</small><strong>${escapeHtml(r.mobile)}</strong></div>
      <div class="bn-price"><small>ماهانه</small><b>${escapeHtml(r.price)}</b></div>
    </section>`).join("");
  Q("[data-note]").textContent=b.note||"برای جزئیات جایگاه‌ها، ابعاد بنر و نوع نمایش، در تلگرام پیام بدهید.";
  Q("[data-frame]").style.opacity=b.showFrame?"1":"0";
  Q("[data-footer]").classList.toggle("hidden",!b.showFooter);
  Q("[data-fl]").textContent=b.fl;
  Q("[data-fr]").textContent=part===1?b.fr:(b.fr2||"صفحه ۱۱ از ۱۴");
}
