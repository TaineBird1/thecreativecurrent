const config=window.CC_CONFIG;
const dialog=document.querySelector('#dialog'), content=document.querySelector('#dialog-content');
const nav=document.querySelector('#nav'),menu=document.querySelector('.menu');
const services=["Website design & development","Website audit","AI & automation","Digital growth & SEO","Website management","Basic website","Advanced website","Premium website","AI Starter (3 roles)","AI Growth (5 roles)","AI team consultation","Website + AI Team Launch Bundle","Other"];
const goals={
 launch:{label:"Launch a new website",service:"Basic website"},
 growth:{label:"Turn more visitors into customers",service:"Advanced website"},
 automation:{label:"Automate repetitive business tasks",service:"AI & automation"},
 care:{label:"Improve and maintain my website",service:"Website management"},
 scale:{label:"Build a more complex platform",service:"Premium website"}
};
const aiMarkets={
 za:{label:"ZAR",starter:{price:"R4,500",setup:"R2,500"},growth:{price:"R7,500",setup:"R3,500"}},
 us:{label:"USD",starter:{price:"$650",setup:"$450"},growth:{price:"$1,100",setup:"$650"}},
 uk:{label:"GBP",starter:{price:"£500",setup:"£350"},growth:{price:"£850",setup:"£500"}}
};
const aiIndustries={
 hospitality:{label:"Hospitality & travel",title:"Turn guest enquiries into booking opportunities.",copy:"Organise incoming requests, prepare follow-ups and help your team turn interest into a booking.",starter:[["Respond to new enquiries","Prepare personal reply drafts quickly, so promising guest enquiries don’t go cold."],["Follow up on unclosed enquiries","Keep potential bookings moving with timely follow-up drafts for approval."],["Friday Ops Digest (weekly)","A concise Friday summary of pending guest replies, booking opportunities and recommended actions for next week."]],growth:[["Deposit Collector · Instant Quote / Deposit Prep","Prepares quotes and deposit requests, and helps your team track payment follow-up. Human approval required."],["Google Review & Past-Client Recall Loop","Drafts review requests and repeat-guest follow-ups for people to approve."]]},
 trades:{label:"Trades & solar",title:"Keep leads, quotes and jobs moving.",copy:"Qualify job requests, prepare quote and deposit drafts, and follow up with customers.",starter:[["Respond to new job enquiries","Qualify new job requests and prepare reply drafts, even while you’re busy on-site."],["Follow up on unclosed quotes","Prepare reminders and follow-up messages so leads don’t slip away; you approve the send."],["Friday Ops Digest (weekly)","A concise Friday summary of outstanding leads, quotes and recommended follow-ups for next week."]],growth:[["Deposit Collector · Instant Quote / Deposit Prep","Prepares scope, cost estimates and deposit requests, plus payment follow-up for staff approval."],["Google Review & Past-Client Recall Loop","Drafts review requests and maintenance or repeat-service reminders for human approval."]]}
};
let selectedMarket="za",selectedIndustry="hospitality";
function show(html){content.innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0;const h=content.querySelector('h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true});dialog.setAttribute('aria-label',h.textContent)}}
function renderAi(){
 const market=aiMarkets[selectedMarket],industry=aiIndustries[selectedIndustry];
 document.querySelectorAll('[data-market]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.market===selectedMarket)));
 document.querySelectorAll('[data-industry]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.industry===selectedIndustry)));
 document.getElementById('ai-context-title').textContent=industry.title;
 document.getElementById('ai-context-copy').textContent=industry.copy;
 for(const tier of ['starter','growth']){
  document.getElementById('ai-'+tier+'-price').textContent=market[tier].price;
  document.getElementById('ai-'+tier+'-setup').textContent=market[tier].setup;
  const rows=industry[tier].map(([h,p])=>'<div><h4>'+h+'</h4><p>'+p+'</p></div>').join('');
  document.getElementById('ai-'+tier+'-roles').innerHTML=(tier==='growth'?'<p class="ai-includes">Everything in AI Starter, plus:</p>':'')+rows;
 }
}
function aiEnquiry(tier){
 const market=aiMarkets[selectedMarket],industry=aiIndustries[selectedIndustry];
 const service=tier==='starter'?'AI Starter (3 roles)':tier==='growth'?'AI Growth (5 roles)':'AI team consultation';
 const pricing=market[tier];
 project(false,service,{industry:industry.label,market:market.label,pricing:pricing?pricing.price+'/month · '+pricing.setup+' once-off setup':'Package to be discussed'});
}
function project(audit=false,service="",ai=null,goal=""){
 let chosen=audit?"Website audit":service;
 // Verified Tally URL takes precedence once configured. Query fields can be mapped when form IDs are known.
 if(config.tallyUrl){const url=new URL(config.tallyUrl);url.searchParams.set("service",chosen||"Project brief");if(goal)url.searchParams.set("goal",goal);if(ai){url.searchParams.set("industry",ai.industry);url.searchParams.set("market",ai.market);}window.location.assign(url.href);return;}
 show(`<p class="eyebrow">Pre-call project brief</p><h2>${audit?"Let’s see what could work better.":"Tell us about your next project."}</h2><p>${audit?"Share your website and the biggest goal you want to achieve.":"Share a few details so we can make our first conversation useful."}</p>${ai?`<div class="ai-modal-summary"><strong>${chosen}</strong><span>${ai.industry} · ${ai.market}</span><span>${ai.pricing}</span></div>`:""}<form id="enquiry">
<label>Your name<input name="name" autocomplete="name" placeholder="Name" required></label><label>Business email<input type="email" name="email" autocomplete="email" placeholder="you@business.co.za" required></label>
<label>Website URL ${audit?"":"(optional)"}<input name="website" type="url" placeholder="https://yourwebsite.co.za" ${audit?"required":""}></label>
${ai?`<input type="hidden" name="service" value="${chosen}">`:`<label>What do you need?<select required name="service"><option value="">Select a service</option>${services.map(s=>`<option ${s===chosen?"selected":""}>${s}</option>`).join("")}</select></label>`}
<label>Your goal<textarea name="goal" placeholder="Tell us what you want to achieve…" required></textarea></label>
<button type="submit" class="btn btn-blue">Prepare my project brief</button></form><p class="note">Nothing is submitted automatically. Review your brief, then choose how to share it. Read our <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a> before sharing.</p>`);
 const form=content.querySelector('form');
 if(goal)form.elements.goal.value=goal;
 form.addEventListener('submit',e=>{
  e.preventDefault();const values=new FormData(form);
  const brief=["Hi Creative Current, I'd like to arrange a 15-minute project call.","Name: "+values.get("name"),"Email: "+values.get("email"),"Service: "+values.get("service"),values.get("website")?"Website: "+values.get("website"):"",ai?"AI team: "+ai.industry+" · "+ai.market+" · "+ai.pricing:"","Goal: "+values.get("goal")].filter(Boolean).join("\n");
  show('<p class="eyebrow">Project brief</p><h2>Ready for your first conversation.</h2><p>Review the details below and share your brief when you are ready.</p><pre class="brief-review"></pre><div class="modal-actions"><a class="btn btn-blue" id="share-whatsapp">Share brief on WhatsApp</a><a class="btn btn-outline" id="share-email">Open email draft</a><button class="small-link" data-dismiss>Close without sending</button></div><p class="note">WhatsApp and email open a draft for you to send. Your project brief has not been submitted to us.</p>');
  content.querySelector(".brief-review").textContent=brief;
  content.querySelector("#share-whatsapp").href=config.whatsapp+"?text="+encodeURIComponent(brief);
  content.querySelector("#share-email").href="mailto:"+config.email+"?subject="+encodeURIComponent("Creative Current project brief")+"&body="+encodeURIComponent(brief);
 });
}
function discovery(service="",tier=""){
 if(config.calUrl){window.location.assign(config.calUrl);return;}
 if(tier){aiEnquiry(tier);return;}
 project(false,service);
}
function estimate(){show(`<p class="eyebrow">Find your solution</p><h2>What's your biggest goal?</h2><p>Choose your priority to start your project brief.</p><div class="modal-options">${Object.entries(goals).map(([key,g])=>`<button data-goal="${key}">${g.label}</button>`).join("")}</div>`)}
function result(key){const g=goals[key];if(!g)return;project(false,g.service,null,g.label);}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.market&&aiMarkets[b.dataset.market]){selectedMarket=b.dataset.market;renderAi();document.dispatchEvent(new CustomEvent("cc:market",{detail:selectedMarket}));}
 else if(b.dataset.industry&&aiIndustries[b.dataset.industry]){selectedIndustry=b.dataset.industry;renderAi();document.dispatchEvent(new CustomEvent("cc:industry",{detail:selectedIndustry}));}
 else if(b.dataset.open==="discovery")discovery(b.dataset.service||"",b.dataset.tier||"");
 else if(b.dataset.open==="ai-enquiry")aiEnquiry(b.dataset.tier);
 else if(b.dataset.open==="audit")project(true);
 else if(b.dataset.open==="project")project(false,b.dataset.service||"");
 else if(b.dataset.open==="estimate")estimate();
 else if(b.dataset.goal)result(b.dataset.goal);
 else if(b.hasAttribute('data-dismiss')||b.classList.contains('close'))dialog.close();
});
dialog.addEventListener('click',e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
menu.addEventListener('click',()=>{let on=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(on));nav.classList.toggle('open',on);menu.textContent=on?'Close':'Menu'});
nav.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.textContent='Menu'}});
renderAi();

// The sticky logo and footer return to the actual document start, even during smooth scrolling.
document.querySelectorAll('a[href="#top"]').forEach(link=>link.addEventListener("click",event=>{
 if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 history.replaceState(history.state,"",location.pathname+location.search);
 window.scrollTo({top:0,left:0,behavior:"instant"});
}));
