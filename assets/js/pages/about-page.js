"use strict";
const aboutEl=document.createElement("div");
aboutEl.className="cover about-cover";
aboutEl.innerHTML=`
  <div class="frame" data-frame><i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i></div>
  <div class="pg">
    <div class="p-eyebrow" data-eyebrow></div>
    <h1 class="ptitle" data-title></h1>
    <div class="hr"></div>
    <div class="about-layout">
      <div class="about-copy" data-body></div>
      <div class="about-facts" data-facts></div>
    </div>
    <div class="footer-meta" data-footer><div data-fl></div><div data-fr></div></div>
  </div>`;

function renderAbout(node){
  const a=cfg.about, Q=s=>node.querySelector(s);
  Q("[data-eyebrow]").textContent=a.eyebrow;
  Q("[data-title]").textContent=a.title;
  Q("[data-body]").innerHTML=String(a.body||"").split(/\n+/).filter(Boolean).map(p=>`<p>${escapeHtml(p)}</p>`).join("");
  Q("[data-facts]").innerHTML=(a.facts||[]).map(f=>`<div class="about-fact"><b>${escapeHtml(f.n)}</b><span>${escapeHtml(f.d)}</span></div>`).join("");
  Q("[data-frame]").style.opacity=a.showFrame?"1":"0";
  Q("[data-footer]").classList.toggle("hidden",!a.showFooter);
  Q("[data-fl]").textContent=a.fl;
  Q("[data-fr]").textContent=a.fr;
}
