"use strict";
const THEMES={
    brass:{name:"شب و برنج",bg1:"#0A171C",bg2:"#0E262C",bg3:"#071317",accent:"#D8BC85",accentSoft:"#EFE0BD",text:"#F4EFE6",muted:"#9DB0AD",frame:"rgba(216,188,133,.42)",halo:"rgba(216,188,133,.20)",sec:"#7e9aa0",sw:"linear-gradient(160deg,#0E262C,#071317)",dot:"#D8BC85"},
    navy:{name:"نیلی سلطنتی",bg1:"#0B1530",bg2:"#15224A",bg3:"#0A1126",accent:"#C7A86B",accentSoft:"#E7D6AC",text:"#EEF1F8",muted:"#93A0C0",frame:"rgba(199,168,107,.44)",halo:"rgba(199,168,107,.18)",sec:"#6f7fae",sw:"linear-gradient(160deg,#15224A,#0A1126)",dot:"#C7A86B"},
    charcoal:{name:"زغالی پلاتین",bg1:"#141414",bg2:"#1f1f1f",bg3:"#0f0f0f",accent:"#C9C4BA",accentSoft:"#E6E2DA",text:"#F2F0EC",muted:"#97938B",frame:"rgba(201,196,186,.34)",halo:"rgba(201,196,186,.12)",sec:"#7d786f",sw:"linear-gradient(160deg,#1f1f1f,#0f0f0f)",dot:"#C9C4BA"},
    ivory:{name:"عاجی ادیتوریال",bg1:"#F7F3EA",bg2:"#EFE9DB",bg3:"#F2EDE2",accent:"#8A6A2F",accentSoft:"#6b531f",text:"#1B1B17",muted:"#6B6457",frame:"rgba(138,106,47,.45)",halo:"rgba(138,106,47,.12)",sec:"#a8946a",sw:"linear-gradient(160deg,#F7F3EA,#EFE9DB)",dot:"#8A6A2F"},
    star:{name:"ستاره بنفش",bg1:"#160820",bg2:"#2b1240",bg3:"#0d0614",accent:"#c084fc",accentSoft:"#ead6ff",text:"#fbf7ff",muted:"#bba7cc",frame:"rgba(192,132,252,.42)",halo:"rgba(192,132,252,.22)",sec:"#f0abfc",sw:"linear-gradient(160deg,#2b1240,#0d0614)",dot:"#c084fc"},
  };
  const DEFAULTS={
    theme:"star", accent:null, rateCardVersion:"setareh-official-rates-xlsx-2026-07-06",
    pageOrder:["cover","about","stats","services","reportage","linkIntro","backlinks","adPlaces","banners","banners2","contact","push","packages"],
    pageEnabled:{cover:true,about:true,stats:true,services:true,reportage:true,linkIntro:true,backlinks:true,adPlaces:true,banners:true,banners2:true,contact:true,push:true,packages:true},
    cover:{eyebrow:"پروپوزال همکاری",title:"ستاره",subtitle:"باهم بیاید بسازیم روزها رو",
      date:"تابستان ۱۴۰۵",version:"نسخه ۱٫۰",showFooter:true,showFrame:true,showHalo:true,logo:null,logoSize:138,logoBg:"",titleScale:1},
    stats:{eyebrow:"شناخت مخاطب",title:"آمار و دموگرافیک کاربران",showTotal:true,total:"ماهانه ٪٪۴٫۲ میلیون٪٪ کاربر یکتا",
      ageTitle:"توزیع سنی کاربران",cityTitle:"پراکندگی شهری",cityPresetVersion:"iran-populous-tehran-62",
      female:62,flabel:"زن",mlabel:"مرد",
      ages:[{l:"۱۸–۲۴",v:21},{l:"۲۵–۳۴",v:38},{l:"۳۵–۴۴",v:24},{l:"۴۵–۵۴",v:12},{l:"+۵۵",v:5}],
      cities:[{l:"تهران",v:62},{l:"مشهد",v:10},{l:"اصفهان",v:7},{l:"کرج",v:6},{l:"شیراز",v:5},{l:"تبریز",v:4},{l:"قم",v:3},{l:"اهواز",v:3}],
      showFrame:true,showFooter:true,fl:"پروپوزال ستاره",fr:"صفحه ۳ از ۱۴"},
    site:{eyebrow:"اعتبار و عملکرد",title:"آمار و اعتبار وبسایت",
      users:"۴٫۲ میلیون",usersLabel:"کاربر فعال ماهانه",
      pv:"۱۲٫۵ میلیون",pvLabel:"بازدید صفحه ماهانه",
      articles:"۸۵٬۰۰۰+",articlesLabel:"مقاله منتشرشده",
      dr:74,drLabel:"DR",da:68,daLabel:"DA",
      mobile:78,mobileLabel:"موبایل",desktopLabel:"دسکتاپ",
      cats:[{l:"سبک زندگی",v:24},{l:"سلامت و پزشکی",v:21},{l:"آشپزی",v:18},{l:"زیبایی و مد",v:15},{l:"سرگرمی",v:12},{l:"گردشگری",v:10}],
      showFrame:true,showFooter:true,fl:"پروپوزال ستاره",fr:"صفحه ۴ از ۱۴"},
    about:{eyebrow:"درباره ما",title:"ستاره؛ پل مطمئن برندها به مخاطب فارسی‌زبان",
      body:"ستاره از سال ۱۳۹۱ با تولید محتوای کاربردی و پاسخ‌محور، به بخشی قابل اعتماد از روزمره کاربران فارسی‌زبان تبدیل شده است؛ رسانه‌ای که مخاطب برای تصمیم، یادگیری و کشف موضوعات تازه به آن رجوع می‌کند.\nامروز با بیش از ۳۵ میلیون بازدید ماهانه و تحریریه‌ای متخصص، ستاره فرصت دیده‌شدن هدفمند را برای برندها فراهم می‌کند؛ جایی که پیام تبلیغاتی در کنار محتوای معتبر، طبیعی‌تر و اثرگذارتر دیده می‌شود.",
      facts:[{n:"١٣٩١",d:"سال آغاز فعالیت"},{n:"١۴ سال",d:"فعالیت مستمر"},{n:"+٣٥ میلیون",d:"بازدید ماهانه"},{n:"۱۵ رسانه",d:"در میان پربازدیدهای وب فارسی"}],
      showFrame:true,showFooter:true,fl:"پروپوزال ستاره",fr:"صفحه ۲ از ۱۴"},
    services:{eyebrow:"خدمات ما",title:"خدمات ستاره به کسب و کارها",rootLabel:"خدمات ستاره",
      note:"راهکارهای رسانه‌ای، محتوایی و تبلیغاتی برای اتصال برندها به مخاطبان هدف",
      groups:[{k:"direct",t:"تبلیغات مستقیم",items:["پوش نوتیفیکیشن","تبلیغات کلیکی","جایگاه همسان","جایگاه بنری"]},
        {k:"seo",t:"سئو و لینک‌سازی",items:["رپورتاژ آگهی","لینک پرومکس","بک‌لینک","تولید محتوا"]},
        {k:"pr",t:"روابط عمومی",items:["خبر آگهی"]}],
      showFrame:true,showFooter:true,fl:"پروپوزال ستاره",fr:"صفحه ۵ از ۱۴"},
    reportage:{eyebrow:"رپورتاژ",title:"تعرفه رپورتاژ آگهی",
      plans:[
        {oldPrice:"۸,۴۳۸,۰۰۰ تومان",price:"۸,۴۳۸,۰۰۰ تومان",discount:"نرخ رسمی",title:"انتشار رپورتاژ با تگ کسب و کار (تگ تبلیغاتی)"},
        {oldPrice:"۱۰,۹۱۳,۰۰۰ تومان",price:"۱۰,۹۱۳,۰۰۰ تومان",discount:"نرخ رسمی",title:"انتشار رپورتاژ بدون تگ تبلیغاتی + ۲۴ ساعت\nنمایش در باکس ویژه برای بازدهی بیشتر"}
      ],
      specs:["تعداد لینک فالو یا نوفالو: ۳ لینک","تعداد تصاویر: حداکثر ۳","تعداد مجاز کلمات: حداکثر ۹۰۰ کلمه","محل انتشار: دسته‌بندی مرتبط","انتشار در کانال تلگرام ستاره","نمایش در سایدبار باکس همچنین بخوانید به مدت ۱۲ ساعت"],
      showFrame:true,showFooter:true,fl:"پروپوزال ستاره",fr:"صفحه ۶ از ۱۴"},
    linkIntro:{eyebrow:"سئو و لینک‌سازی",title:"رپورتاژ، بک‌لینک و لینک پرومکس",
      sections:[
        {k:"reportage",title:"رپورتاژ آگهی",lead:"معرفی برند یا محصول در قالب محتوای خواندنی و کاربردی، نه تبلیغات مستقیم",items:["تقویت برندسازی و جایگاه ذهنی در مخاطب","بهبود سئو و ارتقای رتبه سایت در گوگل","افزایش اعتماد و اعتبار برند نزد مخاطبان"]},
        {k:"backlink",title:"بک‌لینک",lead:"لینکی که از یک وبسایت معتبر به سایت شما داده می‌شود",items:["افزایش اعتبار دامنه","بهبود رتبه در گوگل","جذب ترافیک هدفمند"]},
        {k:"promax",title:"لینک پرومکس",lead:"بک‌لینک از مقالات برتر رسانه‌ها در گوگل، بدون نیاز به تولید محتوای جدید",items:["صرفه‌جویی در زمان و هزینه‌های سئو","بهبود رتبه سایت از طریق مقالات دارای جایگاه برتر در گوگل","افزایش ترافیک هدفمند","اثربخشی بیشتر به دلیل ارتباط معنایی با کلمات کلیدی سایت شما"]}
      ],
      showFrame:true,showFooter:true,fl:"پروپوزال ستاره",fr:"صفحه ۷ از ۱۴"},
    backlinks:{eyebrow:"بک لینک‌ها",title:"تعرفه بک لینک‌ها",
      rows:[
        {code:"F",place:"سایدبار صفحات داخلی مرتبط",follow:"فالو",price:"7,560,000"},
        {code:"F",place:"سایدبار صفحه اصلی",follow:"فالو",price:"10,750,000"},
        {code:"J",place:"انتهای مطلب باکس بنفش رنگ",follow:"فالو",price:"18,000,000"},
        {code:"J",place:"انتهای مطلب باکس بنفش رنگ",follow:"نوفالو",price:"12,000,000"},
        {code:"K",place:"انتهای مطلب (عکس + متن)",follow:"فالو",price:"19,000,000"},
        {code:"Promax",place:"لینک پرومکس",follow:"فالو",price:"4,000,000"}
      ],
      showFrame:true,showFooter:true,fl:"پروپوزال ستاره",fr:"صفحه ۸ از ۱۴"},
    adPlaces:{eyebrow:"جایگاه‌های تبلیغاتی",title:"مشاهده جزئیات جایگاه‌ها",
      text:"مشاهده جزئیات جایگاه های تبلیغاتی روی سایت",
      hint:"برای مشاهده جایگاه‌ها روی دکمه زیر کلیک کنید",
      url:"https://setare.com/wp-content/themes/setare-themes/assets/images/single-desktop.jpg?v=1",
      showFrame:true,showFooter:true,fl:"پروپوزال ستاره",fr:"صفحه ۹ از ۱۴"},
    banners:{eyebrow:"بنرها",title:"تعرفه بنرها",title2:"تعرفه همسان‌ها",
      note:"برای جزئیات جایگاه‌ها، ابعاد بنر و نوع نمایش، در تلگرام پیام بدهید.",
      rows:[
        {name:"بنر A",desktop:"هدر تمام صفحات",mobile:"هدر تمام صفحات - استیکی",price:"99,000,000"},
        {name:"بنر B",desktop:"هدر تمام صفحات",mobile:"هدر تمام صفحات",price:"77,000,000"},
        {name:"بنر C",desktop:"سایدبار تمام صفحات",mobile:"صفحه بین ویژگی و همچنین بخوانید",price:"31,500,000"},
        {name:"بنر E",desktop:"میان مطلب تمام صفحات",mobile:"میان مطلب تمام صفحات",price:"107,350,000"},
        {name:"همسان H",desktop:"باکس مطالب پیشنهادی",mobile:"باکس مطالب پیشنهادی",price:"20,000,000"},
        {name:"همسان G",desktop:"باکس ویژگی",mobile:"باکس ویژگی",price:"15,000,000"},
        {name:"همسان I",desktop:"باکس همچنین بخوانید",mobile:"باکس همچنین بخوانید",price:"12,000,000"}
      ],
      showFrame:true,showFooter:true,fl:"پروپوزال ستاره",fr:"صفحه ۱۰ از ۱۴",fr2:"صفحه ۱۱ از ۱۴"},
    contact:{eyebrow:"اطلاعات ما",title:"راه‌های ارتباطی با ستاره",
      email:"namnak.com@gmail.com",telegram:"@namnak_com",phone:"09966159839",eitaa:"@nsadvertise",
      icons:{email:"",telegram:"",phone:"",eitaa:""},
      showFrame:true,showFooter:true,fl:"پروپوزال ستاره",fr:"صفحه ۱۲ از ۱۴"},
    push:{eyebrow:"تبلیغات مستقیم",title:"پوش نوتیفیکیشن",
      lead:"نمایش مستقیم پیام تبلیغاتی از طریق ارسال نوتیفیکیشن روی موبایل یا مرورگر کاربران",
      items:["اطلاع‌رسانی سریع و مستقیم","مناسب برای کمپین‌های تخفیف و معرفی محصول","جذب فوری ترافیک"],
      priceLabel:"هزینه ارسال پوش نوتیفیکیشن برای ۴.۵ میلیون کاربر ستاره",
      price:"۷,۸۰۰,۰۰۰ تومان",
      showFrame:true,showFooter:true,fl:"پروپوزال ستاره",fr:"صفحه ۱۳ از ۱۴"},
    packages:{eyebrow:"پیشنهاد همکاری",title:"پکیج‌های پیشنهادی تبلیغات و سئو",
      note:"برای دریافت پکیج اختصاصی متناسب با هدف کمپین، در تلگرام پیام بدهید.",
      rows:[
        {title:"پکیج برند",items:[
          ["بنر هدر A","99,000,000"],["بنر E میان‌مطلب","107,350,000"],["بنر C سایدبار","31,500,000"],["همسان H (پیشنهادی)","20,000,000"],["همسان G (وبگردی)","15,000,000"],["پوش نوتیفیکیشن","7,800,000"]
        ],total:"280,650,000",discount:"232,939,500",saving:"47,710,500"},
        {title:"پکیج سئو",items:[
          ["بک‌لینک صفحه اصلی","10,750,000"],["بک‌لینک J فالو (نوار بنفش)","18,000,000"],["4 رپورتاژ با تگ","33,752,000"],["لینک پرومکس","4,000,000"],["بک‌لینک K (تصویری)","19,000,000"],["بک‌لینک J نوفالو (نوار بنفش)","12,000,000"]
        ],total:"97,502,000",discount:"80,926,660",saving:"16,575,340"},
        {title:"پکیج سئو 2",items:[
          ["4 رپورتاژ","33,752,000"],["2 بک لینک","15,120,000"],["2 لینک پرومکس","8,000,000"]
        ],total:"56,872,000",discount:"47,203,760",saving:"9,668,240"},
        {title:"پکیج وایرال",items:[
          ["بنر هدر A","99,000,000"],["همسان G (وبگردی)","15,000,000"],["بنر E میان مطلب","107,350,000"],["همسان H (پیشنهادی)","20,000,000"],["4 ارسال پوش نوتیفیکشن","31,200,000"],["1 رپورتاژ بازدید","10,750,000"]
        ],total:"283,300,000",discount:"235,139,000",saving:"48,161,000"}
      ],
      showFrame:true,showFooter:true,fl:"پروپوزال ستاره",fr:"صفحه ۱۴ از ۱۴"},
  };

window.APP_ID="setareh-proposal";
window.BACKUP_SCHEMA="setareh-proposal-backup-v1";
window.BACKUP_PREFIX="setareh-proposal";
const KEY="setareh-proposal-v1";
const clone=o=>JSON.parse(JSON.stringify(o));
let cfg=clone(DEFAULTS);
const FA="۰۱۲۳۴۵۶۷۸۹"; const toFa=n=>String(n).replace(/[0-9]/g,d=>FA[d]);



