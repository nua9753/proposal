"use strict";
const siteEl=document.createElement("div");
  siteEl.className="cover site-cover";
  siteEl.innerHTML=`
    <div class="frame" data-frame><i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i></div>
    <div class="pg">
      <div class="p-eyebrow" data-eyebrow></div>
      <h1 class="ptitle" data-title></h1>
      <div class="hr"></div>
      <div class="sections">
        <div><div class="sec-label">شاخص‌های کلیدی</div>
          <div class="kpis">
            <div class="kpi num"><div class="pvbig" data-users></div><div class="klbl" data-userslabel></div></div>
            <div class="kpi num"><div class="pvbig" data-pv></div><div class="klbl" data-pvlabel></div></div>
            <div class="kpi num"><div class="pvbig" data-articles></div><div class="klbl" data-articleslabel></div></div>
          </div></div>
        <div><div class="sec-label">اعتبار دامنه</div>
          <div class="kpis">
            <div class="kpi"><div class="gauge"><svg width="84" height="84" viewBox="0 0 84 84">
              <circle class="gtrack" cx="42" cy="42" r="34" fill="none" stroke-width="9"/>
              <circle class="garc" data-dr cx="42" cy="42" r="34" stroke-width="9"/></svg>
              <div class="gctr" data-drbig></div></div><div class="klbl" data-drlabel></div></div>
            <div class="kpi"><div class="gauge"><svg width="84" height="84" viewBox="0 0 84 84">
              <circle class="gtrack" cx="42" cy="42" r="34" fill="none" stroke-width="9"/>
              <circle class="garc" data-da cx="42" cy="42" r="34" stroke-width="9"/></svg>
              <div class="gctr" data-dabig></div></div><div class="klbl" data-dalabel></div></div>
          </div></div>
        <div><div class="sec-label">سهم دستگاه</div>
          <div class="device">
            <div class="dev-cards">
              <div class="dev-card mobile-card"><span data-mlabel></span><b data-mpc></b></div>
              <div class="dev-card desktop-card"><span data-dlabel></span><b data-dpc></b></div>
            </div>
            <div class="dev-bar"><span class="seg-m" data-mseg></span><span class="seg-d" data-dseg></span></div>
            <div class="dev-legend">
              <span class="leg-row"><span class="sw" style="background:var(--accent)"></span><span class="nm" data-mlabel-legend></span></span>
              <span class="leg-row"><span class="sw" style="background:var(--sec)"></span><span class="nm" data-dlabel-legend></span></span>
            </div>
          </div></div>
        <div><div class="sec-label">سهم دسته‌بندی محتوا</div><div class="catgrid" data-cats></div></div>
      </div>
      <div class="footer-meta" data-footer><div data-fl></div><div data-fr></div></div>`;


const RG=34, CG=2*Math.PI*RG;
  function renderSite(node,animate){
    const w=cfg.site, Q=x=>node.querySelector(x);
    Q("[data-eyebrow]").textContent=w.eyebrow; Q("[data-title]").textContent=w.title;
    Q("[data-frame]").style.opacity=w.showFrame?"1":"0";
    Q("[data-footer]").classList.toggle("hidden",!w.showFooter);
    Q("[data-fl]").textContent=w.fl; Q("[data-fr]").textContent=w.fr;
    Q("[data-users]").textContent=w.users; Q("[data-userslabel]").textContent=w.usersLabel;
    Q("[data-pv]").textContent=w.pv; Q("[data-pvlabel]").textContent=w.pvLabel;
    Q("[data-articles]").textContent=w.articles; Q("[data-articleslabel]").textContent=w.articlesLabel;
    Q("[data-drbig]").textContent=toFa(w.dr); Q("[data-drlabel]").textContent=w.drLabel;
    Q("[data-dabig]").textContent=toFa(w.da); Q("[data-dalabel]").textContent=w.daLabel;
    const setG=(sel,val)=>{const arc=Q(sel);const len=CG*Math.max(0,Math.min(100,val))/100;
      const apply=()=>arc.style.strokeDasharray=`${len} ${CG-len}`;
      if(animate){arc.style.strokeDasharray=`0 ${CG}`;requestAnimationFrame(()=>requestAnimationFrame(apply));}else apply();};
    setG("[data-dr]",w.dr); setG("[data-da]",w.da);
    // device split
    const mob=Math.max(0,Math.min(100,w.mobile)), dsk=100-mob;
    Q("[data-mlabel]").textContent=w.mobileLabel; Q("[data-dlabel]").textContent=w.desktopLabel;
    Q("[data-mlabel-legend]").textContent=w.mobileLabel; Q("[data-dlabel-legend]").textContent=w.desktopLabel;
    Q("[data-mpc]").textContent=toFa(mob)+"٪"; Q("[data-dpc]").textContent=toFa(dsk)+"٪";
    const ms=Q("[data-mseg]"), ds=Q("[data-dseg]");
    const setDev=()=>{ms.style.width=mob+"%"; ds.style.width=dsk+"%";};
    if(animate){ms.style.width="0%";ds.style.width="0%";requestAnimationFrame(()=>requestAnimationFrame(setDev));}else setDev();
    // categories
    const cx=Q("[data-cats]");cx.innerHTML="";const sorted=[...w.cats].sort((a,b)=>(+b.v||0)-(+a.v||0));
    const cmax=Math.max(1,...sorted.map(c=>+c.v||0));
    sorted.forEach(c=>{const row=document.createElement("div");row.className="cat";
      row.innerHTML=`<div class="cat-head"><span class="cat-name">${escapeHtml(c.l)}</span><span class="cat-pc">${toFa(c.v)}٪</span></div><div class="cat-track"><span class="cat-fill"></span></div>`;
      cx.appendChild(row);const fill=row.querySelector(".cat-fill");const wd=((+c.v||0)/cmax*100)+"%";
      if(animate)requestAnimationFrame(()=>requestAnimationFrame(()=>fill.style.width=wd));else fill.style.width=wd;});
  }

