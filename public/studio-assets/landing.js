(() => {
 const c=window.CC_CONFIG;
 const label=document.body.dataset.vertical==="hospitality"?"hospitality / travel":"trades / solar";
 const wa=c.whatsapp+"?text="+encodeURIComponent("Hi Creative Current, I'd like to arrange a 15-minute AI team call for my "+label+" business.");
 const book=document.querySelector("[data-booking]"),alt=document.querySelector("[data-whatsapp]");
 if(c.calUrl){book.href=c.calUrl;book.textContent="Book a Free 15-Min Discovery Call";alt.href=wa;alt.hidden=false;}else{book.href=wa;}
})();
