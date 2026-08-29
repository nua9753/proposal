"use strict";
const coverEl=document.createElement("div");
  coverEl.className="cover main-cover";
  coverEl.innerHTML=`
    <div class="frame" data-frame><i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i></div>
    <div class="cover-inner">
      <div class="logo-wrap"><div class="halo" data-halo></div><div class="logo" data-logo></div></div>
      <div class="eyebrow" data-eyebrow></div>
      <h1 class="title" data-title></h1>
      <p class="subtitle" data-subtitle></p>
      <div class="divider"><span></span><span class="orn">✦</span><span></span></div>
    </div>
    <div class="footer-meta" data-footer><div data-date></div><div data-version></div></div>`;


function renderCover(node,animate){
    const c=cfg.cover, Q=s=>node.querySelector(s);
    Q("[data-eyebrow]").textContent=c.eyebrow; Q("[data-eyebrow]").style.display=c.eyebrow.trim()?"":"none";
    Q("[data-title]").textContent=c.title;
    Q("[data-subtitle]").textContent=c.subtitle; Q("[data-subtitle]").style.display=c.subtitle.trim()?"":"none";
    Q("[data-date]").textContent=c.date; Q("[data-version]").textContent=c.version;
    Q("[data-footer]").classList.toggle("hidden",!c.showFooter);
    Q("[data-frame]").style.opacity=c.showFrame?"1":"0";
    Q("[data-halo]").style.opacity=c.showHalo?"1":"0";
    Q("[data-logo]").innerHTML=c.logo?`<img src="${c.logo}" alt="logo">`:`<span class="mono">ن</span>`;
  }
  function applyCoverVars(){
    const root=document.documentElement;
    root.style.setProperty("--logo-size",cfg.cover.logoSize+"px");
    root.style.setProperty("--logo-bg",cfg.cover.logoBg&&cfg.cover.logoBg.trim()?cfg.cover.logoBg.trim():"rgba(255,255,255,.045)");
    root.style.setProperty("--title-scale",cfg.cover.titleScale);
  }

