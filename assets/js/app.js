(function(){
  "use strict";
const root=document.documentElement;
  const showStage=document.getElementById("showStage");
  const previewStage=document.getElementById("previewStage");

function applyTheme(){
    const t=THEMES[cfg.theme]||THEMES.brass;
    root.style.setProperty("--bg1",t.bg1);root.style.setProperty("--bg2",t.bg2);root.style.setProperty("--bg3",t.bg3);
    root.style.setProperty("--text",t.text);root.style.setProperty("--muted",t.muted);root.style.setProperty("--sec",t.sec);
    const acc=cfg.accent||t.accent;
    root.style.setProperty("--accent",acc);
    root.style.setProperty("--accent-soft",cfg.accent?acc:t.accentSoft);
    root.style.setProperty("--frame",cfg.accent?hexA(acc,.42):t.frame);
    root.style.setProperty("--halo",cfg.accent?hexA(acc,.20):t.halo);
  }

  function localizeRenderedPages(){
    [coverEl,statsEl,siteEl,aboutEl,servicesEl,reportageEl,linkIntroEl,backlinksEl,adPlacesEl,bannersEl,banners2El,contactEl,pushEl,packagesEl].forEach(localizeDigitsIn);
    Object.values(classicEls).forEach(localizeDigitsIn);
    Object.values(formalEls).forEach(localizeDigitsIn);
  }

  function renderAll(animate){applyTheme();applyCoverVars();renderCover(coverEl,animate);renderStats(statsEl,animate);renderSite(siteEl,animate);renderAbout(aboutEl,animate);renderServices(servicesEl,animate);renderReportage(reportageEl,animate);renderLinkIntro(linkIntroEl,animate);renderBacklinks(backlinksEl,animate);renderAdPlaces(adPlacesEl,animate);renderBanners(bannersEl,animate);renderBanners(banners2El,animate);renderContact(contactEl,animate);renderPush(pushEl,animate);renderPackages(packagesEl,animate);renderClassicAll();renderFormalAll();localizeRenderedPages();applyPageNumbers();}

  /* ---- state & mounting ---- */
  let currentTab="show3", currentPage="cover";
  const EDIT_PAGES=["cover","about","stats","site","services","reportage","linkIntro","backlinks","adPlaces","banners","banners2","contact","push","packages"];
  const PAGES=["cover","about","stats","services","reportage","backlinks","adPlaces","banners","banners2","push","contact","linkIntro","packages"];
  const PAGE_LABELS={cover:"کاور",about:"درباره ما",stats:"آمار و دموگرافیک",site:"آمار و اعتبار وبسایت",services:"خدمات ما",reportage:"رپورتاژ",linkIntro:"بک‌لینک و پرومکس",backlinks:"بک لینک‌ها",adPlaces:"جزئیات جایگاه‌ها",banners:"بنرها",banners2:"همسان‌ها",contact:"اطلاعات ما",push:"پوش نوتیفیکیشن",packages:"پکیج‌ها"};
  function normalizedPageOrder(){
    const saved=Array.isArray(cfg.pageOrder)?cfg.pageOrder:[];
    const unique=saved.filter((p,i)=>PAGES.includes(p)&&saved.indexOf(p)===i);
    PAGES.forEach(p=>{if(!unique.includes(p))unique.push(p);});
    cfg.pageOrder=unique;
    return unique;
  }
  function pageEnabledMap(){
    cfg.pageEnabled=Object.assign({},DEFAULTS.pageEnabled,cfg.pageEnabled||{});
    return cfg.pageEnabled;
  }
  function activePageOrder(){
    const enabled=pageEnabledMap();
    return normalizedPageOrder().filter(p=>enabled[p]!==false);
  }
  function nodeFor(p){return p==="cover"?coverEl:p==="stats"||p==="site"?statsEl:p==="about"?aboutEl:p==="services"?servicesEl:p==="reportage"?reportageEl:p==="linkIntro"?linkIntroEl:p==="backlinks"?backlinksEl:p==="adPlaces"?adPlacesEl:p==="banners"?bannersEl:p==="banners2"?banners2El:p==="push"?pushEl:p==="packages"?packagesEl:contactEl;}
  function applyPageNumbers(){
    const order=activePageOrder();
    order.forEach((p,i)=>{
      const text=`صفحه ${toFa(i+1)} از ${toFa(order.length)}`;
      const dark=nodeFor(p).querySelector("[data-fr]");
      if(dark)dark.textContent=text;
      const cl=classicEls[p]&&classicEls[p].querySelector(".cl-footer span:last-child");
      if(cl)cl.textContent=text;
      const f4=formalEls[p]&&formalEls[p].querySelector(".f4-foot span:last-child");
      if(f4)f4.textContent=text;
    });
  }
  const slotCover=document.getElementById("slotCover");
  const slotStats=document.getElementById("slotStats");
  const slotSite=document.getElementById("slotSite");
  const slotAbout=document.getElementById("slotAbout");
  const slotServices=document.getElementById("slotServices");
  const slotReportage=document.getElementById("slotReportage");
  const slotLinkIntro=document.getElementById("slotLinkIntro");
  const slotBacklinks=document.getElementById("slotBacklinks");
  const slotAdPlaces=document.getElementById("slotAdPlaces");
  const slotBanners=document.getElementById("slotBanners");
  const slotBanners2=document.getElementById("slotBanners2");
  const slotContact=document.getElementById("slotContact");
  const slotPush=document.getElementById("slotPush");
  const slotPackages=document.getElementById("slotPackages");
  const showStage2=document.getElementById("showStage2");
  const slot2Cover=document.getElementById("slot2Cover");
  const slot2Stats=document.getElementById("slot2Stats");
  const slot2Site=document.getElementById("slot2Site");
  const slot2About=document.getElementById("slot2About");
  const slot2Services=document.getElementById("slot2Services");
  const slot2Reportage=document.getElementById("slot2Reportage");
  const slot2LinkIntro=document.getElementById("slot2LinkIntro");
  const slot2Backlinks=document.getElementById("slot2Backlinks");
  const slot2AdPlaces=document.getElementById("slot2AdPlaces");
  const slot2Banners=document.getElementById("slot2Banners");
  const slot2Banners2=document.getElementById("slot2Banners2");
  const slot2Contact=document.getElementById("slot2Contact");
  const slot2Push=document.getElementById("slot2Push");
  const slot2Packages=document.getElementById("slot2Packages");
  const showStage3=document.getElementById("showStage3");
  const slot3Cover=document.getElementById("slot3Cover");
  const slot3About=document.getElementById("slot3About");
  const slot3Stats=document.getElementById("slot3Stats");
  const slot3Site=document.getElementById("slot3Site");
  const slot3Services=document.getElementById("slot3Services");
  const slot3Reportage=document.getElementById("slot3Reportage");
  const slot3LinkIntro=document.getElementById("slot3LinkIntro");
  const slot3Backlinks=document.getElementById("slot3Backlinks");
  const slot3AdPlaces=document.getElementById("slot3AdPlaces");
  const slot3Banners=document.getElementById("slot3Banners");
  const slot3Banners2=document.getElementById("slot3Banners2");
  const slot3Contact=document.getElementById("slot3Contact");
  const slot3Push=document.getElementById("slot3Push");
  const slot3Packages=document.getElementById("slot3Packages");
  const showStage4=document.getElementById("showStage4");
  const slot4Cover=document.getElementById("slot4Cover");
  const slot4About=document.getElementById("slot4About");
  const slot4Stats=document.getElementById("slot4Stats");
  const slot4Site=document.getElementById("slot4Site");
  const slot4Services=document.getElementById("slot4Services");
  const slot4Reportage=document.getElementById("slot4Reportage");
  const slot4LinkIntro=document.getElementById("slot4LinkIntro");
  const slot4Backlinks=document.getElementById("slot4Backlinks");
  const slot4AdPlaces=document.getElementById("slot4AdPlaces");
  const slot4Banners=document.getElementById("slot4Banners");
  const slot4Banners2=document.getElementById("slot4Banners2");
  const slot4Contact=document.getElementById("slot4Contact");
  const slot4Push=document.getElementById("slot4Push");
  const slot4Packages=document.getElementById("slot4Packages");
  const darkSlots=[slotCover,slotAbout,slotStats,slotSite,slotServices,slotReportage,slotLinkIntro,slotBacklinks,slotAdPlaces,slotBanners,slotBanners2,slotContact,slotPush,slotPackages];
  const wideSlots=[slot2Cover,slot2About,slot2Stats,slot2Site,slot2Services,slot2Reportage,slot2LinkIntro,slot2Backlinks,slot2AdPlaces,slot2Banners,slot2Banners2,slot2Contact,slot2Push,slot2Packages];
  const classicSlots=[slot3Cover,slot3About,slot3Stats,slot3Site,slot3Services,slot3Reportage,slot3LinkIntro,slot3Backlinks,slot3AdPlaces,slot3Banners,slot3Banners2,slot3Contact,slot3Push,slot3Packages];
  const formalSlots=[slot4Cover,slot4About,slot4Stats,slot4Site,slot4Services,slot4Reportage,slot4LinkIntro,slot4Backlinks,slot4AdPlaces,slot4Banners,slot4Banners2,slot4Contact,slot4Push,slot4Packages];
  const slotMaps={
    show:Object.fromEntries(EDIT_PAGES.map((p,i)=>[p,darkSlots[i]])),
    show2:Object.fromEntries(EDIT_PAGES.map((p,i)=>[p,wideSlots[i]])),
    show3:Object.fromEntries(EDIT_PAGES.map((p,i)=>[p,classicSlots[i]])),
    show4:Object.fromEntries(EDIT_PAGES.map((p,i)=>[p,formalSlots[i]]))
  };
  const allShowSlots=()=>currentTab==="show"?darkSlots:currentTab==="show2"?wideSlots:currentTab==="show3"?classicSlots:formalSlots;
  const stageFor=()=>currentTab==="show"?showStage:currentTab==="show2"?showStage2:currentTab==="show3"?showStage3:showStage4;
  const showSlots=()=>activePageOrder().map(p=>slotMaps[currentTab][p]);
  const showNodes=()=>activePageOrder().map(p=>currentTab==="show3"?classicEls[p]:currentTab==="show4"?formalEls[p]:nodeFor(p));
  const adminPreviewTab="show3";
  const visualTab=()=>currentTab==="admin"?adminPreviewTab:currentTab;
  const previewNodeFor=p=>adminPreviewTab==="show3"?classicEls[p]:adminPreviewTab==="show4"?formalEls[p]:nodeFor(p);
  const isShowMode=()=>currentTab==="show"||currentTab==="show2"||currentTab==="show3"||currentTab==="show4";
  const isLandscape=()=>visualTab()==="show2"||visualTab()==="show3"||visualTab()==="show4";
  const setCanvasSize=()=>{
    const w=isLandscape()?679:480, h=isLandscape()?480:679;
    document.documentElement.style.setProperty("--cover-w",w+"px");
    document.documentElement.style.setProperty("--cover-h",h+"px");
    document.body.classList.toggle("landscape-mode",isLandscape());
    document.body.classList.toggle("classic-mode",visualTab()==="show3");
    document.body.classList.toggle("formal-mode",visualTab()==="show4");
    return {w,h};
  };

  function mount(replay){
    setCanvasSize();
    if(isShowMode()){
      const host=stageFor();
      allShowSlots().forEach(slot=>slot.style.display="none");
      activePageOrder().forEach((p,i)=>{
        const slot=slotMaps[currentTab][p];
        slot.style.display="";
        host.appendChild(slot);
        const cap=slot.querySelector(".page-cap");
        if(cap)cap.textContent=`صفحه ${toFa(i+1)} — ${PAGE_LABELS[p]}`;
      });
      const slots=showSlots();
      const nodes=showNodes();
      nodes.forEach((node,i)=>slots[i].insertBefore(node,slots[i].firstChild));
      coverEl.classList.add("anim");
      if(replay){coverEl.classList.remove("anim");void coverEl.offsetWidth;coverEl.classList.add("anim");}
    }else if(currentTab==="admin"){
      coverEl.classList.remove("anim");
      previewStage.replaceChildren(previewNodeFor(currentPage));
    }
    EDIT_PAGES.forEach(p=>{const c=document.getElementById(p+"Ctrls");if(c)c.style.display=p===currentPage?"":"none";});
    document.querySelectorAll("#editSeg button").forEach(b=>b.classList.toggle("on",b.dataset.page===currentPage));
    document.getElementById("brandSub").textContent=`· ${toFa(activePageOrder().length)} صفحه فعال`;
    fit();
  }

  const NAT_W=480,NAT_H=679;
  function fit(){
    const size=setCanvasSize();
    if(isShowMode()){
      const host=stageFor();
      const availW=host.clientWidth-52;
      let s=Math.min(availW/size.w,1.0); s=Math.max(0.28,s);
      const slots=showSlots();
      const nodes=showNodes();
      nodes.map((node,i)=>[node,slots[i]]).forEach(([node,slot])=>{
        if(node.parentElement!==slot)return;
        slot.style.width=(size.w*s)+"px"; slot.style.height=(size.h*s)+"px";
        node.style.transformOrigin="top left"; node.style.transform=`scale(${s})`;
      });
    }else{
      const node=previewNodeFor(currentPage);
      if(node.parentElement!==previewStage)return;
      const host=document.querySelector(".preview-pane");
      const availW=host.clientWidth-52, availH=host.clientHeight-72;
      let s=Math.min(availW/size.w,availH/size.h,1.05); s=Math.max(0.2,s);
      node.style.transformOrigin="center center"; node.style.transform=`scale(${s})`;
    }
  }
  window.addEventListener("resize",fit);

  /* tabs */
  document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>{
    currentTab=t.dataset.tab;
    document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===t));
    document.getElementById("showView").classList.toggle("active",currentTab==="show");
    document.getElementById("show2View").classList.toggle("active",currentTab==="show2");
    document.getElementById("show3View").classList.toggle("active",currentTab==="show3");
    document.getElementById("show4View").classList.toggle("active",currentTab==="show4");
    document.getElementById("adminView").classList.toggle("active",currentTab==="admin");
    renderAll(isShowMode()); mount(true);
  }));
  /* edit page selector (admin only) */
  document.querySelectorAll("#editSeg button").forEach(b=>b.addEventListener("click",()=>{
    currentPage=b.dataset.page; renderAll(false); mount(false);
  }));

  function renderPageOrderEditor(){
    const list=document.getElementById("pageOrderList");
    if(!list)return;
    const order=normalizedPageOrder();
    const enabled=pageEnabledMap();
    const activeCount=order.filter(p=>enabled[p]!==false).length;
    list.innerHTML="";
    order.forEach((p,i)=>{
      const isEnabled=enabled[p]!==false;
      const row=document.createElement("div");
      row.className="page-order-row"+(isEnabled?"":" off");
      row.draggable=true;
      row.dataset.page=p;
      row.innerHTML=`<button class="drag-handle" type="button" title="جابجایی">☰</button><div class="page-toggle"><span><b>${toFa(i+1)}</b>${PAGE_LABELS[p]}</span></div><div class="page-order-actions"><button class="page-visibility ${isEnabled?"danger":"restore"}" type="button" data-page-visible="${p}" ${isEnabled&&activeCount===1?"disabled":""}>${isEnabled?"حذف":"بازگردانی"}</button><button type="button" data-move="up" ${i===0?"disabled":""}>↑</button><button type="button" data-move="down" ${i===order.length-1?"disabled":""}>↓</button></div>`;
      list.appendChild(row);
    });
  }
  function commitPageOrder(order){
    cfg.pageOrder=order;
    renderPageOrderEditor();
    renderAll(false);
    mount(false);
    save();
  }
  document.getElementById("pageOrderList").addEventListener("click",e=>{
    const visibleBtn=e.target.closest("[data-page-visible]");
    if(visibleBtn){
      const enabled=pageEnabledMap();
      const page=visibleBtn.dataset.pageVisible;
      const activeCount=normalizedPageOrder().filter(p=>enabled[p]!==false).length;
      if(enabled[page]!==false&&activeCount<=1){
        alert("حداقل یک صفحه باید در پروپوزال فعال بماند.");
        return;
      }
      enabled[page]=enabled[page]===false;
      renderPageOrderEditor();
      renderAll(false);
      mount(false);
      save();
      return;
    }
    const btn=e.target.closest("[data-move]");
    if(!btn)return;
    const row=btn.closest(".page-order-row");
    const order=normalizedPageOrder().slice();
    const i=order.indexOf(row.dataset.page);
    const j=btn.dataset.move==="up"?i-1:i+1;
    if(i<0||j<0||j>=order.length)return;
    [order[i],order[j]]=[order[j],order[i]];
    commitPageOrder(order);
  });
  document.getElementById("pageOrderList").addEventListener("change",e=>{
    const input=e.target.closest("[data-page-enabled]");
    if(!input)return;
    pageEnabledMap()[input.dataset.pageEnabled]=input.checked;
    renderPageOrderEditor();
    renderAll(false);
    mount(false);
    save();
  });
  let draggedPage=null;
  document.getElementById("pageOrderList").addEventListener("dragstart",e=>{
    const row=e.target.closest(".page-order-row");
    if(!row)return;
    draggedPage=row.dataset.page;
    row.classList.add("dragging");
    e.dataTransfer.effectAllowed="move";
  });
  document.getElementById("pageOrderList").addEventListener("dragover",e=>{
    const row=e.target.closest(".page-order-row");
    if(!row||!draggedPage)return;
    e.preventDefault();
    row.classList.add("drag-over");
  });
  document.getElementById("pageOrderList").addEventListener("dragleave",e=>{
    const row=e.target.closest(".page-order-row");
    if(row)row.classList.remove("drag-over");
  });
  document.getElementById("pageOrderList").addEventListener("drop",e=>{
    const row=e.target.closest(".page-order-row");
    document.querySelectorAll(".page-order-row").forEach(x=>x.classList.remove("dragging","drag-over"));
    if(!row||!draggedPage||row.dataset.page===draggedPage)return;
    const order=normalizedPageOrder().filter(p=>p!==draggedPage);
    const at=order.indexOf(row.dataset.page);
    order.splice(at,0,draggedPage);
    draggedPage=null;
    commitPageOrder(order);
  });
  document.getElementById("pageOrderList").addEventListener("dragend",()=>{
    draggedPage=null;
    document.querySelectorAll(".page-order-row").forEach(x=>x.classList.remove("dragging","drag-over"));
  });
  document.getElementById("btn-resetorder").addEventListener("click",()=>{
    cfg.pageEnabled=clone(DEFAULTS.pageEnabled);
    commitPageOrder(DEFAULTS.pageOrder.slice());
  });

  /* theme chips */
  const themesBox=document.getElementById("themes");
  if(themesBox){
    Object.entries(THEMES).forEach(([k,t])=>{const c=document.createElement("div");c.className="theme-chip";c.dataset.theme=k;
      c.innerHTML=`<div class="sw" style="background:${t.sw}"><i style="background:${t.dot}"></i></div><div class="nm">${t.name}</div>`;
      c.addEventListener("click",()=>{cfg.theme=k;cfg.accent=null;sync();renderAll(true);fit();save();});themesBox.appendChild(c);});
  }
  const markTheme=()=>themesBox&&themesBox.querySelectorAll(".theme-chip").forEach(c=>c.classList.toggle("sel",c.dataset.theme===cfg.theme));

  /* helpers */
  const $=id=>document.getElementById(id);
  const renderVariantPages=()=>{renderClassicAll();renderFormalAll();localizeRenderedPages();applyPageNumbers();};
  const reCover=()=>{renderCover(coverEl,false);renderServices(servicesEl,false);renderContact(contactEl,false);applyCoverVars();renderVariantPages();save();fit();};
  const reStats=()=>{renderStats(statsEl,false);renderVariantPages();save();fit();};
  const reSite=()=>{renderSite(siteEl,false);renderStats(statsEl,false);renderVariantPages();save();fit();};
  const reAbout=()=>{renderAbout(aboutEl,false);renderVariantPages();save();fit();};
  const reServices=()=>{renderServices(servicesEl,false);renderVariantPages();save();fit();};
  const reReportage=()=>{renderReportage(reportageEl,false);renderVariantPages();save();fit();};
  const reLinkIntro=()=>{renderLinkIntro(linkIntroEl,false);renderVariantPages();save();fit();};
  const reBacklinks=()=>{renderBacklinks(backlinksEl,false);renderVariantPages();save();fit();};
  const reBanners=()=>{renderBanners(bannersEl,false);renderBanners(banners2El,false);renderVariantPages();save();fit();};
  const reContact=()=>{renderContact(contactEl,false);renderVariantPages();save();fit();};
  const bindC=(id,key,after)=>$(id).addEventListener("input",e=>{cfg.cover[key]=e.target.value;reCover();after&&after();});
  const bindS=(id,key,after)=>$(id).addEventListener("input",e=>{cfg.stats[key]=e.target.value;reStats();after&&after();});
  const bindW=(id,key,after)=>$(id).addEventListener("input",e=>{cfg.site[key]=e.target.value;reSite();after&&after();});
  const bindA=(id,key)=>$(id).addEventListener("input",e=>{cfg.about[key]=e.target.value;reAbout();});
  const bindV=(id,key)=>$(id).addEventListener("input",e=>{cfg.services[key]=e.target.value;reServices();});
  const bindR=(id,key)=>$(id).addEventListener("input",e=>{cfg.reportage[key]=e.target.value;reReportage();});
  const bindLI=(id,key)=>$(id).addEventListener("input",e=>{cfg.linkIntro[key]=e.target.value;reLinkIntro();});
  const bindB=(id,key)=>$(id).addEventListener("input",e=>{cfg.backlinks[key]=e.target.value;reBacklinks();});
  const bindN=(id,key)=>$(id).addEventListener("input",e=>{cfg.banners[key]=e.target.value;reBanners();});
  const bindX=(id,key)=>$(id).addEventListener("input",e=>{cfg.contact[key]=e.target.value;reContact();});
  const rePush=()=>{renderPush(pushEl,false);renderVariantPages();save();fit();};
  const bindP=(id,key)=>$(id).addEventListener("input",e=>{cfg.push[key]=e.target.value;rePush();});
  const rePackages=()=>{renderPackages(packagesEl,false);renderVariantPages();save();fit();};
  const bindK=(id,key)=>$(id).addEventListener("input",e=>{cfg.packages[key]=e.target.value;rePackages();});

  /* cover inputs */
  bindC("c-eyebrow","eyebrow"); bindC("c-title","title"); bindC("c-subtitle","subtitle");
  bindC("c-date","date"); bindC("c-version","version");
  $("c-logosize").addEventListener("input",e=>{cfg.cover.logoSize=+e.target.value;reCover();});
  function syncLogoBg(value){
    cfg.cover.logoBg=value.trim();
    const picker=$("c-logobg-picker");
    if(/^#[0-9a-f]{6}$/i.test(cfg.cover.logoBg))picker.value=cfg.cover.logoBg;
    reCover();
  }
  $("c-logobg").addEventListener("input",e=>syncLogoBg(e.target.value));
  $("c-logobg-picker").addEventListener("input",e=>{cfg.cover.logoBg=e.target.value;$("c-logobg").value=e.target.value;reCover();});
  $("c-resetlogobg").addEventListener("click",()=>{cfg.cover.logoBg="";$("c-logobg").value="";$("c-logobg-picker").value="#ffffff";reCover();});
  $("c-titlescale").addEventListener("input",e=>{cfg.cover.titleScale=+e.target.value;reCover();});
  $("c-frame").addEventListener("change",e=>{cfg.cover.showFrame=e.target.checked;reCover();});
  $("c-halo").addEventListener("change",e=>{cfg.cover.showHalo=e.target.checked;reCover();});
  $("c-showfooter").addEventListener("change",e=>{cfg.cover.showFooter=e.target.checked;reCover();});
  const fileInput=$("c-logo"),drop=$("dropLogo");
  drop.addEventListener("click",()=>fileInput.click());
  fileInput.addEventListener("change",e=>handleFile(e.target.files[0]));
  ["dragover","dragenter"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.style.borderColor="var(--u-acc)";}));
  ["dragleave","drop"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.style.borderColor="";}));
  drop.addEventListener("drop",e=>{if(e.dataTransfer.files[0])handleFile(e.dataTransfer.files[0]);});
  function handleFile(f){if(!f||!f.type.startsWith("image/"))return;const r=new FileReader();r.onload=()=>{cfg.cover.logo=r.result;reCover();};r.readAsDataURL(f);}
  $("c-rmlogo").addEventListener("click",()=>{cfg.cover.logo=null;reCover();});

  /* about inputs */
  bindA("a-eyebrow","eyebrow"); bindA("a-title","title"); bindA("a-body","body");
  bindA("a-fl","fl"); bindA("a-fr","fr");
  $("a-frame").addEventListener("change",e=>{cfg.about.showFrame=e.target.checked;reAbout();});
  $("a-showfooter").addEventListener("change",e=>{cfg.about.showFooter=e.target.checked;reAbout();});
  function syncAboutFactsFromInputs(){
    cfg.about.facts=[1,2,3,4].map(i=>({n:$("a-f"+i+"n").value,d:$("a-f"+i+"d").value}));
    reAbout();
  }
  [1,2,3,4].forEach(i=>{$("a-f"+i+"n").addEventListener("input",syncAboutFactsFromInputs);$("a-f"+i+"d").addEventListener("input",syncAboutFactsFromInputs);});

  /* stats inputs */
  bindS("s-eyebrow","eyebrow"); bindS("s-title","title"); bindS("s-age-title","ageTitle"); bindS("s-city-title","cityTitle"); bindS("s-total","total");
  bindS("s-flabel","flabel",updGender); bindS("s-mlabel","mlabel",updGender);
  bindS("s-fl","fl"); bindS("s-fr","fr");
  $("s-female").addEventListener("input",e=>{cfg.stats.female=+e.target.value;updGender();reStats();});
  $("s-showtotal").addEventListener("change",e=>{cfg.stats.showTotal=e.target.checked;reStats();});
  $("s-frame").addEventListener("change",e=>{cfg.stats.showFrame=e.target.checked;reStats();});
  $("s-showfooter").addEventListener("change",e=>{cfg.stats.showFooter=e.target.checked;reStats();});
  function updGender(){$("fval").textContent=toFa(cfg.stats.female);$("mval").textContent=toFa(100-cfg.stats.female);$("lbl-f").textContent=cfg.stats.flabel;$("lbl-m").textContent=cfg.stats.mlabel;}

  /* site inputs */
  bindW("w-eyebrow","eyebrow"); bindW("w-title","title");
  bindW("w-users","users"); bindW("w-userslabel","usersLabel");
  bindW("w-pv","pv"); bindW("w-pvlabel","pvLabel");
  bindW("w-articles","articles"); bindW("w-articleslabel","articlesLabel");
  bindW("w-drlabel","drLabel"); bindW("w-dalabel","daLabel");
  bindW("w-mlabel","mobileLabel",updDevice); bindW("w-dlabel","desktopLabel",updDevice);
  bindW("w-fl","fl"); bindW("w-fr","fr");
  $("w-dr").addEventListener("input",e=>{cfg.site.dr=+e.target.value;$("drval").textContent=toFa(cfg.site.dr);reSite();});
  $("w-da").addEventListener("input",e=>{cfg.site.da=+e.target.value;$("daval").textContent=toFa(cfg.site.da);reSite();});
  $("w-mobile").addEventListener("input",e=>{cfg.site.mobile=+e.target.value;updDevice();reSite();});
  $("w-frame").addEventListener("change",e=>{cfg.site.showFrame=e.target.checked;reSite();});
  $("w-showfooter").addEventListener("change",e=>{cfg.site.showFooter=e.target.checked;reSite();});
  function updDevice(){$("mobval").textContent=toFa(cfg.site.mobile);$("dskval").textContent=toFa(100-cfg.site.mobile);$("m-name").textContent=cfg.site.mobileLabel;$("d-name").textContent=cfg.site.desktopLabel;}

  /* services inputs */
  bindV("v-eyebrow","eyebrow"); bindV("v-title","title"); bindV("v-rootlabel","rootLabel"); bindV("v-note","note");
  bindV("v-fl","fl"); bindV("v-fr","fr");
  $("v-frame").addEventListener("change",e=>{cfg.services.showFrame=e.target.checked;reServices();});
  $("v-showfooter").addEventListener("change",e=>{cfg.services.showFooter=e.target.checked;reServices();});
  function syncServiceGroupsFromInputs(){
    const keys=["direct","seo","pr"];
    cfg.services.groups=[1,2,3].map((i,idx)=>({
      k:keys[idx],
      t:$("v-g"+i+"-title").value,
      items:$("v-g"+i+"-items").value.split(/\n+/).map(x=>x.trim()).filter(Boolean)
    }));
    reServices();
  }
  [1,2,3].forEach(i=>{$("v-g"+i+"-title").addEventListener("input",syncServiceGroupsFromInputs);$("v-g"+i+"-items").addEventListener("input",syncServiceGroupsFromInputs);});

  /* reportage inputs */
  bindR("r-eyebrow","eyebrow"); bindR("r-title","title");
  function syncReportagePlansFromInputs(){
    cfg.reportage.plans=[1,2].map(i=>({
      oldPrice:$("r-p"+i+"-old").value,
      price:$("r-p"+i+"-price").value,
      discount:$("r-p"+i+"-discount").value,
      title:$("r-p"+i+"-title").value
    }));
    reReportage();
  }
  [1,2].forEach(i=>["old","price","discount","title"].forEach(k=>$("r-p"+i+"-"+k).addEventListener("input",syncReportagePlansFromInputs)));
  $("r-specs").addEventListener("input",e=>{cfg.reportage.specs=e.target.value.split(/\n+/).map(x=>x.trim()).filter(Boolean);reReportage();});
  bindR("r-fl","fl"); bindR("r-fr","fr");
  $("r-frame").addEventListener("change",e=>{cfg.reportage.showFrame=e.target.checked;reReportage();});
  $("r-showfooter").addEventListener("change",e=>{cfg.reportage.showFooter=e.target.checked;reReportage();});

  /* link intro inputs */
  bindLI("li-eyebrow","eyebrow"); bindLI("li-title","title");
  function syncLinkIntroFromInputs(){
    cfg.linkIntro.sections=[
      {k:"reportage",title:"رپورتاژ آگهی",lead:$("li-reportage-lead").value,items:$("li-reportage-items").value.split(/\n+/).map(x=>x.trim()).filter(Boolean)},
      {k:"backlink",title:"بک‌لینک",lead:$("li-backlink-lead").value,items:$("li-backlink-items").value.split(/\n+/).map(x=>x.trim()).filter(Boolean)},
      {k:"promax",title:"لینک پرومکس",lead:$("li-promax-lead").value,items:$("li-promax-items").value.split(/\n+/).map(x=>x.trim()).filter(Boolean)}
    ];
    reLinkIntro();
  }
  ["li-reportage-lead","li-reportage-items","li-backlink-lead","li-backlink-items","li-promax-lead","li-promax-items"].forEach(id=>$(id).addEventListener("input",syncLinkIntroFromInputs));
  bindLI("li-fl","fl"); bindLI("li-fr","fr");
  $("li-frame").addEventListener("change",e=>{cfg.linkIntro.showFrame=e.target.checked;reLinkIntro();});
  $("li-showfooter").addEventListener("change",e=>{cfg.linkIntro.showFooter=e.target.checked;reLinkIntro();});

  /* backlinks inputs */
  bindB("b-eyebrow","eyebrow"); bindB("b-title","title");
  function serializeBacklinkRows(rows){
    return (rows||[]).map(r=>[r.code||"",r.place||"",r.follow||"",r.price||""].join(" | ")).join("\n");
  }
  function parseBacklinkRows(text){
    return String(text||"").split(/\n+/).map(line=>{
      const parts=line.split("|").map(x=>x.trim());
      return {code:parts[0]||"",place:parts[1]||"",follow:parts[2]||"",price:parts[3]||""};
    }).filter(r=>r.code||r.place||r.follow||r.price);
  }
  $("b-rows").addEventListener("input",e=>{cfg.backlinks.rows=parseBacklinkRows(e.target.value);reBacklinks();});
  bindB("b-fl","fl"); bindB("b-fr","fr");
  $("b-frame").addEventListener("change",e=>{cfg.backlinks.showFrame=e.target.checked;reBacklinks();});
  $("b-showfooter").addEventListener("change",e=>{cfg.backlinks.showFooter=e.target.checked;reBacklinks();});

  /* banners inputs */
  bindN("n-eyebrow","eyebrow"); bindN("n-title","title"); bindN("n-title2","title2"); bindN("n-note","note");
  function serializeBannerRows(rows){
    return (rows||[]).map(r=>[r.name||"",r.desktop||"",r.mobile||"",r.price||""].join(" | ")).join("\n");
  }
  function parseBannerRows(text){
    return String(text||"").split(/\n+/).map(line=>{
      const parts=line.split("|").map(x=>x.trim());
      return {name:parts[0]||"",desktop:parts[1]||"",mobile:parts[2]||"",price:parts[3]||""};
    }).filter(r=>r.name||r.desktop||r.mobile||r.price);
  }
  $("n-rows").addEventListener("input",e=>{cfg.banners.rows=parseBannerRows(e.target.value);reBanners();});
  bindN("n-fl","fl"); bindN("n-fr","fr"); bindN("n-fr2","fr2");
  $("n-frame").addEventListener("change",e=>{cfg.banners.showFrame=e.target.checked;reBanners();});
  $("n-showfooter").addEventListener("change",e=>{cfg.banners.showFooter=e.target.checked;reBanners();});

  /* contact inputs */
  bindX("x-eyebrow","eyebrow"); bindX("x-title","title");
  bindX("x-email","email"); bindX("x-telegram","telegram"); bindX("x-phone","phone"); bindX("x-eitaa","eitaa");
  bindX("x-fl","fl"); bindX("x-fr","fr");
  function bindContactIconUpload(id,key){
    const input=$(id);
    const box=input.closest(".filebox");
    const setFile=f=>{
      if(!f||!f.type.startsWith("image/"))return;
      const r=new FileReader();
      r.onload=()=>{cfg.contact.icons=cfg.contact.icons||{};cfg.contact.icons[key]=r.result;reContact();syncContactIconLabels();input.value="";};
      r.readAsDataURL(f);
    };
    box.addEventListener("click",e=>{if(e.target===input)return;input.click();});
    input.addEventListener("click",e=>e.stopPropagation());
    input.addEventListener("change",e=>{
      setFile(e.target.files&&e.target.files[0]);
    });
    ["dragover","dragenter"].forEach(ev=>box.addEventListener(ev,e=>{e.preventDefault();box.style.borderColor="var(--u-acc)";}));
    ["dragleave","drop"].forEach(ev=>box.addEventListener(ev,e=>{e.preventDefault();box.style.borderColor="";}));
    box.addEventListener("drop",e=>setFile(e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0]));
  }
  function syncContactIconLabels(){
    [["email","ایمیل"],["telegram","تلگرام"],["phone","تماس"],["eitaa","ایتا"]].forEach(([key,label])=>{
      const box=document.querySelector(`[data-icon-upload="${key}"] span`);
      if(box)box.textContent=cfg.contact.icons&&cfg.contact.icons[key]?`آیکون ${label} آپلود شد`:`آپلود آیکون ${label}`;
    });
  }
  bindContactIconUpload("x-emailicon","email"); bindContactIconUpload("x-telegramicon","telegram"); bindContactIconUpload("x-phoneicon","phone"); bindContactIconUpload("x-eitaaicon","eitaa");
  $("x-clearicons").addEventListener("click",()=>{cfg.contact.icons={email:"",telegram:"",phone:"",eitaa:""};reContact();syncContactIconLabels();});
  $("x-frame").addEventListener("change",e=>{cfg.contact.showFrame=e.target.checked;reContact();});
  $("x-showfooter").addEventListener("change",e=>{cfg.contact.showFooter=e.target.checked;reContact();});

  /* push inputs */
  bindP("p-eyebrow","eyebrow"); bindP("p-title","title"); bindP("p-lead","lead"); bindP("p-price-label","priceLabel"); bindP("p-price","price");
  $("p-items").addEventListener("input",e=>{cfg.push.items=e.target.value.split(/\n+/).map(x=>x.trim()).filter(Boolean);rePush();});
  $("p-frame").addEventListener("change",e=>{cfg.push.showFrame=e.target.checked;rePush();});

  /* packages inputs */
  function serializePackages(rows){
    return (rows||[]).map(pkg=>{
      const head=[pkg.title||"",pkg.total||"",pkg.discount||"",pkg.saving||""].join(" | ");
      const items=(pkg.items||[]).map(([name,price])=>[name||"",price||""].join(" | ")).join("\n");
      return head+(items?"\n"+items:"");
    }).join("\n\n");
  }
  function parsePackages(text){
    return String(text||"").split(/\n\s*\n/).map(block=>{
      const lines=block.split(/\n+/).map(x=>x.trim()).filter(Boolean);
      if(!lines.length)return null;
      const head=lines[0].split("|").map(x=>x.trim());
      const items=lines.slice(1).map(line=>{
        const parts=line.split("|").map(x=>x.trim());
        return [parts[0]||"",parts[1]||""];
      }).filter(([name,price])=>name||price);
      return {title:head[0]||"پکیج",total:head[1]||"",discount:head[2]||"",saving:head[3]||"",items};
    }).filter(Boolean);
  }
  bindK("k-eyebrow","eyebrow"); bindK("k-title","title"); bindK("k-note","note");
  $("k-rows").addEventListener("input",e=>{cfg.packages.rows=parsePackages(e.target.value);rePackages();});
  $("k-frame").addEventListener("change",e=>{cfg.packages.showFrame=e.target.checked;rePackages();});

  /* repeatable lists */
  function buildRepList(cid,arr,ph,rerender,onCount){
    const cont=$(cid);cont.innerHTML="";
    arr.forEach((item,idx)=>{const row=document.createElement("div");row.className="rep";
      row.innerHTML=`<input type="text" placeholder="${escapeHtml(ph)}" value="${escapeHtml(item.l||"")}"><input class="rep-range" type="range" min="0" max="100" step="1" value="${+item.v||0}"><input class="rep-value" type="text" inputmode="numeric" value="${toFa(+item.v||0)}"><button class="del">×</button>`;
      const [li,range,value]=row.querySelectorAll("input");
      li.addEventListener("input",()=>{arr[idx].l=li.value;rerender();});
      const setValue=v=>{
        const n=Math.max(0,Math.min(100,parseFloat(toEnDigits(v).replace(/[^\d.]/g,""))||0));
        arr[idx].v=n;
        range.value=n;
        value.value=toFa(n);
        rerender();
        onCount&&onCount();
      };
      range.addEventListener("input",()=>setValue(range.value));
      value.addEventListener("input",()=>setValue(value.value));
      row.querySelector(".del").addEventListener("click",()=>{arr.splice(idx,1);buildRepList(cid,arr,ph,rerender,onCount);rerender();onCount&&onCount();});
      cont.appendChild(row);});}
  function updAgeSum(){const s=cfg.stats.ages.reduce((a,b)=>a+(+b.v||0),0);$("ageSum").textContent=`مجموع: ${toFa(s)}٪ `+(s===100?"✓":"(بهتر است ۱۰۰ شود)");}
  $("addAge").addEventListener("click",()=>{cfg.stats.ages.push({l:"رده جدید",v:10});buildRepList("ageList",cfg.stats.ages,"رده سنی",reStats,updAgeSum);reStats();updAgeSum();});
  $("addCity").addEventListener("click",()=>{cfg.stats.cities.push({l:"شهر",v:5});buildRepList("cityList",cfg.stats.cities,"نام شهر",reStats);reStats();});
  $("addCat").addEventListener("click",()=>{cfg.site.cats.push({l:"دسته جدید",v:8});buildRepList("catList",cfg.site.cats,"نام دسته",reSite);reSite();});

  /* shared */
  if($("i-accent"))$("i-accent").addEventListener("input",e=>{cfg.accent=e.target.value;renderAll(false);save();});
  if($("btn-resetaccent"))$("btn-resetaccent").addEventListener("click",()=>{cfg.accent=null;sync();renderAll(false);save();});
  if($("btn-reset"))$("btn-reset").addEventListener("click",()=>{if(!confirm("همه تنظیمات به حالت اولیه برگردد؟"))return;cfg=clone(DEFAULTS);sync();renderAll(true);mount(true);save();});

  /* JSON backup / restore */
  function backupPayload(){
    return {
      schema:(window.BACKUP_SCHEMA||"namnak-proposal-backup-v1"),
      exportedAt:new Date().toISOString(),
      app:(window.APP_ID||"tezt-cloud"),
      storageKey:KEY,
      data:clone(cfg)
    };
  }
  function downloadJsonBackup(){
    const blob=new Blob([JSON.stringify(backupPayload(),null,2)],{type:"application/json;charset=utf-8"});
    const a=document.createElement("a");
    const stamp=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");
    a.download=`${window.BACKUP_PREFIX||"namnak-proposal"}-backup-${stamp}.json`;
    a.href=URL.createObjectURL(blob);
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),500);
  }
  function mergeImportedConfig(raw){
    const d=raw&&raw.data?raw.data:raw;
    if(!d||typeof d!=="object")throw new Error("invalid-backup");
    const next=Object.assign(clone(DEFAULTS),d);
    ["cover","stats","site","about","services","reportage","linkIntro","backlinks","adPlaces","banners","contact","push","packages"].forEach(key=>{
      next[key]=Object.assign(clone(DEFAULTS[key]),d[key]||{});
    });
    next.pageOrder=Array.isArray(d.pageOrder)?d.pageOrder.slice():clone(DEFAULTS.pageOrder);
    next.pageEnabled=Object.assign(clone(DEFAULTS.pageEnabled),d.pageEnabled||{});
    next.cover.title=next.cover.title==="پروپوزال سایت نمناک"?DEFAULTS.cover.title:next.cover.title;
    next.contact.icons=Object.assign(clone(DEFAULTS.contact.icons),d.contact&&d.contact.icons||{});
    return next;
  }
  async function restoreJsonBackup(file){
    if(!file)return;
    try{
      const text=await file.text();
      const raw=JSON.parse(text);
      cfg=mergeImportedConfig(raw);
      const importedData=raw&&raw.data?raw.data:raw;
      applyCurrentRateCard(importedData&&importedData.rateCardVersion);
      await backupStored();
      await setStored(JSON.stringify(cfg));
      sync();renderAll(true);mount(true);flash();
      alert("بکاپ JSON با موفقیت روی پروپوزال اعمال شد.");
    }catch(e){
      alert("فایل بکاپ معتبر نیست یا قابل خواندن نیست.");
    }finally{
      if($("restore-json-file"))$("restore-json-file").value="";
    }
  }
  if($("btn-backup-json"))$("btn-backup-json").addEventListener("click",downloadJsonBackup);
  if($("btn-restore-json"))$("btn-restore-json").addEventListener("click",()=>$("restore-json-file").click());
  if($("restore-json-file"))$("restore-json-file").addEventListener("change",e=>restoreJsonBackup(e.target.files&&e.target.files[0]));

  /* export */
  function proposalNodes(tab){
    const order=activePageOrder();
    if(tab==="show3")return order.map(p=>classicEls[p]);
    if(tab==="show4")return order.map(p=>formalEls[p]);
    return order.map(nodeFor);
  }
  function setPrintPageStyle(landscape){
    let el=document.getElementById("dynamicPrintStyle");
    if(!el){el=document.createElement("style");el.id="dynamicPrintStyle";document.head.appendChild(el);}
    const size=landscape?"297mm 210mm":"210mm 297mm";
    el.textContent=`@media print{@page{size:${size};margin:0}#printArea .print-page{width:${landscape?"297mm":"210mm"};height:${landscape?"210mm":"297mm"}}}`;
  }
  function printNodes(nodes,landscape){
    renderAll(false);
    const area=$("printArea"); area.innerHTML="";
    document.body.classList.toggle("print-landscape",landscape);
    area.classList.toggle("landscape",landscape);
    setPrintPageStyle(landscape);
    const pagePx=landscape?{w:1122,h:794}:{w:794,h:1122};
    const design=landscape?{w:679,h:480}:{w:480,h:679};
    document.documentElement.style.setProperty("--print-scale",Math.min(pagePx.w/design.w,pagePx.h/design.h).toFixed(3));
    nodes.forEach(node=>{
      const wrap=document.createElement("div");
      wrap.className="print-page";
      const cl=node.cloneNode(true);
      cl.style.transform="none";
      wrap.appendChild(cl);
      addPrintLinkLayer(wrap,cl);
      area.appendChild(wrap);
    });
    setTimeout(()=>window.print(),80);
    setTimeout(()=>{
      area.innerHTML="";
      area.classList.remove("landscape");
      document.body.classList.remove("print-landscape");
      document.documentElement.style.removeProperty("--print-scale");
      renderAll(false);
      fit();
    },700);
  }
  function printProposal(tab){
    const landscape=tab==="show2"||tab==="show3"||tab==="show4";
    if(typeof html2canvas==="function")printVisualNodes(proposalNodes(tab),landscape);
    else printNodes(proposalNodes(tab),landscape);
  }
  async function printVisualNodes(nodes,landscape){
    renderAll(false);
    fit();
    const area=$("printArea"); area.innerHTML="";
    document.body.classList.toggle("print-landscape",landscape);
    area.classList.toggle("landscape",landscape);
    setPrintPageStyle(landscape);
    const capture=document.createElement("div");
    capture.style.cssText="position:fixed;left:-12000px;top:0;z-index:-1;pointer-events:none;background:transparent";
    document.body.appendChild(capture);
    try{
      for(const node of nodes){
        const wrap=document.createElement("div");
        wrap.className="print-page print-image-page";
        const live=node.isConnected&&node.offsetParent!==null;
        const source=live?node:node.cloneNode(true);
        if(!live){
          source.style.transform="none";
          source.style.transformOrigin="top left";
          capture.replaceChildren(source);
        }
        const cv=await html2canvas(source,{scale:3,backgroundColor:null,useCORS:true});
        const img=document.createElement("img");
        img.className="print-shot";
        img.alt="";
        img.src=cv.toDataURL("image/png");
        wrap.appendChild(img);
        addPrintLinkLayer(wrap,source);
        area.appendChild(wrap);
      }
      setTimeout(()=>window.print(),80);
    }catch(e){
      area.innerHTML="";
      printNodes(nodes,landscape);
    }finally{
      capture.remove();
      setTimeout(()=>{
        area.innerHTML="";
        area.classList.remove("landscape");
        document.body.classList.remove("print-landscape");
        document.documentElement.style.removeProperty("--print-scale");
        renderAll(false);
        fit();
      },900);
    }
  }
  function addPrintLinkLayer(wrap,cl){
    const layer=document.createElement("div");
    layer.className="print-link-layer";
    const add=(href,cls,label)=>{
      if(!href)return;
      const a=document.createElement("a");
      a.href=href;
      a.className=cls;
      a.textContent=label||href;
      a.target="_blank";
      a.rel="noopener";
      layer.appendChild(a);
    };
    const ad=cl.querySelector(".adplaces-link,.cl-adplaces a,.f4-action a,.f5-action a");
    if(ad)add(ad.href,"ad-link",ad.textContent.trim()||"مشاهده جایگاه‌ها");
    const email=cl.querySelector(".contact-card.email,.cl-contact a[href^='mailto:'],.f4-contact a[href^='mailto:'],.f5-contact a[href^='mailto:']");
    const telegram=cl.querySelector(".contact-card.telegram,.cl-contact a[href*='t.me'],.f4-contact a[href*='t.me'],.f5-contact a[href*='t.me']");
    const phone=cl.querySelector(".contact-card.phone,.cl-contact a[href^='tel:'],.f4-contact a[href^='tel:'],.f5-contact a[href^='tel:']");
    const eitaa=cl.querySelector(".contact-card.eitaa,.cl-contact a[href*='eitaa.com'],.f4-contact a[href*='eitaa.com'],.f5-contact a[href*='eitaa.com']");
    add(email&&email.href,"ct-link email",email&&email.textContent.trim());
    add(telegram&&telegram.href,"ct-link telegram",telegram&&telegram.textContent.trim());
    add(phone&&phone.href,"ct-link phone",phone&&phone.textContent.trim());
    add(eitaa&&eitaa.href,"ct-link eitaa",eitaa&&eitaa.textContent.trim());
    if(layer.children.length)wrap.appendChild(layer);
  }
  function printPages(pages){
    printNodes(pages.map(nodeFor),false);
  }
  if($("btn-printall"))$("btn-printall").addEventListener("click",()=>printProposal(adminPreviewTab));
  if($("btn-print1"))$("btn-print1").addEventListener("click",()=>printNodes([previewNodeFor(currentPage)],adminPreviewTab==="show2"||adminPreviewTab==="show3"||adminPreviewTab==="show4"));
  document.querySelectorAll("[data-print-proposal]").forEach(btn=>btn.addEventListener("click",()=>printProposal(btn.dataset.printProposal)));
  if($("btn-png"))$("btn-png").addEventListener("click",async()=>{
    if(typeof html2canvas!=="function"){alert("خروجی تصویر در دسترس نیست؛ از «چاپ» استفاده کن.");return;}
    const node=previewNodeFor(currentPage);const p=node.style.transform;node.style.transform="none";renderAll(false);
    try{const cv=await html2canvas(node,{scale:3,backgroundColor:null,useCORS:true});
      const a=document.createElement("a");a.download="namnak-"+currentPage+".png";a.href=cv.toDataURL("image/png");a.click();}
    catch(e){alert("ساخت تصویر ناموفق بود؛ از «چاپ» استفاده کن.");}
    node.style.transform=p;fit();});

  /* sync inputs from cfg */
  function sync(){
    const c=cfg.cover,s=cfg.stats,w=cfg.site,a=cfg.about,v=cfg.services,r=cfg.reportage,li=cfg.linkIntro,b=cfg.backlinks,n=cfg.banners,x=cfg.contact,p=cfg.push,k=cfg.packages;
    $("c-eyebrow").value=c.eyebrow;$("c-title").value=c.title;$("c-subtitle").value=c.subtitle;
    $("c-date").value=c.date;$("c-version").value=c.version;$("c-logosize").value=c.logoSize;$("c-logobg").value=c.logoBg||"";$("c-logobg-picker").value=/^#[0-9a-f]{6}$/i.test(c.logoBg||"")?c.logoBg:"#ffffff";$("c-titlescale").value=c.titleScale;
    $("c-frame").checked=c.showFrame;$("c-halo").checked=c.showHalo;$("c-showfooter").checked=c.showFooter;
    $("s-eyebrow").value=s.eyebrow;$("s-title").value=s.title;$("s-age-title").value=s.ageTitle||DEFAULTS.stats.ageTitle;$("s-city-title").value=s.cityTitle||DEFAULTS.stats.cityTitle;$("s-total").value=s.total;$("s-showtotal").checked=s.showTotal;
    $("s-female").value=s.female;$("s-flabel").value=s.flabel;$("s-mlabel").value=s.mlabel;
    $("s-frame").checked=s.showFrame;$("s-showfooter").checked=s.showFooter;$("s-fl").value=s.fl;$("s-fr").value=s.fr;
    $("w-eyebrow").value=w.eyebrow;$("w-title").value=w.title;
    $("w-users").value=w.users;$("w-userslabel").value=w.usersLabel;
    $("w-pv").value=w.pv;$("w-pvlabel").value=w.pvLabel;
    $("w-articles").value=w.articles;$("w-articleslabel").value=w.articlesLabel;
    $("w-dr").value=w.dr;$("w-drlabel").value=w.drLabel;$("w-da").value=w.da;$("w-dalabel").value=w.daLabel;
    $("drval").textContent=toFa(w.dr);$("daval").textContent=toFa(w.da);
    $("w-mobile").value=w.mobile;$("w-mlabel").value=w.mobileLabel;$("w-dlabel").value=w.desktopLabel;
    $("w-frame").checked=w.showFrame;$("w-showfooter").checked=w.showFooter;$("w-fl").value=w.fl;$("w-fr").value=w.fr;
    updDevice();
    $("a-eyebrow").value=a.eyebrow;$("a-title").value=a.title;$("a-body").value=a.body;
    $("a-frame").checked=a.showFrame;$("a-showfooter").checked=a.showFooter;$("a-fl").value=a.fl;$("a-fr").value=a.fr;
    [1,2,3,4].forEach(i=>{const f=(a.facts||[])[i-1]||{n:"",d:""};$("a-f"+i+"n").value=f.n;$("a-f"+i+"d").value=f.d;});
    $("v-eyebrow").value=v.eyebrow;$("v-title").value=v.title;$("v-rootlabel").value=v.rootLabel||DEFAULTS.services.rootLabel;$("v-note").value=v.note;
    $("v-frame").checked=v.showFrame;$("v-showfooter").checked=v.showFooter;$("v-fl").value=v.fl;$("v-fr").value=v.fr;
    [1,2,3].forEach(i=>{const g=(v.groups||[])[i-1]||{t:"",items:[]};$("v-g"+i+"-title").value=g.t;$("v-g"+i+"-items").value=(g.items||[]).join("\n");});
    $("r-eyebrow").value=r.eyebrow;$("r-title").value=r.title;
    [1,2].forEach(i=>{const p=(r.plans||[])[i-1]||{oldPrice:"",price:"",discount:"",title:""};$("r-p"+i+"-old").value=p.oldPrice;$("r-p"+i+"-price").value=p.price;$("r-p"+i+"-discount").value=p.discount;$("r-p"+i+"-title").value=p.title;});
    $("r-specs").value=(r.specs||[]).join("\n");
    $("r-frame").checked=r.showFrame;$("r-showfooter").checked=r.showFooter;$("r-fl").value=r.fl;$("r-fr").value=r.fr;
    $("li-eyebrow").value=li.eyebrow;$("li-title").value=li.title;
    const liReportage=(li.sections||[]).find(s=>s.k==="reportage")||{};
    const liBacklink=(li.sections||[]).find(s=>s.k==="backlink")||{};
    const liPromax=(li.sections||[]).find(s=>s.k==="promax")||{};
    $("li-reportage-lead").value=liReportage.lead||"";
    $("li-reportage-items").value=(liReportage.items||[]).join("\n");
    $("li-backlink-lead").value=liBacklink.lead||"";
    $("li-backlink-items").value=(liBacklink.items||[]).join("\n");
    $("li-promax-lead").value=liPromax.lead||"";
    $("li-promax-items").value=(liPromax.items||[]).join("\n");
    $("li-frame").checked=li.showFrame;$("li-showfooter").checked=li.showFooter;$("li-fl").value=li.fl;$("li-fr").value=li.fr;
    $("b-eyebrow").value=b.eyebrow;$("b-title").value=b.title;$("b-rows").value=serializeBacklinkRows(b.rows);
    $("b-frame").checked=b.showFrame;$("b-showfooter").checked=b.showFooter;$("b-fl").value=b.fl;$("b-fr").value=b.fr;
    $("n-eyebrow").value=n.eyebrow;$("n-title").value=n.title;$("n-title2").value=n.title2;$("n-note").value=n.note||DEFAULTS.banners.note;$("n-rows").value=serializeBannerRows(n.rows);
    $("n-frame").checked=n.showFrame;$("n-showfooter").checked=n.showFooter;$("n-fl").value=n.fl;$("n-fr").value=n.fr;$("n-fr2").value=n.fr2;
    $("x-eyebrow").value=x.eyebrow;$("x-title").value=x.title;$("x-email").value=x.email;$("x-telegram").value=x.telegram;$("x-phone").value=x.phone;$("x-eitaa").value=x.eitaa;
    syncContactIconLabels();
    $("x-frame").checked=x.showFrame;$("x-showfooter").checked=x.showFooter;$("x-fl").value=x.fl;$("x-fr").value=x.fr;
    $("p-eyebrow").value=p.eyebrow;$("p-title").value=p.title;$("p-lead").value=p.lead;$("p-items").value=(p.items||[]).join("\n");$("p-price-label").value=p.priceLabel;$("p-price").value=p.price;$("p-frame").checked=p.showFrame;
    $("k-eyebrow").value=k.eyebrow;$("k-title").value=k.title;$("k-note").value=k.note||DEFAULTS.packages.note;$("k-rows").value=serializePackages(k.rows);$("k-frame").checked=k.showFrame;
    const t=THEMES[cfg.theme]||THEMES.brass;if($("i-accent"))$("i-accent").value=cfg.accent||t.accent;
    updGender();markTheme();
    buildRepList("ageList",cfg.stats.ages,"رده سنی",reStats,updAgeSum);
    buildRepList("cityList",cfg.stats.cities,"نام شهر",reStats);
    buildRepList("catList",cfg.site.cats,"نام دسته",reSite);
    updAgeSum();
    renderPageOrderEditor();
  }

  /* persistence */
  let st=null;
  async function setStored(value){
    if(window.storage&&window.storage.set){await window.storage.set(KEY,value,false);return;}
    if(window.localStorage)localStorage.setItem(KEY,value);
  }
  async function getStored(){
    if(window.storage&&window.storage.get){const r=await window.storage.get(KEY,false);return r&&r.value;}
    return window.localStorage?localStorage.getItem(KEY):null;
  }
  async function backupStored(){
    if(!window.localStorage)return;
    const prev=localStorage.getItem(KEY);
    if(prev)localStorage.setItem(KEY+"-backup",prev);
  }
  function sameRepList(a,b){
    return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((x,i)=>String(x.l||"")===String(b[i].l||"")&&Number(x.v||0)===Number(b[i].v||0));
  }
  function applyCurrentRateCard(savedVersion){
    if(savedVersion===DEFAULTS.rateCardVersion)return false;
    cfg.rateCardVersion=DEFAULTS.rateCardVersion;
    cfg.reportage.plans=clone(DEFAULTS.reportage.plans);
    cfg.backlinks.rows=clone(DEFAULTS.backlinks.rows);
    cfg.banners.rows=clone(DEFAULTS.banners.rows);
    cfg.push.price=DEFAULTS.push.price;
    cfg.packages.rows=clone(DEFAULTS.packages.rows);
    return true;
  }
  function save(){clearTimeout(st);st=setTimeout(async()=>{try{await backupStored();await setStored(JSON.stringify(cfg));flash();}catch(e){}},250);}
  function flash(){const n=$("savedNote");n.textContent="ذخیره شد ✓";n.classList.add("flash");setTimeout(()=>{n.textContent="تغییرات به‌صورت خودکار ذخیره می‌شود";n.classList.remove("flash");},1100);}
  async function load(){try{const value=await getStored();
    if(value){const d=JSON.parse(value);cfg=Object.assign(clone(DEFAULTS),d);cfg.cover=Object.assign(clone(DEFAULTS.cover),d.cover||{});cfg.stats=Object.assign(clone(DEFAULTS.stats),d.stats||{});cfg.site=Object.assign(clone(DEFAULTS.site),d.site||{});cfg.about=Object.assign(clone(DEFAULTS.about),d.about||{});cfg.services=Object.assign(clone(DEFAULTS.services),d.services||{});cfg.reportage=Object.assign(clone(DEFAULTS.reportage),d.reportage||{});cfg.linkIntro=Object.assign(clone(DEFAULTS.linkIntro),d.linkIntro||{});cfg.backlinks=Object.assign(clone(DEFAULTS.backlinks),d.backlinks||{});cfg.adPlaces=Object.assign(clone(DEFAULTS.adPlaces),d.adPlaces||{});cfg.banners=Object.assign(clone(DEFAULTS.banners),d.banners||{});cfg.contact=Object.assign(clone(DEFAULTS.contact),d.contact||{});cfg.push=Object.assign(clone(DEFAULTS.push),d.push||{});cfg.packages=Object.assign(clone(DEFAULTS.packages),d.packages||{});
      cfg.pageEnabled=Object.assign(clone(DEFAULTS.pageEnabled),d.pageEnabled||{});
      cfg.cover.title=cfg.cover.title==="پروپوزال سایت نمناک"?DEFAULTS.cover.title:cfg.cover.title;
      cfg.contact.icons=Object.assign(clone(DEFAULTS.contact.icons),d.contact&&d.contact.icons||{});
      if(/^t\.me\/namnak_com$/i.test(String(cfg.contact.telegram||"").trim())||/^https?:\/\/t\.me\/namnak_com$/i.test(String(cfg.contact.telegram||"").trim())){
        cfg.contact.telegram=DEFAULTS.contact.telegram;
      }
      if(String(cfg.adPlaces.url||"").includes("namnak.com/wp-content/themes/namnak-theme/assets/image/single-desktop.jpg")){
        cfg.adPlaces.url=DEFAULTS.adPlaces.url;
      }
      if(!Array.isArray(cfg.packages.rows)||!cfg.packages.rows.length)cfg.packages.rows=clone(DEFAULTS.packages.rows);
      if(cfg.site.drLabel==="Domain Rating")cfg.site.drLabel="DR";
      if(cfg.site.daLabel==="Domain Authority")cfg.site.daLabel="DA";
      const savedCities=d.stats&&d.stats.cities;
      const hasCustomCities=Array.isArray(savedCities)&&savedCities.length&&!sameRepList(savedCities,DEFAULTS.stats.cities);
      if(!hasCustomCities&&cfg.stats.cityPresetVersion!==DEFAULTS.stats.cityPresetVersion){
        cfg.stats.cities=clone(DEFAULTS.stats.cities);
      }
      cfg.stats.cityPresetVersion=DEFAULTS.stats.cityPresetVersion;
      let migratedAbout=false;
      if(cfg.about.title==="نمناک؛ رسانه‌ای برای اعتماد و اثرگذاری"){
        cfg.about.title=DEFAULTS.about.title;
        migratedAbout=true;
      }
      if(String(cfg.about.body||"").includes("نمناک در سال ١٣٩١")||String(cfg.about.body||"").includes("حال که ١۴ سال از فعالیت مستمر نمناک")||String(cfg.about.body||"").includes("نمناک از سال ۱۳۹۱ با پاسخ‌گویی")){
        cfg.about.body=DEFAULTS.about.body;
        migratedAbout=true;
      }
      cfg.reportage.plans=(d.reportage&&d.reportage.plans)||clone(DEFAULTS.reportage.plans);
      cfg.reportage.specs=(d.reportage&&d.reportage.specs)||clone(DEFAULTS.reportage.specs);
      cfg.linkIntro.sections=(d.linkIntro&&d.linkIntro.sections)||clone(DEFAULTS.linkIntro.sections);
      if(!cfg.linkIntro.sections.some(s=>s.k==="reportage")){
        cfg.linkIntro.sections.unshift(clone(DEFAULTS.linkIntro.sections[0]));
      }
      cfg.backlinks.rows=(d.backlinks&&d.backlinks.rows)||clone(DEFAULTS.backlinks.rows);
      if(!cfg.backlinks.rows.some(r=>String(r.place||"").includes("لینک پرومکس")||String(r.code||"").toLowerCase()==="promax")){
        cfg.backlinks.rows.push(clone(DEFAULTS.backlinks.rows[DEFAULTS.backlinks.rows.length-1]));
      }
      cfg.banners.rows=(d.banners&&d.banners.rows)||clone(DEFAULTS.banners.rows);
      cfg.about.facts=(d.about&&d.about.facts)||clone(DEFAULTS.about.facts);
      if(KEY==="tezt-cloud-proposal-v1"&&d.layoutVersion!==DEFAULTS.layoutVersion){
        cfg.layoutVersion=DEFAULTS.layoutVersion;
        cfg.pageOrder=clone(DEFAULTS.pageOrder);
        cfg.pageEnabled=clone(DEFAULTS.pageEnabled);
        cfg.reportage.title=DEFAULTS.reportage.title;
        cfg.stats.title=DEFAULTS.stats.title;cfg.stats.eyebrow=DEFAULTS.stats.eyebrow;
        if(!cfg.cover.logo){cfg.cover.logo=DEFAULTS.cover.logo;cfg.cover.logoBg=DEFAULTS.cover.logoBg;}
        migratedAbout=true;
      }
      if(KEY==="tezt-cloud-proposal-v1"){
        if(cfg.site.pv==="۱۲٫۵ میلیون"||cfg.site.pv==="۳۰ میلیون"){cfg.site.pv=DEFAULTS.site.pv;migratedAbout=true;}
        if(+cfg.site.da===68){cfg.site.da=DEFAULTS.site.da;migratedAbout=true;}
        if(+cfg.stats.female===62){cfg.stats.female=DEFAULTS.stats.female;migratedAbout=true;}
        if(cfg.cover.date==="تابستان ۱۴۰۵"){cfg.cover.date=DEFAULTS.cover.date;migratedAbout=true;}
        if(cfg.cover.subtitle==="باهم بیاید بسازیم روزها رو"){cfg.cover.subtitle=DEFAULTS.cover.subtitle;migratedAbout=true;}
        if(String(cfg.about.body||"").includes("بیش از ۳۰ میلیون بازدید ماهانه")){cfg.about.body=cfg.about.body.replace("بیش از ۳۰ میلیون بازدید ماهانه","بیش از ۴۰ میلیون بازدید ماهانه");migratedAbout=true;}
        if(String(cfg.about.body||"").includes("بیش از ۳۵ میلیون بازدید ماهانه")){cfg.about.body=cfg.about.body.replace("بیش از ۳۵ میلیون بازدید ماهانه","بیش از ۴۰ میلیون بازدید ماهانه");migratedAbout=true;}
        (cfg.about.facts||[]).forEach(f=>{if(f&&(f.n==="+٣٥ میلیون"||f.n==="+۳۵ میلیون"||f.n==="+۳۰ میلیون")){f.n="+۴۰ میلیون";migratedAbout=true;}});
      }
      cfg.services.groups=(d.services&&d.services.groups)||clone(DEFAULTS.services.groups);
      const migratedRates=applyCurrentRateCard(d.rateCardVersion);
      if(migratedRates||migratedAbout){await backupStored();await setStored(JSON.stringify(cfg));}
      if(cfg.stats.fr==="صفحه ۲ از ۳")cfg.stats.fr=DEFAULTS.stats.fr;
      if(cfg.site.fr==="صفحه ۳ از ۳")cfg.site.fr=DEFAULTS.site.fr;
      if(cfg.stats.fr==="صفحه ۳ از ۴")cfg.stats.fr=DEFAULTS.stats.fr;
      if(cfg.site.fr==="صفحه ۴ از ۴")cfg.site.fr=DEFAULTS.site.fr;
      if(cfg.about.fr==="صفحه ۲ از ۵")cfg.about.fr=DEFAULTS.about.fr;
      if(cfg.stats.fr==="صفحه ۳ از ۵")cfg.stats.fr=DEFAULTS.stats.fr;
      if(cfg.site.fr==="صفحه ۴ از ۵")cfg.site.fr=DEFAULTS.site.fr;
      if(cfg.services.fr==="صفحه ۵ از ۵")cfg.services.fr=DEFAULTS.services.fr;
      if(cfg.about.fr==="صفحه ۲ از ۶")cfg.about.fr=DEFAULTS.about.fr;
      if(cfg.stats.fr==="صفحه ۳ از ۶")cfg.stats.fr=DEFAULTS.stats.fr;
      if(cfg.site.fr==="صفحه ۴ از ۶")cfg.site.fr=DEFAULTS.site.fr;
      if(cfg.services.fr==="صفحه ۵ از ۶")cfg.services.fr=DEFAULTS.services.fr;
      if(cfg.contact.fr==="صفحه ۶ از ۶")cfg.contact.fr=DEFAULTS.contact.fr;
      if(cfg.about.fr==="صفحه ۲ از ۷")cfg.about.fr=DEFAULTS.about.fr;
      if(cfg.stats.fr==="صفحه ۳ از ۷")cfg.stats.fr=DEFAULTS.stats.fr;
      if(cfg.site.fr==="صفحه ۴ از ۷")cfg.site.fr=DEFAULTS.site.fr;
      if(cfg.services.fr==="صفحه ۵ از ۷")cfg.services.fr=DEFAULTS.services.fr;
      if(cfg.reportage.fr==="صفحه ۶ از ۷")cfg.reportage.fr=DEFAULTS.reportage.fr;
      if(cfg.contact.fr==="صفحه ۷ از ۷")cfg.contact.fr=DEFAULTS.contact.fr;
      if(cfg.about.fr==="صفحه ۲ از ۸")cfg.about.fr=DEFAULTS.about.fr;
      if(cfg.stats.fr==="صفحه ۳ از ۸")cfg.stats.fr=DEFAULTS.stats.fr;
      if(cfg.site.fr==="صفحه ۴ از ۸")cfg.site.fr=DEFAULTS.site.fr;
      if(cfg.services.fr==="صفحه ۵ از ۸")cfg.services.fr=DEFAULTS.services.fr;
      if(cfg.reportage.fr==="صفحه ۶ از ۸")cfg.reportage.fr=DEFAULTS.reportage.fr;
      if(cfg.backlinks.fr==="صفحه ۷ از ۸")cfg.backlinks.fr=DEFAULTS.backlinks.fr;
      if(cfg.contact.fr==="صفحه ۸ از ۸")cfg.contact.fr=DEFAULTS.contact.fr;
      if(cfg.about.fr==="صفحه ۲ از ۹")cfg.about.fr=DEFAULTS.about.fr;
      if(cfg.stats.fr==="صفحه ۳ از ۹")cfg.stats.fr=DEFAULTS.stats.fr;
      if(cfg.site.fr==="صفحه ۴ از ۹")cfg.site.fr=DEFAULTS.site.fr;
      if(cfg.services.fr==="صفحه ۵ از ۹")cfg.services.fr=DEFAULTS.services.fr;
      if(cfg.reportage.fr==="صفحه ۶ از ۹")cfg.reportage.fr=DEFAULTS.reportage.fr;
      if(cfg.backlinks.fr==="صفحه ۷ از ۹")cfg.backlinks.fr=DEFAULTS.backlinks.fr;
      if(cfg.banners.fr==="صفحه ۸ از ۹")cfg.banners.fr=DEFAULTS.banners.fr;
      if(!cfg.banners.fr2)cfg.banners.fr2=DEFAULTS.banners.fr2;
      if(!cfg.banners.title2)cfg.banners.title2=DEFAULTS.banners.title2;
      if(cfg.contact.fr==="صفحه ۹ از ۹")cfg.contact.fr=DEFAULTS.contact.fr;
      if(cfg.reportage.fr==="صفحه ۶ از ۱۰")cfg.reportage.fr=DEFAULTS.reportage.fr;
      if(cfg.backlinks.fr==="صفحه ۷ از ۱۰"||cfg.backlinks.fr==="صفحه ۸ از ۱۰")cfg.backlinks.fr=DEFAULTS.backlinks.fr;
      if(cfg.banners.fr==="صفحه ۸ از ۱۰"||cfg.banners.fr==="صفحه ۹ از ۱۰")cfg.banners.fr=DEFAULTS.banners.fr;
      if(cfg.banners.fr2==="صفحه ۹ از ۱۰"||cfg.banners.fr2==="صفحه ۱۰ از ۱۰")cfg.banners.fr2=DEFAULTS.banners.fr2;
      if(cfg.contact.fr==="صفحه ۱۰ از ۱۰")cfg.contact.fr=DEFAULTS.contact.fr;
      if(cfg.about.fr==="صفحه ۲ از ۱۰")cfg.about.fr=DEFAULTS.about.fr;
      if(cfg.stats.fr==="صفحه ۳ از ۱۰")cfg.stats.fr=DEFAULTS.stats.fr;
      if(cfg.site.fr==="صفحه ۴ از ۱۰")cfg.site.fr=DEFAULTS.site.fr;
      if(cfg.services.fr==="صفحه ۵ از ۱۰")cfg.services.fr=DEFAULTS.services.fr;
      if(cfg.about.fr==="صفحه ۲ از ۱۱")cfg.about.fr=DEFAULTS.about.fr;
      if(cfg.stats.fr==="صفحه ۳ از ۱۱")cfg.stats.fr=DEFAULTS.stats.fr;
      if(cfg.site.fr==="صفحه ۴ از ۱۱")cfg.site.fr=DEFAULTS.site.fr;
      if(cfg.services.fr==="صفحه ۵ از ۱۱")cfg.services.fr=DEFAULTS.services.fr;
      if(cfg.reportage.fr==="صفحه ۶ از ۱۱")cfg.reportage.fr=DEFAULTS.reportage.fr;
      if(cfg.linkIntro.fr==="صفحه ۷ از ۱۱")cfg.linkIntro.fr=DEFAULTS.linkIntro.fr;
      if(cfg.backlinks.fr==="صفحه ۸ از ۱۱")cfg.backlinks.fr=DEFAULTS.backlinks.fr;
      if(cfg.banners.fr==="صفحه ۹ از ۱۱")cfg.banners.fr=DEFAULTS.banners.fr;
      if(cfg.banners.fr2==="صفحه ۱۰ از ۱۱")cfg.banners.fr2=DEFAULTS.banners.fr2;
      if(cfg.contact.fr==="صفحه ۱۱ از ۱۱")cfg.contact.fr=DEFAULTS.contact.fr;
      if(cfg.about.fr==="صفحه ۲ از ۱۲")cfg.about.fr=DEFAULTS.about.fr;
      if(cfg.stats.fr==="صفحه ۳ از ۱۲")cfg.stats.fr=DEFAULTS.stats.fr;
      if(cfg.site.fr==="صفحه ۴ از ۱۲")cfg.site.fr=DEFAULTS.site.fr;
      if(cfg.services.fr==="صفحه ۵ از ۱۲")cfg.services.fr=DEFAULTS.services.fr;
      if(cfg.reportage.fr==="صفحه ۶ از ۱۲")cfg.reportage.fr=DEFAULTS.reportage.fr;
      if(cfg.linkIntro.fr==="صفحه ۷ از ۱۲")cfg.linkIntro.fr=DEFAULTS.linkIntro.fr;
      if(cfg.backlinks.fr==="صفحه ۸ از ۱۲")cfg.backlinks.fr=DEFAULTS.backlinks.fr;
      if(cfg.adPlaces.fr==="صفحه ۹ از ۱۲")cfg.adPlaces.fr=DEFAULTS.adPlaces.fr;
      if(cfg.banners.fr==="صفحه ۱۰ از ۱۲")cfg.banners.fr=DEFAULTS.banners.fr;
      if(cfg.banners.fr2==="صفحه ۱۱ از ۱۲")cfg.banners.fr2=DEFAULTS.banners.fr2;
      if(cfg.contact.fr==="صفحه ۱۲ از ۱۲")cfg.contact.fr=DEFAULTS.contact.fr;
      if(cfg.about.fr==="صفحه ۲ از ۱۳")cfg.about.fr=DEFAULTS.about.fr;
      if(cfg.stats.fr==="صفحه ۳ از ۱۳")cfg.stats.fr=DEFAULTS.stats.fr;
      if(cfg.site.fr==="صفحه ۴ از ۱۳")cfg.site.fr=DEFAULTS.site.fr;
      if(cfg.services.fr==="صفحه ۵ از ۱۳")cfg.services.fr=DEFAULTS.services.fr;
      if(cfg.reportage.fr==="صفحه ۶ از ۱۳")cfg.reportage.fr=DEFAULTS.reportage.fr;
      if(cfg.linkIntro.fr==="صفحه ۷ از ۱۳")cfg.linkIntro.fr=DEFAULTS.linkIntro.fr;
      if(cfg.backlinks.fr==="صفحه ۸ از ۱۳")cfg.backlinks.fr=DEFAULTS.backlinks.fr;
      if(cfg.adPlaces.fr==="صفحه ۹ از ۱۳")cfg.adPlaces.fr=DEFAULTS.adPlaces.fr;
      if(cfg.banners.fr==="صفحه ۱۰ از ۱۳")cfg.banners.fr=DEFAULTS.banners.fr;
      if(cfg.banners.fr2==="صفحه ۱۱ از ۱۳")cfg.banners.fr2=DEFAULTS.banners.fr2;
      if(cfg.contact.fr==="صفحه ۱۲ از ۱۳")cfg.contact.fr=DEFAULTS.contact.fr;
      if(cfg.packages.fr==="صفحه ۱۳ از ۱۳")cfg.packages.fr=DEFAULTS.packages.fr;
      if(!cfg.push.fr)cfg.push.fr=DEFAULTS.push.fr;
      if(!cfg.packages.fr)cfg.packages.fr=DEFAULTS.packages.fr;
    }}catch(e){}}

  (async function init(){await load();sync();renderAll(true);mount(true);setTimeout(fit,60);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{renderAll(false);fit();});})();
})();

