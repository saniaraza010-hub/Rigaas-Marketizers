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
