"use strict";
const statsEl=document.createElement("div");
  statsEl.className="cover stats-cover";
  statsEl.innerHTML=`
    <div class="frame" data-frame><i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i></div>
    <div class="pg">
      <div class="p-eyebrow" data-eyebrow></div>
      <h1 class="ptitle" data-title></h1>
      <p class="ptotal" data-total></p>
      <div class="hr"></div>
      <div class="stats-combo">
        <section class="combo-block gender-block"><div class="sec-label">ترکیب جنسیتی</div>
          <div class="gender">
            <div class="donut"><svg width="116" height="116" viewBox="0 0 116 116">
              <circle class="ring-bg" cx="58" cy="58" r="47" fill="none" stroke-width="13"/>
              <circle class="arc" data-arcf cx="58" cy="58" r="47" stroke-width="13"/>
              <circle class="arc" data-arcm cx="58" cy="58" r="47" stroke-width="13"/></svg>
              <div class="ctr"><div><div class="big" data-dbig></div><div class="sm" data-dsm></div></div></div></div>
            <div class="legend" data-legend></div>
          </div></section>
        <section class="combo-block kpi-block"><div class="sec-label">شاخص‌های کلیدی وبسایت</div>
          <div class="kpis compact">
            <div class="kpi num"><div class="pvbig" data-users></div><div class="klbl" data-userslabel></div></div>
            <div class="kpi num"><div class="pvbig" data-pv></div><div class="klbl" data-pvlabel></div></div>
            <div class="kpi num"><div class="pvbig" data-articles></div><div class="klbl" data-articleslabel></div></div>
          </div></section>
        <section class="combo-block age-block"><div class="sec-label" data-age-title></div><div class="agebars" data-ages></div></section>
        <section class="combo-block authority-block"><div class="sec-label">اعتبار دامنه</div>
          <div class="kpis gauges">
            <div class="kpi"><div class="gauge"><svg width="84" height="84" viewBox="0 0 84 84">
              <circle class="gtrack" cx="42" cy="42" r="34" fill="none" stroke-width="9"/>
              <circle class="garc" data-dr cx="42" cy="42" r="34" stroke-width="9"/></svg>
              <div class="gctr" data-drbig></div></div><div class="klbl" data-drlabel></div></div>
            <div class="kpi"><div class="gauge"><svg width="84" height="84" viewBox="0 0 84 84">
              <circle class="gtrack" cx="42" cy="42" r="34" fill="none" stroke-width="9"/>
              <circle class="garc" data-da cx="42" cy="42" r="34" stroke-width="9"/></svg>
              <div class="gctr" data-dabig></div></div><div class="klbl" data-dalabel></div></div>
          </div></section>
        <section class="combo-block city-block"><div class="sec-label" data-city-title></div><div class="cities" data-cities></div></section>
        <section class="combo-block device-block"><div class="sec-label">سهم دستگاه</div>
          <div class="device">
            <div class="dev-cards">
              <div class="dev-card mobile-card"><span data-mlabel></span><b data-mpc></b></div>
              <div class="dev-card desktop-card"><span data-dlabel></span><b data-dpc></b></div>
            </div>
            <div class="dev-bar"><span class="seg-m" data-mseg></span><span class="seg-d" data-dseg></span></div>
          </div></section>
        <section class="combo-block cats-block"><div class="sec-label">دسته‌بندی محتوا</div><div class="catgrid" data-cats></div></section>
      </div>
      <div class="footer-meta" data-footer><div data-fl></div><div data-fr></div></div>`;


