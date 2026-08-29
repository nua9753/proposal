"use strict";
const adPlacesEl=document.createElement("div");
adPlacesEl.className="cover adplaces-cover";
adPlacesEl.innerHTML=`
  <div class="frame" data-frame><i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i></div>
  <div class="pg adplaces-pg">
    <div class="adplaces-center">
      <div class="adplaces-mark">AD</div>
      <div>
        <div class="p-eyebrow" data-eyebrow></div>
        <h1 class="ptitle" data-title></h1>
      </div>
      <div class="adplaces-hint"><span data-hint></span><i aria-hidden="true">↓</i></div>
      <a class="adplaces-link" data-link target="_blank" rel="noopener">
        <span data-text></span>
        <i aria-hidden="true">↗</i>
      </a>
    </div>
    <div class="footer-meta" data-footer><div data-fl></div><div data-fr></div></div>
  </div>`;

function renderAdPlaces(node){
  const a=cfg.adPlaces, Q=s=>node.querySelector(s);
  Q("[data-eyebrow]").textContent=a.eyebrow;
  Q("[data-title]").textContent=a.title;
  Q("[data-hint]").textContent=a.hint;
  Q("[data-text]").textContent=a.text;
  Q("[data-link]").href=a.url;
  Q("[data-frame]").style.opacity=a.showFrame?"1":"0";
  Q("[data-footer]").classList.toggle("hidden",!a.showFooter);
  Q("[data-fl]").textContent=a.fl;
  Q("[data-fr]").textContent=a.fr;
}
