"use strict";
function hexA(hex,a){const h=hex.replace("#","");const n=h.length===3?h.split("").map(c=>c+c).join(""):h;
    return `rgba(${parseInt(n.slice(0,2),16)},${parseInt(n.slice(2,4),16)},${parseInt(n.slice(4,6),16)},${a})`;}

function escapeHtml(value){
  return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function localizeDigitsIn(root){
  if(!root)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode()))node.nodeValue=toFa(node.nodeValue);
}
function toEnDigits(value){
  const fa="۰۱۲۳۴۵۶۷۸۹", ar="٠١٢٣٤٥٦٧٨٩";
  return String(value).replace(/[۰-۹٠-٩]/g,ch=>{
    const i=fa.indexOf(ch);
    return i>-1?String(i):String(ar.indexOf(ch));
  });
}
const fmtTotal=s=>escapeHtml(toFa(s)).replace(/٪٪(.+?)٪٪/g,'<b>$1</b>');

