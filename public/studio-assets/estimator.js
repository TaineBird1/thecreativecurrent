(() => {
 const markets={za:{currency:"ZAR",symbol:"R",hospitality:[2,4,1200],trades:[12000,4500,500]},us:{currency:"USD",symbol:"$",hospitality:[2,4,110],trades:[1800,700,100]},uk:{currency:"GBP",symbol:"£",hospitality:[2,4,85],trades:[1400,550,75]}};
 const fields={hospitality:[["guests","Guests",1,100,1],["nights","Nights",1,365,1],["rate","Rate per guest per night",0,1000000,.01]],trades:[["materials","Materials / equipment",0,10000000,.01],["labour","Labour / installation",0,10000000,.01],["additional","Travel / other costs",0,10000000,.01]]};
 document.querySelectorAll('[data-estimator]').forEach(root=>{
  let mode=root.dataset.defaultMode||"hospitality",market="za";
  const form=root.querySelector("form"),inputs=root.querySelector(".est-inputs"),err=root.querySelector(".est-error");
  const money=n=>markets[market].symbol+new Intl.NumberFormat('en-ZA',{minimumFractionDigits:0,maximumFractionDigits:2}).format(n).replace(/\u00a0/g,",");
  const round=n=>Math.round((n+Number.EPSILON)*100)/100;
  function calculate(){
   const numbers=Array.from(form.querySelectorAll("input[type=number]"));
   if(numbers.some(i=>i.value.trim()===""||!i.validity.valid||!Number.isFinite(i.valueAsNumber))){err.textContent="Enter valid values within the specified ranges.";for(const k of ["total","deposit","balance"])root.querySelector("[data-est-"+k+"]").textContent="—";return;}
   err.textContent="";
   const values=fields[mode].map(([name])=>form.elements[name].valueAsNumber);
   const total=round(mode==="hospitality"?values[0]*values[1]*values[2]:values.reduce((a,b)=>a+b,0));
   const deposit=round(total*form.elements.deposit.valueAsNumber/100);
   root.querySelector("[data-est-total]").textContent=money(total);
   root.querySelector("[data-est-deposit]").textContent=money(deposit);
   root.querySelector("[data-est-balance]").textContent=money(round(total-deposit));
  }
  function render(){
   root.querySelectorAll("[data-est-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.estMode===mode)));
   inputs.innerHTML=fields[mode].map(([name,label,min,max,step],i)=>'<label for="est-'+name+'">'+label+(step===.01?' ('+markets[market].currency+')':'')+'<input id="est-'+name+'" name="'+name+'" type="number" min="'+min+'" max="'+max+'" step="'+step+'" value="'+markets[market][mode][i]+'" inputmode="'+(step===1?'numeric':'decimal')+'" required></label>').join("");
   calculate();
  }
  form.addEventListener("submit",e=>{e.preventDefault();calculate();});
  form.addEventListener("input",calculate);
  root.querySelectorAll("[data-est-mode]").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.estMode;render();}));
  document.addEventListener("cc:market",e=>{if(markets[e.detail]&&market!==e.detail){market=e.detail;render();}});
  document.addEventListener("cc:industry",e=>{if(fields[e.detail]&&mode!==e.detail){mode=e.detail;render();}});
  render();
 });
})();
