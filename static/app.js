if (window.location.protocol === 'file:') {
 document.body.innerHTML='<main class="panel panel-pad" style="max-width:560px;margin:12vh auto;padding:32px"><div class="eyebrow">Lexora Legal Workspace</div><h1>Open the workspace server</h1><p>This file needs the Lexora server to load documents and run reviews.</p><p>Double-click <strong>Launch Lexora.pyw</strong> in the legal-assistant folder and keep its window open.</p><a class="primary" href="http://127.0.0.1:8765/">Open Lexora on this computer</a></main>';
} else {
const paths={
 home:'<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>',
 file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h4M9 12h6M9 16h6"/>',
 chat:'<path d="M4 5h16v12H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
 pen:'<path d="m4 20 4-1 12-12-3-3L5 16zM14 7l3 3"/>',
 book:'<path d="M12 6c-3-3-7-3-10-2v14c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2zM12 6v14"/>',
 mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M8 21h8"/>',
 upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 alert:'<path d="m12 3 10 17H2zM12 9v5M12 17h.01"/>',
 scale:'<path d="M12 3v17M7 21h10M4 8h16M6 8l-4 8h8zM18 8l-4 8h8z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
 check:'<path d="m4 12 5 5L20 6"/>'
};
const icon=n=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+(paths[n]||paths.file)+'</svg>';
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const names={home:'Tell your story',review:'Contract check',chat:'Ask a question',draft:'Create a document',compare:'Compare versions',library:'Legal library',voice:'Voice tools',login:'Sign in'};
let config={}, page='home', docText='', docName='Example service agreement', jurisdiction='England and Wales', result=null, filter='All', messages=[], model=false, hasReview=false;
function toast(msg){$('toast').textContent=msg;$('toast').style.display='block';clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').style.display='none',4200)}
async function api(path,data){
 const r=await fetch('/api/'+path,{method:data===undefined?'GET':'POST',headers:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data)});
 const o=await r.json();if(!r.ok)throw Error(o.error||'Request failed');return o;
}
function head(k,title,sub,action=''){return '<div class="page-head"><div><div class="eyebrow">'+k+'</div><h1>'+title+'</h1><p class="sub">'+sub+'</p></div>'+action+'</div>'}
function modelOption(){return '<label class="check"><input id="modelOpt" type="checkbox" '+(model?'checked ':'')+(!config.modelAvailable?'disabled':'')+'> Use Gemini '+(config.modelAvailable?'· sends submitted content to Google':'· API key not configured')+'</label>'}
function bindModel(){if($('modelOpt'))$('modelOpt').onchange=e=>{model=e.target.checked}}
function go(p){page=p;$('crumb').textContent=names[p];document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===p));render()}
document.querySelectorAll('.nav').forEach(n=>n.onclick=()=>go(n.dataset.page));
function render(){({home:storyPage,review:reviewPage,chat:chatPage,draft:draftPage,compare:comparePage,library:libraryPage,voice:voicePage,login:loginPage}[page])()}
$('openLogin').onclick=()=>go('login');
function loginPage(){
 $('content').innerHTML='<section class="panel login-card"><div class="login-mark">L</div><div class="eyebrow">LEXORA WORKSPACE</div><h1>Welcome back.</h1><p>Sign-in screen preview for your legal workspace.</p>'+
 '<button class="secondary login-google" id="googlePreview"><span class="google-letter" aria-hidden="true">G</span> Continue with Google</button>'+
 '<div id="loginNotice" class="notice hidden" role="status">Google sign-in is a visual preview. No account has been connected.</div>'+
 '<div class="login-divider"></div><button class="primary wide" id="demoWorkspace">Continue to demo workspace</button><p class="muted">Demo access is available without signing in.</p></section>';
 $('googlePreview').onclick=()=>$('loginNotice').classList.remove('hidden');
 $('demoWorkspace').onclick=()=>go('home');
}
function openUpload(){
 $('fileInput').value='';$('fileName').textContent='';$('paste').value='';
 $('fileModel').checked=false;$('uploadError').classList.add('hidden');
 $('uploadProgress').classList.add('hidden');
 $('uploadDialog').showModal();
}
let storyText='',storyJur='',storyResult=null;
/* NEXT_STEPS_START */ const storySteps={"Cash payments": ["Keep a dated record of each cash payment, hours worked and any shortfall.", "Ask for a written breakdown of pay and deductions. If you are a worker or employee, check your payslip rights.", "Cash payment alone does not determine employment status. Ask Acas for guidance if your status or pay is unclear."], "Employment and pay": ["Write down the dates, amounts and what happened.", "Gather your contract, payslips and relevant messages.", "Ask your employer for a written explanation. Contact the relevant employment advice service promptly to check deadlines."], "Contract termination": ["Find the notice and termination clauses in your agreement.", "Keep the notice or message ending the agreement and note when you received it.", "Ask a qualified adviser about applicable deadlines and options before responding."], "Contract payments and delays": ["Gather invoices, payment dates and the agreed payment terms.", "Write down what remains unpaid or delayed.", "Ask the other party for a written update and check the agreement's dispute process."], "Liability and damages": ["Locate the liability, indemnity and damages clauses.", "Record the losses being claimed and keep supporting documents.", "Ask a qualified lawyer to review the wording before agreeing to a settlement."], "Personal data": ["Record what data was involved, when and who handled it.", "Keep copies of relevant notices and correspondence.", "Check the relevant data protection regulator's guidance for your location."], "Intellectual property": ["Collect creation dates, drafts and any ownership or licence agreements.", "Record how the work is being used and by whom.", "Ask an intellectual property adviser to review the evidence and possible options."], "Worker classification": ["Collect your contract and examples of how work is assigned and controlled.", "Note who sets your hours, pay and ability to substitute another person.", "Ask an employment adviser to assess your actual working arrangements under local law."]}; /* NEXT_STEPS_END */
/* CASE_CATALOG_START */ const caseCatalog=[{"name": "Peter Waddell HoldCo v Bluebell Cars Holding", "court": "High Court of Justice, England and Wales", "citation": "Approved judgment, 29 July 2026", "date": "2026-07-29", "jurisdiction": "UK", "issues": ["wrongful dismissal", "notice", "employment contract"], "terms": ["wrongful dismissal", "dismissed", "dismissal", "notice", "employment contract", "termination"], "summary": "The judgment discusses wrongful dismissal, contractual notice and whether conduct amounted to a repudiatory breach of an employment agreement.", "limit": "The dispute involved specific service agreement and handbook terms. Wrongful and unfair dismissal are distinct questions.", "url": "https://www.judiciary.uk/wp-content/uploads/2026/07/2026-07-29_Peter-Wadell-Holdco-v-Bluebell-Cars-Holding-Approved-Judgment.pdf"}, {"name": "Uber BV v Aslam", "court": "UK Supreme Court", "citation": "[2021] UKSC 5", "date": "2021-02-19", "jurisdiction": "UK", "issues": ["worker status", "gig work", "minimum wage", "working time"], "terms": ["uber", "driver", "drivers", "gig", "worker", "workers", "minimum wage", "working time", "holiday pay", "employment status"], "summary": "The court upheld the finding that the drivers were workers for the relevant legislation, considering how the relationship operated in practice.", "limit": "This concerns UK worker status and the particular Uber arrangements. Other working relationships may differ.", "url": "https://supremecourt.uk/cases/uksc-2019-0029"}, {"name": "Pimlico Plumbers v Smith", "court": "UK Supreme Court", "citation": "[2018] UKSC 29", "date": "2018-06-13", "jurisdiction": "UK", "issues": ["worker status", "personal service", "self-employment"], "terms": ["self employed", "self-employed", "worker", "workers", "substitute", "substitution", "plumber", "personal service", "employment status"], "summary": "The court upheld the finding that Mr Smith was a worker for the relevant statutory definition, including the importance of personal service.", "limit": "The decision depends on the contractual terms and actual relationship. It does not classify every contractor as a worker.", "url": "https://www.supremecourt.uk/cases/uksc-2017-0053"}, {"name": "Triple Point Technology v PTT", "court": "UK Supreme Court", "citation": "[2021] UKSC 29", "date": "2021-07-16", "jurisdiction": "UK", "issues": ["contract delay", "liquidated damages", "liability limits", "termination"], "terms": ["liquidated damages", "delay", "delayed", "late delivery", "liability cap", "liability", "termination", "software contract"], "summary": "The court considered how delay damages and liability limits operated under a software contract after termination.", "limit": "The outcome turned on the wording of that contract. Different clauses can produce a different result.", "url": "https://www.supremecourt.uk/cases/uksc-2019-0074"}, {"name": "Tesco Stores v USDAW", "court": "UK Supreme Court", "citation": "[2024] UKSC 28", "date": "2024-09-12", "jurisdiction": "UK", "issues": ["employment contracts", "termination", "pay"], "terms": ["retained pay", "pay", "salary", "employment contract", "termination", "dismissal", "dismissed", "redundancy"], "summary": "The court considered whether Tesco could dismiss employees to remove a contractual entitlement to retained pay and upheld an injunction in the circumstances.", "limit": "The case involved a specific retained-pay promise and collective agreement. It does not establish a general rule against dismissal.", "url": "https://supremecourt.uk/cases/judgments/uksc-2022-0133"}, {"name": "Data Protection Commissioner v Facebook Ireland and Schrems", "court": "Court of Justice of the European Union", "citation": "C-311/18", "date": "2020-07-16", "jurisdiction": "EU", "issues": ["personal data", "international transfers", "privacy"], "terms": ["gdpr", "personal data", "privacy", "data transfer", "international transfer", "standard contractual clauses", "data protection"], "summary": "The court invalidated the EU\u2013US Privacy Shield decision and addressed safeguards for transfers using standard contractual clauses.", "limit": "This concerns EU data transfers. Later developments and the destination of the transfer must also be checked.", "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62018CJ0311"}, {"name": "Alice Corporation v CLS Bank", "court": "Supreme Court of the United States", "citation": "573 U.S. 208 (2014)", "date": "2014-06-19", "jurisdiction": "US", "issues": ["patent eligibility", "software patents"], "terms": ["patent", "patents", "patent eligibility", "software patent", "abstract idea", "invention"], "summary": "The court held the patent claims at issue ineligible under section 101 because they concerned an abstract idea implemented on a computer.", "limit": "This is US patent law and the particular claims mattered. It does not mean all software is unpatentable.", "url": "https://www.supremecourt.gov/opinions/boundvolumes/573BV.pdf"}]; /* CASE_CATALOG_END */
function localStoryMatch(story,jur){
 if(story.trim().length<15)throw Error('Tell us a little more about what happened (at least 15 characters).');
 const contains=term=>new RegExp('(^|[^a-z0-9_])'+term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z0-9_]|$)','i').test(story);
 const topics={
   'Cash payments':['cash','paid in cash','cash in hand'],
   'Employment and pay':['employer','salary','wages','pay','employment','dismissed','fired','worker','employee','overtime','driver'],
   'Contract termination':['termination','terminated','cancel','notice','dismissed','ended','ending'],
   'Contract payments and delays':['invoice','payment','paid','unpaid','delay','delayed','delivery','fees'],
   'Liability and damages':['liability','damages','loss','losses','indemnity','liability cap'],
   'Personal data':['privacy','personal data','gdpr','data protection','data transfer'],
   'Intellectual property':['patent','copyright','invention','intellectual property','software patent'],
   'Worker classification':['self employed','self-employed','contractor','worker','gig','employment status']
 };
 const portals={UK:['UK Supreme Court','https://supremecourt.uk/cases'],EU:['EU Court case search','https://curia.europa.eu/'],US:['US Supreme Court opinions','https://www.supremecourt.gov/opinions/opinions.aspx'],UAE:['Dubai Courts','https://www.dc.gov.ae/'],India:['Indian judgments search','https://judgments.ecourts.gov.in/pdfsearch/']};
 const matches=caseCatalog.filter(c=>c.jurisdiction===jur).map(c=>{
   const hits=c.terms.filter(contains);
   return {...c,matchedTerms:hits,matchLabel:hits.length>=2?'Closer topic match':'Possible topic match'};
 }).filter(c=>c.matchedTerms.length).sort((a,b)=>b.matchedTerms.length-a.matchedTerms.length||a.name.localeCompare(b.name)).slice(0,5);
 const issues=Object.keys(topics).filter(k=>topics[k].some(contains));
 return {issues,steps:issues.map(i=>({issue:i,actions:storySteps[i]})),matches,portal:portals[jur]?{name:portals[jur][0],url:portals[jur][1]}:null,note:'Matches come from a small curated collection and keyword overlap. They do not predict your outcome.'};
}
let storyMessages=[],storyDraft='';
const storyQuestions={'Employment and pay':'When was the payment due, and have you received any explanation?','Contract termination':'When did you receive notice, and what does your agreement say about notice?','Contract payments and delays':'What payment date was agreed, and has an invoice been sent?','Worker classification':'Who sets your hours and decides which jobs you can accept?','Personal data':'What type of information was involved, and when did this happen?','Intellectual property':'Who created the work, and is there a written ownership agreement?','Liability and damages':'What losses are being claimed, and what does the contract say about responsibility?'};
storyQuestions['Cash payments']='Do you receive a payslip or written receipt when you are paid in cash?';
function storyPage(){
 $('content').innerHTML='<section class="story-intro"><div class="hero-kicker"><span></span> LEXORA LEGAL GUIDE</div><h1>Tell us your <em>story.</em></h1><p>Describe what happened in your own words. We’ll help identify the issues and find published cases with related topics.</p></section>'+
 '<section class="panel story-form"><div class="story-form-head"><div class="home-icon">'+icon('chat')+'</div><div><h2>Lexora guide</h2><p>Tell me what happened. We can work through it together.</p></div><button class="secondary" id="storyReset">New chat</button></div>'+
 '<div id="storyThread" class="story-thread" role="log" aria-live="polite"></div>'+
 '<label for="storyJur">Location</label><select id="storyJur"><option value="">Where did this happen?</option>'+['UK','EU','US','UAE','India','Unsure'].map(j=>'<option value="'+j+'" '+(storyJur===j?'selected':'')+'>'+({UK:'United Kingdom',EU:'European Union',US:'United States',UAE:'United Arab Emirates',India:'India',Unsure:'I’m unsure'}[j])+'</option>').join('')+'</select>'+
 '<label for="storyInput">Message Lexora</label><textarea id="storyInput" rows="3" maxlength="20000" placeholder="Type your message here…">'+esc(storyDraft)+'</textarea>'+
 '<div class="story-actions"><button class="primary" id="storyRun">Send message →</button><button class="secondary" id="storySample">Try an example</button></div><p class="muted">Avoid names and sensitive identifiers. This guided chat uses local topic matching.</p><div id="storyError" class="notice hidden" role="alert"></div></section>'+
 '<div id="storyResults"></div><div class="home-section-head"><div><div class="eyebrow">MORE TOOLS</div><h2>Explore the workspace</h2></div></div>'+
 '<div class="home-cards">'+[['file','Check a contract','Understand clauses and possible risks.','review'],['chat','Ask a question','Explore legal questions in plain language.','chat'],['pen','Create a document','Prepare a working draft.','draft']].map(([i,t,d,p])=>'<article class="panel home-card"><div class="home-icon">'+icon(i)+'</div><h2>'+t+'</h2><p>'+d+'</p><button class="card-action" data-tool="'+p+'">Open tool <span>→</span></button></article>').join('')+'</div>';
 const paintThread=()=>{
   $('storyThread').innerHTML='<div class="story-bubble guide"><strong>Lexora</strong><br>Hi. What happened, and what would you like help understanding?</div>'+
   storyMessages.map(m=>'<div class="story-bubble '+(m.user?'person':'guide')+'"><strong>'+(m.user?'You':'Lexora')+'</strong><br>'+esc(m.text)+'</div>').join('');
   $('storyThread').scrollTop=$('storyThread').scrollHeight;
 };
 $('storyInput').oninput=e=>{storyDraft=e.target.value};
 $('storyJur').onchange=e=>{storyJur=e.target.value;if(storyJur&&storyText&&!storyDraft.trim())$('storyRun').click()};
 $('storyReset').onclick=()=>{storyMessages=[];storyText='';storyDraft='';storyJur='';storyResult=null;storyPage()};
 $('storySample').onclick=()=>{
   storyDraft='I work as a driver in the UK. My contract says I am self-employed, but the company controls my hours. I want to understand my worker status.';
   storyJur='UK';$('storyInput').value=storyDraft;$('storyJur').value=storyJur;
 };
 const paint=()=>{
   if(!storyResult){$('storyResults').innerHTML='<section class="panel panel-pad story-result"><div class="eyebrow">PRACTICAL GUIDANCE</div><h2>What to do next</h2><p class="muted">Send a message to receive suggested steps. This guidance will update as you add details.</p></section>';return}
   const r=storyResult;
   $('storyResults').innerHTML='<section class="panel panel-pad story-result"><div class="eyebrow">SITUATION REVIEW</div><h2>Issues to explore</h2><p class="muted">These topics were picked from the words in your story.</p>'+
   (r.issues.length?'<div class="issue-tags">'+r.issues.map(i=>'<span>'+esc(i)+'</span>').join('')+'</div>':'<p>No clear issue was identified. Add details about the agreement, work, payment or other concern.</p>')+'</section>'+
   '<section class="panel panel-pad story-result"><div class="eyebrow">PRACTICAL GUIDANCE</div><h2>What to do next</h2><p class="muted">Suggested preparation steps based on your story. Check local deadlines with a qualified adviser.</p>'+
   ((r.steps||r.issues.map(i=>({issue:i,actions:storySteps[i]||[]}))).length?(r.steps||r.issues.map(i=>({issue:i,actions:storySteps[i]||[]}))).map(s=>'<h3>'+esc(s.issue)+'</h3><ol class="steps">'+s.actions.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ol>').join(''):'<p>Add more detail about what happened to see suggested steps.</p>')+'</section>'+
   '<div class="home-section-head"><div><div class="eyebrow">PUBLISHED JUDGMENTS</div><h2>Related court cases</h2></div></div>'+
   '<p class="muted">'+esc(r.note)+'</p>'+
   (r.matches.length?r.matches.map(c=>'<article class="panel panel-pad case-card"><div class="case-top"><span class="badge neutral">'+esc(c.matchLabel)+'</span><span class="muted">'+esc(c.date)+'</span></div><h3>'+esc(c.name)+'</h3><p class="muted">'+esc(c.court)+' · '+esc(c.citation)+'</p><p>'+esc(c.summary)+'</p><div class="next-step"><strong>Why it appeared</strong><br>Case issues: '+esc(c.issues.join(', '))+'<br>Shared terms: '+esc(c.matchedTerms.join(', '))+'.</div><p class="muted"><strong>Limits</strong> · '+esc(c.limit)+'</p><a href="'+esc(c.url)+'" target="_blank" rel="noopener">Read the published judgment ↗</a></article>').join(''):
   '<div class="panel panel-pad"><h3>No matching case in this collection</h3><p class="muted">Try adding details or selecting the relevant jurisdiction. The collection does not cover every court.</p></div>')+
   (r.portal?'<p class="muted">Explore the official portal · <a href="'+esc(r.portal.url)+'" target="_blank" rel="noopener">'+esc(r.portal.name)+' ↗</a></p>':'')+
   '<p class="muted">Legal information only. A qualified lawyer can assess how a decision applies to your circumstances.</p>';
   if(storyJur==='UK'&&r.issues.includes('Cash payments')){
     const guidance=$('storyResults').querySelectorAll('.story-result')[1];
     if(guidance)guidance.insertAdjacentHTML('beforeend','<p><a href="https://www.acas.org.uk/if-your-wages-are-not-paid" target="_blank" rel="noopener">Acas guidance on missing or incorrect pay ↗</a> · <a href="https://www.acas.org.uk/payslips" target="_blank" rel="noopener">Payslip rights ↗</a></p>');
   }
 };
 $('storyRun').onclick=async()=>{
   const b=$('storyRun');b.disabled=true;$('storyError').classList.add('hidden');
   try{
     const message=storyDraft.trim();if(!message&&!(storyText&&storyJur))throw Error('Type a message first.');
     if((storyText+' '+message).length>20000)throw Error('Start a new chat to continue.');
     if(message){storyText=(storyText+' '+message).trim();storyMessages.push({user:true,text:message});storyDraft='';$('storyInput').value=''}
     // Refresh guidance on every turn, including while the location is still unknown.
     storyResult=storyText.length>=15?localStoryMatch(storyText,storyJur):null;
     paint();paintThread();
     if(!storyJur){storyMessages.push({text:'Where did this happen? Please choose a location above so I can look for relevant cases.'});paintThread();return}
     if(storyText.length<15){storyMessages.push({text:'Could you tell me a little more about what happened?'});paintThread();return}
     try{storyResult=await api('story',{story:storyText,jurisdiction:storyJur})}
     catch(e){if(e.message!=='Not found')throw e;storyResult=localStoryMatch(storyText,storyJur)}
     const local=localStoryMatch(storyText,storyJur);
     if(local.issues.includes('Cash payments')&&!storyResult.issues.includes('Cash payments')){
       storyResult.issues.push('Cash payments');
       if(storyResult.steps)storyResult.steps.push({issue:'Cash payments',actions:storySteps['Cash payments']});
     }
     const issue=storyResult.issues.find(i=>storyQuestions[i]&&!storyMessages.some(m=>m.question===i));
     storyMessages.push({question:issue,text:storyResult.issues.length?'I found topics to explore, including '+storyResult.issues.slice(0,3).join(', ')+'. Suggested steps and related cases are below.'+(issue?'\n'+storyQuestions[issue]:''):'I need a little more detail. Was this about work, a payment, a contract or something else?'});paintThread();paint();
   }catch(e){$('storyError').textContent=e.message;$('storyError').classList.remove('hidden')}finally{b.disabled=false}
 };
 document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>go(b.dataset.tool));paintThread();paint();
}
const plainTopics={
 'Payment':['When money is due','Check who pays, when payment is due and what happens if it is late.'],
 'Termination':['How to end the agreement','Check how much notice you need to give and what you still owe when you leave.'],
 'Confidentiality':['What you must keep private','Check what information must stay private, who can see it and for how long.'],
 'Intellectual property':['Who owns the work','Check who can use the work and whether ownership changes after payment.'],
 'Data protection':['How personal information is used','Check whose information is used, why and what each side must do with it.'],
 'Governing law':['Which rules apply','Check which country’s or region’s rules the agreement says will apply.'],
 'Liability':['Who pays if something goes wrong','Check which losses each side might have to pay for and whether there is a limit.']
};
const plainExplanations={
 'Payment':'This part describes money changing hands, such as when an invoice must be paid.',
 'Termination':'This part explains when or how the agreement can end.',
 'Confidentiality':'This part describes information that should be kept private.',
 'Intellectual property':'This part describes who may own or use creations such as designs or written work.',
 'Data protection':'This part concerns how personal information is handled.',
 'Governing law':'This part names the rules the agreement says should be used to interpret it.',
 'Liability':'This part describes who may have to pay when something goes wrong.'
};
const levelWords={High:'Important to review',Medium:'Needs attention',Low:'Lower concern'};
function plainTopic(x){
 const t=plainTopics[x.title]||[x.title,'Read this part and check what it means for your situation.'];
 let explanation=plainExplanations[x.title]||t[1];
 let action=t[1];
 if(x.title==='Liability' && /without limitation|unlimited|all losses|uncapped/i.test(x.quote)){
   explanation='This wording may leave a party responsible for very large losses, with no clear limit.';
   action='Ask whether the agreement can set a maximum amount someone would have to pay.';
 }
 if(x.title==='Termination'){
   const notice=String(x.quote).match(/(\d+)\s+days?\s+(?:written\s+)?notice/i);
   if(notice && /either party/i.test(x.quote)) explanation='This wording says either side may end the agreement with '+notice[1]+' days of notice.';
 }
 return {title:t[0],action,explanation};
}
function reviewPage(){
 if(!hasReview || !result){
   $('content').innerHTML=head('Contract check','Check a contract','Add a contract to find terms that may need your attention.','<button class="primary" id="startCheck">'+icon('upload')+' Add a contract</button>')+
   '<div class="panel panel-pad"><h2>How it works</h2><ol class="steps"><li>Choose a contract file or paste its text.</li><li>We identify terms and possible concerns.</li><li>Read the explanations and suggested next steps.</li></ol><button class="secondary" id="exampleFromReview">Try an example</button></div>';
   $('startCheck').onclick=openUpload;
   $('exampleFromReview').onclick=async()=>{try{docText=config.sample;docName='Example service agreement';jurisdiction='England and Wales';result=await api('analyze',{text:docText});hasReview=true;go('review')}catch(e){toast(e.message)}};
   return;
 }
 const c=result.clauses;
 const shown=c.map((x,i)=>({...x,i})).filter(x=>filter==='All'||x.level===filter)
   .sort((a,b)=>({High:0,Medium:1,Low:2}[a.level]??3)-({High:0,Medium:1,Low:2}[b.level]??3));
 const high=c.filter(x=>x.level==='High').length;
 const counts=['High','Medium','Low'].map(level=>c.filter(x=>x.level===level).length);
 $('content').innerHTML=head('STEP 2 OF 2','Your contract explained','Start with the items marked for review. Open any item for the original wording.','<button class="primary" id="uploadBtn">'+icon('plus')+' Check another contract</button>')+
 '<div class="panel document"><div class="doc-icon">'+icon('file')+'</div><div class="doc-info"><div class="section-label">YOUR DOCUMENT</div><h3>'+esc(docName)+'</h3><div class="meta">'+esc(jurisdiction==='Unspecified'?'Location not provided':jurisdiction)+'</div></div><button class="secondary" id="viewDoc">View text</button></div>'+
 '<div class="friendly-note"><div><strong>'+high+' important '+(high===1?'item':'items')+' to review</strong><p>These are screening suggestions. The meaning depends on the full agreement and your situation.</p></div></div>'+
 '<section class="panel panel-pad review-summary"><div class="section-label">REVIEW AT A GLANCE</div><div class="review-stats">'+counts.map((n,i)=>'<button data-summary="'+['High','Medium','Low'][i]+'" class="review-stat"><strong class="stat-'+i+'">'+n+'</strong><span>'+['Important','Needs attention','Lower concern'][i]+'</span></button>').join('')+'<div class="review-stat"><strong>'+result.missing.length+'</strong><span>Possible gaps</span></div></div><p class="muted">Counts reflect screening labels. Select a category to inspect its findings.</p></section>'+
 '<div class="section-head"><h2>What to look at</h2><div class="tabs">'+['All','High','Medium','Low'].map(f=>'<button data-filter="'+f+'" class="'+(f===filter?'selected':'')+'">'+(f==='All'?'All':f==='High'?'Important':f==='Medium'?'Attention':'Lower')+'</button>').join('')+'</div></div>'+
 '<div class="panel clause-list">'+(shown.length?shown.map(x=>{
   const p=plainTopic(x);
   return '<div class="friendly-clause"><div class="clause-top"><span class="badge '+esc(x.level.toLowerCase())+'"><i class="risk-dot"></i>'+esc(levelWords[x.level]||x.level)+'</span></div><h3>'+esc(p.title)+'</h3><p>'+esc(p.explanation)+'</p><div class="next-step"><strong>What to do next</strong><br>'+esc(p.action)+'</div><button class="textbtn" data-detail="'+x.i+'">See original wording ›</button></div>';
 }).join(''):'<div class="panel-pad muted">No items in this group. Try All to see the full check.</div>')+'</div>'+
 (result.missing.length?'<div class="notice"><strong>Things that may be missing</strong>Check whether the agreement covers '+esc(result.missing.map(m=>({'Dispute resolution':'how disagreements will be handled','Governing law':'which rules apply','Termination':'how the agreement can end'}[m]||m)).join(', '))+'. These may appear under different wording.</div>':'')+
 (result.issues||[]).map(i=>'<div class="notice">'+esc(i)+'</div>').join('')+
 '<div class="actions-row"><button class="secondary" id="askDoc">'+icon('chat')+' Ask about this contract</button><button class="textbtn" id="scoreDetails">See technical details</button></div>'+
 '<p class="muted">For important decisions or unclear terms, consider asking a qualified lawyer.</p>';
 $('uploadBtn').onclick=openUpload;
 $('viewDoc').onclick=()=>detail('Original document','<div class="output">'+esc(docText)+'</div>');
 $('askDoc').onclick=()=>go('chat');
 $('scoreDetails').onclick=()=>detail('Review details','<p>Screening score '+esc(result.score)+' / 100. This is a heuristic indicator and does not determine legal compliance.</p><p>'+esc(result.summary)+'</p><p>Review method · '+esc(result.mode)+'</p>');
 document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;reviewPage()});
 document.querySelectorAll('[data-summary]').forEach(b=>b.onclick=()=>{filter=b.dataset.summary;reviewPage()});
 document.querySelectorAll('[data-detail]').forEach(b=>b.onclick=()=>{
   const x=c[Number(b.dataset.detail)],p=plainTopic(x);
   detail(p.title,'<span class="badge '+esc(x.level.toLowerCase())+'">'+esc(levelWords[x.level]||x.level)+'</span><p style="margin-top:16px">'+esc(p.explanation)+'</p><h3>Original wording</h3><div class="output">'+esc(x.quote)+'</div><h3 style="margin-top:16px">Legal details</h3><p>'+esc(x.explanation)+'</p><p>'+esc(x.recommendation)+'</p>');
 });
}
function compareLocally(before,after){
 if(!before.trim()||!after.trim())throw Error('Add both versions of the contract to compare them.');
 if(Math.max(before.length,after.length)>200000)throw Error('Each version must be under 200,000 characters.');
 const a=before.split(/\r?\n/),b=after.split(/\r?\n/),changes=[];
 let start=0;while(start<a.length&&start<b.length&&a[start]===b[start])start++;
 let endA=a.length,endB=b.length;
 while(endA>start&&endB>start&&a[endA-1]===b[endB-1]){endA--;endB--}
 if(start!==endA||start!==endB){
   const old=a.slice(start,endA).join('\n'),next=b.slice(start,endB).join('\n'),s=old+'\n'+next;
   const topics=[['Payment',/payment|invoice|\bpay\b|fees/i],['Liability',/liabil|liable|indemnif/i],['Termination',/terminat|cancellation/i],['Confidentiality',/confidential|disclosure/i],['Intellectual property',/intellectual property|copyright|deliverables|licen[cs]/i],['Data protection',/personal data|gdpr|data protection/i],['Governing law',/governed by|governing law|jurisdiction/i]].filter(([,re])=>re.test(s)).map(([name])=>name);
   changes.push({kind:start===endA?'Added':start===endB?'Removed':'Changed',before:old,after:next,topics,lineAfter:start+1});
 }
 return {changes,unchanged:!changes.length};
}
function comparePage(){
 $('content').innerHTML=head('Version comparison','Compare two versions','See what was added, removed or changed between two versions of an agreement.')+
 '<div class="grid2"><section class="panel panel-pad"><h2>Earlier version</h2><label>Upload a file (optional)</label><input id="beforeFile" type="file" accept=".txt,.md,.docx,.pdf,.png,.jpg,.jpeg,.webp,.tiff"><label>Or paste the text</label><textarea id="beforeText" rows="9" placeholder="Earlier agreement"></textarea></section>'+
 '<section class="panel panel-pad"><h2>Later version</h2><label>Upload a file (optional)</label><input id="afterFile" type="file" accept=".txt,.md,.docx,.pdf,.png,.jpg,.jpeg,.webp,.tiff"><label>Or paste the text</label><textarea id="afterText" rows="9" placeholder="Updated agreement"></textarea></section></div>'+
 '<div class="actions-row"><button class="secondary" id="compareExample">Load example</button><button class="primary" id="compareRun">Compare versions</button></div><div id="compareError" class="notice hidden" role="alert"></div><div id="compareResult"></div>';
 $('compareExample').onclick=()=>{
   $('beforeFile').value='';$('afterFile').value='';
   $('beforeText').value='Payment. The client shall pay USD 12,000 within 30 days.\nLiability. The supplier is liable for all losses without limitation.\nTermination. Either party may terminate with 30 days written notice.';
   $('afterText').value='Payment. The client shall pay USD 12,000 within 15 days.\nLiability. The supplier liability is capped at USD 12,000.\nTermination. Either party may terminate with 30 days written notice.';
 };
 $('compareRun').onclick=async()=>{
   const b=$('compareRun');b.disabled=true;b.textContent='Comparing…';$('compareError').classList.add('hidden');
   try{
     const read=async side=>{const f=$(side+'File').files[0];if(!f)return $(side+'Text').value;if(f.size>12*1024*1024)throw Error('Maximum file size is 12 MB.');return (await api('extract',{name:f.name,data:await fileData(f)})).text};
     const before=await read('before'),after=await read('after');
     let r;try{r=await api('compare',{before,after})}catch(e){if(e.message!=='Not found')throw e;r=compareLocally(before,after)}
     $('compareResult').innerHTML='<section class="panel panel-pad"><h2>'+ (r.unchanged?'No line changes found':r.changes.length+' change groups')+'</h2><p class="muted">Compare the original wording before accepting changes. Line numbers refer to extracted text.</p></section>'+
       r.changes.map(c=>'<section class="panel panel-pad diff-block"><h3>'+esc(c.kind)+' · line '+esc(c.lineAfter)+'</h3><p class="muted">'+esc(c.topics.join(' · ')||'Other wording')+'</p><div class="grid2"><div><strong>Earlier</strong><div class="output diff-old">'+esc(c.before||'No text')+'</div></div><div><strong>Later</strong><div class="output diff-new">'+esc(c.after||'No text')+'</div></div></div></section>').join('');
   }catch(e){$('compareError').textContent=e.message;$('compareError').classList.remove('hidden')}finally{b.disabled=false;b.textContent='Compare versions'}
 };
}
function detail(title,body){$('detailBody').innerHTML='<div class="eyebrow">Review detail</div><h2>'+esc(title)+'</h2>'+body;$('detailDialog').showModal()}
function fileData(file){return new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve(String(r.result).split(',')[1]);r.onerror=reject;r.readAsDataURL(file)})}
$('fileInput').onchange=()=>{$('fileName').textContent=$('fileInput').files[0]?.name||'';$('uploadError').classList.add('hidden')};
$('runReview').onclick=async()=>{
 const btn=$('runReview');btn.disabled=true;btn.textContent='Analyzing…';
 $('uploadError').classList.add('hidden');
 $('uploadProgress').classList.remove('hidden');$('uploadProgress').textContent='Reading your contract…';
 try{
 const file=$('fileInput').files[0];let text=$('paste').value.trim(),name='Pasted agreement';
 if(file){if(file.size>12*1024*1024)throw Error('Maximum file size is 12 MB.');text=(await api('extract',{name:file.name,data:await fileData(file),useFileModel:$('fileModel').checked})).text;name=file.name}
 const j=$('uploadJur').value.trim()||'Unspecified';
 $('uploadProgress').textContent='Checking the wording for items to review…';
 const r=await api('analyze',{text,jurisdiction:j,useModel:model});
 docText=text;docName=name;jurisdiction=j;result=r;hasReview=true;filter='All';$('uploadDialog').close();go('review');toast('Review completed.');
 }catch(e){$('uploadError').textContent=e.message||'Unable to read this file. Please try again.';$('uploadError').classList.remove('hidden')}finally{$('uploadProgress').classList.add('hidden');btn.disabled=false;btn.textContent='Check my contract'}
};
function localContractAnswer(question){
 const q=question.toLowerCase();
 const keywords={
  'Payment':/pay|money|invoice|fee|cost/,
  'Termination':/cancel|leave|end|terminat|notice/,
  'Liability':/liab|loss|responsib|wrong|damage|pay for/,
  'Confidentiality':/secret|private|confiden|disclos/,
  'Intellectual property':/own|copyright|design|intellectual/,
  'Data protection':/personal|privacy|data/,
  'Governing law':/law|rules|country|jurisdiction/
 };
 let items=result.clauses.filter(c=>keywords[c.title]?.test(q));
 if(!items.length && /agree|summary|summari|contract|document|obligation/.test(q)) items=result.clauses.slice(0,4);
 if(!items.length)return null;
 return {mode:'Your contract · plain-language guide',sources:[],answer:items.slice(0,5).map(c=>{
   const p=plainTopic(c);
   return p.title+'\n'+p.explanation+'\nWhat to check: '+p.action+'\nOriginal wording: '+c.quote;
 }).join('\n\n')+'\n\nThis is a starting point. Check the full agreement before making a decision.'};
}
function chatPage(){
 $('content').innerHTML=head('Ask a question','What would you like to understand?','Ask in your own words. We’ll show relevant references when available.')+
 '<div class="panel panel-pad"><div class="section-head"><h2>Conversation</h2><button class="secondary" id="clearChat">Clear</button></div>'+
 '<div id="messages" class="messages"></div><div class="chips">'+['What am I agreeing to?','Can I cancel this contract?','What does this say about payment?','What does GDPR cover?'].map(q=>'<button data-prompt="'+esc(q)+'">'+esc(q)+'</button>').join('')+'</div>'+
 '<label>Where will it apply?</label><input id="chatJur" value="'+esc(jurisdiction)+'"><label>Response language with Gemini</label><select id="responseLang">'+['English','Arabic','Hindi','French','Spanish'].map(l=>'<option>'+l+'</option>').join('')+'</select><label class="check"><input type="checkbox" id="contextOpt" '+(hasReview?'checked':'disabled')+'> Use my current contract</label>'+modelOption()+
 '<label>Question</label><textarea id="question" rows="3" placeholder="Ask a question in your own words…"></textarea><div id="chatError" class="notice hidden" role="alert"></div><button class="primary wide" id="sendChat">'+icon('chat')+' Send question</button></div><div class="notice">Legal information only. Verify sources and consult qualified counsel for decisions.</div>';
 bindModel();paintMessages();
 $('clearChat').onclick=()=>{messages=[];paintMessages()};
 document.querySelectorAll('[data-prompt]').forEach(b=>b.onclick=()=>{$('question').value=b.dataset.prompt;$('question').focus()});
 $('sendChat').onclick=async()=>{
 const q=$('question').value.trim();if(!q)return;
 const b=$('sendChat');b.disabled=true;
 $('chatError').classList.add('hidden');
 try{
   const local=(!model && hasReview && $('contextOpt').checked)?localContractAnswer(q):null;
   const r=local||await api('chat',{question:q,language:$('responseLang').value,jurisdiction:$('chatJur').value,context:$('contextOpt').checked?docText:'',useModel:model});
   messages.push({user:true,text:q},{text:r.answer,sources:r.sources,mode:r.mode});$('question').value='';paintMessages()
 }catch(e){$('chatError').textContent=e.message;$('chatError').classList.remove('hidden')}finally{b.disabled=false}
 };
}
function paintMessages(){
 $('messages').innerHTML=messages.length?messages.map(m=>'<div class="bubble '+(m.user?'user':'')+'">'+(m.mode?'<div class="muted">'+esc(m.mode)+'</div>':'')+esc(m.text)+(m.sources||[]).map(s=>'<div><a target="_blank" rel="noopener" href="'+esc(s.url)+'">'+esc(s.title)+' ↗</a></div>').join('')+'</div>').join(''):'<div class="bubble">Ask a question about a contract, compliance topic or legal reference.</div>';
 $('messages').scrollTop=$('messages').scrollHeight;
}
function draftPage(){
 $('content').innerHTML=head('Create a document','Start a document','Answer a few questions to create a draft you can review and edit.')+
 '<div class="grid2"><div class="panel panel-pad"><h2>Draft settings</h2><label>Document type</label><select id="kind">'+['NDA','Services agreement','MOU','Business policy','Partnership agreement'].map(k=>'<option>'+k+'</option>').join('')+'</select>'+
 '<label>First person or business</label><input id="partyA" placeholder="Company or person"><label>Second person or business</label><input id="partyB" placeholder="Company or person"><label>Where will it apply?</label><input id="draftJur" value="'+esc(jurisdiction)+'"><label>Purpose</label><textarea id="purpose" rows="3" placeholder="Describe the relationship"></textarea>'+modelOption()+'<button id="makeDraft" class="primary wide">'+icon('pen')+' Generate draft</button></div>'+
 '<div class="panel panel-pad"><div class="section-head"><h2>Working draft</h2><button id="downloadDraft" class="secondary" disabled>Download</button></div><div id="draftOutput" class="output">Your draft will appear here.</div></div></div><div class="notice">Templates are starting points. Have a qualified lawyer review jurisdiction-specific requirements before use.</div>';
 bindModel();let output='';
 $('makeDraft').onclick=async()=>{let b=$('makeDraft');b.disabled=true;try{let r=await api('draft',{kind:$('kind').value,partyA:$('partyA').value,partyB:$('partyB').value,jurisdiction:$('draftJur').value,purpose:$('purpose').value,useModel:model});output=r.text;$('draftOutput').textContent=output;$('downloadDraft').disabled=false;toast('Draft generated.')}catch(e){toast(e.message)}finally{b.disabled=false}};
 $('downloadDraft').onclick=()=>{const u=URL.createObjectURL(new Blob([output],{type:'text/plain'}));const a=document.createElement('a');a.href=u;a.download='legal-working-draft.txt';a.click();URL.revokeObjectURL(u)};
}
function libraryPage(){
 $('content').innerHTML=head('Research workspace','Legal library','Search the curated reference collection and selected judgments.')+
 '<div class="panel panel-pad"><label>Search references</label><input id="libQuery" placeholder="Try GDPR, corporate tax or patent"><div id="libResults"></div></div>';
 const show=ss=>{$('libResults').innerHTML=ss.length?ss.map(s=>'<div class="source"><span class="badge neutral">'+esc(s.type)+' · '+esc(s.scope)+'</span><h3 style="margin-top:7px"><a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.title)+' ↗</a></h3><p>'+esc(s.summary)+'</p></div>').join(''):'<p class="muted">No matching reference in this collection.</p>'};
 show(config.sources);let seq=0;
 $('libQuery').oninput=async()=>{const n=++seq,q=$('libQuery').value.trim();if(!q)return show(config.sources);try{const r=await api('search',{query:q});if(n===seq)show(r.sources)}catch(e){toast(e.message)}};
}
function voicePage(){
 $('content').innerHTML=head('Accessible workspace','Voice workspace','Dictate a question or transcribe an audio file for review.')+
 '<div class="grid2"><div class="panel panel-pad"><h2>Voice input</h2><label>Language</label><select id="lang"><option value="en-US">English (US)</option><option value="ar-AE">Arabic</option><option value="hi-IN">Hindi</option><option value="fr-FR">French</option><option value="es-ES">Spanish</option></select><button class="secondary wide" id="dictate">'+icon('mic')+' Start dictation</button><p class="muted">Browser speech recognition availability and processing depend on your browser.</p><label>Audio recording</label><input type="file" id="audioFile" accept="audio/*">'+modelOption()+'<button class="primary wide" id="transcribe">Transcribe audio with Gemini</button></div>'+
 '<div class="panel panel-pad"><h2>Transcript</h2><textarea id="transcript" rows="10" placeholder="Transcript appears here"></textarea><button class="secondary wide" id="speak">Read aloud</button><button class="primary wide" id="voiceChat">Use in legal assistant</button></div></div>';
 bindModel();
 $('dictate').onclick=()=>{const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Speech)return toast('Speech recognition is unavailable in this browser.');const r=new Speech();r.lang=$('lang').value;r.onresult=e=>{$('transcript').value+=e.results[0][0].transcript};r.onerror=()=>toast('Speech recognition could not start.');r.start();toast('Listening…')};
 $('speak').onclick=()=>{if(!window.speechSynthesis)return toast('Speech playback unavailable.');const u=new SpeechSynthesisUtterance($('transcript').value);u.lang=$('lang').value;window.speechSynthesis.speak(u)};
 $('transcribe').onclick=async()=>{const f=$('audioFile').files[0];if(!f)return toast('Choose an audio file.');if(!model)return toast('Enable Gemini to send audio for transcription.');if(f.size>12*1024*1024)return toast('Maximum file size is 12 MB.');try{const r=await api('transcribe',{data:await fileData(f),mime:f.type||'audio/wav',useModel:true});$('transcript').value=r.text}catch(e){toast(e.message)}};
 $('voiceChat').onclick=()=>{const t=$('transcript').value;go('chat');$('question').value=t};
}
(async()=>{try{config=await api('config');$('fileModelLabel').classList.toggle('hidden',!config.modelAvailable);go('home')}catch(e){$('content').textContent='Unable to load workspace: '+e.message}})();
}
