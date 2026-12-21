let refreshSpec=()=>{},studioAPI
const form=$('form'),endpoint=''
const question=()=>form.elements.kind.value==='question'
const subject=data=>question()?(english()?'General question':'Γενική ερώτηση'):data.get('kind')+' — '+data.get('service')
function requestText(){
 if(question())return [form.elements.email.value,form.elements.idea.value].join('\n')
 const data=Object.fromEntries(new FormData(form))
 return [data.kind,data.service,data.email,$('#spec').textContent,(english()?'Quantity ':'Τεμάχια ')+data.qty,data.idea].join('\n')
}
$('#copy').onclick=async()=>{
 const txt=requestText()
 try{await navigator.clipboard.writeText(txt);$('#note').textContent=english()?'Copied. Paste your request into an email to info@mpouzio.gr.':'Αντιγράφηκε. Στείλε το αίτημα στο info@mpouzio.gr.'}
 catch{const box=$('#manual');box.hidden=false;box.value=txt;box.focus();box.select()}
}
form.onsubmit=async e=>{
 e.preventDefault()
 const data=new FormData(form)
 if(!endpoint){
  location.href='mailto:info@mpouzio.gr?subject='+encodeURIComponent(subject(data))+'&body='+encodeURIComponent(requestText());return
 }
 const submit=$('#submit');submit.disabled=true
 try{
  data.set('message',requestText());data.set('subject',subject(data))
  if(studioAPI&&!question()){
   const file=studioAPI.getUpload()
   if(file)data.set('design',file)
   data.set('preview',await (await fetch(studioAPI.snapshot())).blob(),'preview.png')
  }
  const res=await fetch(endpoint,{method:'POST',headers:{Accept:'application/json'},body:data})
  if(!res.ok)throw Error()
  $('#note').textContent=english()?'Request received.':'Λάβαμε το αίτημά σου.'
 }catch{$('#note').textContent=english()?'Please retry or email info@mpouzio.gr.':'Δοκίμασε ξανά ή γράψε στο info@mpouzio.gr.'}
 finally{submit.disabled=false}
}

$('#team').onclick=()=>{form.elements.service.selectedIndex=2;form.elements.kind.selectedIndex=0;updateKind()}
const rail=$('.grid')
function stepCard(){return rail.children[1].offsetLeft-rail.children[0].offsetLeft}
for(const [id,d] of [['#nextCard',1],['#backCard',-1]])$(id).onclick=()=>rail.scrollBy({left:d*stepCard(),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?'instant':'smooth'})
rail.onscroll=()=>{$('#count').textContent='0'+Math.min(6,1+Math.round(rail.scrollLeft/stepCard()))+' / 06'}

