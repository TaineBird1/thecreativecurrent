(() => {
 const c=window.CC_CONFIG;
 const label=document.body.dataset.vertical==="hospitality"?"hospitality / travel":"trades / solar";
 const wa=c.whatsapp+"?text="+encodeURIComponent("Hi Creative Current, I'd like to arrange a 15-minute AI team call for my "+label+" business.");
 document.querySelectorAll("a[data-booking]").forEach(book=>{
  book.href=book.dataset.booking==="website"?c.calUrl:c.aiCalUrl;
 });
 document.querySelectorAll("a[data-brief]").forEach(link=>{link.href=c.tallyUrl;});
 document.querySelectorAll("a[data-whatsapp]").forEach(alt=>{alt.href=wa;alt.hidden=false;});
})();
