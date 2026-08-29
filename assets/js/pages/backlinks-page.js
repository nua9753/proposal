"use strict";
const backlinksEl=document.createElement("div");
backlinksEl.className="cover backlinks-cover";
backlinksEl.innerHTML=`
  <div class="frame" data-frame><i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i></div>
  <div class="pg">
    <div class="p-eyebrow" data-eyebrow></div>
    <h1 class="ptitle" data-title></h1>
    <div class="hr"></div>
    <div class="backlink-list" data-rows></div>
    <div class="footer-meta" data-footer><div data-fl></div><div data-fr></div></div>
  </div>`;

function renderBacklinks(node){
  const b=cfg.backlinks, Q=s=>node.querySelector(s);
  Q("[data-eyebrow]").textContent=b.eyebrow;
  Q("[data-title]").textContent=b.title;
  Q("[data-rows]").innerHTML=(b.rows||[]).map(r=>`
    <section class="bl-card ${r.code?"":"continued"} ${/صفحه\s*اصلی/.test(String(r.place||""))?"trusted-link":""}">
      ${/صفحه\s*اصلی/.test(String(r.place||""))?'<em class="trust-stamp">پراعتبار</em>':""}
      <div class="bl-code"><small>بک لینک</small><b>${escapeHtml(r.code||"-")}</b></div>
      <div class="bl-place"><small>محل نمایش</small><strong>${escapeHtml(r.place)}</strong></div>
      <div class="bl-meta">
        <div class="bl-badges"><span>${escapeHtml(r.follow)}</span><small>ماهانه</small></div>
        <b>${escapeHtml(r.price)}</b>
      </div>
    </section>`).join("");
  Q("[data-frame]").style.opacity=b.showFrame?"1":"0";
  Q("[data-footer]").classList.toggle("hidden",!b.showFooter);
  Q("[data-fl]").textContent=b.fl;
  Q("[data-fr]").textContent=b.fr;
}