const lexicon={'Πού και πότε παραδίδετε;':'Where and when do you deliver?','Αττική & αποστολές εκτός Αττικής':'Attica and beyond','Έως 5 εργάσιμες':'Up to 5 business days',
 'Υπηρεσίες':'Services','Τα έργα μας':'Our work','Επικοινωνία':'Contact','Ζήτα προσφορά':'Get a quote',
 'Την ιδέα σου,':'Your idea,','φόρεσέ την!':'wear it!','Το σχέδιό σου σε στάμπα ή κέντημα.':'Your design, printed or embroidered.',
 'Για σένα, την ομάδα ή την επιχείρησή σου.':'For you, your team or your business.','Φτιάξε το δικό σου':'Start designing','Δες δείγματα':'View work',
 'ΚΕΝΤΗΜΑ':'EMBROIDERY','ΕΠΑΓΓΕΛΜΑΤΙΚΗ ΕΝΔΥΣΗ':'WORKWEAR','Κάν’ το':'Make it','δικό σου.':'yours.',
 'Διάλεξε ρούχο και χρώμα. Ανέβασε το σχέδιό σου και σύρε το ρούχο για να το δεις από κάθε γωνία.':'Choose a garment and colour. Upload your design and drag to rotate.',
 'Φούτερ':'Hoodie','Στάμπα μπροστά ⇄':'Front print ⇄','Στάμπα πίσω ⇄':'Back print ⇄','＋ Ανέβασε σχέδιο':'＋ Upload art','Μέγεθος στάμπας':'Print size',
 'Κείμενο & θέση ＋':'Text & position ＋','Κείμενο':'Text','✥ Μετακίνηση':'✥ Move print','↺ Επαναφορά':'↺ Reset','↓ Λήψη PNG':'↓ Save PNG',
 'PNG, JPG ή WebP έως 5 MB':'PNG, JPG or WebP up to 5 MB','01 / ΥΠΗΡΕΣΙΕΣ':'01 / SERVICES','Τι θα φτιάξουμε;':'What can we make?',
 'Εκτύπωση σε ρούχα':'Garment printing','Κέντημα':'Embroidery','Ρούχα για επιχειρήσεις & ομάδες':'Teams & businesses','Προσφορά για την ομάδα ↗':'Get a team quote ↗',
 'Πώς γίνεται η παραγγελία;':'How do I order?','Τι αρχείο χρειάζεται;':'Which file should I use?',
 'Επιλεγμένα έργα.':'Selected work.','Έξι σχέδια σε ψηφιακές μακέτες.':'Six designs shown as digital mockups.',
 '03 / ΕΠΙΚΟΙΝΩΝΙΑ':'03 / CONTACT','Ζήτησε προσφορά':'Get a quote','ή γράψε μας':'or say hello','Γενική ερώτηση':'General question','Μήνυμα':'Message','Γράψε μας την ερώτησή σου…':'Write your question…','Θες απλώς να μιλήσουμε;':'Prefer to talk?','Αίτημα':'Request','Προσφορά':'Quote','Παραγγελία προς επιβεβαίωση':'Order pending confirmation','Ενδιαφέρομαι για':'Service','Εκτύπωση':'Printing','Ρούχα για ομάδα ή επιχείρηση':'Teamwear or workwear','Τεμάχια':'Quantity','Τι θέλεις να φτιάξουμε;':'Tell us about your project','Στείλε αίτημα ↗':'Send request ↗','Συνέχεια σε email':'Continue by email',
 'Διάλεξε PNG, JPG ή WebP έως 5 MB':'Choose PNG, JPG or WebP up to 5 MB','Το αρχείο δεν διαβάζεται.':'Cannot read file.',
 'Αντιγραφή αιτήματος':'Copy request','Αντιγραφή μηνύματος':'Copy message','Κινητό':'Mobile','Σταθερό':'Landline'
}
function entries(selector,list){document.querySelectorAll(selector).forEach((el,i)=>lexicon[el.textContent.trim()]=list[i])}
entries('details p',['From a small chest print to a full back illustration, we help you choose the size and position that suit your design.','Add texture to a monogram or team crest. Send us the artwork to find out which details translate well to thread.','Tell us your quantities, sizes and deadline for your next event or staff uniform.','Upload PNG, JPG or WebP up to 5 MB. Use transparent PNG for a logo without a background.','We deliver in Attica and ship to other areas. Delivery takes up to five business days.'])
entries('#steps li',['Try your design in the 3D Studio.','Send quantities, sizes and your deadline.','Confirm the price and final proof.','Production and delivery.'])
entries('#intro,#note',['Your email app will open a draft. Attach your artwork or PNG preview before sending.','Send using your email app or write to info@mpouzio.gr.'])
const english=()=>document.documentElement.lang==='en'
const originals=new Map()
function switchLang(en){
 document.documentElement.lang=en?'en':'el'
 $('#lang').textContent=en?'EL':'EN'
 $('#lang').ariaLabel=en?'Ελληνικά':'English'
 if(en){
  const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
  while(walk.nextNode()){
   const n=walk.currentNode,key=n.data.trim()
   if(Object.hasOwn(lexicon,key)){originals.set(n,n.data);n.data=n.data.replace(key,lexicon[key])}
  }
 }else{for(const [n,v] of originals)n.data=v;originals.clear()}
 form.elements.idea.placeholder=en?'Garment, colours, sizes, deadline…':'Ρούχο, χρώμα, μεγέθη, προθεσμία…'
 form.elements.qty.placeholder=en?'e.g. 25':'π.χ. 25'
 alignHeadline();refreshSpec();translateLabels();updateKind()
}
$('#lang').onclick=()=>switchLang(!english())
const translateUpdates=new MutationObserver(records=>{
 if(!english())return
 for(const {target} of records){
  const raw=target.textContent
  const txt=lexicon[raw]||raw.replace('Καταχωρίστηκε με κωδικό ','Saved with reference ')
  if(txt!==raw){target.textContent=txt;originals.set(target.firstChild,raw)}
 }
})
for(const el of document.querySelectorAll('#side,#note,#status'))translateUpdates.observe(el,{childList:true})

const languageButtons=document.querySelectorAll('#languages button')
function updatePicker(){
 languageButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.lang===document.documentElement.lang)))
 $('#toggleNav').ariaLabel=english()?'Menu':'Μενού'
}
languageButtons.forEach(b=>b.onclick=()=>{
 if(b.lang!==document.documentElement.lang)switchLang(b.lang==='en')
 updatePicker()
})
$('#lang').addEventListener('click',updatePicker)

