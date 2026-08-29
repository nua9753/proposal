"use strict";
const pushEl=document.createElement("div");
pushEl.className="cover push-cover";
pushEl.innerHTML=`
  <div class="frame" data-frame><i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i></div>
  <div class="pg">
    <div class="quality-stamp">ارزان و بسیار باکیفیت</div>
    <div class="p-eyebrow" data-eyebrow></div>
    <h1 class="ptitle" data-title></h1>
    <div class="hr"></div>
    <section class="push-hero">
      <div class="push-mark">PUSH</div>
      <p data-lead></p>
    </section>
    <div class="push-grid" data-items></div>
    <section class="push-price">
      <span data-price-label></span>
      <b data-price></b>
    </section>
    <div class="footer-meta" data-footer><div data-fl></div><div data-fr></div></div>
  </div>`;

function renderPush(node){
  const p=cfg.push, Q=s=>node.querySelector(s);
  Q("[data-eyebrow]").textContent=p.eyebrow;
  Q("[data-title]").textContent=p.title;
  Q("[data-lead]").textContent=p.lead;
  Q("[data-items]").innerHTML=(p.items||[]).map((x,i)=>`<div><b>${toFa(i+1)}</b><span>${escapeHtml(x)}</span></div>`).join("");
  Q("[data-price-label]").textContent=p.priceLabel;
  Q("[data-price]").textContent=p.price;
  Q("[data-frame]").style.opacity=p.showFrame?"1":"0";
  Q("[data-footer]").classList.toggle("hidden",!p.showFooter);
  Q("[data-fl]").textContent=p.fl;
  Q("[data-fr]").textContent=p.fr;
}
