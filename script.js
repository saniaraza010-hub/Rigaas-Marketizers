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
const agencyEmail='info@rigaasmarketizers.com'; // Change this to the inbox you want to receive inquiries at.
if(form){
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const subject=`Website inquiry — ${data.get('service')}`;
  const body=[`Name: ${data.get('name')}`,`Email: ${data.get('email')}`,`Service: ${data.get('service')}`,'',`Project details:`,data.get('message')].join('\n');
  note.textContent=`Opening your email app to send this inquiry to ${agencyEmail}.`;
  window.location.href=`mailto:${agencyEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
 });
}
document.querySelector('#year').textContent=new Date().getFullYear();
