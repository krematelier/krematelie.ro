const menu=document.querySelector('.menu');
const nav=document.querySelector('#nav');
if(menu&&nav){
  function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
  menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();menu.focus();}});
}

// Se confirmă doar după răspunsul real al Apps Script; nu simulăm succesul.
const quoteForm=document.querySelector('#quote-form');
if(quoteForm){
 const btn=quoteForm.querySelector('button[type="submit"]');
 const status=document.querySelector('#quote-status');
 quoteForm.addEventListener('submit',()=>{
  btn.disabled=true;
  btn.textContent='Se transmite…';
  status.textContent='Te rugăm să aștepți confirmarea transmiterii.';
 });
 window.addEventListener('pageshow',()=>{
  btn.disabled=false;
  btn.textContent='Solicită o ofertă personalizată';
  status.textContent='';
 });
}
