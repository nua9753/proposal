"use strict";
const contactEl=document.createElement("div");
contactEl.className="cover contact-cover";
contactEl.innerHTML=`
  <div class="frame" data-frame><i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i></div>
  <div class="pg">
    <div class="p-eyebrow" data-eyebrow></div>
    <h1 class="ptitle" data-title></h1>
    <div class="hr"></div>
    <div class="contact-grid">
      <a class="contact-card email" data-email-link>
        <i class="contact-ic email-ic" data-icon-email aria-hidden="true"><i></i></i><span>ایمیل</span><b data-email></b>
      </a>
      <a class="contact-card telegram" data-telegram-link target="_blank" rel="noopener">
        <i class="contact-ic telegram-ic" data-icon-telegram aria-hidden="true"><i></i></i><span>تلگرام</span><b data-telegram></b>
      </a>
      <a class="contact-card phone" data-phone-link>
        <i class="contact-ic phone-ic" data-icon-phone aria-hidden="true"><i></i></i><span>تماس</span><b data-phone></b>
      </a>
      <a class="contact-card eitaa" data-eitaa-link target="_blank" rel="noopener">
        <i class="contact-ic eitaa-ic" data-icon-eitaa aria-hidden="true"><i></i></i><span>ایتا</span><b data-eitaa></b>
      </a>
    </div>
    <div class="footer-meta" data-footer><div data-fl></div><div data-fr></div></div>
  </div>`;

function renderContact(node){
  const x=cfg.contact, Q=s=>node.querySelector(s);
  const urlFromHandle=(value,base)=>{
    const v=String(value||"").trim();
    if(/^https?:\/\//i.test(v))return v;
    return base+v.replace(/^@/,"").replace(/^https?:\/\/[^/]+\//i,"").replace(/^t\.me\//i,"");
  };
  const phone=String(x.phone||"").replace(/[^\d+]/g,"");
  const setIcon=(name)=>{
    const el=Q(`[data-icon-${name}]`);
    const value=String((x.icons&&x.icons[name])||"").trim();
    el.classList.toggle("custom",!!value);
    el.classList.toggle("image",value.startsWith("data:image/"));
    el.innerHTML=value?(value.startsWith("data:image/")?`<img src="${value}" alt="">`:escapeHtml(value)):"<i></i>";
  };
  Q("[data-eyebrow]").textContent=x.eyebrow;
  Q("[data-title]").textContent=x.title;
  Q("[data-email]").textContent=x.email;
  Q("[data-telegram]").textContent=x.telegram;
  Q("[data-phone]").textContent=x.phone;
  Q("[data-eitaa]").textContent=x.eitaa;
  Q("[data-email-link]").href=`mailto:${String(x.email||"").trim()}`;
  Q("[data-telegram-link]").href=urlFromHandle(x.telegram,"https://t.me/");
  Q("[data-phone-link]").href=`tel:${phone}`;
  Q("[data-eitaa-link]").href=urlFromHandle(x.eitaa,"https://eitaa.com/");
  ["email","telegram","phone","eitaa"].forEach(setIcon);
  Q("[data-frame]").style.opacity=x.showFrame?"1":"0";
  Q("[data-footer]").classList.toggle("hidden",!x.showFooter);
  Q("[data-fl]").textContent=x.fl;
  Q("[data-fr]").textContent=x.fr;
}
