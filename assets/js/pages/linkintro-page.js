"use strict";
const linkIntroEl=document.createElement("div");
linkIntroEl.className="cover linkintro-cover";
linkIntroEl.innerHTML=`
  <div class="frame" data-frame><i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i></div>
  <div class="pg">
    <div class="p-eyebrow" data-eyebrow></div>
    <h1 class="ptitle" data-title></h1>
    <div class="hr"></div>
    <div class="linkintro-grid" data-sections></div>
    <div class="footer-meta" data-footer><div data-fl></div><div data-fr></div></div>
  </div>`;

function renderLinkIntro(node){
  const x=cfg.linkIntro, Q=s=>node.querySelector(s);
  const badge=s=>s.k==="reportage"?"AD":s.k==="promax"?"PX":"BL";
  Q("[data-eyebrow]").textContent=x.eyebrow;
  Q("[data-title]").textContent=x.title;
  Q("[data-sections]").innerHTML=(x.sections||[]).map(s=>`
    <section class="li-card ${escapeHtml(s.k||"")}">
      <div class="li-badge">${badge(s)}</div>
      <div>
        <h2>${escapeHtml(s.title)}</h2>
        <p>${escapeHtml(s.lead)}</p>
      </div>
      <div class="li-items">${(s.items||[]).map(item=>`<span>${escapeHtml(item)}</span>`).join("")}</div>
    </section>`).join("");
  Q("[data-frame]").style.opacity=x.showFrame?"1":"0";
  Q("[data-footer]").classList.toggle("hidden",!x.showFooter);
  Q("[data-fl]").textContent=x.fl;
  Q("[data-fr]").textContent=x.fr;
}
