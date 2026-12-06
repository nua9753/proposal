(function(){
  "use strict";

  const STORAGE_KEY="media-kit-proposal-v1";
  const PAGE_W=679, PAGE_H=480;
  const PAGE_NAMES={cover:"کاور",placement:"جایگاه پیشنهادی",stats:"چرا نمناک",packages:"پکیج‌ها",bonuses:"افزونه‌های کمپین",closing:"شروع همکاری"};
  const APPROACH_VERSION="media-kit-outreach-v13";
  let needsApproachUpgrade=false;
  const DEFAULTS={
    approach:{mode:"competitor",source:"رسانه فعلی",contentVersion:APPROACH_VERSION},
    logos:{namnak:"",partner:""},
    partner:{name:"برند شما",color:"#c2410c"},
    namnakColor:"#0b7b7b",
    fixedColor:"#0b7b7b",
    colorMode:"split",
    placementImages:{desktop:"",mobile:""},
    cover:{
      eyebrow:"پیشنهاد اختصاصی همکاری رسانه‌ای",
      title:"حضور هدفمند برند شما در نمناک",
      subtitle:"یک مسیر روشن برای دیده‌شدن در جایگاه پرتوجه نمناک؛ با امکان تست، گزارش دقیق و انتخاب سطح اجرای متناسب با هدف کمپین.",
      metaLeft:"تابستان ۱۴۰۵",
      metaRight:"نسخه اختصاصی جایگاه"
    },
    placement:{
      eyebrow:"جایگاه منتخب کمپین",
      title:"برند شما، در اولین قاب توجه",
      lead:"بنر هدر پیش از شروع مطالعه در دید کاربر قرار می‌گیرد و پیام برند را در دسکتاپ و موبایل، واضح و قابل‌اندازه‌گیری نمایش می‌دهد.",
      dimensionsDesktop:"۹۷۰ × ۲۵۰ پیکسل",
      dimensionsMobile:"۳۲۰ × ۱۰۰ پیکسل",
      frameLabel:"namnak.com",
      bannerTitle:"پیام تبلیغاتی برند شما",
      bannerSub:"دقیقاً همین‌جا",
      details:[
        {title:"نقطه نمایش",text:"هدر بالای صفحه؛ در تمام سایت یا مجموعه صفحات منتخب کمپین"},
        {title:"نحوه حضور",text:"استیکی و همراه کاربر هنگام مطالعه، بدون ایجاد وقفه در تجربه محتوا"},
        {title:"فرمت اجرا",text:"تصویر یا HTML واکنش‌گرا با پیام کوتاه، هویت برند و دعوت به اقدام"},
        {title:"اندازه‌گیری",text:"ثبت مستقل Impression و Click و ارائه گزارش شفاف از نتیجه اجرا"}
      ]
    },
    stats:{
      eyebrow:"ظرفیت رسانه‌ای نمناک",
      title:"پشت این جایگاه، مخاطب واقعی قرار دارد",
      lead:"برای تصمیم‌گیری دقیق‌تر، ظرفیت این جایگاه را با داده‌های واقعی مخاطبان نمناک ببینید.",
      metrics:[
        {value:"۴٫۲ میلیون",label:"کاربر فعال در ماه"},
        {value:"۷۸٪ موبایل",label:"سهم تجربه در موبایل"},
        {value:"۴۱ میلیون",label:"صفحه دیده‌شده در ماه"},
        {value:"واقعی و ارگانیک",label:"ورودی کاربران از جست‌وجو"}
      ],
      note:"منبع آمار مخاطب، داده‌های به‌روز Analytics نمناک است. هدف Impression، Click و CTR پس از مشخص‌شدن بازه و سطح پوشش در برنامه نهایی اجرا ثبت می‌شود."
    },
    packages:{
      eyebrow:"دو مدل اجرا، متناسب با تصمیم شما",
      title:"تست کنترل‌شده یا اجرای مستقیم",
      lead:"اگر به داده بیشتری برای تصمیم نیاز دارید، جایگاه را ۷ روز تست کنید؛ اگر برنامه رسانه‌ای شما مشخص است، اجرای بنر را مستقیماً در بازه دلخواه آغاز کنید.",
      stampText:"جایگاه استیکی می‌باشد",
      items:[
        {badge:"تست کنترل‌شده",title:"تست ۷ روزه",hook:"نتیجه جایگاه را با داده واقعی ارزیابی کنید",price:"۸۵,۰۰۰,۰۰۰",priceNote:"تومان / ۷ روز",highlight:false,bullets:"نمایش بنر به‌مدت ۷ روز\nثبت دقیق Impression و Click\nگزارش کامل نتیجه در پایان تست"},
        {badge:"اجرای مستقیم",title:"اجرای بنر",hook:"بازه و سطح پوشش را متناسب با هدف کمپین انتخاب کنید",price:"۱۵۵,۰۰۰,۰۰۰",priceNote:"تومان / بازه انتخابی",highlight:true,bullets:"نمایش در جایگاه منتخب\nانتخاب بازه و سطح پوشش\nگزارش دقیق عملکرد کمپین"}
      ]
    },
    bonuses:{
      eyebrow:"افزونه‌های تقویت عملکرد",
      title:"هر نمایش، فرصت بیشتری برای اثرگذاری",
      lead:"این افزونه‌ها کنار جایگاه اصلی فعال می‌شوند تا پیام برند در نقاط تماس بیشتری دیده شود و مسیر کاربر از توجه تا اقدام کوتاه‌تر شود.",
      note:"افزونه‌های منتخب بر اساس هدف کمپین و بدون هزینه افزوده در پیشنهاد شما لحاظ می‌شوند.",
      items:[
        {type:"push",title:"پوش نوتیفیکیشن",text:"پیام کمپین را در زمان مناسب دوباره مقابل کاربران قرار می‌دهد",included:true},
        {type:"native",title:"همسان مطالب پیشنهادی",text:"برند را در مسیر طبیعی مطالعه و میان پیشنهادهای محتوایی دیده‌شدنی می‌کند",included:true},
        {type:"reportage",title:"رپورتاژ آگهی",text:"فضای بیشتری برای توضیح داستان، مزیت و پیشنهاد برند فراهم می‌کند",included:true},
        {type:"backlink",title:"بک‌لینک",text:"مسیر مستقیمی از محتوای مرتبط به صفحه هدف برند ایجاد می‌کند",included:true}
      ]
    },
    closing:{
      eyebrow:"قدم بعدی، هماهنگی جزئیات اجرا",
      title:"شرایط کمپین را متناسب با برند شما تنظیم کنیم",
      lead:"در یک گفت‌وگوی کوتاه، زمان رزرو، شرایط تخفیف، طراحی محتوای تبلیغاتی و جزئیات اجرا را بررسی می‌کنیم تا پیشنهاد نهایی دقیق و قابل‌اجرا باشد.",
      ctaText:"هماهنگی رزرو و شرایط همکاری",
      email:"namnak.com@gmail.com",
      phone:"09966159839",
      telegram:"@namnak_com"
    }
  };

  let state;
  let currentPage="cover";
  let currentTab="show";
  let saveTimer=0;
  let wheelLocked=false;
  let scrollFrame=0;

  const $=id=>document.getElementById(id);
  const clone=value=>JSON.parse(JSON.stringify(value));
  const escapeHtml=value=>String(value==null?"":value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[ch]));
  const lines=value=>escapeHtml(value).replace(/\r?\n/g,"<br>");
  const toFa=value=>String(value).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
  const bullets=value=>String(value||"").split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map(x=>`<li>${escapeHtml(x)}</li>`).join("");

  function approachCopy(mode){
    const brand=(state.partner.name||"برند شما").trim()||"برند شما";
    const source=(state.approach&&state.approach.source||"رسانه فعلی").trim()||"رسانه فعلی";
    if(mode==="new")return {
      cover:{eyebrow:"پیشنهاد اختصاصی همکاری رسانه‌ای",title:`حضور هدفمند ${brand} در نمناک`,subtitle:"یک مسیر روشن برای دیده‌شدن در جایگاه پرتوجه نمناک؛ با امکان تست، گزارش دقیق و انتخاب سطح اجرای متناسب با هدف کمپین.",metaRight:`پیشنهاد اختصاصی ${brand}`},
      placement:{eyebrow:"جایگاه منتخب کمپین",title:"برند شما، در اولین قاب توجه",lead:"بنر هدر پیش از شروع مطالعه در دید کاربر قرار می‌گیرد و پیام برند را در دسکتاپ و موبایل، واضح و قابل‌اندازه‌گیری نمایش می‌دهد."},
      stats:{eyebrow:"ظرفیت رسانه‌ای نمناک",title:"پشت این جایگاه، مخاطب واقعی قرار دارد",lead:"برای تصمیم‌گیری دقیق‌تر، ظرفیت این جایگاه را با داده‌های واقعی مخاطبان نمناک ببینید.",note:"منبع آمار مخاطب، داده‌های به‌روز Analytics نمناک است. هدف Impression، Click و CTR پس از مشخص‌شدن بازه و سطح پوشش در برنامه نهایی اجرا ثبت می‌شود."},
      packages:{eyebrow:"دو مدل اجرا، متناسب با تصمیم شما",title:"تست کنترل‌شده یا اجرای مستقیم",lead:"اگر به داده بیشتری برای تصمیم نیاز دارید، جایگاه را ۷ روز تست کنید؛ اگر برنامه رسانه‌ای شما مشخص است، اجرای بنر را مستقیماً در بازه دلخواه آغاز کنید."},
      bonuses:{eyebrow:"افزونه‌های تقویت عملکرد",title:"هر نمایش، فرصت بیشتری برای اثرگذاری",lead:"این افزونه‌ها کنار جایگاه اصلی فعال می‌شوند تا پیام برند در نقاط تماس بیشتری دیده شود و مسیر کاربر از توجه تا اقدام کوتاه‌تر شود.",note:"افزونه‌های منتخب بر اساس هدف کمپین و بدون هزینه افزوده در پیشنهاد شما لحاظ می‌شوند."},
      closing:{eyebrow:"قدم بعدی، هماهنگی جزئیات اجرا",title:"شرایط کمپین را متناسب با برند شما تنظیم کنیم",lead:"در یک گفت‌وگوی کوتاه، زمان رزرو، شرایط تخفیف، طراحی محتوای تبلیغاتی و جزئیات اجرا را بررسی می‌کنیم تا پیشنهاد نهایی دقیق و قابل‌اجرا باشد.",ctaText:"هماهنگی رزرو و شرایط همکاری"},
      packagesMeta:[
        {badge:"تست کنترل‌شده",title:"تست ۷ روزه",hook:"نتیجه جایگاه را با داده واقعی ارزیابی کنید",priceNote:"تومان / ۷ روز",bullets:"نمایش بنر به‌مدت ۷ روز\nثبت دقیق Impression و Click\nگزارش کامل نتیجه در پایان تست"},
        {badge:"اجرای مستقیم",title:"اجرای بنر",hook:"بازه و سطح پوشش را متناسب با هدف کمپین انتخاب کنید",priceNote:"تومان / بازه انتخابی",bullets:"نمایش در جایگاه منتخب\nانتخاب بازه و سطح پوشش\nگزارش دقیق عملکرد کمپین"}
      ]
    };
    return {
      cover:{eyebrow:"پیشنهاد توسعه پوشش رسانه‌ای",title:`ادامه حضور ${brand}، این بار در نمناک`,subtitle:`با توجه به حضور ${brand} در ${source}، این پیشنهاد همان پیام را به مخاطبان تازه نمناک می‌رساند و نتیجه را به‌صورت مستقل اندازه‌گیری می‌کند.`,metaRight:`پیشنهاد مکمل حضور در ${source}`},
      placement:{eyebrow:"یک نقطه تماس تازه برای کمپین فعلی",title:"پیام فعلی شما، مقابل مخاطبان تازه",lead:`طرح تبلیغاتی فعلی شما در ${source} می‌تواند با کمترین تغییر در هدر نمناک نمایش داده شود؛ با پوشش دسکتاپ و موبایل و گزارش مستقل Impression و Click.`},
      stats:{eyebrow:"ظرفیت مکمل برای کمپین فعلی",title:"پوشش تازه، با داده‌ای مستقل برای مقایسه",lead:`نمناک پیام کمپین شما در ${source} را به جامعه تازه‌ای از کاربران فارسی‌زبان می‌رساند و امکان مقایسه شفاف عملکرد را فراهم می‌کند.`,note:"منبع آمار مخاطب، داده‌های به‌روز Analytics نمناک است. هدف Impression، Click و CTR پس از مشخص‌شدن بازه و سطح پوشش در برنامه نهایی اجرا ثبت می‌شود."},
      packages:{eyebrow:"دو مدل برای ارزیابی و توسعه",title:"مقایسه کنترل‌شده یا اجرای مستقیم",lead:`برای مقایسه نمناک با ${source}، تست ۷ روزه همراه گزارش مستقل را انتخاب کنید؛ یا اجرای بنر را مستقیماً در بازه و سطح پوشش دلخواه آغاز کنید.`},
      bonuses:{eyebrow:"افزونه‌های توسعه اثرگذاری",title:"پیام کمپین را در نقاط تماس بیشتری ادامه دهید",lead:"این افزونه‌ها کنار بنر نمناک فعال می‌شوند تا پیام فعلی برند به یک نمایش محدود نماند و مسیر بیشتری برای توجه، مطالعه و ورود به صفحه هدف ایجاد شود.",note:"افزونه‌های منتخب بر اساس هدف کمپین و بدون هزینه افزوده در پیشنهاد شما لحاظ می‌شوند."},
      closing:{eyebrow:"قدم بعدی، بررسی شرایط اجرا",title:"حضور برند در نمناک را دقیق و قابل‌اجرا تنظیم کنیم",lead:"در یک گفت‌وگوی کوتاه، زمان رزرو، شرایط تخفیف، تطبیق یا طراحی محتوای تبلیغاتی و جزئیات اجرا را بررسی می‌کنیم.",ctaText:"هماهنگی رزرو و شرایط همکاری"},
      packagesMeta:[
        {badge:"تست قابل‌مقایسه",title:"تست ۷ روزه",hook:`نتیجه نمناک را کنار عملکرد ${source} بسنجید`,priceNote:"تومان / ۷ روز",bullets:"نمایش بنر به‌مدت ۷ روز\nثبت مستقل Impression و Click\nگزارش کامل برای مقایسه نتیجه"},
        {badge:"اجرای مستقیم",title:"اجرای بنر",hook:"پوشش کمپین فعلی را به مخاطبان تازه گسترش دهید",priceNote:"تومان / بازه انتخابی",bullets:"نمایش در جایگاه منتخب\nانتخاب بازه و سطح پوشش\nگزارش مستقل عملکرد کمپین"}
      ]
    };
  }
  function applyApproachCopy(mode){
    state.approach=state.approach||clone(DEFAULTS.approach);
    state.approach.mode=mode;
    state.approach.contentVersion=APPROACH_VERSION;
    const copy=approachCopy(mode);
    Object.assign(state.cover,copy.cover);
    Object.assign(state.placement,copy.placement);
    Object.assign(state.stats,copy.stats);
    if(state.stats.metrics&&state.stats.metrics[2]&&String(state.stats.metrics[2].value||"").match(/۹۰ میلیون|۱۲٫۵ میلیون|۳۰ میلیون/))state.stats.metrics[2].value="۴۱ میلیون";
    Object.assign(state.packages,copy.packages);
    Object.assign(state.bonuses,copy.bonuses);
    Object.assign(state.closing,copy.closing);
    state.packages.items=copy.packagesMeta.map((meta,index)=>Object.assign({},state.packages.items[index]||DEFAULTS.packages.items[index],meta,{highlight:index===1}));
  }

  function merge(base,saved){
    if(Array.isArray(base))return Array.isArray(saved)?saved.map((v,i)=>typeof v==="object"&&v!==null?merge(base[i]||{},v):v):clone(base);
    if(base&&typeof base==="object"){
      const out=clone(base);
      if(saved&&typeof saved==="object")Object.keys(saved).forEach(key=>{out[key]=key in base?merge(base[key],saved[key]):saved[key];});
      return out;
    }
    return saved==null?base:saved;
  }
  function loadState(){
    try{const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null");needsApproachUpgrade=!saved||!saved.approach||saved.approach.contentVersion!==APPROACH_VERSION;return merge(DEFAULTS,saved);}catch(error){needsApproachUpgrade=true;return clone(DEFAULTS);}
  }
  state=loadState();
  function persist(){
    clearTimeout(saveTimer);
    saveTimer=setTimeout(()=>{
      localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
      $("savedState")?.classList.add("flash");
      setTimeout(()=>$("savedState")?.classList.remove("flash"),700);
    },160);
  }
  function getPath(path){return path.split(".").reduce((obj,key)=>obj==null?undefined:obj[key],state);}
  function setPath(path,value){
    const keys=path.split(".");let target=state;
    keys.slice(0,-1).forEach(key=>target=target[key]);
    target[keys[keys.length-1]]=value;
  }

  function logo(kind,className=""){
    const source=state.logos[kind];
    const fallback=kind==="namnak"?"ن":(state.partner.name||"؟").trim().charAt(0)||"؟";
    const alt=kind==="namnak"?"لوگوی نمناک":"لوگوی "+state.partner.name;
    return `<div class="${className}">${source?`<img src="${escapeHtml(source)}" alt="${escapeHtml(alt)}">`:`<span>${escapeHtml(fallback)}</span>`}</div>`;
  }
  function headLogos(){return `<div class="jp-head-logos">${logo("namnak","jp-mini-logo namnak")}<i>×</i>${logo("partner","jp-mini-logo partner")}</div>`;}
  function footer(){return "";}

  function renderCover(){
    const c=state.cover;
    const coverBadges=state.approach.mode==="new"?["جایگاه پرتوجه","گزارش مستقل عملکرد","اجرای منعطف"]:["دسترسی به مخاطب تازه","گزارش مستقل","امکان مقایسه عملکرد"];
    return `<div class="classic-page classic-cover joint-cover">
      <div class="cl-cover">
        <div class="joint-logo-pair">${logo("namnak","cl-logo big namnak-mark")}<div class="brand-cross">×</div>${logo("partner","cl-logo big partner-mark")}</div>
        <div class="cl-eyebrow">${escapeHtml(c.eyebrow)}</div>
        <h1>${lines(c.title)}</h1>
        <p>${lines(c.subtitle)}</p>
        <div class="joint-cover-badges">${coverBadges.map(item=>`<span>${item}</span>`).join("")}</div>
        <div class="cl-meta"><span>${escapeHtml(c.metaLeft)}</span><span>${escapeHtml(c.metaRight)}</span></div>
      </div>${footer(1)}</div>`;
  }
  function renderPlacement(){
    const p=state.placement;
    const mediaFrame=(kind,label,dimensions)=>{
      const source=state.placementImages[kind];
      const image=source?`<div class="mk-uploaded-media">
        <img class="mk-image-backdrop" src="${escapeHtml(source)}" alt="" aria-hidden="true">
        <img class="mk-placement-image" src="${escapeHtml(source)}" alt="تصویر واقعی جایگاه ${label}">
      </div>`:`<div class="mk-placement-placeholder">
        <div class="mk-placeholder-copy"><span>پیش‌نمایش جایگاه</span><b>${escapeHtml(p.bannerTitle)}</b><small>${kind==="desktop"?escapeHtml(p.bannerSub):"نسخه موبایل کمپین"}</small></div>
        <div class="mk-placeholder-ui"><i></i><i></i><i></i></div>
      </div>`;
      return `<section class="mk-device-card mk-device-${kind}">
        <div class="mk-device-meta"><div><span class="mk-live-dot"></span><b>${label}</b></div><span class="mk-dimension">${escapeHtml(dimensions)}</span></div>
        <div class="mk-browser-frame">
          <div class="mk-browser-bar"><div><i></i><i></i><i></i></div><span>${kind==="desktop"?escapeHtml(p.frameLabel):"mobile preview"}</span></div>
          <div class="mk-browser-canvas">${image}<div class="mk-site-context" aria-hidden="true"><div class="mk-context-head"><i></i><i></i></div><div class="mk-context-grid"><span></span><span></span><span></span></div><div class="mk-context-lines"><i></i><i></i><i></i></div></div></div>
        </div>
      </section>`;
    };
    return `<div class="classic-page joint-placement-page">
      <div class="cl-head"><div><div class="cl-eyebrow">${escapeHtml(p.eyebrow)}</div><h1>${lines(p.title)}</h1></div>${headLogos()}</div>
      <div class="mk-placement-layout">
        <div class="mk-visual-composition">
          ${mediaFrame("desktop","نمای دسکتاپ",p.dimensionsDesktop)}
          ${mediaFrame("mobile","نمای موبایل",p.dimensionsMobile)}
          <div class="mk-visual-note"><span></span>نمای واقعی جایگاه در دو دستگاه</div>
        </div>
        <aside class="mk-editorial-copy" aria-label="مشخصات اجرای جایگاه">
          <div class="mk-editorial-kicker"><span>MEDIA PLACEMENT</span><b>جایگاه منتخب کمپین</b></div>
          <p class="mk-editorial-lead">${lines(p.lead)}</p>
          <div class="mk-spec-list">${p.details.map((item,index)=>`<div class="mk-spec-row"><span>${toFa(index+1).padStart(2,"۰")}</span><div><b>${escapeHtml(item.title)}</b><p>${lines(item.text)}</p></div></div>`).join("")}</div>
        </aside>
      </div>
      ${footer(2)}</div>`;
  }
  function renderStats(){
    const s=state.stats;
    return `<div class="classic-page joint-stats-page">
      <div class="cl-head"><div><div class="cl-eyebrow">${escapeHtml(s.eyebrow)}</div><h1>${lines(s.title)}</h1></div>${headLogos()}</div>
      <p class="jp-stats-lead">${lines(s.lead)}</p>
      <div class="jp-metrics jp-metrics-big">${s.metrics.map(item=>`<div class="jp-metric"><b>${escapeHtml(item.value)}</b><span>${escapeHtml(item.label)}</span></div>`).join("")}</div>
      <div class="jp-data-note">${lines(s.note)}</div>
      ${footer(3)}</div>`;
  }
  function renderPackages(){
    const c=state.packages;
    const packageCount=Math.min(c.items.length,3),highlightIndex=Math.max(0,c.items.findIndex(item=>item.highlight));
    return `<div class="classic-page joint-packages-page">
      <div class="cl-head"><div><div class="cl-eyebrow">${escapeHtml(c.eyebrow)}</div><h1>${lines(c.title)}</h1></div>${headLogos()}</div>
      <p class="jp-packages-lead">${lines(c.lead)}</p>
      <div class="jp-package-grid count-${packageCount}">${c.items.map(item=>`
        <section class="jp-package-card${item.highlight?" highlight":""}">
          ${item.highlight?'<div class="jp-package-ribbon">پیشنهاد ما</div>':""}
          <div class="jp-package-badge">${escapeHtml(item.badge)}</div>
          <h2>${escapeHtml(item.title)}</h2>
          ${item.hook?`<p class="jp-package-hook">${escapeHtml(item.hook)}</p>`:""}
          <div class="jp-package-price"><b>${escapeHtml(item.price)}</b><span>${escapeHtml(item.priceNote)}</span></div>
          <ul>${bullets(item.bullets)}</ul>
        </section>`).join("")}</div>
      ${String(c.stampText||"").trim()?`<div class="jp-package-stamp stamp-count-${packageCount} stamp-target-${highlightIndex}"><span>${lines(c.stampText)}</span></div>`:""}
      ${footer(4)}</div>`;
  }
  function renderBonuses(){
    const c=state.bonuses;
    const selected=(c.items||[]).filter(item=>item.included);
    const visual=type=>({
      push:`<svg viewBox="0 0 120 82" aria-hidden="true"><rect class="v-paper" x="34" y="5" width="52" height="72" rx="10"/><rect class="v-screen" x="40" y="13" width="40" height="55" rx="5"/><circle class="v-fill" cx="60" cy="28" r="9"/><path class="v-line" d="M56 28c0-5 8-5 8 0v5l3 4H53l3-4zM58 40h4"/><rect class="v-pop" x="68" y="14" width="43" height="23" rx="7"/><circle class="v-fill" cx="78" cy="25" r="4"/><path class="v-soft-line" d="M86 22h17M86 27h12"/></svg>`,
      native:`<svg viewBox="0 0 120 82" aria-hidden="true"><rect class="v-paper" x="6" y="9" width="108" height="65" rx="8"/><path class="v-soft-line" d="M6 23h108"/><circle class="v-fill" cx="15" cy="16" r="2"/><circle class="v-muted" cx="22" cy="16" r="2"/><rect class="v-screen" x="13" y="30" width="42" height="34" rx="5"/><rect class="v-accent" x="61" y="30" width="44" height="12" rx="4"/><path class="v-soft-line" d="M61 49h38M61 55h31M61 61h23"/><path class="v-check" d="m42 54 5 5 10-12"/></svg>`,
      reportage:`<svg viewBox="0 0 120 82" aria-hidden="true"><path class="v-paper" d="M27 5h58l13 13v59H27z"/><path class="v-soft-line" d="M85 5v14h13"/><rect class="v-screen" x="36" y="25" width="53" height="20" rx="4"/><path class="v-soft-line" d="M36 53h53M36 59h44M36 65h49"/><circle class="v-accent" cx="83" cy="37" r="14"/><path class="v-check" d="m76 37 5 5 9-11"/></svg>`,
      backlink:`<svg viewBox="0 0 120 82" aria-hidden="true"><rect class="v-paper" x="7" y="9" width="106" height="64" rx="8"/><path class="v-soft-line" d="M7 22h106M18 34h35M18 42h27M18 50h39"/><path class="v-link" d="M66 51 77 40a12 12 0 0 1 17 17L83 68a12 12 0 0 1-17 0M87 31a12 12 0 0 0-17 0L59 42a12 12 0 0 0 17 17l11-11"/><path class="v-cursor" d="m96 52 12 6-6 2 3 7-4 2-3-7-5 4z"/></svg>`
    }[type]||"");
    const cards=selected.length?selected.map(item=>`<section class="jp-bonus-card">
      <div class="jp-bonus-visual">${visual(item.type)}</div>
      <div class="jp-bonus-copy"><div class="jp-bonus-kicker"><span>همراه کمپین</span><b>بدون هزینه</b></div><h2>${escapeHtml(item.title)}</h2><p>${lines(item.text)}</p></div>
    </section>`).join(""):`<div class="jp-bonus-empty">افزونه‌های متناسب با این پیشنهاد را از پنل انتخاب کنید.</div>`;
    return `<div class="classic-page joint-bonuses-page">
      <div class="cl-head"><div><div class="cl-eyebrow">${escapeHtml(c.eyebrow)}</div><h1>${lines(c.title)}</h1></div>${headLogos()}</div>
      <p class="jp-bonuses-lead">${lines(c.lead)}</p>
      <div class="jp-bonus-grid count-${Math.min(selected.length,4)}">${cards}</div>
      <div class="jp-bonus-note"><span>✓</span><p>${lines(c.note)}</p></div>
      ${footer(5)}</div>`;
  }
  function renderClosing(){
    const c=state.closing;
    const telegram=String(c.telegram||"").trim().replace(/^https?:\/\/t\.me\//i,"").replace(/^@/,"");
    const phone=String(c.phone||"").replace(/[^\d+]/g,"");
    return `<div class="classic-page joint-closing-page">
      <div class="jp-closing">
        <div class="jp-closing-logos">${logo("namnak","jp-mini-logo namnak")}<i>×</i>${logo("partner","jp-mini-logo partner")}</div>
        <div class="cl-eyebrow">${escapeHtml(c.eyebrow)}</div>
        <h1>${lines(c.title)}</h1>
        <p>${lines(c.lead)}</p>
        <a class="jp-cta" href="https://t.me/${escapeHtml(telegram)}" target="_blank" rel="noopener"><span>${escapeHtml(c.ctaText)}</span></a>
        <div class="jp-contact-band"><a href="mailto:${escapeHtml(c.email)}">${escapeHtml(c.email)}</a><i></i><a href="tel:${escapeHtml(phone)}">${escapeHtml(c.phone)}</a><i></i><a href="https://t.me/${escapeHtml(telegram)}" target="_blank" rel="noopener">${escapeHtml(c.telegram)}</a></div>
      </div>${footer(6)}</div>`;
  }
  function renderPage(page){
    if(page==="cover")return renderCover();
    if(page==="placement")return renderPlacement();
    if(page==="stats")return renderStats();
    if(page==="packages")return renderPackages();
    if(page==="bonuses")return renderBonuses();
    return renderClosing();
  }

  function applyColors(){
    const namnak=state.namnakColor||"#0b7b7b";
    const partner=state.partner.color||"#c2410c";
    const fixed=state.fixedColor||namnak;
    const isFixed=state.colorMode==="fixed";
    document.body.style.setProperty("--nm-acc",isFixed?fixed:namnak);
    document.body.style.setProperty("--pt-acc",isFixed?fixed:partner);
  }
  function renderShow(){
    applyColors();
    document.querySelectorAll("[data-slot]").forEach(slot=>{
      const cap=slot.querySelector(".page-cap");
      slot.innerHTML=renderPage(slot.dataset.slot);
      if(cap)slot.appendChild(cap);
    });
    fitShow();
  }
  function renderPreview(){
    const host=$("previewStage");
    host.innerHTML=renderPage(currentPage);
    $("previewLabel").textContent="پیش‌نمایش "+PAGE_NAMES[currentPage];
    fitPreview();
  }
  function renderAll(){
    $("brandSub").textContent="· نمناک × "+(state.partner.name||"برند شما");
    renderShow();renderPreview();
  }

  function fitShow(){
    const stage=$("showStage3");
    if(!stage||currentTab!=="show")return;
    const scale=Math.max(.28,Math.min((stage.clientWidth-52)/PAGE_W,(stage.clientHeight-112)/PAGE_H,1));
    document.querySelectorAll("[data-slot]").forEach(slot=>{
      const page=slot.querySelector(".classic-page");
      slot.style.width=(PAGE_W*scale)+"px";
      slot.style.height=(PAGE_H*scale)+"px";
      if(page){page.style.transformOrigin="top left";page.style.transform=`scale(${scale})`;}
    });
  }
  function fitPreview(){
    if(currentTab!=="admin")return;
    const pane=document.querySelector(".preview-pane");
    const host=$("previewStage");
    const page=host.querySelector(".classic-page");
    if(!pane||!page)return;
    const scale=Math.max(.2,Math.min((pane.clientWidth-52)/PAGE_W,(pane.clientHeight-72)/PAGE_H,1.05));
    host.style.width=(PAGE_W*scale)+"px";host.style.height=(PAGE_H*scale)+"px";
    page.style.transformOrigin="top left";page.style.transform=`scale(${scale})`;
  }
  function centeredTop(slot,stage){return Math.max(0,slot.offsetTop-(stage.clientHeight-slot.clientHeight)/2);}
  function goToPage(index){
    const stage=$("showStage3"),slots=Array.from(stage.querySelectorAll("[data-slot]"));
    const target=Math.max(0,Math.min(slots.length-1,index));
    stage.scrollTo({top:centeredTop(slots[target],stage),behavior:"auto"});
    stage.dataset.active=String(target);
  }

  const FIELDS={
    cover:[
      {title:"سناریوی پیشنهاد فروش",approach:true},
      {title:"نام برند طرف مقابل",fields:[["نام برند شریک","partner.name","text"]]},
      {title:"متن‌های کاور",fields:[
        ["عنوان کوچک","cover.eyebrow","text"],["عنوان اصلی","cover.title","textarea"],["زیرعنوان","cover.subtitle","textarea"],["متن پایین راست","cover.metaLeft","text"],["متن پایین چپ","cover.metaRight","text"]
      ]},
      {title:"لوگوهای دو برند",upload:true},
      {title:"رنگ‌بندی برند",colorPicker:true}
    ],
    placement:[
      {title:"معرفی جایگاه",fields:[["عنوان کوچک","placement.eyebrow","text"],["عنوان جایگاه","placement.title","text"],["توضیح اصلی","placement.lead","textarea"],["ابعاد پیشنهادی دسکتاپ","placement.dimensionsDesktop","text"],["ابعاد پیشنهادی موبایل","placement.dimensionsMobile","text"],["آدرس نمایشی بالای ماکاپ دسکتاپ","placement.frameLabel","text"],["متن داخل بنر (وقتی عکس ندارید)","placement.bannerTitle","text"],["دعوت به اقدام (وقتی عکس ندارید، فقط دسکتاپ)","placement.bannerSub","text"]]},
      {title:"عکس واقعی جایگاه",placementUpload:true},
      {title:"جزئیات اجرا",fields:DEFAULTS.placement.details.flatMap((_,i)=>[[`عنوان جزئیات ${toFa(i+1)}`,`placement.details.${i}.title`,`text`],[`توضیح جزئیات ${toFa(i+1)}`,`placement.details.${i}.text`,`textarea`]])}
    ],
    stats:[
      {title:"سربرگ صفحه",fields:[["عنوان کوچک","stats.eyebrow","text"],["عنوان اصلی","stats.title","text"],["توضیح صفحه","stats.lead","textarea"]]},
      {title:"آمار مخاطب",fields:DEFAULTS.stats.metrics.flatMap((_,i)=>[[`عدد ${toFa(i+1)}`,`stats.metrics.${i}.value`,`text`],[`توضیح عدد ${toFa(i+1)}`,`stats.metrics.${i}.label`,`text`]]).concat([["یادداشت منبع آمار","stats.note","textarea"]])}
    ],
    packages:[
      {title:"سربرگ صفحه",fields:[["عنوان کوچک","packages.eyebrow","text"],["عنوان اصلی","packages.title","text"],["توضیح صفحه","packages.lead","textarea"],["متن مهر گوشه صفحه","packages.stampText","text"]]},
      {title:"مدیریت پکیج‌ها",packageManager:true}
    ],
    bonuses:[
      {title:"سربرگ صفحه",fields:[["عنوان کوچک","bonuses.eyebrow","text"],["عنوان اصلی","bonuses.title","text"],["توضیح صفحه","bonuses.lead","textarea"],["یادداشت رایگان بودن خدمات","bonuses.note","textarea"]]},
      {title:"افزونه‌های تقویت تبلیغ",bonusManager:true}
    ],
    closing:[
      {title:"متن پایانی",fields:[["عنوان کوچک","closing.eyebrow","text"],["عنوان اصلی","closing.title","textarea"],["پیام پایانی","closing.lead","textarea"],["متن دکمه دعوت به اقدام","closing.ctaText","text"]]},
      {title:"راه‌های ارتباطی",fields:[["ایمیل","closing.email","text"],["شماره تماس","closing.phone","text"],["تلگرام","closing.telegram","text"]]}
    ]
  };

  const groupIcon='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9h8M8 13h8"/></svg>';
  function fieldHtml(field){
    const [label,path,type]=field,value=getPath(path)||"";
    return `<div class="field"><label>${escapeHtml(label)}</label>${type==="textarea"?`<textarea data-path="${path}">${escapeHtml(value)}</textarea>`:`<input type="text" data-path="${path}" value="${escapeHtml(value)}">`}</div>`;
  }
  function uploadBlock(){
    const preview=(kind,label)=>`<div class="field"><label>${label}</label><div class="upload-row"><div class="upload-preview">${state.logos[kind]?`<img src="${escapeHtml(state.logos[kind])}" alt="${label}">`:"هنوز تصویری انتخاب نشده"}</div><button type="button" class="btn" data-upload="${kind}">انتخاب لوگو</button></div></div>`;
    return `<div class="body">${preview("namnak","لوگوی نمناک")}${preview("partner","لوگوی برند شریک")}<small class="hint">فایل PNG شفاف بهترین نتیجه را در قاب‌های اصلی می‌دهد.</small></div>`;
  }
  function placementUploadBlock(){
    const row=(kind,label,size)=>`<div class="field"><label>${label} <small class="size-hint">(اندازه پیشنهادی: ${size})</small></label><div class="upload-row"><div class="upload-preview">${state.placementImages[kind]?`<img src="${escapeHtml(state.placementImages[kind])}" alt="${label}">`:"ماکاپ پیش‌فرض نمایش داده می‌شود"}</div><button type="button" class="btn" data-upload="placementImage${kind==="desktop"?"Desktop":"Mobile"}">انتخاب تصویر</button></div></div>`;
    return `<div class="body">${row("desktop","اسکرین‌شات دسکتاپ","۹۷۰ × ۲۵۰ پیکسل")}${row("mobile","اسکرین‌شات موبایل","۳۲۰ × ۱۰۰ پیکسل")}<small class="hint">اسکرین‌شات واقعی جایگاه (مثلاً از سایت رقیب) را در همین اندازه‌ها آپلود کنید؛ داخل ماکاپ و در فایل مشتری هم ذخیره می‌شود.</small></div>`;
  }
  function colorPickerBlock(){
    return `<div class="body">
      <div class="field"><label>حالت رنگ کاور</label><div class="theme-options">
        <button type="button" class="theme-option${state.colorMode==="split"?" on":""}" data-mode="split">دو رنگ (نصف‌نصف)</button>
        <button type="button" class="theme-option${state.colorMode==="fixed"?" on":""}" data-mode="fixed">رنگ ثابت</button>
      </div></div>
      <div class="field"><label>رنگ ما (نمناک)</label><input type="color" data-color="namnakColor" value="${escapeHtml(state.namnakColor)}"></div>
      <div class="field"><label>رنگ شریک</label><input type="color" data-color="partner.color" value="${escapeHtml(state.partner.color)}"></div>
      <div class="field"><label>رنگ ثابت (وقتی حالت رنگ ثابت فعاله)</label><input type="color" data-color="fixedColor" value="${escapeHtml(state.fixedColor)}"></div>
      <small class="hint">حالت «دو رنگ» کاور و دکمه پایانی را نصف‌نصف بین رنگ ما و رنگ شریک تقسیم می‌کند؛ حالت «رنگ ثابت» همه‌جا از یک رنگ یکدست استفاده می‌کند.</small>
    </div>`;
  }
  function approachBlock(){
    const competitor=state.approach.mode!=="new";
    return `<div class="body">
      <div class="field"><label>نوع پیشنهاد</label><div class="approach-options">
        <button type="button" class="theme-option${competitor?" on":""}" data-approach-mode="competitor">توسعه از رسانه دیگر</button>
        <button type="button" class="theme-option${competitor?"":" on"}" data-approach-mode="new">شروع همکاری جدید</button>
      </div></div>
      <div class="field approach-source${competitor?"":" is-hidden"}"><label>نام سایت یا رسانه‌ای که برند در آن تبلیغ کرده</label><input type="text" data-path="approach.source" value="${escapeHtml(state.approach.source||"")}" placeholder="مثلاً سایت رقیب یا نام رسانه"></div>
      <small class="hint">با تغییر سناریو، متن پیشنهادی هر پنج صفحه متناسب با هدف فروش بازنویسی می‌شود و همچنان می‌توانید همه متن‌ها را دستی ویرایش کنید.</small>
    </div>`;
  }
  function packageManagerBlock(){
    const items=state.packages.items||[];
    const editors=items.map((item,index)=>`<article class="package-editor-item">
      <div class="package-editor-head"><b>پکیج ${toFa(index+1)}</b><div>
        <button type="button" data-package-move="-1" data-package-index="${index}" ${index===0?"disabled":""}>↑</button>
        <button type="button" data-package-move="1" data-package-index="${index}" ${index===items.length-1?"disabled":""}>↓</button>
        <button type="button" class="package-delete" data-package-delete="${index}" ${items.length<=1?"disabled":""}>حذف</button>
      </div></div>
      <div class="package-editor-grid">
        <div class="field"><label>برچسب بالای پکیج</label><input type="text" data-path="packages.items.${index}.badge" value="${escapeHtml(item.badge||"")}"></div>
        <div class="field"><label>نام پکیج</label><input type="text" data-path="packages.items.${index}.title" value="${escapeHtml(item.title||"")}"></div>
        <div class="field package-editor-wide"><label>مزیت اصلی؛ یک جمله کوتاه</label><input type="text" data-path="packages.items.${index}.hook" value="${escapeHtml(item.hook||"")}"></div>
        <div class="field"><label>قیمت</label><input type="text" data-path="packages.items.${index}.price" value="${escapeHtml(item.price||"")}"></div>
        <div class="field"><label>توضیح قیمت یا مدت اجرا</label><input type="text" data-path="packages.items.${index}.priceNote" value="${escapeHtml(item.priceNote||"")}"></div>
        <div class="field package-editor-wide"><label>ویژگی‌ها؛ هر مورد یک خط</label><textarea data-path="packages.items.${index}.bullets">${escapeHtml(item.bullets||"")}</textarea></div>
      </div>
      <label class="package-recommended"><input type="checkbox" data-package-highlight="${index}" ${item.highlight?"checked":""}><span>این پکیج به‌عنوان «پیشنهاد ما» برجسته شود</span></label>
    </article>`).join("");
    return `<div class="body package-manager">${editors}<button type="button" class="btn package-add" data-package-add ${items.length>=3?"disabled":""}>+ افزودن پکیج جدید</button><small class="hint">بین یک تا سه پکیج قابل نمایش است. متن، قیمت، ترتیب و پکیج پیشنهادی را می‌توانید برای هر پیشنهاد جداگانه تنظیم کنید.</small></div>`;
  }
  function bonusManagerBlock(){
    const items=state.bonuses.items||[];
    return `<div class="body bonus-manager">${items.map((item,index)=>`<article class="bonus-editor-item">
      <label class="bonus-switch"><input type="checkbox" data-bonus-included="${index}" ${item.included?"checked":""}><span></span><b>نمایش در پیشنهاد</b></label>
      <div class="field"><label>عنوان خدمت</label><input type="text" data-path="bonuses.items.${index}.title" value="${escapeHtml(item.title||"")}"></div>
      <div class="field"><label>توضیح کوتاه</label><textarea data-path="bonuses.items.${index}.text">${escapeHtml(item.text||"")}</textarea></div>
    </article>`).join("")}<small class="hint">فقط افزونه‌های روشن در پیشنهاد مشتری نمایش داده می‌شوند و همگی بدون هزینه افزوده در نظر گرفته خواهند شد.</small></div>`;
  }
  function renderEditor(){
    $("editorControls").innerHTML=FIELDS[currentPage].map(group=>`<section class="group"><h3>${groupIcon}${escapeHtml(group.title)}</h3>${group.approach?approachBlock():group.packageManager?packageManagerBlock():group.bonusManager?bonusManagerBlock():group.upload?uploadBlock():group.placementUpload?placementUploadBlock():group.colorPicker?colorPickerBlock():`<div class="body">${group.fields.map(fieldHtml).join("")}</div>`}</section>`).join("");
    $("editorControls").querySelectorAll("[data-path]").forEach(input=>input.addEventListener("input",()=>{setPath(input.dataset.path,input.value);if(input.dataset.path==="partner.name"||input.dataset.path==="approach.source")applyApproachCopy(state.approach.mode);renderAll();persist();}));
    $("editorControls").querySelectorAll("[data-upload]").forEach(button=>button.addEventListener("click",()=>$(button.dataset.upload+"File").click()));
    $("editorControls").querySelectorAll("[data-color]").forEach(input=>input.addEventListener("input",()=>{setPath(input.dataset.color,input.value);renderAll();persist();}));
    $("editorControls").querySelectorAll("[data-mode]").forEach(button=>button.addEventListener("click",()=>{state.colorMode=button.dataset.mode;renderEditor();renderAll();persist();}));
    $("editorControls").querySelectorAll("[data-approach-mode]").forEach(button=>button.addEventListener("click",()=>{applyApproachCopy(button.dataset.approachMode);renderEditor();renderAll();persist();}));
    $("editorControls").querySelectorAll("[data-package-highlight]").forEach(input=>input.addEventListener("change",()=>{const index=Number(input.dataset.packageHighlight);state.packages.items.forEach((item,i)=>item.highlight=input.checked&&i===index);renderEditor();renderAll();persist();}));
    $("editorControls").querySelectorAll("[data-bonus-included]").forEach(input=>input.addEventListener("change",()=>{state.bonuses.items[Number(input.dataset.bonusIncluded)].included=input.checked;renderAll();persist();}));
    $("editorControls").querySelectorAll("[data-package-delete]").forEach(button=>button.addEventListener("click",()=>{if(state.packages.items.length<=1)return;state.packages.items.splice(Number(button.dataset.packageDelete),1);renderEditor();renderAll();persist();}));
    $("editorControls").querySelectorAll("[data-package-move]").forEach(button=>button.addEventListener("click",()=>{const from=Number(button.dataset.packageIndex),to=from+Number(button.dataset.packageMove);if(to<0||to>=state.packages.items.length)return;const [item]=state.packages.items.splice(from,1);state.packages.items.splice(to,0,item);renderEditor();renderAll();persist();}));
    const addPackage=$("editorControls").querySelector("[data-package-add]");if(addPackage)addPackage.addEventListener("click",()=>{if(state.packages.items.length>=3)return;state.packages.items.push({badge:"مدل جدید",title:"نام پکیج",hook:"مزیت اصلی این پیشنهاد",price:"",priceNote:"تومان / بازه اجرا",highlight:false,bullets:"ویژگی اول\nویژگی دوم\nویژگی سوم"});renderEditor();renderAll();persist();});
  }

  function readImage(file,callback){
    if(!file||!file.type.startsWith("image/"))return;
    const reader=new FileReader();reader.onload=()=>callback(reader.result);reader.readAsDataURL(file);
  }
  $("namnakFile").addEventListener("change",event=>readImage(event.target.files[0],src=>{state.logos.namnak=src;renderEditor();renderAll();persist();}));
  $("partnerFile").addEventListener("change",event=>readImage(event.target.files[0],src=>{state.logos.partner=src;renderEditor();renderAll();persist();}));
  $("placementImageDesktopFile").addEventListener("change",event=>readImage(event.target.files[0],src=>{state.placementImages.desktop=src;renderEditor();renderAll();persist();}));
  $("placementImageMobileFile").addEventListener("change",event=>readImage(event.target.files[0],src=>{state.placementImages.mobile=src;renderEditor();renderAll();persist();}));

  document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>{
    currentTab=tab.dataset.tab;
    document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===tab));
    $("showView").classList.toggle("active",currentTab==="show");
    $("adminView").classList.toggle("active",currentTab==="admin");
    if(currentTab==="show"){fitShow();goToPage(0);}else{renderPreview();}
  }));
  $("editSeg").querySelectorAll("button").forEach(button=>button.addEventListener("click",()=>{
    currentPage=button.dataset.page;
    $("editSeg").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===button));
    renderEditor();renderPreview();
  }));

  const stage=$("showStage3");
  stage.addEventListener("wheel",event=>{
    if(Math.abs(event.deltaY)<5||Math.abs(event.deltaY)<Math.abs(event.deltaX))return;
    event.preventDefault();
    if(wheelLocked)return;
    wheelLocked=true;
    const active=Number(stage.dataset.active||0);
    goToPage(active+(event.deltaY>0?1:-1));
    setTimeout(()=>wheelLocked=false,220);
  },{passive:false});
  stage.addEventListener("scroll",()=>{
    if(scrollFrame)return;
    scrollFrame=requestAnimationFrame(()=>{
      scrollFrame=0;
      const slots=Array.from(stage.querySelectorAll("[data-slot]"));
      let nearest=0,distance=Infinity;
      slots.forEach((slot,index)=>{const d=Math.abs(centeredTop(slot,stage)-stage.scrollTop);if(d<distance){distance=d;nearest=index;}});
      stage.dataset.active=String(nearest);
    });
  },{passive:true});
  stage.addEventListener("touchend",()=>goToPage(Number(stage.dataset.active||0)),{passive:true});
  document.addEventListener("keydown",event=>{
    if(currentTab!=="show")return;
    const active=Number(stage.dataset.active||0);
    if(["ArrowDown","PageDown"," "].includes(event.key)){event.preventDefault();goToPage(active+1);}
    else if(["ArrowUp","PageUp"].includes(event.key)){event.preventDefault();goToPage(active-1);}
    else if(event.key==="Home"){event.preventDefault();goToPage(0);}
    else if(event.key==="End"){event.preventDefault();goToPage(stage.querySelectorAll("[data-slot]").length-1);}
  });
  window.addEventListener("resize",()=>{fitShow();fitPreview();if(currentTab==="show")goToPage(Number(stage.dataset.active||0));});

  function printProposal(){
    const area=$("printArea");area.innerHTML="";
    document.querySelectorAll("[data-slot] .classic-page").forEach(page=>{
      const wrapper=document.createElement("div");wrapper.className="print-page";
      const pageClone=page.cloneNode(true);pageClone.style.transform="none";pageClone.style.transformOrigin="";
      wrapper.appendChild(pageClone);area.appendChild(wrapper);
    });
    document.body.classList.add("print-landscape");
    document.documentElement.style.setProperty("--print-scale","1.653");
    const oldTitle=document.title;document.title="مدیا-کیت-نمناک-"+(state.partner.name||"برند");
    setTimeout(()=>window.print(),80);
    setTimeout(()=>{area.innerHTML="";document.body.classList.remove("print-landscape");document.documentElement.style.removeProperty("--print-scale");document.title=oldTitle;},900);
  }

  function customerViewerRuntime(){
    "use strict";
    const stage=document.getElementById("customerStage");
    const pages=Array.from(stage.querySelectorAll(".customer-page"));
    const counter=document.getElementById("pageCounter");
    const pageWidth=Number(document.body.dataset.pageWidth),pageHeight=Number(document.body.dataset.pageHeight);
    let active=0,scrollFrame=0;
    const clamp=value=>Math.max(0,Math.min(pages.length-1,value));
    function update(){counter.textContent=(active+1).toLocaleString("fa-IR")+" / "+pages.length.toLocaleString("fa-IR");}
    function fit(){const scale=Math.min((innerWidth-28)/pageWidth,(innerHeight-28)/pageHeight,1.35);pages.forEach(page=>{const inner=page.querySelector(".customer-page-inner"),canvas=inner.firstElementChild;inner.style.width=(pageWidth*scale)+"px";inner.style.height=(pageHeight*scale)+"px";canvas.style.transformOrigin="top left";canvas.style.transform="scale("+scale+")";});}
    function go(index){active=clamp(index);stage.scrollTo({top:active*stage.clientHeight,behavior:"auto"});update();}
    stage.addEventListener("scroll",()=>{if(scrollFrame)return;scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;active=clamp(Math.round(stage.scrollTop/stage.clientHeight));update();});},{passive:true});
    document.addEventListener("keydown",event=>{if(["ArrowDown","PageDown"," "].includes(event.key)){event.preventDefault();go(active+1);}else if(["ArrowUp","PageUp"].includes(event.key)){event.preventDefault();go(active-1);}else if(event.key==="Home"){event.preventDefault();go(0);}else if(event.key==="End"){event.preventDefault();go(pages.length-1);}});
    document.getElementById("previousPage").addEventListener("click",()=>go(active-1));document.getElementById("nextPage").addEventListener("click",()=>go(active+1));document.getElementById("savePdf").addEventListener("click",()=>window.print());addEventListener("resize",()=>{fit();go(active);});fit();go(0);
  }
  async function cssText(){
    const links=Array.from(document.querySelectorAll('link[rel="stylesheet"]')).filter(link=>/assets\/css\/.+\.css/.test(link.href));
    const chunks=[];
    for(const link of links){try{const response=await fetch(link.href,{cache:"no-store"});if(response.ok)chunks.push(await response.text());}catch(error){}}
    if(chunks.length===links.length&&chunks.length)return chunks.join("\n");
    const fallback=[];for(const sheet of Array.from(document.styleSheets)){if(!sheet.href||!/assets\/css\/.+\.css/.test(sheet.href))continue;try{fallback.push(Array.from(sheet.cssRules).map(rule=>rule.cssText).join("\n"));}catch(error){}}
    if(fallback.length)return fallback.join("\n");throw new Error("خواندن استایل مدیا کیت ممکن نشد.");
  }
  async function exportCustomer(){
    const css=await cssText();
    const pages=Array.from(document.querySelectorAll("[data-slot] .classic-page")).map(page=>{const pageClone=page.cloneNode(true);pageClone.style.transform="none";pageClone.style.transformOrigin="";return `<section class="customer-page"><div class="customer-page-inner">${pageClone.outerHTML}</div></section>`;}).join("");
    const runtime=`(${customerViewerRuntime.toString()})();`;
    const partnerColor=escapeHtml(state.partner.color||"#c2410c");
    const printCss=`@media print{html,body{width:auto;height:auto;overflow:visible!important;background:#fff!important}.customer-toolbar{display:none!important}.customer-stage{height:auto!important;overflow:visible!important;display:block!important}.customer-page{width:297mm!important;height:210mm!important;min-height:0!important;break-after:page;page-break-after:always;overflow:hidden!important;padding:0!important}.customer-page:last-child{break-after:auto;page-break-after:auto}.customer-page-inner{width:679px!important;height:480px!important}.customer-page-inner>.classic-page{transform:scale(1.653)!important;transform-origin:top left!important;box-shadow:none!important;border-radius:0!important}@page{size:A4 landscape;margin:0}}`;
    const html=`<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>مدیا کیت همکاری نمناک × ${escapeHtml(state.partner.name)}</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&family=Lalezar&display=swap" rel="stylesheet"><style>${css}\n${printCss}</style></head><body class="joint-proposal media-kit landscape-mode classic-mode" style="--pt-acc:${partnerColor}" data-page-width="679" data-page-height="480"><main class="customer-stage" id="customerStage">${pages}</main><nav class="customer-toolbar"><button type="button" id="previousPage">قبلی</button><span class="customer-counter" id="pageCounter"></span><button type="button" id="nextPage">بعدی</button><button type="button" class="customer-save" id="savePdf">ذخیره PDF</button></nav><script>${runtime}<\/script></body></html>`;
    const blob=new Blob([html],{type:"text/html;charset=utf-8"}),url=URL.createObjectURL(blob),anchor=document.createElement("a");anchor.href=url;anchor.download="media-kit-"+(state.partner.name||"partner")+"-customer.html";document.body.appendChild(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  }

  $("printProposal").addEventListener("click",printProposal);
  $("exportCustomer").addEventListener("click",async()=>{const button=$("exportCustomer"),label=button.textContent;button.disabled=true;button.textContent="در حال ساخت…";try{await exportCustomer();}catch(error){alert(error.message||"ساخت فایل ناموفق بود.");}finally{button.disabled=false;button.textContent=label;}});

  document.documentElement.style.setProperty("--cover-w",PAGE_W+"px");
  document.documentElement.style.setProperty("--cover-h",PAGE_H+"px");
  if(needsApproachUpgrade){
    state.placement.details=clone(DEFAULTS.placement.details);
    state.stats.metrics.forEach((item,index)=>{if(DEFAULTS.stats.metrics[index])item.label=DEFAULTS.stats.metrics[index].label;});
    state.bonuses.items=DEFAULTS.bonuses.items.map((item,index)=>Object.assign({},item,{included:state.bonuses.items[index]?state.bonuses.items[index].included:item.included}));
    applyApproachCopy(state.approach.mode||"competitor");
  }
  renderEditor();renderAll();goToPage(0);if(needsApproachUpgrade)persist();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{fitShow();fitPreview();});
})();
