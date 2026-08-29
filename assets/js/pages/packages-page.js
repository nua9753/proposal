"use strict";
const packagesEl=document.createElement("div");
packagesEl.className="cover packages-cover";
packagesEl.innerHTML=`
  <div class="frame" data-frame><i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i></div>
  <div class="pg">
    <div class="p-eyebrow" data-eyebrow></div>
    <h1 class="ptitle" data-title></h1>
    <div class="hr"></div>
    <div class="package-grid" data-packages></div>
    <div class="package-note" data-note></div>
    <div class="footer-meta" data-footer><div data-fl></div><div data-fr></div></div>
  </div>`;

function packageCard(p){
  return `<section class="package-card">
    <header><h2>${escapeHtml(p.title)}</h2><span>تخفیف ۱۷٪</span></header>
    <div class="package-items">
      ${(p.items||[]).map(([name,price])=>`<p><span>${escapeHtml(name)}</span><b>${escapeHtml(price)}</b></p>`).join("")}
    </div>
    <div class="package-summary">
      <p><span>جمع نرخ لیست</span><b>${escapeHtml(p.total)}</b></p>
      <p class="final"><span>قیمت پکیج</span><b>${escapeHtml(p.discount)}</b></p>
      <p><span>صرفه‌جویی مشتری</span><b>${escapeHtml(p.saving)}</b></p>
    </div>
  </section>`;
}

function renderPackages(node){
  const p=cfg.packages, Q=s=>node.querySelector(s);
  Q("[data-eyebrow]").textContent=p.eyebrow;
  Q("[data-title]").textContent=p.title;
  Q("[data-packages]").innerHTML=(p.rows||[]).map(packageCard).join("");
  Q("[data-note]").textContent=p.note||"برای دریافت پکیج اختصاصی متناسب با هدف کمپین، در تلگرام پیام بدهید.";
  Q("[data-frame]").style.opacity=p.showFrame?"1":"0";
  Q("[data-footer]").classList.toggle("hidden",!p.showFooter);
  Q("[data-fl]").textContent=p.fl;
  Q("[data-fr]").textContent=p.fr;
}
