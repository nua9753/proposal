"use strict";
const reportageEl=document.createElement("div");
reportageEl.className="cover reportage-cover";
reportageEl.innerHTML=`
  <div class="frame" data-frame><i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i></div>
  <div class="pg">
    <div class="p-eyebrow" data-eyebrow></div>
    <div class="reportage-head">
      <div>
        <h1 class="ptitle" data-title></h1>
        <p class="reportage-sub">دو مدل انتشار برای کمپین‌های محتوایی و افزایش اعتبار برند</p>
      </div>
      <div class="reportage-pill">رپورتاژ آگهی</div>
    </div>
    <div class="hr"></div>
    <div class="reportage-layout">
      <div class="reportage-plans" data-plans></div>
      <div class="reportage-specs" data-specs></div>
    </div>
    <div class="footer-meta" data-footer><div data-fl></div><div data-fr></div></div>
  </div>`;

function renderReportage(node){
  const r=cfg.reportage, Q=s=>node.querySelector(s);
  Q("[data-eyebrow]").textContent=r.eyebrow;
  Q("[data-title]").textContent=r.title;
  Q("[data-plans]").innerHTML=(r.plans||[]).map((p,idx)=>`
    <section class="reportage-plan ${idx===1?"featured":""}">
      <div class="reportage-price"><del>${escapeHtml(p.oldPrice)}</del><b>${escapeHtml(p.price)}</b><span>${escapeHtml(p.discount)}</span></div>
      <div class="reportage-desc">${escapeHtml(p.title).replace(/\n/g,"<br>")}</div>
    </section>`).join("");
  Q("[data-specs]").innerHTML=(r.specs||[]).map(s=>`<div class="reportage-spec">${escapeHtml(s)}</div>`).join("");
  Q("[data-frame]").style.opacity=r.showFrame?"1":"0";
  Q("[data-footer]").classList.toggle("hidden",!r.showFooter);
  Q("[data-fl]").textContent=r.fl;
  Q("[data-fr]").textContent=r.fr;
}
