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
function renderMd(raw){
 const inline=s=>esc(s)
  .replace(/`([^`]+)`/g,'<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
  .replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<em>$2</em>');
 const lines=String(raw??'').replace(/\r\n/g,'\n').split('\n');
 const out=[];let list=null;
 const closeList=()=>{if(list){out.push('</'+list+'>');list=null}};
 for(const line of lines){
  const t=line.trim();
  if(!t){closeList();continue}
  if(/^-{3,}$|^\*{3,}$/.test(t)){closeList();out.push('<hr>');continue}
  const h=t.match(/^(#{1,4})\s+(.*)$/);
  if(h){closeList();const lvl=Math.min(4,Math.max(3,h[1].length+1));out.push('<h'+lvl+'>'+inline(h[2])+'</h'+lvl+'>');continue}
  const ul=t.match(/^[-*•]\s+(.*)$/);
  if(ul){if(list!=='ul'){closeList();out.push('<ul>');list='ul'}out.push('<li>'+inline(ul[1])+'</li>');continue}
  const ol=t.match(/^\d+[.)]\s+(.*)$/);
  if(ol){if(list!=='ol'){closeList();out.push('<ol>');list='ol'}out.push('<li>'+inline(ol[1])+'</li>');continue}
  closeList();out.push('<p>'+inline(t)+'</p>');
 }
 closeList();
 return out.join('');
}
const names={home:'Tell your story',review:'Contract check',chat:'Ask a question',draft:'Create a document',compare:'Compare versions',library:'Legal library',laws:'Laws & bare acts',judgments:'Judgments',voice:'Voice tools'};
const languages={en:['English','English'],hi:['हिन्दी','Hindi'],te:['తెలుగు','Telugu'],ta:['தமிழ்','Tamil'],ar:['العربية','Arabic']};
const phrases={
 'Tell your story':['अपनी कहानी बताएँ','మీ కథ చెప్పండి','உங்கள் கதையைச் சொல்லுங்கள்','احكِ قصتك'],
 'Tell us your':['हमें अपनी','మీ','உங்கள்','أخبرنا عن'],
 'story.':['कहानी।','కథ.','கதை.','قصتك.'],
 'Describe what happened in your own words. We’ll help identify the issues and find published cases with related topics.':['जो हुआ उसे अपने शब्दों में बताएँ। हम मुद्दे और संबंधित प्रकाशित फैसले खोजने में मदद करेंगे।','జరిగిన విషయాన్ని మీ మాటల్లో చెప్పండి. సంబంధిత అంశాలు, తీర్పులను కనుగొనడంలో సహాయం చేస్తాము.','நடந்ததை உங்கள் சொற்களில் கூறுங்கள். தொடர்புடைய பிரச்சினைகளையும் தீர்ப்புகளையும் கண்டறிய உதவுவோம்.','صف ما حدث بكلماتك. سنساعدك في تحديد المسائل والعثور على أحكام منشورة ذات صلة.'],
 'Lexora guide':['लेक्सोरा मार्गदर्शक','లెక్సోరా మార్గదర్శి','லெக்சோரா வழிகாட்டி','دليل ليكسورا'],
 'Tell me what happened. We can work through it together.':['बताएँ क्या हुआ। हम साथ मिलकर समझेंगे।','ఏమి జరిగిందో చెప్పండి. కలిసి అర్థం చేసుకుందాం.','என்ன நடந்தது என்று கூறுங்கள். ஒன்றாகப் புரிந்துகொள்வோம்.','أخبرني بما حدث. يمكننا فهمه معًا.'],
 'New chat':['नई बातचीत','కొత్త చాట్','புதிய உரையாடல்','محادثة جديدة'],
 'Location':['स्थान','ప్రదేశం','இடம்','الموقع'],
 'Where did this happen?':['यह कहाँ हुआ?','ఇది ఎక్కడ జరిగింది?','இது எங்கு நடந்தது?','أين حدث ذلك؟'],
 'Message Lexora':['लेक्सोरा को संदेश','లెక్సోరాకు సందేశం','லெக்சோராவுக்குச் செய்தி','راسل ليكسورا'],
 'Send message →':['संदेश भेजें ←','సందేశం పంపండి →','செய்தி அனுப்பவும் →','أرسل الرسالة ←'],
 'Try an example':['उदाहरण देखें','ఉదాహరణ చూడండి','எடுத்துக்காட்டைப் பாருங்கள்','جرّب مثالًا'],
 'What to do next':['अब क्या करें','తర్వాత ఏమి చేయాలి','அடுத்து என்ன செய்வது','ماذا تفعل بعد ذلك'],
 'Issues to explore':['समझने योग्य मुद्दे','పరిశీలించాల్సిన అంశాలు','ஆராய வேண்டிய சிக்கல்கள்','مسائل للاستكشاف'],
 'Related court cases':['संबंधित अदालती मामले','సంబంధిత కోర్టు కేసులు','தொடர்புடைய நீதிமன்ற வழக்குகள்','قضايا محكمة ذات صلة'],
 'Check a contract':['अनुबंध जाँचें','ఒప్పందాన్ని పరిశీలించండి','ஒப்பந்தத்தைச் சரிபார்க்கவும்','راجع عقدًا'],
 'Ask a question':['प्रश्न पूछें','ప్రశ్న అడగండి','கேள்வி கேளுங்கள்','اطرح سؤالًا'],
 'Create a document':['दस्तावेज़ बनाएँ','పత్రాన్ని సృష్టించండి','ஆவணத்தை உருவாக்கவும்','أنشئ مستندًا'],
 'Legal library':['कानूनी पुस्तकालय','న్యాయ గ్రంథాలయం','சட்ட நூலகம்','المكتبة القانونية'],
 'Voice workspace':['आवाज़ कार्यक्षेत्र','వాయిస్ వర్క్‌స్పేస్','குரல் பணியிடம்','مساحة الصوت'],
 'Compare versions':['संस्करणों की तुलना','సంస్కరణలను పోల్చండి','பதிப்புகளை ஒப்பிடுங்கள்','قارن النسخ'],
 'Sign in':['साइन इन','సైన్ ఇన్','உள்நுழைக','تسجيل الدخول'],
 'Cash payments':['नकद भुगतान','నగదు చెల్లింపులు','ரொக்கப் பணம்','المدفوعات النقدية'],
 'Employment and pay':['रोजगार और वेतन','ఉపాధి మరియు వేతనం','வேலை மற்றும் ஊதியம்','العمل والأجر'],
 'Worker classification':['कर्मचारी की श्रेणी','కార్మికుడి వర్గీకరణ','பணியாளர் வகைப்பாடு','تصنيف العامل'],
 'Contract payments and delays':['अनुबंध भुगतान और देरी','ఒప్పంద చెల్లింపులు మరియు ఆలస్యం','ஒப்பந்தப் பணம் மற்றும் தாமதம்','مدفوعات العقد والتأخير']
};
const originalText=new WeakMap();
let uiLanguage='en';
try{uiLanguage=localStorage.getItem('lexoraLanguage')||'en'}catch{}
if(!languages[uiLanguage])uiLanguage='en';
function translateUI(){
 const index=['hi','te','ta','ar'].indexOf(uiLanguage);
 const root=document.body, walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let n;while(n=walker.nextNode()){
   if(n.parentElement?.closest('script,style,dialog'))continue;
   const original=originalText.get(n)||n.textContent;
   const key=original.trim();
   if(phrases[key]){originalText.set(n,original);n.textContent=index<0?original:original.replace(key,phrases[key][index])}
 }
 if($('storyInput'))$('storyInput').placeholder=index<0?'Type your message here…':['अपना संदेश लिखें…','మీ సందేశాన్ని టైప్ చేయండి…','உங்கள் செய்தியை எழுதுங்கள்…','اكتب رسالتك هنا…'][index];
}
$('openLanguage').textContent='◎ '+languages[uiLanguage][0];
$('openLanguage').onclick=()=>{
 $('languageChoices').innerHTML=Object.entries(languages).map(([code,[native,english]])=>'<button class="language-choice" data-lang="'+code+'" aria-pressed="'+(code===uiLanguage)+'"><strong>'+native+'</strong><small>'+english+'</small></button>').join('');
 $('languageDialog').showModal();
 document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{
   uiLanguage=b.dataset.lang;try{localStorage.setItem('lexoraLanguage',uiLanguage)}catch{}
   $('openLanguage').textContent='◎ '+languages[uiLanguage][0];$('languageDialog').close();render();
 });
};
let config={}, page='home', docText='', docName='Example service agreement', jurisdiction='England and Wales', result=null, filter='All', messages=[], model=false, hasReview=false;
function toast(msg){$('toast').textContent=msg;$('toast').style.display='block';clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').style.display='none',4200)}
async function api(path,data,timeoutMs=45000){
 const ctrl=new AbortController();
 const timer=setTimeout(()=>ctrl.abort(),timeoutMs);
 try{
  const r=await fetch('/api/'+path,{method:data===undefined?'GET':'POST',headers:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data),signal:ctrl.signal});
  const o=await r.json();if(!r.ok)throw Error(o.error||'Request failed');return o;
 }catch(e){
  if(e.name==='AbortError')throw Error('The request timed out. Please try again.');
  throw e;
 }finally{clearTimeout(timer)}
}
const multilingualTerms={
 'cash':['नकद','నగదు','ரொக்கம்','نقد'], 'pay':['वेतन','జీతం','ஊதியம்','راتب'],
 'worker':['कर्मचारी','కార్మికుడు','தொழிலாளர்','عامل'], 'employment':['रोजगार','ఉపాధి','வேலை','عمل'],
 'termination':['बर्खास्त','తొలగింపు','பணிநீக்கம்','فصل'], 'contract':['अनुबंध','ఒప్పందం','ஒப்பந்தம்','عقد'],
 'self-employed':['स्वरोजगार','స్వయం ఉపాధి','சுயதொழில்','عمل حر'],
 'privacy':['गोपनीयता','గోప్యత','தனியுரிமை','خصوصية'], 'payment':['भुगतान','చెల్లింపు','பணம்','دفع']
};
Object.assign(phrases,{
 'Keep a dated record of each cash payment, hours worked and any shortfall.':['हर नकद भुगतान, काम के घंटे और कमी का दिनांक सहित रिकॉर्ड रखें।','ప్రతి నగదు చెల్లింపు, పని గంటలు, లోటును తేదీతో నమోదు చేయండి.','ஒவ்வொரு ரொக்கப் பணம், வேலை நேரம், குறைவை தேதியுடன் பதிவு செய்யுங்கள்.','سجل كل دفعة نقدية وساعات العمل وأي نقص مع التاريخ.'],
 'Ask for a written breakdown of pay and deductions. If you are a worker or employee, check your payslip rights.':['वेतन और कटौतियों का लिखित विवरण माँगें। अपनी वेतन-पर्ची संबंधी अधिकार जाँचें।','వేతనం, కోతల వివరాలను రాతపూర్వకంగా అడగండి. మీ పేస్లిప్ హక్కులను పరిశీలించండి.','ஊதியம் மற்றும் பிடித்தங்களின் எழுத்துப்பூர்வ விவரத்தைக் கேளுங்கள். ஊதியச் சீட்டு உரிமைகளைச் சரிபார்க்கவும்.','اطلب بيانًا مكتوبًا للأجر والاستقطاعات وتحقق من حقوق قسيمة الأجر.'],
 'Cash payment alone does not determine employment status. Ask Acas for guidance if your status or pay is unclear.':['नकद भुगतान से अकेले रोजगार की स्थिति तय नहीं होती। संदेह हो तो Acas से सलाह लें।','నగదు చెల్లింపు ఒక్కటే ఉపాధి స్థితిని నిర్ణయించదు. సందేహం ఉంటే Acas సహాయం అడగండి.','ரொக்கப் பணம் மட்டும் வேலை நிலையைத் தீர்மானிக்காது. சந்தேகம் இருந்தால் Acas உதவியைக் கேளுங்கள்.','الدفع نقدًا وحده لا يحدد وضعك الوظيفي. استشر Acas إذا لم تتضح حقوقك.'],
 'Collect your contract and examples of how work is assigned and controlled.':['अपना अनुबंध और काम बाँटने व नियंत्रित करने के उदाहरण इकट्ठा करें।','మీ ఒప్పందం, పని ఎలా కేటాయించి నియంత్రిస్తారో ఉదాహరణలు సేకరించండి.','உங்கள் ஒப்பந்தத்தையும் வேலை எவ்வாறு ஒதுக்கப்படுகிறது என்பதற்கான உதாரணங்களையும் சேகரியுங்கள்.','اجمع عقدك وأمثلة على كيفية توزيع العمل والتحكم فيه.'],
 'Note who sets your hours, pay and ability to substitute another person.':['लिखें कि समय, वेतन और किसी दूसरे को काम सौंपने का निर्णय कौन करता है।','పని గంటలు, వేతనం, మీ బదులు మరొకరు పని చేయగలరా అనేది ఎవరు నిర్ణయిస్తారో రాయండి.','நேரம், ஊதியம், மாற்று நபர் குறித்து யார் முடிவு செய்கிறார்கள் என்று குறியுங்கள்.','دوّن من يحدد ساعاتك وأجرك وإمكانية الاستعانة ببديل.'],
 'Ask an employment adviser to assess your actual working arrangements under local law.':['स्थानीय कानून के अनुसार काम की वास्तविक स्थिति समझने के लिए रोजगार सलाहकार से पूछें।','స్థానిక చట్టం ప్రకారం మీ పని పరిస్థితులను ఉపాధి సలహాదారుతో పరిశీలించండి.','உள்ளூர் சட்டத்தின்படி உங்கள் வேலை நிலையை ஆலோசகரிடம் மதிப்பிடச் சொல்லுங்கள்.','اطلب من مستشار عمالي تقييم ترتيبات عملك وفق القانون المحلي.']
});
function matchingStory(text){
 const terms=Object.entries(multilingualTerms).filter(([,words])=>words.some(w=>text.includes(w))).map(([term])=>term);
 return text+' '+terms.join(' ');
}
function head(k,title,sub,action=''){return '<div class="page-head"><div><div class="eyebrow">'+k+'</div><h1>'+title+'</h1><p class="sub">'+sub+'</p></div>'+action+'</div>'}
function modelOption(){return '<label class="check"><input id="modelOpt" type="checkbox" '+(model?'checked ':'')+(!config.modelAvailable?'disabled':'')+'> Use Gemini '+(config.modelAvailable?'· sends submitted content to Google':'· API key not configured')+'</label>'}
function bindModel(){if($('modelOpt'))$('modelOpt').onchange=e=>{model=e.target.checked}}
function go(p){if('speechSynthesis' in window)window.speechSynthesis.cancel();storySpeechId='';page=p;$('crumb').textContent=names[p];document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===p));render();window.scrollTo(0,0)}
document.querySelectorAll('.nav').forEach(n=>n.onclick=()=>go(n.dataset.page));
function render(){document.body.dataset.page=page;({home:storyPage,review:reviewPage,chat:chatPage,draft:draftPage,compare:comparePage,library:libraryPage,laws:lawsPage,judgments:judgmentsPage,voice:voicePage}[page])();translateUI()}
function openUpload(){
 $('fileInput').value='';$('fileName').textContent='';$('paste').value='';
 $('fileModel').checked=false;$('uploadError').classList.add('hidden');
 $('uploadProgress').classList.add('hidden');
 $('uploadDialog').showModal();
}
let storyText='',storyJur='',storyResult=null;
let storyAutoRead=false,storyLastSpoken=null,storySpeechId='';
function readStoryAloud(text,id='story'){
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){toast('Audio playback is unavailable in this browser.');return}
 const synth=window.speechSynthesis;
 if(synth.speaking&&storySpeechId===id){synth.cancel();storySpeechId='';return}
 synth.cancel();const utterance=new SpeechSynthesisUtterance(text);
 utterance.lang=({en:'en-GB',hi:'hi-IN',te:'te-IN',ta:'ta-IN',ar:'ar-SA'})[uiLanguage]||'en-GB';
 storySpeechId=id;utterance.onend=()=>{if(storySpeechId===id)storySpeechId=''};
 utterance.onerror=()=>{if(storySpeechId===id)storySpeechId=''};
 synth.speak(utterance);
}
/* NEXT_STEPS_START */ const storySteps={"Inheritance, wills and property": ["Collect the death certificate, the signed Will (if any), and property title deeds showing whether the property is self-acquired or ancestral.", "Confirm the applicable personal law (e.g., Hindu Succession Act, Indian Succession Act, or Muslim/Christian/Parsi succession rules in India) and identify all Class I/legal heirs.", "Consult a property/succession lawyer to verify the Will's validity, check whether probate or partition applies, and consider mediation before litigation."], "Consumer disputes": ["Keep receipts, messages and evidence of the problem.", "Write down what remedy you requested and the seller's response.", "Check the appropriate consumer forum and filing deadlines with an adviser."], "Arbitration": ["Locate the arbitration clause and any notice requirements.", "Collect the agreement, correspondence and relevant dates.", "Ask an adviser to check the seat, procedure and deadlines."], "Cash payments": ["Keep a dated record of each cash payment, hours worked and any shortfall.", "Ask for a written breakdown of pay and deductions. If you are a worker or employee, check your payslip rights.", "Cash payment alone does not determine employment status. Ask Acas for guidance if your status or pay is unclear."], "Employment and pay": ["Write down the dates, amounts and what happened.", "Gather your contract, payslips and relevant messages.", "Ask your employer for a written explanation. Contact the relevant employment advice service promptly to check deadlines."], "Contract termination": ["Find the notice and termination clauses in your agreement.", "Keep the notice or message ending the agreement and note when you received it.", "Ask a qualified adviser about applicable deadlines and options before responding."], "Contract payments and delays": ["Gather invoices, payment dates and the agreed payment terms.", "Write down what remains unpaid or delayed.", "Ask the other party for a written update and check the agreement's dispute process."], "Liability and damages": ["Locate the liability, indemnity and damages clauses.", "Record the losses being claimed and keep supporting documents.", "Ask a qualified lawyer to review the wording before agreeing to a settlement."], "Personal data": ["Record what data was involved, when and who handled it.", "Keep copies of relevant notices and correspondence.", "Check the relevant data protection regulator's guidance for your location."], "Intellectual property": ["Collect creation dates, drafts and any ownership or licence agreements.", "Record how the work is being used and by whom.", "Ask an intellectual property adviser to review the evidence and possible options."], "Worker classification": ["Collect your contract and examples of how work is assigned and controlled.", "Note who sets your hours, pay and ability to substitute another person.", "Ask an employment adviser to assess your actual working arrangements under local law."]}; /* NEXT_STEPS_END */
/* CASE_CATALOG_START */ const caseCatalog=[{"name": "Vineeta Sharma v Rakesh Sharma", "citation": "2020 INSC 487", "date": "2020-08-11", "issues": ["inheritance", "daughter equal share", "ancestral property", "coparcenary rights"], "terms": ["will", "inheritance", "ancestral", "coparcenary", "daughter", "daughters", "son", "equal share", "property", "succession", "partition", "hindu succession", "father", "uncle", "family property", "share"], "summary": "The three-judge bench held that daughters have equal coparcenary rights by birth in Hindu joint-family (ancestral) property under amended Section 6 of the Hindu Succession Act, 1956, regardless of whether the father was alive on the amendment date.", "limit": "Applies to Mitakshara coparcenary (ancestral) property under the Hindu Succession Act. Self-acquired property can still be disposed of by a valid Will.", "court": "Supreme Court of India", "jurisdiction": "India", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2020"}, {"name": "Murthy v C. Saradambal", "citation": "2021 INSC 862", "date": "2021-12-10", "issues": ["validity of will", "suspicious circumstances", "testamentary succession"], "terms": ["will", "testamentary", "succession", "inheritance", "probate", "expired", "deceased", "property", "heir", "heirs", "contest", "suspicious"], "summary": "The Supreme Court restated the principles for proving a Will and held that the propounder must dispel any suspicious circumstances surrounding its execution to the satisfaction of the court.", "limit": "Outcome turns on the evidence of execution, attestation, and testator's sound disposing mind in each specific dispute.", "court": "Supreme Court of India", "jurisdiction": "India", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2021"}, {"name": "H. Venkatachala Iyengar v B.N. Thimmajamma", "citation": "AIR 1959 SC 443", "date": "1958-11-13", "issues": ["proof of will", "attestation", "suspicious circumstances"], "terms": ["will", "inheritance", "succession", "probate", "attestation", "property", "equal share", "daughters", "son", "testator", "expired"], "summary": "The foundational Supreme Court ruling on proving a Will under Section 63 of the Indian Succession Act and Section 68 of the Evidence Act, requiring proof of valid execution, attestation, and freedom from suspicious circumstances.", "limit": "Sets the evidentiary standard; whether a particular Will is valid depends on witnesses, execution records, and surrounding facts.", "court": "Supreme Court of India", "jurisdiction": "India", "url": "https://scr.sci.gov.in/scrsearch/"}, {"name": "Experion Developers Pvt. Ltd. v Sushma Ashok Shiroor", "citation": "2022 INSC 404", "date": "2022-04-07", "issues": ["consumer dispute", "delayed delivery", "refund", "real estate"], "terms": ["consumer", "refund", "builder", "flat", "apartment", "delay", "delayed", "defective", "compensation", "rera"], "summary": "The three-judge bench held that remedies under the Consumer Protection Act and RERA are concurrent, and upheld refund with interest as appropriate compensation for delayed possession.", "limit": "Concerns homebuyer/consumer claims and specific delay facts. Check limitation periods and the chosen forum.", "court": "Supreme Court of India", "jurisdiction": "India", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2022"}, {"name": "Arnesh Kumar v State of Bihar", "citation": "2014 INSC 463", "date": "2014-07-02", "issues": ["arrest safeguards", "bail", "criminal procedure"], "terms": ["arrest", "bail", "police", "fir", "criminal", "498a", "notice", "detention"], "summary": "The Supreme Court issued mandatory directions requiring police to verify necessity before arresting for offences punishable with up to seven years' imprisonment and to issue notice of appearance first.", "limit": "Applies to offences punishable up to seven years; check corresponding transitional provisions under the BNSS, 2023.", "court": "Supreme Court of India", "jurisdiction": "India", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2014"}, {"name": "Association for Democratic Reforms v Union of India", "citation": "2024 INSC 113", "date": "2024-02-15", "issues": ["electoral bonds", "corporate funding", "right to information"], "terms": ["electoral bonds", "political funding", "corporate funding", "right to information", "elections"], "summary": "The Supreme Court invalidated the Electoral Bond Scheme and related amendments concerning political funding disclosure.", "limit": "The ruling concerns the specific scheme and statutory amendments.", "court": "Supreme Court of India", "jurisdiction": "India", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2024"}, {"name": "Gaurav Kumar v Union of India", "citation": "2024 INSC 558", "date": "2024-07-30", "issues": ["advocate enrolment", "equality", "legal profession"], "terms": ["advocate", "enrolment", "enrollment", "lawyer", "bar council", "fees"], "summary": "The Court held that State Bar Councils cannot require enrolment fees beyond the amounts prescribed by the Advocates Act.", "limit": "The decision addresses statutory enrolment fees and the constitutional challenges before the Court.", "court": "Supreme Court of India", "jurisdiction": "India", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2024"}, {"name": "Mineral Area Development Authority v Steel Authority of India", "citation": "2024 INSC 554", "date": "2024-07-25", "issues": ["mineral rights", "taxation", "state powers"], "terms": ["mineral rights", "royalty", "mining", "taxation", "state tax"], "summary": "The nine-judge bench held that mineral royalty is not a tax and considered the States' power to tax mineral rights.", "limit": "A subsequent decision addressed the temporal application of this ruling.", "court": "Supreme Court of India", "jurisdiction": "India", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2024"}, {"name": "K. S. Puttaswamy v Union of India", "court": "Supreme Court of India", "citation": "2017 INSC 801", "date": "2017-08-24", "jurisdiction": "India", "issues": ["privacy", "constitutional rights", "personal data"], "terms": ["privacy", "personal data", "data protection", "fundamental rights", "aadhaar"], "summary": "The nine-judge bench recognized privacy as a fundamental right. The judgment addresses constitutional limits on state interference.", "limit": "This constitutional ruling does not by itself determine every private data dispute.", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2017"}, {"name": "Vijaya Bank v Prashant B Narnaware", "court": "Supreme Court of India", "citation": "2025 INSC 691", "date": "2025-05-14", "jurisdiction": "India", "issues": ["employment", "minimum service period", "restraint of trade"], "terms": ["employment", "employee", "resignation", "service bond", "minimum service", "contract", "restraint of trade"], "summary": "The Court upheld the minimum-service clause on the facts of this employment dispute, considering its purpose and reasonableness.", "limit": "The result depended on the clause and circumstances. Other employment restrictions need separate review.", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2025"}, {"name": "Gayatri Balasamy v ISG Novasoft Technologies", "court": "Supreme Court of India", "citation": "2025 INSC 605", "date": "2025-04-30", "jurisdiction": "India", "issues": ["arbitration", "arbitral award", "dispute resolution"], "terms": ["arbitration", "arbitral award", "award", "dispute resolution", "section 34"], "summary": "The Constitution Bench considered the scope of courts' power to modify arbitral awards under the Arbitration and Conciliation Act.", "limit": "The powers discussed are limited and depend on the type of modification and procedural context.", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2025"}, {"name": "Peter Waddell HoldCo v Bluebell Cars Holding", "court": "High Court of Justice, England and Wales", "citation": "Approved judgment, 29 July 2026", "date": "2026-07-29", "jurisdiction": "UK", "issues": ["wrongful dismissal", "notice", "employment contract"], "terms": ["wrongful dismissal", "dismissed", "dismissal", "notice", "employment contract", "termination"], "summary": "The judgment discusses wrongful dismissal, contractual notice and whether conduct amounted to a repudiatory breach of an employment agreement.", "limit": "The dispute involved specific service agreement and handbook terms. Wrongful and unfair dismissal are distinct questions.", "url": "https://www.judiciary.uk/wp-content/uploads/2026/07/2026-07-29_Peter-Wadell-Holdco-v-Bluebell-Cars-Holding-Approved-Judgment.pdf"}, {"name": "Uber BV v Aslam", "court": "UK Supreme Court", "citation": "[2021] UKSC 5", "date": "2021-02-19", "jurisdiction": "UK", "issues": ["worker status", "gig work", "minimum wage", "working time"], "terms": ["uber", "driver", "drivers", "gig", "worker", "workers", "minimum wage", "working time", "holiday pay", "employment status"], "summary": "The court upheld the finding that the drivers were workers for the relevant legislation, considering how the relationship operated in practice.", "limit": "This concerns UK worker status and the particular Uber arrangements. Other working relationships may differ.", "url": "https://supremecourt.uk/cases/uksc-2019-0029"}, {"name": "Pimlico Plumbers v Smith", "court": "UK Supreme Court", "citation": "[2018] UKSC 29", "date": "2018-06-13", "jurisdiction": "UK", "issues": ["worker status", "personal service", "self-employment"], "terms": ["self employed", "self-employed", "worker", "workers", "substitute", "substitution", "plumber", "personal service", "employment status"], "summary": "The court upheld the finding that Mr Smith was a worker for the relevant statutory definition, including the importance of personal service.", "limit": "The decision depends on the contractual terms and actual relationship. It does not classify every contractor as a worker.", "url": "https://www.supremecourt.uk/cases/uksc-2017-0053"}, {"name": "Triple Point Technology v PTT", "court": "UK Supreme Court", "citation": "[2021] UKSC 29", "date": "2021-07-16", "jurisdiction": "UK", "issues": ["contract delay", "liquidated damages", "liability limits", "termination"], "terms": ["liquidated damages", "delay", "delayed", "late delivery", "liability cap", "liability", "termination", "software contract"], "summary": "The court considered how delay damages and liability limits operated under a software contract after termination.", "limit": "The outcome turned on the wording of that contract. Different clauses can produce a different result.", "url": "https://www.supremecourt.uk/cases/uksc-2019-0074"}, {"name": "Tesco Stores v USDAW", "court": "UK Supreme Court", "citation": "[2024] UKSC 28", "date": "2024-09-12", "jurisdiction": "UK", "issues": ["employment contracts", "termination", "pay"], "terms": ["retained pay", "pay", "salary", "employment contract", "termination", "dismissal", "dismissed", "redundancy"], "summary": "The court considered whether Tesco could dismiss employees to remove a contractual entitlement to retained pay and upheld an injunction in the circumstances.", "limit": "The case involved a specific retained-pay promise and collective agreement. It does not establish a general rule against dismissal.", "url": "https://supremecourt.uk/cases/judgments/uksc-2022-0133"}, {"name": "Data Protection Commissioner v Facebook Ireland and Schrems", "court": "Court of Justice of the European Union", "citation": "C-311/18", "date": "2020-07-16", "jurisdiction": "EU", "issues": ["personal data", "international transfers", "privacy"], "terms": ["gdpr", "personal data", "privacy", "data transfer", "international transfer", "standard contractual clauses", "data protection"], "summary": "The court invalidated the EU\u2013US Privacy Shield decision and addressed safeguards for transfers using standard contractual clauses.", "limit": "This concerns EU data transfers. Later developments and the destination of the transfer must also be checked.", "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62018CJ0311"}, {"name": "Alice Corporation v CLS Bank", "court": "Supreme Court of the United States", "citation": "573 U.S. 208 (2014)", "date": "2014-06-19", "jurisdiction": "US", "issues": ["patent eligibility", "software patents"], "terms": ["patent", "patents", "patent eligibility", "software patent", "abstract idea", "invention"], "summary": "The court held the patent claims at issue ineligible under section 101 because they concerned an abstract idea implemented on a computer.", "limit": "This is US patent law and the particular claims mattered. It does not mean all software is unpatentable.", "url": "https://www.supremecourt.gov/opinions/boundvolumes/573BV.pdf"}]; /* CASE_CATALOG_END */
function localStoryMatch(story,jur){
 if(story.trim().length<15)throw Error('Tell us a little more about what happened (at least 15 characters).');
 const contains=term=>new RegExp('(^|[^a-z0-9_])'+term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z0-9_]|$)','i').test(story);
 const topics={
     'Consumer disputes':['consumer','refund','defective product','defective goods','faulty product'],
     'Arbitration':['arbitration','arbitral','arbitrator','arbitral award'],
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
function storyLawReferences(story,jur){
 const scope=({India:'India',UK:'UK',EU:'EU',US:'US',UAE:'UAE'})[jur];
 if(!scope)return [];
 const text=story.toLowerCase();
 const has=term=>new RegExp('(^|[^a-z0-9_])'+term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z0-9_]|$)','i').test(text);
 const lawKeywords={
  'Hindu Succession Act, 1956':['inheritance','ancestral','coparcenary','succession','daughter','daughters','equal share','partition','hindu succession','family property'],
  'Indian Succession Act, 1925':['will','testamentary','probate','succession','inheritance','attestation','executor','succession certificate'],
  'Copyright Act, 1957':['copyright','intellectual property','infringement','creative work','plagiarism','music rights','book rights'],
  'Consumer Protection Act, 2019':['consumer','defective goods','defective product','faulty product','refund','warranty'],
  'Arbitration and Conciliation Act, 1996':['arbitration','arbitral','arbitrator','arbitral award'],
  'Indian Contract Act, 1872':['contract','agreement','indemnity','guarantee','breach of contract','consideration'],
  'Digital Personal Data Protection Act, 2023':['personal data','dpdp','privacy','data protection','data breach'],
  'Bharatiya Nyaya Sanhita, 2023':['bns','criminal','crime','theft','fraud','cheating','assault','fir','police'],
  'Bharatiya Nagarik Suraksha Sanhita, 2023':['bnss','arrest','bail','fir','criminal procedure','chargesheet'],
  'Bharatiya Sakshya Adhiniyam, 2023':['bsa','evidence','witness','admissible'],
  'Indian Penal Code, 1860':['ipc','penal code'],
  'Code of Criminal Procedure, 1973':['crpc','criminal procedure code'],
  'Indian Evidence Act, 1872':['evidence act'],
  'General Data Protection Regulation':['gdpr','personal data','data protection','privacy'],
  'UAE Corporate Tax FAQs':['corporate tax','taxation','fta'],
  'Dubai business licence':['business licence','business license','trade license','dubai license'],
  'Register a UK limited company':['limited company','companies house','incorporate'],
  'International Labour Standards':['labour','labor','workers','employment rights']
 };
 return librarySnapshot.filter(s=>s.scope===scope&&['Statute','Regulation','Guidance'].includes(s.type))
  .map(s=>{
   const kws=lawKeywords[s.title];
   const score=kws?kws.filter(has).length:0;
   return {s,score};
  })
  .filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,4).map(x=>x.s);
}
function storyPage(){
 $('content').innerHTML='<section class="story-intro"><div class="hero-kicker"><span></span> LEXORA LEGAL GUIDE</div><h1>Tell us your <em>story.</em></h1><p>Describe what happened in your own words. We’ll help identify the issues and find published cases with related topics.</p></section>'+
 '<section class="panel story-form"><div class="story-form-head"><div class="home-icon">'+icon('chat')+'</div><div><h2>Lexora guide</h2><p>Ask about legal issues or any other problem. We can work through it together.</p></div><button class="secondary" id="storyReset">New chat</button></div>'+
   '<label class="check story-audio-toggle"><input type="checkbox" id="storyAutoRead" '+(storyAutoRead?'checked':'')+'> Read new replies aloud</label>'+
 modelOption()+
 '<div id="storyThread" class="story-thread" role="log" aria-live="polite"></div>'+
 '<label for="storyJur">Location <span class="muted">(optional — helpful for legal questions)</span></label><select id="storyJur"><option value="">Not specified / not legal</option>'+['UK','EU','US','UAE','India','Unsure'].map(j=>'<option value="'+j+'" '+(storyJur===j?'selected':'')+'>'+({UK:'United Kingdom',EU:'European Union',US:'United States',UAE:'United Arab Emirates',India:'India',Unsure:'I’m unsure'}[j])+'</option>').join('')+'</select>'+
 '<label for="storyInput">Message Lexora</label><textarea id="storyInput" rows="3" maxlength="20000" placeholder="Type your message here…">'+esc(storyDraft)+'</textarea>'+
 '<div class="story-actions"><button class="primary" id="storyRun">Send message →</button><button class="secondary" id="storySpeak">'+icon('mic')+' Speak your story</button><button class="secondary" id="storySample">Try an example</button></div><p class="muted">Avoid names and sensitive identifiers. Uses '+(model?'Gemini AI':'local topic matching')+'.</p><div id="storyError" class="notice hidden" role="alert"></div></section>'+
 '<div id="storyResults"></div><div class="home-section-head"><div><div class="eyebrow">MORE TOOLS</div><h2>Explore the workspace</h2></div></div>'+
 '<div class="home-cards">'+[['file','Check a contract','Understand clauses and possible risks.','review'],['chat','Ask a question','Explore legal questions in plain language.','chat'],['pen','Create a document','Prepare a working draft.','draft']].map(([i,t,d,p])=>'<article class="panel home-card"><div class="home-icon">'+icon(i)+'</div><h2>'+t+'</h2><p>'+d+'</p><button class="card-action" data-tool="'+p+'">Open tool <span>→</span></button></article>').join('')+'</div>';
 const paintThread=()=>{
     $('storyThread').innerHTML='<div class="story-bubble guide"><strong>Lexora</strong><br>Hi. What happened, and what would you like help understanding?<br><button class="secondary mini story-listen" data-listen="intro">Listen</button></div>'+
     storyMessages.map((m,i)=>m.typing?'<div class="story-bubble guide typing"><strong>Lexora</strong><br><span class="typing-dots">Thinking</span></div>':'<div class="story-bubble '+(m.user?'person':'guide')+'"><strong>'+(m.user?'You':'Lexora')+'</strong>'+(m.user?'<br><span class="story-copy">'+esc(m.text)+'</span>':'<div class="md-body">'+renderMd(m.text)+'</div><button class="secondary mini story-listen" data-listen="'+i+'">Listen</button>')+'</div>').join('');
     $('storyThread').onclick=e=>{const b=e.target.closest('[data-listen]');if(!b)return;const i=b.dataset.listen;readStoryAloud(i==='intro'?'Hi. What happened, and what would you like help understanding?':storyMessages[Number(i)].text,'reply-'+i)};
     const last=storyMessages[storyMessages.length-1];
     if(last&&!last.user&&!last.typing&&last!==storyLastSpoken){storyLastSpoken=last;if(storyAutoRead)readStoryAloud(last.text,'auto')}
   $('storyThread').scrollTop=$('storyThread').scrollHeight;
   translateUI();
 };
   $('storyAutoRead').onchange=e=>{storyAutoRead=e.target.checked;if(!storyAutoRead&&'speechSynthesis' in window)window.speechSynthesis.cancel()};
   bindModel();
   $('storyInput').oninput=e=>{storyDraft=e.target.value};
 $('storySpeak').onclick=()=>{
   const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
   const error=msg=>{$('storyError').textContent=msg;$('storyError').classList.remove('hidden')};
   if(!Speech)return error('Voice input is unavailable in this browser. Try Chrome or type your message.');
   const recognition=new Speech();
   recognition.lang=({en:'en-GB',hi:'hi-IN',te:'te-IN',ta:'ta-IN',ar:'ar-SA'})[uiLanguage]||'en-GB';
   const button=$('storySpeak');button.disabled=true;button.textContent='Listening…';
   $('storyError').classList.add('hidden');
   recognition.onresult=e=>{
     const transcript=Array.from(e.results).slice(e.resultIndex).map(r=>r[0].transcript).join(' ');
     storyDraft=($('storyInput').value+' '+transcript).trim();$('storyInput').value=storyDraft;
   };
   recognition.onerror=()=>error('Voice input could not start. Check microphone permission or type your message.');
   recognition.onend=()=>{button.disabled=false;button.innerHTML=icon('mic')+' Speak your story'};
   try{recognition.start()}catch{button.disabled=false;button.innerHTML=icon('mic')+' Speak your story';error('Voice input could not start.')}
 };
 $('storyJur').onchange=e=>{storyJur=e.target.value;if(storyJur&&storyText&&!storyDraft.trim())$('storyRun').click()};
 $('storyReset').onclick=()=>{storyMessages=[];storyText='';storyDraft='';storyJur='';storyResult=null;storyPage()};
 $('storySample').onclick=()=>{
   storyDraft='I work as a driver in the UK. My contract says I am self-employed, but the company controls my hours. I want to understand my worker status.';
   storyJur='UK';$('storyInput').value=storyDraft;$('storyJur').value=storyJur;
 };
 const paint=()=>{
   if(!storyResult){$('storyResults').innerHTML='<section class="panel panel-pad story-result"><div class="eyebrow">PRACTICAL GUIDANCE</div><h2>What to do next</h2><p class="muted">Send a message to receive suggested steps. This guidance will update as you add details.</p></section>';return}
   const r=storyResult;
   $('storyResults').innerHTML='<section class="panel panel-pad story-result"><div class="eyebrow">SITUATION REVIEW</div><h2>Issues to explore</h2><p class="muted">'+(r.mode==='Gemini'?'Key topics identified from your message.':'These topics were picked from the words in your story.')+'</p>'+
   (r.issues.length?'<div class="issue-tags">'+r.issues.map(i=>'<span>'+esc(i)+'</span>').join('')+'</div>':'<p>No clear issue was identified. Add details about the agreement, work, payment or other concern.</p>')+'</section>'+
   (()=>{const laws=storyLawReferences(matchingStory(storyText),storyJur);return laws.length?'<section class="panel panel-pad story-result"><div class="eyebrow">LEGAL REFERENCES</div><h2>Related laws</h2><p class="muted">Topic matches from the local library. Check applicability and current amendments.</p>'+laws.map(l=>'<div class="source"><h3><a href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(l.title)+' ↗</a></h3><p>'+esc(l.summary)+'</p></div>').join('')+'</section>':''})()+
   '<section class="panel panel-pad story-result" id="storyGuidance"><div class="eyebrow">PRACTICAL GUIDANCE</div><h2>What to do next</h2><p class="muted">Suggested preparation steps based on your story. Check local deadlines with a qualified adviser.</p><button class="secondary mini" id="listenGuidance">Listen to guidance</button>'+
   ((r.steps||r.issues.map(i=>({issue:i,actions:storySteps[i]||[]}))).length?(r.steps||r.issues.map(i=>({issue:i,actions:storySteps[i]||[]}))).map(s=>'<h3>'+esc(s.issue)+'</h3><ol class="steps">'+s.actions.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ol>').join(''):'<p>Add more detail about what happened to see suggested steps.</p>')+'</section>'+
   '<div class="home-section-head"><div><div class="eyebrow">PUBLISHED JUDGMENTS</div><h2>Related court cases</h2></div></div>'+
   '<p class="muted">'+esc(r.note)+'</p>'+
   (r.matches.length?r.matches.map(c=>'<article class="panel panel-pad case-card"><div class="case-top"><span class="badge neutral">'+esc(c.matchLabel)+'</span><span class="muted">'+esc(c.date)+'</span></div><h3>'+esc(c.name)+'</h3><p class="muted">'+esc(c.court)+' · '+esc(c.citation)+'</p><p>'+esc(c.summary)+'</p><div class="next-step"><strong>Why it appeared</strong><br>Case issues: '+esc(c.issues.join(', '))+'<br>Shared terms: '+esc(c.matchedTerms.join(', '))+'.</div><p class="muted"><strong>Limits</strong> · '+esc(c.limit)+'</p><a href="'+esc(c.url)+'" target="_blank" rel="noopener">Read the official source ↗</a></article>').join(''):
   '<div class="panel panel-pad"><h3>No matching case in this collection</h3><p class="muted">Try adding details or selecting the relevant jurisdiction. The collection does not cover every court.</p></div>')+
   (r.portal?'<p class="muted">Explore the official portal · <a href="'+esc(r.portal.url)+'" target="_blank" rel="noopener">'+esc(r.portal.name)+' ↗</a></p>':'')+
   '<p class="muted">Legal information only. A qualified lawyer can assess how a decision applies to your circumstances.</p>';
   if($('listenGuidance'))$('listenGuidance').onclick=()=>readStoryAloud($('storyGuidance').innerText.replace('Listen to guidance',''),'guidance');
   if(storyJur==='UK'&&r.issues.includes('Cash payments')){
     const guidance=$('storyGuidance');
     if(guidance)guidance.insertAdjacentHTML('beforeend','<p><a href="https://www.acas.org.uk/if-your-wages-are-not-paid" target="_blank" rel="noopener">Acas guidance on missing or incorrect pay ↗</a> · <a href="https://www.acas.org.uk/payslips" target="_blank" rel="noopener">Payslip rights ↗</a></p>');
   }
   translateUI();
 };
 $('storyRun').onclick=async()=>{
   const b=$('storyRun');const prevLabel=b.textContent;b.disabled=true;$('storyError').classList.add('hidden');
   try{
     const message=storyDraft.trim();if(!message&&!(storyText&&storyJur))throw Error('Type a message first.');
     if((storyText+' '+message).length>20000)throw Error('Start a new chat to continue.');
     const priorHistory=storyMessages.slice(-8);
     if(message){storyText=(storyText+' '+message).trim();storyMessages.push({user:true,text:message});storyDraft='';$('storyInput').value=''}
     // Keep local references only when not waiting for Gemini.
     if(!(model&&config.modelAvailable)){
       storyResult=storyText.length>=15?localStoryMatch(matchingStory(storyText),storyJur):null;
       paint();
     }
     paintThread();
     if(model&&config.modelAvailable){
       b.textContent='Thinking…';
       const typing={typing:true,text:'Thinking…'};
       storyMessages.push(typing);paintThread();
       try{
         storyResult=await api('story',{
           story:matchingStory(storyText),
           jurisdiction:storyJur,
           useModel:true,
           history:priorHistory,
           language:languages[uiLanguage]?.[1]||'English'
         });
         const idx=storyMessages.indexOf(typing);if(idx>=0)storyMessages.splice(idx,1);
         if(storyResult.reply){
           storyMessages.push({text:storyResult.reply});
           paintThread();paint();return;
         }
       }catch(e){
         const idx=storyMessages.indexOf(typing);if(idx>=0)storyMessages.splice(idx,1);
         $('storyError').textContent='Gemini was unavailable ('+e.message+'). Showing local guidance instead.';
         $('storyError').classList.remove('hidden');
       }
     }
     if(!storyJur){storyMessages.push({text:'Where did this happen? Please choose a location above so I can look for relevant cases.'});paintThread();return}
     if(storyText.length<15){storyMessages.push({text:'Could you tell me a little more about what happened?'});paintThread();return}
     try{storyResult=await api('story',{story:matchingStory(storyText),jurisdiction:storyJur})}
     catch(e){if(e.message!=='Not found')throw e;storyResult=localStoryMatch(matchingStory(storyText),storyJur)}
     const local=localStoryMatch(matchingStory(storyText),storyJur);
       // Include the current local catalog when an older launcher is still running.
       const known=new Set(storyResult.matches.map(c=>c.name));
       storyResult.matches.push(...local.matches.filter(c=>!known.has(c.name)));
       storyResult.matches.sort((a,b)=>b.matchedTerms.length-a.matchedTerms.length);
       storyResult.matches=storyResult.matches.slice(0,5);
       for(const issue of local.issues){
         if(!storyResult.issues.includes(issue)){
           storyResult.issues.push(issue);
           if(storyResult.steps)storyResult.steps.push({issue,actions:storySteps[issue]||[]});
         }
       }
     if(local.issues.includes('Cash payments')&&!storyResult.issues.includes('Cash payments')){
       storyResult.issues.push('Cash payments');
       if(storyResult.steps)storyResult.steps.push({issue:'Cash payments',actions:storySteps['Cash payments']});
     }
     const issue=storyResult.issues.find(i=>storyQuestions[i]&&!storyMessages.some(m=>m.question===i));
     storyMessages.push({question:issue,text:storyResult.issues.length?'I found topics to explore, including '+storyResult.issues.slice(0,3).join(', ')+'. Suggested steps and related cases are below.'+(issue?'\n'+storyQuestions[issue]:''):'I need a little more detail. Was this about work, a payment, a contract or something else?'});paintThread();paint();
   }catch(e){$('storyError').textContent=e.message;$('storyError').classList.remove('hidden')}finally{b.disabled=false;b.textContent=prevLabel}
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
let chatTurns=[];
function chatPage(){
 $('content').innerHTML=head('Ask a question','What would you like to understand?','Ask in your own words. We’ll show relevant references when available.')+
 '<div class="panel panel-pad"><div class="section-head"><h2>Conversation</h2><button class="secondary" id="clearChat">Clear</button></div>'+
 '<div id="messages" class="messages" role="log" aria-live="polite"></div><div class="chips">'+['What am I agreeing to?','Can I cancel this contract?','What does this say about payment?','What does GDPR cover?'].map(q=>'<button data-prompt="'+esc(q)+'">'+esc(q)+'</button>').join('')+'</div>'+
 '<div class="grid2"><div><label for="chatJur">Where will it apply?</label><input id="chatJur" value="'+esc(jurisdiction)+'"></div><div><label for="answerDepth">Answer length</label><select id="answerDepth"><option>Auto</option><option>Short</option><option>Medium</option><option>Detailed</option></select></div></div>'+
 '<label for="responseLang">Response language with Gemini</label><select id="responseLang">'+['English','Arabic','Hindi','French','Spanish'].map(l=>'<option>'+l+'</option>').join('')+'</select><label class="check"><input type="checkbox" id="contextOpt" '+(hasReview?'checked':'disabled')+'> Use my current contract</label>'+modelOption()+
 '<label for="question">Question</label><textarea id="question" rows="3" placeholder="Ask a question in your own words…"></textarea><div class="story-actions"><button class="primary" id="sendChat">'+icon('chat')+' Send question</button><button class="secondary" id="speakQuestion">'+icon('mic')+' Speak question</button></div><div id="chatError" class="notice hidden" role="alert"></div></div><div class="notice">Legal information only. Verify sources and consult qualified counsel for decisions.</div>';
 bindModel();paintMessages();
 $('clearChat').onclick=()=>{chatTurns=[];paintMessages()};
 document.querySelectorAll('[data-prompt]').forEach(b=>b.onclick=()=>{$('question').value=b.dataset.prompt;$('question').focus()});
 $('speakQuestion').onclick=()=>{
   const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
   if(!Speech)return toast('Voice input is unavailable in this browser.');
   const r=new Speech();r.lang=({English:'en-GB',Arabic:'ar-SA',Hindi:'hi-IN',French:'fr-FR',Spanish:'es-ES'})[$('responseLang').value];
   const b=$('speakQuestion');b.disabled=true;b.textContent='Listening…';
   r.onresult=e=>{$('question').value=($('question').value+' '+e.results[0][0].transcript).trim()};
   r.onerror=()=>toast('Voice input could not start.');
   const reset=()=>{b.disabled=false;b.innerHTML=icon('mic')+' Speak question'};
   r.onend=reset;try{r.start()}catch{reset();toast('Voice input could not start.')}
 };
 const request=async(q,turn)=>{
   const local=(!model && hasReview && $('contextOpt').checked)?localContractAnswer(q):null;
   const depth=$('answerDepth').value;
   const end=turn?chatTurns.indexOf(turn):chatTurns.length;
   const history=chatTurns.slice(0,end).slice(-6).map(t=>({question:t.versions[t.index].question,answer:t.versions[t.index].answer}));
   return local||await api('chat',{question:q,language:$('responseLang').value,jurisdiction:$('chatJur').value,context:$('contextOpt').checked?docText:'',useModel:model,depth,history});
 };
 const addVersion=async(q,turn)=>{
   const b=$('sendChat');const prev=b.innerHTML;b.disabled=true;b.textContent='Thinking…';$('chatError').classList.add('hidden');
   const pending=document.createElement('div');
   pending.className='chat-turn pending-turn';
   pending.innerHTML='<div class="bubble user">'+esc(q)+'</div><div class="bubble typing"><span class="typing-dots">Thinking</span></div>';
   if($('messages')){$('messages').appendChild(pending);$('messages').scrollTop=$('messages').scrollHeight}
   try{
     const r=await request(q,turn);
     const version={question:q,answer:r.answer,sources:r.sources||[],mode:r.mode};
     if(turn){turn.versions.push(version);turn.index=turn.versions.length-1}
     else chatTurns.push({versions:[version],index:0});
     $('question').value='';paintMessages();
   }catch(e){pending.remove();$('chatError').textContent=e.message;$('chatError').classList.remove('hidden')}
   finally{b.disabled=false;b.innerHTML=prev}
 };
 $('sendChat').onclick=()=>{const q=$('question').value.trim();if(q)addVersion(q)};
 $('messages').onclick=async e=>{
   const b=e.target.closest('[data-turn-action]');if(!b)return;
   const i=Number(b.dataset.turn),t=chatTurns[i];if(!t)return;
   const v=t.versions[t.index],action=b.dataset.turnAction;
   if(action==='prev'||action==='next'){t.index+=action==='prev'?-1:1;paintMessages()}
   if(action==='regen')await addVersion(v.question,t);
   if(action==='edit'){
     const box=$('editTurn'+i);box.classList.toggle('hidden');if(!box.classList.contains('hidden'))box.querySelector('textarea').focus();
   }
   if(action==='save'){const q=$('editTurn'+i).querySelector('textarea').value.trim();if(q)await addVersion(q,t)}
 };
}
function paintMessages(){
 const target=$('messages');if(!target)return;
 target.innerHTML=chatTurns.length?chatTurns.map((t,i)=>{
   const v=t.versions[t.index],button=(a,label,disabled=false)=>'<button class="secondary mini" data-turn="'+i+'" data-turn-action="'+a+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
   return '<div class="chat-turn"><div class="bubble user">'+esc(v.question)+'</div><div class="bubble"><div class="muted">'+esc(v.mode||'')+'</div><div class="answer-text md-body">'+renderMd(v.answer)+'</div>'+
   v.sources.map(s=>'<div><a target="_blank" rel="noopener" href="'+esc(s.url)+'">'+esc(s.title)+' ↗</a></div>').join('')+
   '</div><div class="turn-actions">'+button('edit','Edit question')+button('regen','Regenerate')+
   (t.versions.length>1?button('prev','‹',t.index===0)+'<span>Version '+(t.index+1)+' of '+t.versions.length+'</span>'+button('next','›',t.index===t.versions.length-1):'')+
   '</div><div class="hidden turn-edit" id="editTurn'+i+'"><textarea rows="3">'+esc(v.question)+'</textarea>'+button('save','Save and answer')+'</div></div>';
 }).join(''):'<div class="bubble">Ask a question about a contract, compliance topic or legal reference.</div>';
 target.scrollTop=target.scrollHeight;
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
let collections={};
function lawsPage(){
 const laws=librarySnapshot.filter(s=>s.type==='Statute'&&s.scope==='India');
 const legacy=s=>['Indian Penal Code, 1860','Code of Criminal Procedure, 1973','Indian Evidence Act, 1872'].includes(s.title);
 const newCodes=['Bharatiya Nyaya Sanhita, 2023','Bharatiya Nagarik Suraksha Sanhita, 2023','Bharatiya Sakshya Adhiniyam, 2023'];
 $('content').innerHTML=head('Indian legal research','Laws & bare acts','Browse Indian legislation and open the official India Code text.')+
 '<section class="panel panel-pad research-panel"><label for="lawQuery">Search laws</label><input id="lawQuery" placeholder="Search by title, acronym or Hindi name">'+
 '<div class="chips research-filters" id="lawFilters"><button data-filter-law="All" class="selected-chip">All laws</button><button data-filter-law="New">New criminal codes</button><button data-filter-law="Legacy">Legacy codes</button><button data-filter-law="Other">Other laws</button></div>'+
 '<p class="muted" id="lawCount" role="status"></p><div id="lawResults" class="research-grid"></div></section>'+
 '<p class="notice">For older matters, check commencement dates and savings provisions. Verify the current official text before relying on a section.</p>';
 let filter='All';
 const draw=()=>{
   const words=$('lawQuery').value.toLowerCase().trim().split(/\s+/).filter(Boolean);
   const rows=laws.filter(s=>{
     const category=legacy(s)?'Legacy':newCodes.includes(s.title)?'New':'Other';
     return (filter==='All'||filter===category)&&words.every(w=>(s.title+' '+s.tags+' '+s.summary).toLowerCase().includes(w));
   });
   $('lawCount').textContent=rows.length+' laws found';
   $('lawResults').innerHTML=rows.map(s=>'<article class="research-card"><span class="badge neutral">'+(legacy(s)?'Legacy code':newCodes.includes(s.title)?'Criminal code':'Statute')+'</span><h3>'+esc(s.title)+'</h3><p>'+esc(s.summary)+'</p><a href="'+esc(s.url)+'" target="_blank" rel="noopener">Open official text ↗</a></article>').join('')||'<p class="muted">No matching laws in this collection.</p>';
 };
 $('lawQuery').oninput=draw;
 $('lawFilters').onclick=e=>{const b=e.target.closest('[data-filter-law]');if(!b)return;filter=b.dataset.filterLaw;$('lawFilters').querySelectorAll('button').forEach(x=>x.classList.toggle('selected-chip',x===b));draw()};
 draw();
}
let savedJudgments=[];
try{savedJudgments=JSON.parse(sessionStorage.getItem('lexoraSavedJudgments')||'[]')}catch{}
function judgmentsPage(){
 $('content').innerHTML=head('Precedent research','Court judgments','Search the curated judgment collection by case name, citation, court or topic.')+
 '<section class="panel panel-pad research-panel"><h2>Judgment explorer</h2>'+
 '<label for="judgmentQuery">Search judgments</label><input id="judgmentQuery" placeholder="Try privacy, employment or 2025 INSC 691">'+
 '<div class="grid2 research-selects"><div><label for="judgmentCourt">Court</label><select id="judgmentCourt"></select></div><div><label for="judgmentYear">Year</label><select id="judgmentYear"></select></div></div>'+
 '<label class="check"><input type="checkbox" id="savedOnly"> Saved judgments only</label><p class="muted" id="judgmentCount" role="status"></p>'+
 '<div id="judgmentResults" class="research-grid"></div></section>'+
 '<section class="panel panel-pad"><h2>Search official court portals</h2><p class="muted">For cases outside this local collection, search the court’s own records.</p><div class="chips"><a href="https://scr.sci.gov.in/scrsearch/" target="_blank" rel="noopener">Indian court reports ↗</a><a href="https://verdictfinder.sci.gov.in/elk_frontend/index.php" target="_blank" rel="noopener">Supreme Court Verdict Finder ↗</a></div></section>';
 const courts=[...new Set(caseCatalog.map(c=>c.court))].sort();
 const years=[...new Set(caseCatalog.map(c=>c.date?.slice(0,4)).filter(Boolean))].sort().reverse();
 $('judgmentCourt').innerHTML='<option value="">All courts</option>'+courts.map(c=>'<option>'+esc(c)+'</option>').join('');
 $('judgmentYear').innerHTML='<option value="">All years</option>'+years.map(y=>'<option>'+esc(y)+'</option>').join('');
 const key=c=>c.jurisdiction+'|'+c.citation+'|'+c.name;
 const draw=()=>{
   const words=$('judgmentQuery').value.toLowerCase().trim().split(/\s+/).filter(Boolean),court=$('judgmentCourt').value,year=$('judgmentYear').value,saved=$('savedOnly').checked;
   const rows=caseCatalog.filter(c=>(!court||c.court===court)&&(!year||c.date?.startsWith(year))&&(!saved||savedJudgments.includes(key(c)))&&words.every(w=>[c.name,c.citation,c.court,c.jurisdiction,c.summary,...c.issues,...c.terms].join(' ').toLowerCase().includes(w)));
   $('judgmentCount').textContent=rows.length+' judgments found';
   $('judgmentResults').innerHTML=rows.map(c=>'<article class="research-card"><span class="badge neutral">'+esc(c.jurisdiction)+' · '+esc(c.date?.slice(0,4))+'</span><h3>'+esc(c.name)+'</h3><p class="muted">'+esc(c.court)+' · '+esc(c.citation)+'</p><p>'+esc(c.summary)+'</p><p class="muted">'+esc(c.limit)+'</p><div class="research-actions"><a href="'+esc(c.url)+'" target="_blank" rel="noopener">Official source ↗</a><button class="secondary mini" data-save-judgment="'+caseCatalog.indexOf(c)+'">'+(savedJudgments.includes(key(c))?'Remove saved':'Save')+'</button></div></article>').join('')||'<p class="muted">No judgments match these filters.</p>';
 };
 $('judgmentQuery').oninput=draw;$('judgmentCourt').onchange=draw;$('judgmentYear').onchange=draw;$('savedOnly').onchange=draw;
 $('judgmentResults').onclick=e=>{
   const b=e.target.closest('[data-save-judgment]');if(!b)return;
   const k=key(caseCatalog[Number(b.dataset.saveJudgment)]);
   savedJudgments=savedJudgments.includes(k)?savedJudgments.filter(x=>x!==k):[...savedJudgments,k];
   try{sessionStorage.setItem('lexoraSavedJudgments',JSON.stringify(savedJudgments))}catch{}
   draw();
 };
 draw();
}
const librarySnapshot=[{"title": "Hindu Succession Act, 1956", "scope": "India", "type": "Statute", "tags": "inheritance succession will ancestral coparcenary daughter son equal share partition property", "url": "https://www.indiacode.nic.in/", "summary": "Governs intestate succession and coparcenary rights (including amended Section 6 granting daughters equal rights in joint-family property) for Hindus, Buddhists, Jains and Sikhs."}, {"title": "Indian Succession Act, 1925", "scope": "India", "type": "Statute", "tags": "will testamentary succession probate letters of administration inheritance executor attestation", "url": "https://www.indiacode.nic.in/", "summary": "Consolidates Indian law on Wills, execution, attestation, probate, letters of administration, and succession certificates."}, {"title": "Bharatiya Nyaya Sanhita, 2023", "scope": "India", "type": "Statute", "tags": "BNS criminal offences \u092d\u093e\u0930\u0924\u0940\u092f \u0928\u094d\u092f\u093e\u092f \u0938\u0902\u0939\u093f\u0924\u093e", "url": "https://www.indiacode.nic.in/indiacode/handle/123456789/20062", "summary": "India's criminal offences code. Check commencement and transitional provisions for the relevant date."}, {"title": "Bharatiya Nagarik Suraksha Sanhita, 2023", "scope": "India", "type": "Statute", "tags": "BNSS criminal procedure \u092d\u093e\u0930\u0924\u0940\u092f \u0928\u093e\u0917\u0930\u093f\u0915 \u0938\u0941\u0930\u0915\u094d\u0937\u093e \u0938\u0902\u0939\u093f\u0924\u093e", "url": "https://www.indiacode.nic.in/bitstream/123456789/20335/1/a2023-46.pdf", "summary": "Sets out criminal procedure in India. Check transitional provisions for pending proceedings."}, {"title": "Bharatiya Sakshya Adhiniyam, 2023", "scope": "India", "type": "Statute", "tags": "BSA evidence \u092d\u093e\u0930\u0924\u0940\u092f \u0938\u093e\u0915\u094d\u0937\u094d\u092f \u0905\u0927\u093f\u0928\u093f\u092f\u092e", "url": "https://www.indiacode.nic.in/bitstream/123456789/20063/1/a2023-47.pdf", "summary": "Sets out rules and principles of evidence in judicial proceedings."}, {"title": "Indian Penal Code, 1860", "scope": "India", "type": "Statute", "tags": "IPC legacy criminal offences \u092d\u093e\u0930\u0924\u0940\u092f \u0926\u0902\u0921 \u0938\u0902\u0939\u093f\u0924\u093e", "url": "https://www.indiacode.nic.in/bitstream/123456789/11091/1/the_indian_penal_code%2C_1860.pdf", "summary": "Legacy criminal offences code. Check the date of the alleged offence and applicable savings provisions."}, {"title": "Code of Criminal Procedure, 1973", "scope": "India", "type": "Statute", "tags": "CrPC legacy criminal procedure \u0926\u0902\u0921 \u092a\u094d\u0930\u0915\u094d\u0930\u093f\u092f\u093e \u0938\u0902\u0939\u093f\u0924\u093e", "url": "https://www.indiacode.nic.in/bitstream/123456789/9180/1/crpc_act_1973.pdf", "summary": "Legacy criminal procedure code. Check the rules governing pending proceedings."}, {"title": "Indian Evidence Act, 1872", "scope": "India", "type": "Statute", "tags": "IEA legacy evidence \u092d\u093e\u0930\u0924\u0940\u092f \u0938\u093e\u0915\u094d\u0937\u094d\u092f \u0905\u0927\u093f\u0928\u093f\u092f\u092e", "url": "https://www.indiacode.nic.in/bitstream/123456789/6819/1/indian_evidence_act_1872.pdf", "summary": "Legacy evidence law. Check applicable savings and transitional provisions."}, {"title": "Consumer Protection Act, 2019", "scope": "India", "type": "Statute", "tags": "consumer complaint defective goods services refund", "url": "https://www.indiacode.nic.in/indiacode/handle/123456789/15256?view_type=browse", "summary": "Covers consumer protection and the framework for consumer disputes. Check current rules and forum requirements."}, {"title": "Copyright Act, 1957", "scope": "India", "type": "Statute", "tags": "copyright intellectual property ownership infringement creative work", "url": "https://www.indiacode.nic.in/indiacode/handle/123456789/1367", "summary": "Addresses copyright in protected works, ownership and rights. Check the relevant exceptions and amendments."}, {"title": "Arbitration and Conciliation Act, 1996", "scope": "India", "type": "Statute", "tags": "arbitration conciliation dispute contract award", "url": "https://www.indiacode.nic.in/bitstream/123456789/11799/1/the_arbitration_and_conciliation_act%2C_1996.pdf", "summary": "Provides a framework for arbitration and conciliation. Procedures depend on the agreement and applicable provisions."}, {"title": "Indian Contract Act, 1872", "scope": "India", "type": "Statute", "tags": "contract agreement consideration indemnity guarantee termination", "url": "https://www.indiacode.nic.in/handle/123456789/12845", "summary": "The Act covers general principles of contracts, including consent, consideration, indemnity and guarantees. Check the current text and applicable amendments."}, {"title": "Digital Personal Data Protection Act, 2023", "scope": "India", "type": "Statute", "tags": "privacy personal data dpdp consent processing", "url": "https://www.indiacode.nic.in/indiacode/handle/123456789/22037?view_type=browse", "summary": "The Act addresses processing of digital personal data. Check commencement notifications and applicable rules before relying on a provision."}, {"title": "General Data Protection Regulation", "scope": "EU", "type": "Regulation", "tags": "gdpr privacy personal data processing consent", "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/", "summary": "Review applicability, lawful basis, individual rights and processor obligations under the relevant articles."}, {"title": "UAE Corporate Tax FAQs", "scope": "UAE", "type": "Guidance", "tags": "uae corporate tax taxation business registration", "url": "https://tax.gov.ae/en/taxes/corporate.tax/faqs.aspx", "summary": "The Federal Tax Authority provides explanations of taxable persons, periods and income. Check the latest guidance for your facts."}, {"title": "Register a UK limited company", "scope": "UK", "type": "Guidance", "tags": "corporate company registration incorporation business law companies house", "url": "https://www.gov.uk/limited-company-formation/register-your-company", "summary": "Companies House provides registration steps for UK private limited companies. Check eligibility and current filing requirements."}, {"title": "Dubai business licence", "scope": "Dubai", "type": "Guidance", "tags": "uae dubai business licensing licence license trade registration", "url": "https://app.invest.dubai.ae/kb/KA-09400", "summary": "The Dubai service describes business licence applications. Requirements depend on activity and legal form."}, {"title": "International Labour Standards", "scope": "International", "type": "Guidance", "tags": "labor labour employment workers employment rights", "url": "https://www.ilo.org/international-labour-standards", "summary": "ILO standards provide a starting point for labor questions. Check national law and ratification for binding obligations."}, {"title": "Nondisclosure agreements", "scope": "US overview", "type": "Reference", "tags": "nda confidentiality contract disclosure", "url": "https://www.law.cornell.edu/wex/non-disclosure_agreement_%28nda%29", "summary": "An NDA describes information subject to confidentiality and the parties' duties. Enforceability depends on applicable law."}, {"title": "Alice Corp. v. CLS Bank (2014)", "scope": "US", "type": "Case", "tags": "patent intellectual property ip software eligibility", "url": "https://www.law.cornell.edu/supremecourt/text/13-298", "summary": "The US Supreme Court held the claims at issue patent-ineligible under section 101. Its reasoning concerns abstract ideas implemented on a computer."}, {"title": "Schrems II (C-311/18)", "scope": "EU", "type": "Case", "tags": "gdpr privacy data transfer international", "url": "https://infocuriaws.curia.europa.eu/blob/download-file-html/C/2018/C_0311_18_00000000RP_01_P_01/228677-EN-1.html", "summary": "The court invalidated the EU\u2013US Privacy Shield decision and addressed safeguards for international transfers."}, {"title": "Vineeta Sharma v Rakesh Sharma", "scope": "India", "type": "Case", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2020", "summary": "The three-judge bench held that daughters have equal coparcenary rights by birth in Hindu joint-family (ancestral) property under amended Section 6 of the Hindu Succession Act, 1956, regardless of whether the father was alive on the amendment date.", "tags": "will inheritance ancestral coparcenary daughter daughters son equal share property succession partition hindu succession father uncle family property share inheritance daughter equal share ancestral property coparcenary rights"}, {"title": "Murthy v C. Saradambal", "scope": "India", "type": "Case", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2021", "summary": "The Supreme Court restated the principles for proving a Will and held that the propounder must dispel any suspicious circumstances surrounding its execution to the satisfaction of the court.", "tags": "will testamentary succession inheritance probate expired deceased property heir heirs contest suspicious validity of will suspicious circumstances testamentary succession"}, {"title": "H. Venkatachala Iyengar v B.N. Thimmajamma", "scope": "India", "type": "Case", "url": "https://scr.sci.gov.in/scrsearch/", "summary": "The foundational Supreme Court ruling on proving a Will under Section 63 of the Indian Succession Act and Section 68 of the Evidence Act, requiring proof of valid execution, attestation, and freedom from suspicious circumstances.", "tags": "will inheritance succession probate attestation property equal share daughters son testator expired proof of will attestation suspicious circumstances"}, {"title": "Experion Developers Pvt. Ltd. v Sushma Ashok Shiroor", "scope": "India", "type": "Case", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2022", "summary": "The three-judge bench held that remedies under the Consumer Protection Act and RERA are concurrent, and upheld refund with interest as appropriate compensation for delayed possession.", "tags": "consumer refund builder flat apartment delay delayed defective compensation rera consumer dispute delayed delivery refund real estate"}, {"title": "Arnesh Kumar v State of Bihar", "scope": "India", "type": "Case", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2014", "summary": "The Supreme Court issued mandatory directions requiring police to verify necessity before arresting for offences punishable with up to seven years' imprisonment and to issue notice of appearance first.", "tags": "arrest bail police fir criminal 498a notice detention arrest safeguards bail criminal procedure"}, {"title": "Association for Democratic Reforms v Union of India", "scope": "India", "type": "Case", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2024", "summary": "The Supreme Court invalidated the Electoral Bond Scheme and related amendments concerning political funding disclosure.", "tags": "electoral bonds political funding corporate funding right to information elections electoral bonds corporate funding right to information"}, {"title": "Gaurav Kumar v Union of India", "scope": "India", "type": "Case", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2024", "summary": "The Court held that State Bar Councils cannot require enrolment fees beyond the amounts prescribed by the Advocates Act.", "tags": "advocate enrolment enrollment lawyer bar council fees advocate enrolment equality legal profession"}, {"title": "Mineral Area Development Authority v Steel Authority of India", "scope": "India", "type": "Case", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2024", "summary": "The nine-judge bench held that mineral royalty is not a tax and considered the States' power to tax mineral rights.", "tags": "mineral rights royalty mining taxation state tax mineral rights taxation state powers"}, {"title": "K. S. Puttaswamy v Union of India", "scope": "India", "type": "Case", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2017", "summary": "The nine-judge bench recognized privacy as a fundamental right. The judgment addresses constitutional limits on state interference.", "tags": "privacy personal data data protection fundamental rights aadhaar privacy constitutional rights personal data"}, {"title": "Vijaya Bank v Prashant B Narnaware", "scope": "India", "type": "Case", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2025", "summary": "The Court upheld the minimum-service clause on the facts of this employment dispute, considering its purpose and reasonableness.", "tags": "employment employee resignation service bond minimum service contract restraint of trade employment minimum service period restraint of trade"}, {"title": "Gayatri Balasamy v ISG Novasoft Technologies", "scope": "India", "type": "Case", "url": "https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2025", "summary": "The Constitution Bench considered the scope of courts' power to modify arbitral awards under the Arbitration and Conciliation Act.", "tags": "arbitration arbitral award award dispute resolution section 34 arbitration arbitral award dispute resolution"}, {"title": "Peter Waddell HoldCo v Bluebell Cars Holding", "scope": "UK", "type": "Case", "url": "https://www.judiciary.uk/wp-content/uploads/2026/07/2026-07-29_Peter-Wadell-Holdco-v-Bluebell-Cars-Holding-Approved-Judgment.pdf", "summary": "The judgment discusses wrongful dismissal, contractual notice and whether conduct amounted to a repudiatory breach of an employment agreement.", "tags": "wrongful dismissal dismissed dismissal notice employment contract termination wrongful dismissal notice employment contract"}, {"title": "Uber BV v Aslam", "scope": "UK", "type": "Case", "url": "https://supremecourt.uk/cases/uksc-2019-0029", "summary": "The court upheld the finding that the drivers were workers for the relevant legislation, considering how the relationship operated in practice.", "tags": "uber driver drivers gig worker workers minimum wage working time holiday pay employment status worker status gig work minimum wage working time"}, {"title": "Pimlico Plumbers v Smith", "scope": "UK", "type": "Case", "url": "https://www.supremecourt.uk/cases/uksc-2017-0053", "summary": "The court upheld the finding that Mr Smith was a worker for the relevant statutory definition, including the importance of personal service.", "tags": "self employed self-employed worker workers substitute substitution plumber personal service employment status worker status personal service self-employment"}, {"title": "Triple Point Technology v PTT", "scope": "UK", "type": "Case", "url": "https://www.supremecourt.uk/cases/uksc-2019-0074", "summary": "The court considered how delay damages and liability limits operated under a software contract after termination.", "tags": "liquidated damages delay delayed late delivery liability cap liability termination software contract contract delay liquidated damages liability limits termination"}, {"title": "Tesco Stores v USDAW", "scope": "UK", "type": "Case", "url": "https://supremecourt.uk/cases/judgments/uksc-2022-0133", "summary": "The court considered whether Tesco could dismiss employees to remove a contractual entitlement to retained pay and upheld an injunction in the circumstances.", "tags": "retained pay pay salary employment contract termination dismissal dismissed redundancy employment contracts termination pay"}, {"title": "Data Protection Commissioner v Facebook Ireland and Schrems", "scope": "EU", "type": "Case", "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62018CJ0311", "summary": "The court invalidated the EU\u2013US Privacy Shield decision and addressed safeguards for transfers using standard contractual clauses.", "tags": "gdpr personal data privacy data transfer international transfer standard contractual clauses data protection personal data international transfers privacy"}, {"title": "Alice Corporation v CLS Bank", "scope": "US", "type": "Case", "url": "https://www.supremecourt.gov/opinions/boundvolumes/573BV.pdf", "summary": "The court held the patent claims at issue ineligible under section 101 because they concerned an abstract idea implemented on a computer.", "tags": "patent patents patent eligibility software patent abstract idea invention patent eligibility software patents"}];
function localLibrarySearch(query){
 const words=(query.toLowerCase().match(/\w+/g)||[]);if(!words.length)return librarySnapshot;
 return librarySnapshot.map(s=>({s,score:words.filter(w=>((s.title+' '+s.scope+' '+s.type+' '+s.summary+' '+(s.tags||'')).toLowerCase().match(/\w+/g)||[]).includes(w)).length})).filter(x=>x.score).sort((a,b)=>b.score-a.score).map(x=>x.s);
}
try{collections=JSON.parse(sessionStorage.getItem('lexoraCollections')||'{}')}catch{}
function storeCollections(){try{sessionStorage.setItem('lexoraCollections',JSON.stringify(collections))}catch{toast('Browser storage is unavailable.')}}
function libraryPage(){
 $('content').innerHTML=head('Research workspace','Legal library','Search published references and organize them into research collections.')+
 '<div class="panel panel-pad"><div class="section-head"><h2>Research collections</h2><button class="secondary" id="newCollection">New collection</button></div>'+
 '<p class="muted">Collections contain reference links only and last for this browser tab session.</p><div id="collectionList" class="chips"></div></div>'+
 '<div class="panel panel-pad"><label for="libQuery">Search all references and cases</label><input id="libQuery" placeholder="Try GDPR, corporate tax or patent"><div id="libResults"></div></div>'+
 '<div class="panel panel-pad"><h2>Official court research</h2><p class="muted">Open an official portal to search for newer judgments and orders. The library search covers the local collection.</p>'+
 '<div class="chips"><a href="https://scr.sci.gov.in/scrsearch/" target="_blank" rel="noopener">Indian court reports ↗</a><a href="https://verdictfinder.sci.gov.in/elk_frontend/index.php" target="_blank" rel="noopener">Supreme Court Verdict Finder ↗</a><a href="https://supremecourt.uk/cases" target="_blank" rel="noopener">UK Supreme Court ↗</a><a href="https://curia.europa.eu/" target="_blank" rel="noopener">EU courts ↗</a></div></div>';
 let selected='',found=librarySnapshot,sequence=0;
 const drawCollections=()=>{
   $('collectionList').innerHTML=['',...Object.keys(collections)].map((n,i)=>'<button class="'+(selected===n?'selected-chip':'')+'" data-collection="'+i+'">'+esc(n||'All references')+'</button>').join('');
   $('collectionList').querySelectorAll('[data-collection]').forEach(b=>b.onclick=()=>{selected=['',...Object.keys(collections)][Number(b.dataset.collection)];drawCollections();draw()});
 };
 const draw=()=>{
   const q=$('libQuery').value.trim().toLowerCase();
   const rows=selected?(collections[selected]||[]).filter(s=>!q||[s.title,s.summary,s.scope].join(' ').toLowerCase().includes(q)):found;
   $('libResults').innerHTML=rows.length?rows.map((s,i)=>'<div class="source"><span class="badge neutral">'+esc(s.type)+' · '+esc(s.scope)+'</span><h3><a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.title)+' ↗</a></h3><p>'+esc(s.summary)+'</p>'+
   (selected?'<button class="secondary mini" data-remove="'+i+'">Remove from collection</button>':'<button class="secondary mini" data-save="'+i+'">Save to collection</button>')+'</div>').join(''):'<p class="muted">No matching references.</p>';
   $('libResults').querySelectorAll('[data-save]').forEach(b=>b.onclick=()=>{
     const names=Object.keys(collections);
     const name=window.prompt('Collection name'+(names.length?' ('+names.join(', ')+')':''),'Research');
     if(!name||!name.trim())return;
     const n=name.trim().slice(0,60),s=rows[Number(b.dataset.save)];
     if(['__proto__','constructor','prototype'].includes(n))return;
     if(!Object.hasOwn(collections,n))collections[n]=[];
     if(!collections[n].some(x=>x.url===s.url))collections[n].push(s);
     storeCollections();drawCollections();toast('Reference saved.');
   });
   $('libResults').querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{
     const item=rows[Number(b.dataset.remove)];collections[selected]=collections[selected].filter(s=>s.url!==item.url);
     storeCollections();draw();
   });
 };
 $('newCollection').onclick=()=>{
   const name=window.prompt('New collection name');if(!name||!name.trim())return;
   const n=name.trim().slice(0,60);if(['__proto__','constructor','prototype'].includes(n))return;
   if(!Object.hasOwn(collections,n))collections[n]=[];
   selected=n;storeCollections();drawCollections();draw();
 };
 $('libQuery').oninput=async()=>{
   const n=++sequence,q=$('libQuery').value.trim();
   if(selected)return draw();
   found=localLibrarySearch(q);if(n===sequence)draw();
 };
 drawCollections();draw();
 $('libQuery').dispatchEvent(new Event('input'));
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
go('home');
(async()=>{
 try{
  config=await api('config',undefined,15000);
  model=Boolean(config.modelAvailable);
  $('fileModelLabel').classList.toggle('hidden',!config.modelAvailable);
  if($('modelOpt')){
   $('modelOpt').disabled=!config.modelAvailable;
   $('modelOpt').checked=model;
   const lbl=$('modelOpt').parentElement;
   if(lbl)lbl.innerHTML='<input id="modelOpt" type="checkbox" '+(model?'checked ':'')+(!config.modelAvailable?'disabled':'')+'> Use Gemini '+(config.modelAvailable?'· sends submitted content to Google':'· API key not configured');
   bindModel();
  }
  const note=document.querySelector('.story-form > p.muted');
  if(note)note.textContent='Avoid names and sensitive identifiers. Uses '+(model?'Gemini AI':'local topic matching')+'.';
 }catch(e){
  toast('Loaded offline mode. Server connection unavailable.');
 }
})();
}