const RAD=47, C=2*Math.PI*RAD, STAT_RG=34, STAT_CG=2*Math.PI*STAT_RG;
function renderStats(node,animate){
    const s=cfg.stats, w=cfg.site, Q=x=>node.querySelector(x);
    Q("[data-eyebrow]").textContent=s.eyebrow; Q("[data-title]").textContent=s.title;
    Q("[data-age-title]").textContent=s.ageTitle||"توزیع سنی کاربران";
    Q("[data-city-title]").textContent=s.cityTitle||"پراکندگی شهری";
    const tot=Q("[data-total]"); tot.innerHTML=fmtTotal(s.total); tot.style.display=s.showTotal?"":"none";
    Q("[data-frame]").style.opacity=s.showFrame?"1":"0";
    Q("[data-footer]").classList.toggle("hidden",!s.showFooter);
    Q("[data-fl]").textContent=s.fl; Q("[data-fr]").textContent=s.fr;
    const f=Math.max(0,Math.min(100,s.female)),m=100-f;
    Q("[data-dbig]").textContent=toFa(f)+"٪"; Q("[data-dsm]").textContent=s.flabel;
    const aF=Q("[data-arcf]"),aM=Q("[data-arcm]");
    aF.style.stroke="var(--accent)"; aM.style.stroke="var(--sec)";
    const fl=C*f/100,ml=C*m/100,gap=(f>0&&m>0)?2:0;
    aM.style.strokeDashoffset=`${-fl}`;
    const setF=()=>{aF.style.strokeDasharray=`${Math.max(0,fl-gap)} ${C-Math.max(0,fl-gap)}`;aM.style.strokeDasharray=`${Math.max(0,ml-gap)} ${C-Math.max(0,ml-gap)}`;};
    if(animate){aF.style.strokeDasharray=`0 ${C}`;aM.style.strokeDasharray=`0 ${C}`;requestAnimationFrame(()=>requestAnimationFrame(setF));}else setF();
    Q("[data-legend]").innerHTML=
      `<div class="leg-row"><span class="sw" style="background:var(--accent)"></span><span class="nm">${escapeHtml(s.flabel)}</span><span class="pc">${toFa(f)}٪</span></div>`+
      `<div class="leg-row"><span class="sw" style="background:var(--sec)"></span><span class="nm">${escapeHtml(s.mlabel)}</span><span class="pc">${toFa(m)}٪</span></div>`;
    const ax=Q("[data-ages]");ax.innerHTML="";const amax=Math.max(1,...s.ages.map(a=>+a.v||0));
    s.ages.forEach(a=>{const col=document.createElement("div");col.className="agecol";
      col.innerHTML=`<div class="val">${toFa(a.v)}٪</div><div class="bar"></div><div class="lbl">${escapeHtml(a.l)}</div>`;
      ax.appendChild(col);const bar=col.querySelector(".bar");const h=((+a.v||0)/amax*100)+"%";
      if(animate)requestAnimationFrame(()=>requestAnimationFrame(()=>bar.style.height=h));else bar.style.height=h;});
    const cx=Q("[data-cities]");cx.innerHTML="";const sorted=[...s.cities].sort((a,b)=>(+b.v||0)-(+a.v||0));
    const cmax=Math.max(1,...sorted.map(c=>+c.v||0));
    sorted.forEach(c=>{const row=document.createElement("div");row.className="city";
      row.innerHTML=`<span class="nm">${escapeHtml(c.l)}</span><span class="track"><span class="fill"></span></span><span class="pc">${toFa(c.v)}٪</span>`;
      cx.appendChild(row);const fill=row.querySelector(".fill");const w=((+c.v||0)/cmax*100)+"%";
      if(animate)requestAnimationFrame(()=>requestAnimationFrame(()=>fill.style.width=w));else fill.style.width=w;});
    Q("[data-users]").textContent=w.users; Q("[data-userslabel]").textContent=w.usersLabel;
    Q("[data-pv]").textContent=w.pv; Q("[data-pvlabel]").textContent=w.pvLabel;
    Q("[data-articles]").textContent=w.articles; Q("[data-articleslabel]").textContent=w.articlesLabel;
    Q("[data-drbig]").textContent=toFa(w.dr); Q("[data-drlabel]").textContent=w.drLabel;
    Q("[data-dabig]").textContent=toFa(w.da); Q("[data-dalabel]").textContent=w.daLabel;
    const setG=(sel,val)=>{const arc=Q(sel);const len=STAT_CG*Math.max(0,Math.min(100,val))/100;
      const apply=()=>arc.style.strokeDasharray=`${len} ${STAT_CG-len}`;
      if(animate){arc.style.strokeDasharray=`0 ${STAT_CG}`;requestAnimationFrame(()=>requestAnimationFrame(apply));}else apply();};
    setG("[data-dr]",w.dr); setG("[data-da]",w.da);
    const mob=Math.max(0,Math.min(100,w.mobile)), dsk=100-mob;
    Q("[data-mlabel]").textContent=w.mobileLabel; Q("[data-dlabel]").textContent=w.desktopLabel;
    Q("[data-mpc]").textContent=toFa(mob)+"٪"; Q("[data-dpc]").textContent=toFa(dsk)+"٪";
    const ms=Q("[data-mseg]"), ds=Q("[data-dseg]");
    const setDev=()=>{ms.style.width=mob+"%"; ds.style.width=dsk+"%";};
    if(animate){ms.style.width="0%";ds.style.width="0%";requestAnimationFrame(()=>requestAnimationFrame(setDev));}else setDev();
    const catBox=Q("[data-cats]");catBox.innerHTML="";const cats=[...w.cats].sort((a,b)=>(+b.v||0)-(+a.v||0)).slice(0,6);
    const catMax=Math.max(1,...cats.map(c=>+c.v||0));
    cats.forEach(c=>{const row=document.createElement("div");row.className="cat";
      row.innerHTML=`<div class="cat-head"><span class="cat-name">${escapeHtml(c.l)}</span><span class="cat-pc">${toFa(c.v)}٪</span></div><div class="cat-track"><span class="cat-fill"></span></div>`;
      catBox.appendChild(row);const fill=row.querySelector(".cat-fill");const wd=((+c.v||0)/catMax*100)+"%";
      if(animate)requestAnimationFrame(()=>requestAnimationFrame(()=>fill.style.width=wd));else fill.style.width=wd;});
  }

