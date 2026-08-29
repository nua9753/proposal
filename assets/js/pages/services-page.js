"use strict";
const servicesEl=document.createElement("div");
servicesEl.className="cover services-cover";
servicesEl.innerHTML=`
  <div class="frame" data-frame><i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i></div>
  <div class="pg">
    <div class="p-eyebrow" data-eyebrow></div>
    <div class="services-head">
      <h1 class="ptitle" data-title></h1>
    </div>
    <div class="hr"></div>
    <div class="services-tree">
      <div class="tree-root">
        <div class="tree-root-label" data-root-label></div>
      </div>
      <div class="tree-branches" data-groups></div>
    </div>
    <div class="services-note">
      <span data-note></span>
    </div>
    <div class="footer-meta" data-footer><div data-fl></div><div data-fr></div></div>
  </div>`;

function renderServices(node){
  const v=cfg.services, Q=s=>node.querySelector(s);
  Q("[data-eyebrow]").textContent=v.eyebrow;
  Q("[data-title]").textContent=v.title;
  Q("[data-root-label]").textContent=v.rootLabel||"خدمات نمناک";
  Q("[data-groups]").innerHTML=(v.groups||[]).map(g=>`
    <section class="tree-group ${escapeHtml(g.k||"")}">
      <h2>${escapeHtml(g.t)}</h2>
      <div class="tree-items">${(g.items||[]).filter(Boolean).map(item=>`<span>${escapeHtml(item)}</span>`).join("")}</div>
    </section>`).join("");
  Q("[data-note]").textContent=v.note;
  Q("[data-frame]").style.opacity=v.showFrame?"1":"0";
  Q("[data-footer]").classList.toggle("hidden",!v.showFooter);
  Q("[data-fl]").textContent=v.fl;
  Q("[data-fr]").textContent=v.fr;
}
