const burger=document.getElementById('burger'),menu=document.getElementById('menu');
burger.addEventListener('click',()=>{const open=menu.classList.toggle('open');burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Close menu':'Open menu')});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded','false')}));
document.getElementById('year').textContent=new Date().getFullYear();

// Animated counters (final values already in HTML if JS fails)
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
  const end=+e.target.dataset.count,t0=performance.now();
  const tick=t=>{const p=Math.min((t-t0)/1200,1);e.target.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick)}),{threshold:.4});
document.querySelectorAll('[data-count]').forEach(el=>io.observe(el));

// Gallery
const photos=[
 ['hero.jpg','Children holding up their meal plates and smiling'],
 ['education.jpg','Learning together in class'],
 ['meals.jpg','Gathered for a meal'],
 ['play.jpg','Joyful play time'],
 ['director.jpg','Apostle George Owino with the HOGA family'],
 ['home.jpg','Home of Glory with donated supplies'],
 ['learning.jpg','Focused on schoolwork'],
 ['fruit.jpg','Sharing watermelon'],
 ['children.jpg','Smiles and waves from the children'],
 ['poultry.jpg','Chicks being raised at the home'],
 ['girl.jpg','A quiet moment outdoors'],
 ['classroom.jpg','Children writing in class'],
 ['lunch.jpg','Lunch time'],
 ['chickens.jpg','Poultry at Home of Glory'],
 ['watermelon.jpg','Watermelon for everyone'],
 ['swimming.jpg','Splashing and laughing together']];
const grid=document.getElementById('galleryGrid');
photos.forEach(([src,cap],i)=>{
  const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','View photo: '+cap);
  b.innerHTML=`<img src="/images/${src}" alt="${cap}" loading="lazy">`;
  b.addEventListener('click',()=>openLb(i));grid.appendChild(b);
});
const dlg=document.getElementById('lightbox'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap');
let cur=0;
function openLb(i){cur=i;showLb();dlg.showModal()}
function showLb(){lbImg.src='/images/'+photos[cur][0];lbImg.alt=photos[cur][1];lbCap.textContent=photos[cur][1]+` (${cur+1} of ${photos.length})`}
document.getElementById('lbClose').onclick=()=>dlg.close();
document.getElementById('lbPrev').onclick=()=>{cur=(cur-1+photos.length)%photos.length;showLb()};
document.getElementById('lbNext').onclick=()=>{cur=(cur+1)%photos.length;showLb()};
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

// Support enquiry: validate on server, then hand over to WhatsApp with details prefilled
const form=document.getElementById('supportForm'),note=document.getElementById('formNote');
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(form).entries());
  if(!data.name||!data.phone||!data.interest||!data.consent){note.textContent='Please fill in your name, phone, how you would like to help, and tick the consent box.';return}
  note.textContent='Sending your enquiry…';
  let ref='';
  try{
    const r=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
    const j=await r.json().catch(()=>({}));
    if(!r.ok)throw new Error(j.error||'Could not send');
    ref=j.reference||'';
  }catch(err){note.textContent='We could not reach the server, so we will open WhatsApp with your details instead.'}
  const msg=`Hello Home of Glory (HOGA), my name is ${data.name}. I would like to: ${data.interest}. ${data.message||''} My phone: ${data.phone}${data.email?'. Email: '+data.email:''}${ref?'. Enquiry ref: '+ref:''}`;
  note.innerHTML='Thank you! Opening WhatsApp so you can send your enquiry directly to HOGA'+(ref?` (ref ${ref})`:'')+'.';
  setTimeout(()=>window.open('https://wa.me/254718464449?text='+encodeURIComponent(msg),'_blank','noopener'),600);
});
