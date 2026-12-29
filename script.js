const menuButton=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav');
if(menuButton&&nav){
 menuButton.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
 });
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');
 }));
}
const filterButtons=document.querySelectorAll('.portfolio-filters button');
const items=document.querySelectorAll('.portfolio-item');
filterButtons.forEach(button=>button.addEventListener('click',()=>{
 const filter=button.dataset.filter;
 filterButtons.forEach(b=>b.classList.toggle('active',b===button));
 items.forEach(item=>item.hidden=filter!=='all'&&item.dataset.kind!==filter);
}));
const form=document.querySelector('#contact-form');
const note=document.querySelector('#form-note');
const agencyEmail='info@rigaasmarketizers.com';
if(form){
 note.textContent='We will reply to you by email.';
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  note.textContent='Sending...';
  try{
   const res=await fetch(`https://formsubmit.co/ajax/${agencyEmail}`,{
    method:'POST',headers:{Accept:'application/json'},body:new FormData(form)});
   const data=await res.json();
   if(String(data.success)!=='true')throw new Error();
   form.reset();
   note.textContent='Thank you! Your message has been sent.';
  }catch(e){
   note.textContent='Message not sent. Please contact us on WhatsApp.';
  }
 });
}

const workLinks=document.querySelectorAll('.work-link');
if(workLinks.length){
 const box=document.createElement('dialog');
 box.className='lightbox';
 box.innerHTML='<button aria-label="Close">&times;</button><img alt="">';
 document.body.appendChild(box);
 const big=box.querySelector('img');
 workLinks.forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();
  big.src=link.href;big.alt=link.dataset.title;box.showModal();
 }));
 box.addEventListener('click',event=>{if(event.target!==big)box.close();});
}

const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion&&'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  let delay=0;
  entries.forEach(entry=>{
   if(!entry.isIntersecting)return;
   const el=entry.target;
   observer.unobserve(el);
   el.animate([{opacity:0,translate:'0 30px'},{opacity:1,translate:'0 0'}],
    {duration:600,delay,easing:'ease-out',fill:'backwards'});
   el.style.opacity='';
   delay+=90;
  });
 },{threshold:0.1});
 document.querySelectorAll('.abt-grid>div,.abt-cards article,.srv-head,.srv-card,.srv-cta,.why2-copy,.why2-card,.section-heading,.work-card,.faq2-side,.faq2-list details,.talk-info,.talk-form')
  .forEach(el=>{el.style.opacity='0';observer.observe(el);});
}

if(matchMedia('(pointer:fine)').matches){
 document.querySelectorAll('a[href^="mailto:"]').forEach(link=>{
  const email=link.getAttribute('href').replace('mailto:','');
  link.href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(email);
  link.target='_blank';
  link.rel='noopener';
 });
}
