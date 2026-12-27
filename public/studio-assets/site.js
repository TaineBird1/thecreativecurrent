const config=window.CC_CONFIG;
const nav=document.querySelector('#nav'),menu=document.querySelector('.menu');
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
// Do not attach unverified hidden-field parameters or personal information to a Tally URL.
function project(){window.location.assign(config.tallyUrl);}
function discovery(service="",tier=""){
 const ai=/^(starter|growth)$/i.test(tier)||/\b(ai|automation|bundle)\b/i.test(service);
 window.location.assign(ai?config.aiCalUrl:config.calUrl);
}
document.querySelectorAll('a[data-booking]').forEach(link=>{
 link.href=link.dataset.booking==="ai"?config.aiCalUrl:config.calUrl;
});
document.querySelectorAll('a[data-brief]').forEach(link=>{link.href=config.tallyUrl;});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.market&&aiMarkets[b.dataset.market]){selectedMarket=b.dataset.market;renderAi();document.dispatchEvent(new CustomEvent("cc:market",{detail:selectedMarket}));}
 else if(b.dataset.industry&&aiIndustries[b.dataset.industry]){selectedIndustry=b.dataset.industry;renderAi();document.dispatchEvent(new CustomEvent("cc:industry",{detail:selectedIndustry}));}
 else if(b.dataset.open==="discovery")discovery(b.dataset.service||"",b.dataset.tier||"");
 else if(b.dataset.open==="ai-enquiry")project();
 else if(b.dataset.open==="audit")project();
 else if(b.dataset.open==="project")project();
 else if(b.dataset.open==="estimate")project();
 else if(b.dataset.goal)project();
});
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