function translateLabels(){
 const labels={'Επιστροφή στην αρχή':'Back to top','Αριστερά':'Left','Δεξιά':'Right','Κλείσιμο':'Close','Προηγούμενη':'Previous','Επόμενη':'Next','Τύπος ρούχου':'Garment type','Γραμματοσειρά':'Font','Μαύρο':'Black','Εκρού':'Ivory','Ροζ':'Pink','Σιέλ':'Sky blue','Πράσινο':'Green','Διαδραστικό T-shirt τριών διαστάσεων':'Interactive 3D T-shirt'}
 document.querySelectorAll('[aria-label]').forEach(el=>{
  const original=el.dataset.label||el.ariaLabel
  if(!labels[original])return
  el.dataset.label=original;el.ariaLabel=english()?labels[original]:original
  if(el.title)el.title=el.ariaLabel
 })
 document.querySelectorAll('.grid img').forEach((el,i)=>el.alt=english()?captions[i]:works[i][2])
 if($('dialog').open)showPhoto(0)
 if(endpoint){
  $('#submit').textContent=english()?'Send request ↗':'Στείλε αίτημα ↗'
  $('#intro').textContent=english()?'Your design and preview will be included.':'Η μακέτα και το αρχείο σου επισυνάπτονται αυτόματα.'
  $('#note').textContent=english()?'No payment required.':'Δεν γίνεται χρέωση.'
 }
}
const defaultIntro=$('#intro').textContent
function updateKind(){
 const general=question(),en=english()
 const {service,qty,idea}=form.elements
 for(const field of [service,qty]){
  field.disabled=general
  field.closest('label').hidden=general
 }
 qty.required=!general
 const copyLabel=general?'Αντιγραφή μηνύματος':'Αντιγραφή αιτήματος'
 $('#copy').textContent=en?lexicon[copyLabel]:copyLabel
 form.classList.toggle('question',general);document.getElementById('delivery').hidden=general
 $('#spec').hidden=general
 $('#manual').hidden=true
 $('#manual').value=''
 const key=general?'Μήνυμα':'Τι θέλεις να φτιάξουμε;'
 $('#messageLabel').textContent=en?lexicon[key]:key
 idea.placeholder=general?(en?lexicon['Γράψε μας την ερώτησή σου…']:'Γράψε μας την ερώτησή σου…'):(en?'Garment, colours, sizes, deadline…':'Ρούχο, χρώμα, μεγέθη, προθεσμία…')
 if(general)$('#intro').textContent=endpoint?(en?'Send us your question.':'Στείλε μας την ερώτησή σου.'):(en?'Your email app will open a draft.':'Η φόρμα ανοίγει προσχέδιο email.')
 else if(!endpoint)$('#intro').textContent=en?lexicon[defaultIntro]:defaultIntro
 else $('#intro').textContent=en?'Your design and preview will be included.':'Η μακέτα και το αρχείο σου επισυνάπτονται αυτόματα.'
}
form.elements.kind.addEventListener('change',updateKind)
window.addEventListener('pageshow',updateKind)
translateLabels()
updateKind()
let started=false;async function loadStudio(){if(started)return;started=true;
 try{
  const [lib]=await Promise.all([import('./three.module.js'),new Promise((ok,no)=>{const s=document.createElement('script');s.src='engine.js';s.onload=ok;s.onerror=no;document.head.append(s)})])
  studioAPI=window.mountStudio(lib)
  $('.tools').inert=false
 }catch(err){
  console.warn(err);$('#studio').hidden=true
  document.querySelectorAll('a[href="#studio"]').forEach(a=>{a.href='#quote';if(!a.closest('.copy'))a.style.display='none'})
 }
}
const watch=new IntersectionObserver(entries=>{
 if(entries.some(e=>e.isIntersecting)&&(scrollY>0||location.hash==='#studio'))startStudio()
})
function startStudio(){watch.disconnect();window.removeEventListener('scroll',near);loadStudio()}
function near(){if($('#studio').getBoundingClientRect().top<innerHeight+180)startStudio()}
watch.observe($('#studio'));window.addEventListener('scroll',near,{passive:true})



{
 const topLink=document.getElementById('backTop')
 const protectedAreas=document.querySelectorAll('#quote form,.tools,.pager,.credit,.direct')
 function syncTop(){
  const r=topLink.getBoundingClientRect()
  const overlap=Array.from(protectedAreas).some(el=>{
   const b=el.getBoundingClientRect()
   return b.left<r.right&&b.right>r.left&&b.top<r.bottom&&b.bottom>r.top
  })
  topLink.classList.toggle('visible',scrollY>=innerHeight*.9&&!overlap)
 }
 addEventListener('scroll',syncTop,{passive:true})
 addEventListener('resize',syncTop)
 new ResizeObserver(syncTop).observe(document.body)
 syncTop()
}
